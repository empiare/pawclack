use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;

use base64::Engine;
use serde::Deserialize;
use sha2::{Digest, Sha256};
use tauri::{AppHandle, Emitter};

use crate::diag;
use crate::error::{AppError, AppResult};
use crate::state::{UpdateCheckResult, EVENT_UPDATE_PROGRESS};
use crate::util;

pub const APP_VERSION: &str = "0.2.45";
pub const APP_TAG_PREFIX: &str = "v";

/// Ed25519 public key used to verify `latest.json` (base64, raw 32-byte key).
const UPDATE_PUBLIC_KEY_B64: &str = "khDm1TiyNrxVZXTKAB2t4OpQctDpG0W/xs9xMAMDRog=";

const MANIFEST_URLS: [&str; 2] = [
    "https://gitee.com/chingyim/clack-clack/raw/master/latest.json",
    "https://raw.githubusercontent.com/Chingyim/Clack-Clack/main/latest.json",
];

const RELEASE_BASES: [&str; 2] = [
    "https://gitee.com/chingyim/clack-clack/releases/download",
    "https://github.com/Chingyim/Clack-Clack/releases/download",
];

const ALLOWED_LINKS: [&str; 2] = [
    "https://github.com/Chingyim/Clack-Clack",
    "https://gitee.com/chingyim/clack-clack",
];

const MANIFEST_MAX_BYTES: u64 = 512 * 1024;
const SIGNATURE_MAX_BYTES: u64 = 1024;

pub static UPDATE_CANCEL: AtomicBool = AtomicBool::new(false);

#[derive(Deserialize, Clone, Debug)]
struct ManifestAsset {
    file: String,
    sha256: String,
    size: u64,
}

#[derive(Deserialize, Clone, Debug)]
struct Manifest {
    version: String,
    #[serde(default)]
    notes: Option<String>,
    assets: HashMap<String, ManifestAsset>,
}

#[derive(serde::Serialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct UpdateProgress {
    pub downloaded: u64,
    pub total: u64,
}

#[derive(serde::Serialize, Clone, Debug)]
pub struct DownloadResult {
    pub path: String,
}

fn http_client() -> AppResult<reqwest::Client> {
    reqwest::Client::builder()
        .user_agent(format!("ClackClack/{APP_VERSION}"))
        .connect_timeout(Duration::from_secs(15))
        .timeout(Duration::from_secs(180))
        .build()
        .map_err(|_| AppError::new("无法初始化网络"))
}

fn platform_key() -> &'static str {
    if cfg!(target_os = "windows") {
        if crate::win7_surface::is_win7_layered() {
            "windows7-x64"
        } else {
            "windows-x64"
        }
    } else if cfg!(target_os = "macos") {
        if cfg!(target_arch = "aarch64") {
            "macos-arm64"
        } else {
            "macos-intel"
        }
    } else {
        "linux-x64"
    }
}

fn decode_signature_checked(sig_text: &str) -> AppResult<Vec<u8>> {
    let trimmed = sig_text.trim();
    let raw = base64::engine::general_purpose::STANDARD
        .decode(trimmed)
        .map_err(|_| AppError::new("更新签名格式不正确"))?;
    if raw.len() != 64 {
        return Err(AppError::new("更新签名长度不正确"));
    }
    Ok(raw)
}

fn verify_manifest_signature(manifest_bytes: &[u8], sig_text: &str) -> AppResult<()> {
    let public_key = base64::engine::general_purpose::STANDARD
        .decode(UPDATE_PUBLIC_KEY_B64)
        .map_err(|_| AppError::new("内置公钥损坏"))?;
    if public_key.len() != 32 {
        return Err(AppError::new("内置公钥长度不对"));
    }
    let key = ring::signature::UnparsedPublicKey::new(&ring::signature::ED25519, &public_key);
    let signature = decode_signature_checked(sig_text)?;
    key.verify(manifest_bytes, &signature)
        .map_err(|_| AppError::new("更新信息未通过签名校验，已停止"))
}

async fn fetch_limited(
    client: &reqwest::Client,
    url: &str,
    limit: u64,
    network_message: &str,
) -> AppResult<Vec<u8>> {
    let response = client
        .get(url)
        .send()
        .await
        .map_err(|_| AppError::new(network_message.to_string()))?;
    let status = response.status();
    if !status.is_success() {
        return Err(AppError::new(format!("更新服务返回 {}", status.as_u16())));
    }
    if let Some(len) = response.content_length() {
        if len > limit {
            return Err(AppError::new("更新信息体积异常"));
        }
    }
    let bytes = response
        .bytes()
        .await
        .map_err(|_| AppError::new("读取更新信息失败"))?;
    if bytes.len() as u64 > limit {
        return Err(AppError::new("更新信息体积异常"));
    }
    Ok(bytes.to_vec())
}

