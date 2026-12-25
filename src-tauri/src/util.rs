use std::fs::OpenOptions;
use std::io::Write;
use std::path::PathBuf;
use std::sync::Mutex;
use std::time::{SystemTime, UNIX_EPOCH};

pub const APP_IDENTIFIER: &str = "dev.mossling.companion";
pub const DIAG_FILE: &str = "diag.log";

/// Serializes diagnostic log appends within the process.
static DIAG_LOCK: Mutex<()> = Mutex::new(());

pub fn now_ms() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0)
}

/// App config directory (matches Tauri's `app_config_dir` for this identifier).
pub fn config_dir() -> Option<PathBuf> {
    if cfg!(target_os = "windows") {
        std::env::var_os("APPDATA").map(|base| PathBuf::from(base).join(APP_IDENTIFIER))
    } else if cfg!(target_os = "macos") {
        std::env::var_os("HOME").map(|home| {
            PathBuf::from(home)
                .join("Library")
                .join("Application Support")
                .join(APP_IDENTIFIER)
        })
    } else {
        std::env::var_os("XDG_CONFIG_HOME")
            .map(PathBuf::from)
            .or_else(|| std::env::var_os("HOME").map(|h| PathBuf::from(h).join(".config")))
            .map(|base| base.join(APP_IDENTIFIER))
    }
}

pub fn diag_path() -> Option<PathBuf> {
    config_dir().map(|dir| dir.join(DIAG_FILE))
}

/// Append one line to diag.log, prefixed with the epoch millisecond timestamp.
pub fn diag(message: &str) {
    let Some(path) = diag_path() else { return };
    let _guard = DIAG_LOCK.lock();
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    if let Ok(mut file) = OpenOptions::new().create(true).append(true).open(&path) {
        let _ = writeln!(file, "{} {}", now_ms(), message);
    }
}

/// `diag` that swallows formatting lazily: only builds the string when a log file is available.
#[macro_export]
macro_rules! diag {
    ($($arg:tt)*) => {
        if $crate::util::diag_path().is_some() {
            $crate::util::diag(&format!($($arg)*));
        }
    };
}
