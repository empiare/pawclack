//! Tauri command handlers exposed to the web frontend.

use serde::Serialize;
use serde_json::Value;
use tauri::{AppHandle, Emitter, Manager, State};

use crate::fullscreen;
use crate::settings::{self, FullscreenTarget, SettingsPatch};
use crate::state::{AppState, HitRegion, InputFrame, UpdateCheckResult, EVENT_PET_SETTINGS};
use crate::update::{self, DownloadResult};
use crate::{emit_panel_status, win7_surface, PanelStatus, MAIN_WINDOW, SETTINGS_WINDOW};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct StateResponse {
    pub settings: Value,
    pub input: InputFrame,
    pub hidden: bool,
    pub exposed: bool,
    pub win7_layered: bool,
    pub dev_gamepad_sim: bool,
    pub platform: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SettingsStateResponse {
    pub settings: Value,
    pub status: PanelStatus,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AutostartState {
    pub enabled: bool,
    pub requires_approval: bool,
}

/// Resolve the OS UI language to one of the frontend language codes.
pub fn system_language() -> String {
    #[cfg(target_os = "windows")]
    {
        let langid = unsafe { windows::Win32::Globalization::GetUserDefaultUILanguage() & 0x03FF };
        let code = match langid {
            0x04 => "zh",
            0x09 => "en",
            0x0c => "fr",
            0x07 => "de",
            0x11 => "ja",
            0x12 => "ko",
            0x19 => "ru",
            0x0a => "es",
            0x22 => "uk",
            _ => "en",
        };
        return code.to_string();
    }
    #[cfg(not(target_os = "windows"))]
    {
        let env = std::env::var("LANG").unwrap_or_default();
        let prefix = env.split(['.', '_']).next().unwrap_or("en");
        match prefix {
            "zh" => "zh",
            "fr" => "fr",
            "de" => "de",
            "ja" => "ja",
            "ko" => "ko",
            "ru" => "ru",
            "es" => "es",
            "uk" => "uk",
            _ => "en",
        }
        .to_string()
    }
}

pub fn settings_with_system_language(settings: &crate::settings::Settings) -> Value {
    let mut value = serde_json::to_value(settings).unwrap_or(Value::Null);
    if let Some(obj) = value.as_object_mut() {
        obj.insert("systemLanguage".into(), Value::String(system_language()));
    }
    value
}

#[tauri::command]
pub fn get_state(state: State<AppState>) -> StateResponse {
    let rt = state.runtime.lock().unwrap();
    StateResponse {
        settings: settings_with_system_language(&rt.stored.settings),
        input: rt.input_frame(),
        hidden: rt.hidden,
        exposed: rt.exposed,
        win7_layered: rt.win7_layered,
        dev_gamepad_sim: rt.dev_gamepad_sim,
        platform: rt.platform.clone(),
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DisplayPoseResponse {
    pub window_x: i32,
    pub window_y: i32,
    pub window_width: u32,
    pub window_height: u32,
    pub monitor_left: i32,
    pub monitor_top: i32,
    pub monitor_width: u32,
    pub monitor_height: u32,
    pub scale_factor: f64,
}

/// Geometry of the pet window relative to its monitor. The 3D renderer uses
/// it to orient the pet toward the center axis of the screen.
#[tauri::command]
pub fn get_display_pose(window: tauri::WebviewWindow) -> DisplayPoseResponse {
    let scale_factor = window.scale_factor().unwrap_or(1.0).max(0.1);
    let position = window.outer_position().ok();
    let size = window.outer_size().ok();
    let monitor = window
        .current_monitor()
        .ok()
        .flatten()
        .or_else(|| window.primary_monitor().ok().flatten());
    let (monitor_left, monitor_top, monitor_width, monitor_height) = match monitor {
        Some(m) => (
            m.position().x,
            m.position().y,
            m.size().width,
            m.size().height,
        ),
        None => (0, 0, 1920, 1080),
    };
    DisplayPoseResponse {
        window_x: position.map(|p| p.x).unwrap_or(0),
        window_y: position.map(|p| p.y).unwrap_or(0),
        window_width: size.map(|s| s.width).unwrap_or(0),
        window_height: size.map(|s| s.height).unwrap_or(0),
        monitor_left,
        monitor_top,
        monitor_width,
        monitor_height,
        scale_factor,
    }
}

#[tauri::command]
pub fn get_settings_state(state: State<AppState>) -> SettingsStateResponse {
    let rt = state.runtime.lock().unwrap();
    SettingsStateResponse {
        settings: settings_with_system_language(&rt.stored.settings),
        status: PanelStatus {
            permissions: rt.permissions.clone(),
            paused: rt.stored.settings.paused,
            system_privacy: rt.input.system_privacy,
        },
    }
}

fn validate_hit_regions(regions: &[HitRegion]) -> Result<(), String> {
    for region in regions {
        if !region.x.is_finite()
            || !region.y.is_finite()
            || !region.width.is_finite()
            || !region.height.is_finite()
            || region.width < 0.0
            || region.height < 0.0
        {
            return Err("Invalid interaction geometry".into());
        }
    }
    Ok(())
}

#[tauri::command]
pub fn set_hit_regions(state: State<AppState>, regions: Vec<HitRegion>) -> Result<(), String> {
    validate_hit_regions(&regions)?;
    let mut rt = state.runtime.lock().unwrap();
    rt.hit_regions = regions;
    Ok(())
}

/// Hit regions reported by the 3D renderer. While non-empty they take
/// precedence over the 2D frontend's regions (the 3D pet has its own
/// projected footprint and scaling).
#[tauri::command]
pub fn set_hit_regions_3d(state: State<AppState>, regions: Vec<HitRegion>) -> Result<(), String> {
    validate_hit_regions(&regions)?;
    let mut rt = state.runtime.lock().unwrap();
    rt.hit_regions_3d = regions;
    Ok(())
}

#[tauri::command]
pub fn request_permission(kind: String) -> Result<(), String> {
    if kind != "inputMonitoring" && kind != "accessibility" {
        return Err("Unknown permission".into());
    }
    // Windows has no per-permission prompt: raw input and accessibility are
    // available to standard desktop applications.
    Ok(())
}

#[tauri::command]
pub fn open_privacy_settings(kind: String) -> Result<(), String> {
    if kind != "inputMonitoring" && kind != "accessibility" {
        return Err("Unknown permission".into());
    }
    #[cfg(target_os = "windows")]
    {
        Err("Windows 无对应的输入监控授权页面；可在应用中暂停或开启隐私模式。".into())
    }
    #[cfg(not(target_os = "windows"))]
    {
        Ok(())
    }
}

#[tauri::command]
pub fn begin_drag(window: tauri::WebviewWindow) -> Result<(), String> {
    window.start_dragging().map_err(|err| err.to_string())
}

#[tauri::command]
pub fn reset_window_bounds(
    window: tauri::WebviewWindow,
    width: f64,
    height: f64,
) -> Result<(), String> {
    if !width.is_finite() || !height.is_finite() || width <= 0.0 || height <= 0.0 {
        return Err("Invalid frame dimensions".into());
    }
    window
        .set_size(tauri::PhysicalSize::new(
            width.round() as u32,
            height.round() as u32,
        ))
        .map_err(|err| err.to_string())
}

#[tauri::command]
pub fn diag_note(note: String) {
    let single_line = note.replace(['\r', '\n'], " ");
    crate::diag!("{}", single_line);
}

#[tauri::command]
pub fn update_settings(
    app: AppHandle,
    state: State<AppState>,
    patch: SettingsPatch,
) -> Result<Value, String> {
    let (updated, snapshot) = {
        let mut rt = state.runtime.lock().unwrap();
        let mut next = rt.stored.settings.clone();
        let updated = settings::apply_patch(&mut next, patch).map_err(|err| err.to_string())?;
        rt.stored.settings = updated.clone();
        let snapshot = rt.stored.clone();
        (updated, snapshot)
    };
    if let Err(err) = settings::save_state(&snapshot) {
        crate::diag!("settings save failed: {err}");
    }
    apply_side_effects(&app, &updated);
    Ok(settings_with_system_language(&updated))
}

fn apply_side_effects(app: &AppHandle, settings: &crate::settings::Settings) {
    if let Some(window) = app.get_webview_window(MAIN_WINDOW) {
        let _ = window.set_always_on_top(settings.always_on_top);
    }
    let value = settings_with_system_language(settings);
    let _ = app.emit(EVENT_PET_SETTINGS, value);
    let _ = crate::build_tray(app);
    emit_panel_status(app);
    let _ = SETTINGS_WINDOW;
}

/// Patch helper used by the tray / context menu actions.
pub fn apply_patch_from_menu(
    app: &AppHandle,
    string_pair: Option<(&str, String)>,
    bool_pair: Option<(&str, bool)>,
) -> Result<(), String> {
    let state = app.state::<AppState>();
    let mut patch = SettingsPatch::default();
    if let Some((field, value)) = string_pair {
        match field {
            "breed" => patch.breed = Some(value),
            "work_mode" => patch.work_mode = Some(value),
            "paused" => patch.paused = Some(value == "true"),
            "privacy_mode" => patch.privacy_mode = Some(value == "true"),
            "click_through" => patch.click_through = Some(value == "true"),
            _ => return Err(format!("unknown patch field {field}")),
        }
    }
    if let Some((field, value)) = bool_pair {
        match field {
            "paused" => patch.paused = Some(value),
            "privacy_mode" => patch.privacy_mode = Some(value),
            "click_through" => patch.click_through = Some(value),
            _ => return Err(format!("unknown patch field {field}")),
        }
    }
    let (updated, snapshot) = {
        let mut rt = state.runtime.lock().unwrap();
        let mut next = rt.stored.settings.clone();
        let updated = settings::apply_patch(&mut next, patch).map_err(|err| err.to_string())?;
        rt.stored.settings = updated.clone();
        let snapshot = rt.stored.clone();
        (updated, snapshot)
    };
    if let Err(err) = settings::save_state(&snapshot) {
        crate::diag!("settings save failed: {err}");
    }
    apply_side_effects(app, &updated);
    Ok(())
}

#[tauri::command]
pub fn renderer_heartbeat(state: State<AppState>) {
    let mut rt = state.runtime.lock().unwrap();
    rt.last_heartbeat = std::time::Instant::now();
    rt.crash_count = 0;
}

#[tauri::command]
pub fn pet_hidden(state: State<AppState>) -> bool {
    state.runtime.lock().unwrap().hidden
}

#[tauri::command]
pub fn set_pet_hidden(app: AppHandle, hidden: bool) -> Result<bool, String> {
    set_hidden_internal(&app, hidden)
}

pub fn set_hidden_internal(app: &AppHandle, hidden: bool) -> Result<bool, String> {
    {
        let state = app.state::<AppState>();
        let mut rt = state.runtime.lock().unwrap();
        rt.hidden = hidden;
    }
    if let Some(window) = app.get_webview_window(MAIN_WINDOW) {
        if hidden {
            let _ = window.hide();
            win7_surface::set_visible(false);
        } else {
            let _ = window.show();
            win7_surface::set_visible(true);
        }
    }
    emit_panel_status(app);
    Ok(hidden)
}

#[tauri::command]
pub fn autostart_enabled(app: AppHandle) -> Result<AutostartState, String> {
    use tauri_plugin_autostart::ManagerExt;
    let enabled = app
        .autolaunch()
        .is_enabled()
        .map_err(|_| "无法读取开机自启状态".to_string())?;
    Ok(AutostartState {
        enabled,
        requires_approval: false,
    })
}

#[tauri::command]
pub fn set_autostart(app: AppHandle, enabled: bool) -> Result<AutostartState, String> {
    use tauri_plugin_autostart::ManagerExt;
    let manager = app.autolaunch();
    if enabled {
        manager
            .enable()
            .map_err(|_| "系统没有接受这个设置".to_string())?;
    } else {
        manager
            .disable()
            .map_err(|_| "系统没有接受这个设置".to_string())?;
    }
    let enabled_now = manager
        .is_enabled()
        .map_err(|_| "无法确认开机自启状态".to_string())?;
    Ok(AutostartState {
        enabled: enabled_now,
        requires_approval: false,
    })
}

#[tauri::command]
pub fn open_link(url: String) -> Result<(), String> {
    update::open_link(&url).map_err(|err| err.to_string())
}

#[tauri::command]
pub fn reveal_download(path: String) -> Result<(), String> {
    update::reveal_download(&path).map_err(|err| err.to_string())
}

#[tauri::command]
pub async fn check_update(state: State<'_, AppState>) -> Result<UpdateCheckResult, String> {
    let result = update::check_update()
        .await
        .map_err(|err| err.to_string())?;
    let mut rt = state.runtime.lock().unwrap();
    rt.update.last_check = Some(result.clone());
    Ok(result)
}

#[tauri::command]
pub async fn download_update(
    app: AppHandle,
    state: State<'_, AppState>,
    file: String,
) -> Result<DownloadResult, String> {
    let last = state.runtime.lock().unwrap().update.last_check.clone();
    update::download_update(&app, &file, &last)
        .await
        .map_err(|err| err.to_string())
}

#[tauri::command]
pub fn cancel_update() {
    update::cancel_update();
}

#[tauri::command]
pub fn show_pet_menu(app: AppHandle) -> Result<(), String> {
    let state = app.state::<AppState>();
    let (settings, hidden) = {
        let rt = state.runtime.lock().unwrap();
        (rt.stored.settings.clone(), rt.hidden)
    };
    let labels = crate::menu_labels_for(&settings);
    let menu = crate::build_menu(&app, &settings, &labels, hidden).map_err(|e| e.to_string())?;
    if let Some(window) = app.get_webview_window(MAIN_WINDOW) {
        window.popup_menu(&menu).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn present_win7_frame(request: tauri::ipc::Request<'_>) -> Result<(), String> {
    let headers = request.headers();
    let header = |name: &str| -> Result<u32, String> {
        headers
            .get(name)
            .and_then(|value| value.to_str().ok())
            .and_then(|text| text.parse::<u32>().ok())
            .ok_or_else(|| format!("Missing header {}", name))
    };
    let width = header("x-width")?;
    let height = header("x-height")?;
    let rx = header("x-rx")?;
    let ry = header("x-ry")?;
    let rw = header("x-rw")?;
    let rh = header("x-rh")?;
    let data = match request.body() {
        tauri::ipc::InvokeBody::Raw(bytes) => bytes.as_slice(),
        _ => return Err("Invalid frame dimensions".into()),
    };
    win7_surface::present(data, width, height, rx, ry, rw, rh)
}

#[tauri::command]
pub fn pick_fullscreen_app(app: AppHandle) -> Result<Option<FullscreenTarget>, String> {
    let picked = rfd::FileDialog::new()
        .set_title("选择要隐藏桌宠的程序")
        .add_filter("应用程序", &["exe"])
        .add_filter("Applications", &["exe"])
        .pick_file();
    let Some(path) = picked else {
        return Ok(None);
    };
    let file_name = path
        .file_name()
        .map(|s| s.to_string_lossy().to_string())
        .unwrap_or_default();
    if file_name.is_empty() {
        return Err("Could not read the file name.".into());
    }
    let id = file_name.to_lowercase();
    let name = path
        .file_stem()
        .map(|s| s.to_string_lossy().to_string())
        .unwrap_or_else(|| file_name.clone());
    let dir = path.parent().map(|p| p.to_string_lossy().to_string());
    let target = FullscreenTarget {
        id: id.clone(),
        name: name.clone(),
        dir: dir.clone().filter(|d| !d.is_empty()),
    };
    let state = app.state::<AppState>();
    let (updated, snapshot) = {
        let mut rt = state.runtime.lock().unwrap();
        if !rt
            .stored
            .settings
            .fullscreen_targets
            .iter()
            .any(|t| t.id == id)
        {
            rt.stored.settings.fullscreen_targets.push(target.clone());
        }
        let updated = rt.stored.settings.clone();
        let snapshot = rt.stored.clone();
        (updated, snapshot)
    };
    let _ = settings::save_state(&snapshot);
    let value = settings_with_system_language(&updated);
    let _ = app.emit(EVENT_PET_SETTINGS, value);
    emit_panel_status(&app);
    Ok(Some(target))
}

#[tauri::command]
pub fn list_running_apps() -> Vec<fullscreen::RunningApp> {
    fullscreen::list_running_apps()
}

#[tauri::command]
pub fn reset_position(app: AppHandle) -> Result<(), String> {
    reset_position_internal(&app)
}

pub fn reset_position_internal(app: &AppHandle) -> Result<(), String> {
    let Some(window) = app.get_webview_window(MAIN_WINDOW) else {
        return Err("Window is unavailable".into());
    };
    let monitor = window
        .primary_monitor()
        .ok()
        .flatten()
        .or_else(|| window.current_monitor().ok().flatten());
    let (x, y) = match &monitor {
        Some(m) => {
            let size = m.size();
            let pos = m.position();
            (
                pos.x + size.width as i32 / 2 - (crate::DEFAULT_MAIN_WIDTH * 0.75) as i32,
                pos.y + size.height as i32 / 2 - (crate::DEFAULT_MAIN_HEIGHT * 0.8) as i32,
            )
        }
        None => (100, 100),
    };
    window
        .set_position(tauri::PhysicalPosition::new(x, y))
        .map_err(|err| err.to_string())?;
    {
        let state = app.state::<AppState>();
        let mut rt = state.runtime.lock().unwrap();
        rt.stored.position = Some(settings::SavedPosition { x, y });
    }
    Ok(())
}

#[tauri::command]
pub fn quit_app(app: AppHandle) {
    app.exit(0);
}