async fn fetch_verified_manifest(client: &reqwest::Client) -> AppResult<Manifest> {
    let mut last_error = AppError::new("网络不通，无法获取更新信息");
    for base in MANIFEST_URLS {
        let attempt: AppResult<Manifest> = async {
            let bytes = fetch_limited(
                client,
                base,
                MANIFEST_MAX_BYTES,
                "网络不通，无法获取更新信息",
            )
            .await?;
            let sig_url = format!("{base}.sig?t={}", util::now_ms());
            let sig_bytes = fetch_limited(
                client,
                &sig_url,
                SIGNATURE_MAX_BYTES,
                "网络不通，无法获取更新信息",
            )
            .await?;
            let sig_text =
                String::from_utf8(sig_bytes).map_err(|_| AppError::new("更新签名格式不正确"))?;
            verify_manifest_signature(&bytes, &sig_text)?;
            let text = String::from_utf8(bytes).map_err(|_| AppError::new("更新信息编码异常"))?;
            serde_json::from_str::<Manifest>(&text).map_err(|_| AppError::new("更新信息格式不正确"))
        }
        .await;
        match attempt {
            Ok(manifest) => return Ok(manifest),
            Err(err) => last_error = err,
        }
    }
    Err(last_error)
}

fn parse_version(text: &str) -> AppResult<semver::Version> {
    semver::Version::parse(text.trim().trim_start_matches('v'))
        .map_err(|_| AppError::new("更新信息里的版本号无效"))
}

pub async fn check_update() -> AppResult<UpdateCheckResult> {
    let client = http_client()?;
    let manifest = fetch_verified_manifest(&client).await?;
    let remote = parse_version(&manifest.version)?;
    let current =
        semver::Version::parse(APP_VERSION).map_err(|_| AppError::new("更新信息里的版本号无效"))?;

    if remote <= current {
        return Ok(UpdateCheckResult {
            available: false,
            current: APP_VERSION.to_string(),
            ..Default::default()
        });
    }

    let key = platform_key();
    let Some(asset) = manifest.assets.get(key) else {
        return Err(AppError::new("当前系统没有对应的安装包"));
    };
    diag!(
        "update available version={} file={}",
        manifest.version,
        asset.file
    );
    Ok(UpdateCheckResult {
        available: true,
        current: APP_VERSION.to_string(),
        version: Some(manifest.version.clone()),
        notes: manifest.notes.clone(),
        size: Some(asset.size),
        file: Some(asset.file.clone()),
    })
}

fn validate_file_name(name: &str) -> AppResult<()> {
    if name.is_empty()
        || name.contains('/')
        || name.contains('\\')
        || name.contains("..")
        || name.contains('\0')
    {
        return Err(AppError::new("下载文件名不合法"));
    }
    Ok(())
}

fn download_dir() -> AppResult<PathBuf> {
    let base = std::env::var_os("USERPROFILE")
        .map(PathBuf::from)
        .map(|home| home.join("Downloads"))
        .or_else(|| std::env::var_os("HOME").map(|home| PathBuf::from(home).join("Downloads")))
        .ok_or_else(|| AppError::new("无法写入下载目录"))?;
    let dir = base.join("ClackClack");
    std::fs::create_dir_all(&dir).map_err(|_| AppError::new("无法写入下载目录"))?;
    Ok(dir)
}

