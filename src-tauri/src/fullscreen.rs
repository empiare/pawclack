//! Fullscreen detection: hides the pet while a fullscreen application is in
//! the foreground (unless the user limited hiding to specific apps).

use std::thread;
use std::time::Duration;

use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager};

use crate::diag;
use crate::settings::FullscreenTarget;
use crate::state::{AppState, EVENT_PET_ACTION};

pub const EXCLUDED_EXES: [&str; 4] = [
    "explorer.exe",
    "shellexperiencehost.exe",
    "searchhost.exe",
    "startmenuexperiencehost.exe",
];

#[derive(Serialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct RunningApp {
    pub id: String,
    pub app_name: String,
    pub title: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub dir: Option<String>,
}

#[derive(Clone, Debug, Default)]
pub struct ForegroundInfo {
    pub exe_name: String,
    pub exe_path: String,
    pub fullscreen: bool,
}

pub fn spawn_fullscreen_watcher(app: AppHandle) {
    thread::Builder::new()
        .name("mossling-fullscreen".into())
        .spawn(move || {
            let mut last_wanted: Option<bool> = None;
            loop {
                thread::sleep(Duration::from_millis(500));
                let (hide_in_fullscreen, targets) = {
                    let state = app.state::<AppState>();
                    let rt = state.runtime.lock().unwrap();
                    (
                        rt.stored.settings.hide_in_fullscreen,
                        rt.stored.settings.fullscreen_targets.clone(),
                    )
                };
                let fg = foreground_info();
                let wanted = compute_wanted(&fg, hide_in_fullscreen, &targets);
                if last_wanted != Some(wanted) {
                    last_wanted = Some(wanted);
                    let _ = app.emit(EVENT_PET_ACTION, if wanted { "hide" } else { "show" });
                    diag!(
                        "fullscreen wanted={} hits={} default_hide={}",
                        wanted,
                        fg.fullscreen as u8,
                        targets.is_empty()
                    );
                }
            }
        })
        .ok();
}

pub fn compute_wanted(
    fg: &ForegroundInfo,
    hide_in_fullscreen: bool,
    targets: &[FullscreenTarget],
) -> bool {
    if !hide_in_fullscreen || fg.exe_name.is_empty() {
        return false;
    }
    if !targets.is_empty() {
        let name = fg.exe_name.to_lowercase();
        let path = fg.exe_path.to_lowercase();
        return targets
            .iter()
            .any(|target| target.id.to_lowercase() == name || target.id.to_lowercase() == path);
    }
    if EXCLUDED_EXES.contains(&fg.exe_name.to_lowercase().as_str()) {
        return false;
    }
    fg.fullscreen
}

pub fn foreground_info() -> ForegroundInfo {
    #[cfg(target_os = "windows")]
    {
        win::foreground_info()
    }
    #[cfg(not(target_os = "windows"))]
    {
        ForegroundInfo::default()
    }
}

pub fn list_running_apps() -> Vec<RunningApp> {
    #[cfg(target_os = "windows")]
    {
        win::list_running_apps()
    }
    #[cfg(not(target_os = "windows"))]
    {
        Vec::new()
    }
}

#[cfg(target_os = "windows")]
mod win {
    use super::*;
    use std::sync::Mutex;
    use windows::core::{BOOL, PWSTR};
    use windows::Win32::Foundation::{CloseHandle, HWND, LPARAM, MAX_PATH, RECT};
    use windows::Win32::Graphics::Dwm::{DwmGetWindowAttribute, DWMWA_CLOAKED};
    use windows::Win32::Graphics::Gdi::{
        GetMonitorInfoW, MonitorFromWindow, MONITORINFO, MONITOR_DEFAULTTONEAREST,
    };
    use windows::Win32::System::Threading::{
        OpenProcess, QueryFullProcessImageNameW, PROCESS_NAME_FORMAT,
        PROCESS_QUERY_LIMITED_INFORMATION,
    };
    use windows::Win32::UI::WindowsAndMessaging::{
        EnumWindows, GetClassNameW, GetForegroundWindow, GetWindowLongPtrW, GetWindowRect,
        GetWindowTextLengthW, GetWindowTextW, GetWindowThreadProcessId, IsWindowVisible,
        GWL_EXSTYLE, WS_EX_TOOLWINDOW,
    };

    static COLLECTED: Mutex<Vec<RunningApp>> = Mutex::new(Vec::new());