/// Download the checked update file, verify its size and sha256, then ask the
/// user where to save the installer.
pub async fn download_update(
    app: &AppHandle,
    file: &str,
    last: &Option<UpdateCheckResult>,
) -> AppResult<DownloadResult> {
    let Some(check) = last else {
        return Err(AppError::new("请先检查更新"));
    };
    if !check.available {
        return Err(AppError::new("请先检查更新"));
    }
    let Some(expected_file) = check.file.as_deref() else {
        return Err(AppError::new("请先检查更新"));
    };
    if expected_file != file {
        return Err(AppError::new("下载文件名不合法"));
    }
    validate_file_name(file)?;
    let version = check.version.clone().unwrap_or_default();
    let expected_size = check.size.unwrap_or(0);
    let expected_sha = {
        // Re-fetch the manifest to obtain the sha256 for this file.
        let client = http_client()?;
        let manifest = fetch_verified_manifest(&client).await?;
        let key = platform_key();
        manifest
            .assets
            .get(key)
            .map(|asset| asset.sha256.clone())
            .ok_or_else(|| AppError::new("当前系统没有对应的安装包"))?
    };

    UPDATE_CANCEL.store(false, Ordering::SeqCst);
    let dir = download_dir()?;
    let temp_path = dir.join(format!("{file}.part"));
    let client = http_client()?;
    let tag = format!("{APP_TAG_PREFIX}{version}");

    let mut downloaded: u64 = 0;
    let mut last_progress_emit: u64 = 0;
    let mut stream_error: Option<AppError> = None;
    'outer: for base in RELEASE_BASES {
        let url = format!("{base}/{tag}/{file}");
        let response = match client.get(&url).send().await {
            Ok(resp) => resp,
            Err(_) => continue,
        };
        if !response.status().is_success() {
            stream_error = Some(AppError::new(format!(
                "下载失败，服务器返回 {}",
                response.status().as_u16()
            )));
            continue;
        }
        let mut file_writer = match std::fs::File::create(&temp_path) {
            Ok(f) => f,
            Err(_) => return Err(AppError::new("无法写入下载目录")),
        };
        use std::io::Write;
        let mut response = response;
        loop {
            if UPDATE_CANCEL.load(Ordering::SeqCst) {
                drop(file_writer);
                let _ = std::fs::remove_file(&temp_path);
                return Err(AppError::new("已取消"));
            }
            match response.chunk().await {
                Ok(Some(chunk)) => {
                    if file_writer.write_all(&chunk).is_err() {
                        return Err(AppError::new("写入下载文件失败"));
                    }
                    downloaded += chunk.len() as u64;
                    if downloaded - last_progress_emit >= 64 * 1024 || downloaded == expected_size {
                        last_progress_emit = downloaded;
                        let _ = app.emit(
                            EVENT_UPDATE_PROGRESS,
                            UpdateProgress {
                                downloaded,
                                total: expected_size,
                            },
                        );
                    }
                }
                Ok(None) => {
                    stream_error = None;
                    break 'outer;
                }
                Err(_) => {
                    stream_error = Some(AppError::new("下载中断"));
                    break;
                }
            }
        }
    }
    if let Some(err) = stream_error {
        let _ = std::fs::remove_file(&temp_path);
        return Err(err);
    }

    // Verify size.
    let actual_size = std::fs::metadata(&temp_path).map(|m| m.len()).unwrap_or(0);
    if expected_size > 0 && actual_size != expected_size {
        let _ = std::fs::remove_file(&temp_path);
        return Err(AppError::new("下载的文件大小不正确，已删除"));
    }

    // Verify sha256.
    let mut hasher = Sha256::new();
    {
        let mut f =
            std::fs::File::open(&temp_path).map_err(|_| AppError::new("无法保存下载的文件"))?;
        std::io::copy(&mut f, &mut hasher).map_err(|_| AppError::new("无法保存下载的文件"))?;
    }
    let digest = format!("{:x}", hasher.finalize());
    if digest != expected_sha.to_lowercase() {
        let _ = std::fs::remove_file(&temp_path);
        return Err(AppError::new("下载文件校验失败，已删除，请重新下载"));
    }

    let default_name = file.to_string();
    let chosen = rfd::FileDialog::new()
        .set_title("选择安装包保存位置")
        .set_file_name(&default_name)
        .add_filter("EXE", &["exe"])
        .save_file();
    let Some(dest) = chosen else {
        let _ = std::fs::remove_file(&temp_path);
        return Err(AppError::new("已取消"));
    };
    if std::fs::copy(&temp_path, &dest).is_err() {
        let _ = std::fs::remove_file(&temp_path);
        return Err(AppError::new("无法保存下载的文件"));
    }
    let _ = std::fs::remove_file(&temp_path);
    Ok(DownloadResult {
        path: dest.to_string_lossy().to_string(),
    })
}

pub fn cancel_update() {
    UPDATE_CANCEL.store(true, Ordering::SeqCst);
}

pub fn reveal_download(path: &str) -> AppResult<()> {
    let path_ref = Path::new(path);
    if !path_ref.exists() {
        return Err(AppError::new("文件不存在"));
    }
    #[cfg(target_os = "windows")]
    {
        let status = std::process::Command::new("explorer.exe")
            .arg(format!("/select,{}", path))
            .status();
        match status {
            Ok(_) => Ok(()),
            Err(_) => Err(AppError::new("无法打开资源管理器")),
        }
    }
    #[cfg(not(target_os = "windows"))]
    {
        let status = std::process::Command::new("open")
            .arg(path_ref.parent().unwrap_or(path_ref))
            .status();
        match status {
            Ok(_) => Ok(()),
            Err(_) => Err(AppError::new("无法打开资源管理器")),
        }
    }
}

pub fn open_link(url: &str) -> AppResult<()> {
    let allowed = ALLOWED_LINKS.iter().any(|base| url.starts_with(base));
    if !allowed {
        return Err(AppError::new("不允许打开该地址"));
    }
    #[cfg(target_os = "windows")]
    {
        let status = std::process::Command::new("cmd")
            .args(["/C", "start", "", url])
            .status();
        match status {
            Ok(_) => Ok(()),
            Err(_) => Err(AppError::new("无法打开浏览器")),
        }
    }
    #[cfg(target_os = "macos")]
    {
        let status = std::process::Command::new("open").arg(url).status();
        match status {
            Ok(_) => Ok(()),
            Err(_) => Err(AppError::new("无法打开浏览器")),
        }
    }
    #[cfg(all(unix, not(target_os = "macos")))]
    {
        let status = std::process::Command::new("xdg-open").arg(url).status();
        match status {
            Ok(_) => Ok(()),
            Err(_) => Err(AppError::new("无法打开浏览器")),
        }
    }
}