    fn exe_path_for_pid(pid: u32) -> Option<String> {
        unsafe {
            let handle = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, false, pid).ok()?;
            let mut buf = vec![0u16; MAX_PATH as usize];
            let mut len = buf.len() as u32;
            let ok = QueryFullProcessImageNameW(
                handle,
                PROCESS_NAME_FORMAT(0),
                PWSTR(buf.as_mut_ptr()),
                &mut len,
            )
            .is_ok();
            let _ = CloseHandle(handle);
            if !ok || len == 0 {
                return None;
            }
            Some(String::from_utf16_lossy(&buf[..len as usize]))
        }
    }

    fn window_title(hwnd: HWND) -> String {
        unsafe {
            let len = GetWindowTextLengthW(hwnd);
            if len <= 0 {
                return String::new();
            }
            let mut buf = vec![0u16; (len + 1) as usize];
            let read = GetWindowTextW(hwnd, &mut buf);
            String::from_utf16_lossy(&buf[..read.max(0) as usize])
        }
    }

    fn class_name(hwnd: HWND) -> String {
        unsafe {
            let mut buf = [0u16; 256];
            let len = GetClassNameW(hwnd, &mut buf);
            String::from_utf16_lossy(&buf[..len.max(0) as usize])
        }
    }

    fn is_cloaked(hwnd: HWND) -> bool {
        unsafe {
            let mut cloaked: u32 = 0;
            let hr = DwmGetWindowAttribute(
                hwnd,
                DWMWA_CLOAKED,
                &mut cloaked as *mut u32 as *mut core::ffi::c_void,
                std::mem::size_of::<u32>() as u32,
            );
            hr.is_ok() && cloaked != 0
        }
    }

    pub fn foreground_info() -> ForegroundInfo {
        unsafe {
            let hwnd = GetForegroundWindow();
            if hwnd.0.is_null() {
                return ForegroundInfo::default();
            }
            let mut pid = 0u32;
            GetWindowThreadProcessId(hwnd, Some(&mut pid));
            let path = exe_path_for_pid(pid).unwrap_or_default();
            let exe_name = std::path::Path::new(&path)
                .file_name()
                .map(|s| s.to_string_lossy().to_string())
                .unwrap_or_default();
            let class = class_name(hwnd);
            let shell_class = matches!(
                class.as_str(),
                "Progman" | "WorkerW" | "Shell_TrayWnd" | "Shell_SecondaryTrayWnd"
            );
            let mut fullscreen = false;
            if !shell_class && !is_cloaked(hwnd) {
                let mut rect = RECT::default();
                if GetWindowRect(hwnd, &mut rect).is_ok() {
                    let monitor = MonitorFromWindow(hwnd, MONITOR_DEFAULTTONEAREST);
                    if !monitor.0.is_null() {
                        let mut info = MONITORINFO {
                            cbSize: std::mem::size_of::<MONITORINFO>() as u32,
                            ..Default::default()
                        };
                        if GetMonitorInfoW(monitor, &mut info).as_bool() {
                            let mon = info.rcMonitor;
                            fullscreen = rect.left <= mon.left
                                && rect.top <= mon.top
                                && rect.right >= mon.right
                                && rect.bottom >= mon.bottom;
                        }
                    }
                }
            }
            ForegroundInfo {
                exe_name,
                exe_path: path,
                fullscreen,
            }
        }
    }

    unsafe extern "system" fn enum_windows_proc(hwnd: HWND, _lparam: LPARAM) -> BOOL {
        if !IsWindowVisible(hwnd).as_bool() {
            return BOOL(1);
        }
        let ex_style = GetWindowLongPtrW(hwnd, GWL_EXSTYLE) as u32;
        if ex_style & WS_EX_TOOLWINDOW.0 != 0 {
            return BOOL(1);
        }
        let title = window_title(hwnd);
        if title.is_empty() {
            return BOOL(1);
        }
        let mut pid = 0u32;
        GetWindowThreadProcessId(hwnd, Some(&mut pid));
        if pid == 0 {
            return BOOL(1);
        }
        if let Some(path) = exe_path_for_pid(pid) {
            let p = std::path::Path::new(&path);
            let file_name = p
                .file_name()
                .map(|s| s.to_string_lossy().to_string())
                .unwrap_or_default();
            let lower = file_name.to_lowercase();
            if lower.is_empty() || EXCLUDED_EXES.contains(&lower.as_str()) {
                return BOOL(1);
            }
            let stem = p
                .file_stem()
                .map(|s| s.to_string_lossy().to_string())
                .unwrap_or_else(|| file_name.clone());
            let dir = p.parent().map(|d| d.to_string_lossy().to_string());
            if let Ok(mut collected) = COLLECTED.lock() {
                if !collected.iter().any(|item| item.id == lower) {
                    collected.push(RunningApp {
                        id: lower,
                        app_name: stem,
                        title,
                        dir,
                    });
                }
            }
        }
        BOOL(1)
    }

    pub fn list_running_apps() -> Vec<RunningApp> {
        {
            let mut guard = COLLECTED.lock().unwrap();
            guard.clear();
        }
        unsafe {
            let _ = EnumWindows(Some(enum_windows_proc), LPARAM(0));
        }
        let mut out = COLLECTED.lock().unwrap().clone();
        out.sort_by(|a, b| a.app_name.to_lowercase().cmp(&b.app_name.to_lowercase()));
        out
    }
}
