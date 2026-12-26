mod audio_monitor;
mod commands;
mod error;
mod fullscreen;
mod platform;
mod settings;
mod state;
mod update;
mod util;
mod win7_surface;

use std::sync::Mutex;
use std::time::Duration;

use tauri::menu::{CheckMenuItem, Menu, MenuItem, PredefinedMenuItem, Submenu};
use tauri::tray::TrayIconBuilder;
use tauri::{AppHandle, Emitter, Manager, RunEvent, WebviewUrl, WebviewWindowBuilder, WindowEvent};

use crate::settings::{Settings, StoredState};
use crate::state::{AppState, EVENT_PANEL_STATUS, EVENT_SETTINGS_NAVIGATE};
use crate::util::diag;

pub const MAIN_WINDOW: &str = "main";
pub const SETTINGS_WINDOW: &str = "settings";
pub const TRAY_ID: &str = "mossling-tray";

pub const DEFAULT_MAIN_WIDTH: f64 = 564.0;
pub const DEFAULT_MAIN_HEIGHT: f64 = 480.0;

/// WebView2 browser arguments. Every webview in this process must use the
/// same options, otherwise CreateCoreWebView2EnvironmentWithOptions fails
/// with ERROR_INVALID_STATE (0x8007139F) for the shared user data folder.
pub const WEBVIEW_ARGS: &str = "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection,CalculateNativeWinOcclusion --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-renderer-backgrounding";

/// Serialized `panel-status` / `get_settings_state().status` object.
#[derive(serde::Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct PanelStatus {
    pub permissions: state::Permissions,
    pub paused: bool,
    pub system_privacy: bool,
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            None,
        ))
        .manage(state::AppState::default())
        .invoke_handler(tauri::generate_handler![
            commands::get_state,
            commands::get_display_pose,
            commands::set_hit_regions,
            commands::set_hit_regions_3d,
            commands::get_settings_state,
            commands::request_permission,
            commands::open_privacy_settings,
            commands::begin_drag,
            commands::reset_window_bounds,
            commands::diag_note,
            commands::update_settings,
            commands::renderer_heartbeat,
            commands::pet_hidden,
            commands::set_pet_hidden,
            commands::set_autostart,
            commands::autostart_enabled,
            commands::open_link,
            commands::reveal_download,
            commands::download_update,
            commands::cancel_update,
            commands::check_update,
            commands::show_pet_menu,
            commands::present_win7_frame,
            commands::pick_fullscreen_app,
            commands::list_running_apps,
            commands::reset_position,
            commands::quit_app,
        ])
        .on_menu_event(|app, event| {
            on_menu_action(app, event.id().as_ref());
        })
        .setup(|app| {
            setup(app)?;
            Ok(())
        })
        .on_window_event(|window, event| {
            handle_window_event(window, event);
        })
        .build(tauri::generate_context!())
        .expect("error while building tauri application")
        .run(|app, event| {
            if let RunEvent::Exit = event {
                win7_surface::destroy();
                let _ = app;
            }
        });
}

fn setup(app: &mut tauri::App) -> Result<(), Box<dyn std::error::Error>> {
    let handle = app.handle().clone();

    // ---- load persisted state -------------------------------------------------
    let mut stored = match settings::load_state() {
        Ok(state) => state,
        Err(err) => {
            diag!("settings load failed: {err}");
            StoredState::default()
        }
    };
    let mut dirty = false;
    if stored.settings.click_through {
        stored.settings.click_through = false;
        dirty = true;
        diag!("click_through reset on launch");
        diag!("Clack Clack resets click-through: true");
    }
    if stored.settings.stream_background == "green" {
        stored.settings.stream_background = "transparent".into();
        dirty = true;
        diag!("Clack Clack resets stream background: green");
    }
    if dirty {
        let _ = settings::save_state(&stored);
    }

    {
        let state = app.state::<AppState>();
        let mut rt = state.runtime.lock().unwrap();
        rt.stored = stored.clone();
        rt.platform = if cfg!(target_os = "windows") {
            "windows".into()
        } else {
            "macos".into()
        };
    }

    // ---- main window ----------------------------------------------------------
    let win = WebviewWindowBuilder::new(app, MAIN_WINDOW, WebviewUrl::App("index.html".into()))
        .title("Clack Clack")
        .inner_size(DEFAULT_MAIN_WIDTH, DEFAULT_MAIN_HEIGHT)
        .resizable(false)
        .decorations(false)
        .transparent(true)
        .shadow(false)
        .always_on_top(true)
        .skip_taskbar(true)
        .focused(false)
        .focusable(false)
        .background_throttling(tauri::utils::config::BackgroundThrottlingPolicy::Disabled)
        .background_color(tauri::window::Color(0, 0, 0, 0))
        .additional_browser_args(WEBVIEW_ARGS)
        .visible(false)
        .build()?;

    // Restore + clamp position for the current monitor.
    let position = restore_position(&win, &stored);
    let _ = win.set_position(tauri::PhysicalPosition::new(position.0, position.1));
    let _ = win.show();

    // ---- native surface -------------------------------------------------------
    let outer_w = (DEFAULT_MAIN_WIDTH * win.scale_factor().unwrap_or(1.0)).round() as u32;
    let outer_h = (DEFAULT_MAIN_HEIGHT * win.scale_factor().unwrap_or(1.0)).round() as u32;
    if win7_surface::is_win7_layered() {
        let _ = win7_surface::create(position.0, position.1, outer_w.max(1), outer_h.max(1));
    }
    {
        let state = app.state::<AppState>();
        let mut rt = state.runtime.lock().unwrap();
        rt.win7_layered = win7_surface::is_win7_layered();
        rt.scale_factor = win.scale_factor().unwrap_or(1.0);
    }

    // ---- tray -----------------------------------------------------------------
    build_tray(&handle)?;

    // ---- background workers ---------------------------------------------------
    platform::windows::spawn_input_listener(handle.clone());
    platform::windows::spawn_gamepad_listener(handle.clone());
    fullscreen::spawn_fullscreen_watcher(handle.clone());
    audio_monitor::spawn_audio_monitor(handle.clone());
    spawn_cursor_watcher(handle.clone());
    spawn_heartbeat_watcher(handle.clone());
    spawn_persist_watcher(handle.clone());

    Ok(())
}

fn restore_position(win: &tauri::WebviewWindow, stored: &StoredState) -> (i32, i32) {
    let monitor = win
        .current_monitor()
        .ok()
        .flatten()
        .or_else(|| win.primary_monitor().ok().flatten());
    let mut target = (stored.position.map(|p| (p.x, p.y))).unwrap_or_else(|| {
        // Default: bottom-right area of the primary work area.
        match &monitor {
            Some(m) => {
                let size = m.size();
                let pos = m.position();
                (
                    pos.x + size.width as i32 - 640,
                    pos.y + size.height as i32 - 700,
                )
            }
            None => (100, 100),
        }
    });
    if let Some(m) = &monitor {
        let mpos = m.position();
        let msize = m.size();
        let clamped_x = target.0.clamp(mpos.x, mpos.x + msize.width as i32 - 100);
        let clamped_y = target.1.clamp(mpos.y, mpos.y + msize.height as i32 - 100);
        if (clamped_x, clamped_y) != target {
            let from = format!("Some(({}, {}))", target.0, target.1);
            let size = win
                .outer_size()
                .map(|s| (s.width, s.height))
                .unwrap_or((0, 0));
            diag!(
                "window jumped from {} to ({}, {}) Ok(({}, {}))",
                from,
                clamped_x,
                clamped_y,
                size.0,
                size.1
            );
            target = (clamped_x, clamped_y);
        }
    }
    target
}

fn monitor_key(window: &tauri::Window) -> Option<String> {
    let monitor = window.current_monitor().ok().flatten()?;
    let size = monitor.size();
    let pos = monitor.position();
    Some(format!(
        "{}x{}@{},{}",
        size.width, size.height, pos.x, pos.y
    ))
}

fn handle_window_event(window: &tauri::Window, event: &WindowEvent) {
    match event {
        WindowEvent::Moved(pos) => {
            if window.label() == MAIN_WINDOW {
                win7_surface::set_position(pos.x, pos.y);
                let key = monitor_key(window);
                let app = window.app_handle();
                let state = app.state::<AppState>();
                {
                    let mut rt = state.runtime.lock().unwrap();
                    rt.stored.position = Some(settings::SavedPosition { x: pos.x, y: pos.y });
                    if let Some(key) = key {
                        rt.stored
                            .positions
                            .insert(key, settings::SavedPosition { x: pos.x, y: pos.y });
                    }
                    *PERSIST_DIRTY.lock().unwrap() = true;
                }
            }
        }
        WindowEvent::ScaleFactorChanged { scale_factor, .. } => {
            if window.label() == MAIN_WINDOW {
                let app = window.app_handle();
                {
                    let state = app.state::<AppState>();
                    {
                        let mut rt = state.runtime.lock().unwrap();
                        rt.scale_factor = *scale_factor;
                    }
                }
                let _ = app.emit_to(MAIN_WINDOW, state::EVENT_DPI_CHANGED, ());
                diag!("dpi_settled scale={}", scale_factor);
            }
        }
        _ => {}
    }
}

static PERSIST_DIRTY: Mutex<bool> = Mutex::new(false);

fn spawn_persist_watcher(app: AppHandle) {
    std::thread::Builder::new()
        .name("mossling-persist".into())
        .spawn(move || loop {
            std::thread::sleep(Duration::from_secs(2));
            let dirty = {
                let mut guard = PERSIST_DIRTY.lock().unwrap();
                let was = *guard;
                *guard = false;
                was
            };
            if !dirty {
                continue;
            }
            let state = app.state::<AppState>();
            let snapshot = {
                let rt = state.runtime.lock().unwrap();
                rt.stored.clone()
            };
            if let Err(err) = settings::save_state(&snapshot) {
                diag!("settings save failed: {err}");
            }
        })
        .ok();
}

/// Watch the cursor to toggle window click-through based on the hit regions
/// and to drive the hover fade alpha of the native surface.
fn spawn_cursor_watcher(app: AppHandle) {
    std::thread::Builder::new()
        .name("mossling-hittest".into())
        .spawn(move || {
            let mut last_ignore: Option<bool> = None;
            let mut last_hover = false;
            let mut was_left_down = false;
            loop {
                std::thread::sleep(Duration::from_millis(30));
                let window = app.get_webview_window(MAIN_WINDOW);
                let Some(window) = window else { continue };
                let cursor = platform::windows::cursor_position();
                let (
                    click_through,
                    hit_regions,
                    hover_fade,
                    hover_opacity,
                    hidden,
                    win7_layered,
                    left_down,
                ) = {
                    let state = app.state::<AppState>();
                    let rt = state.runtime.lock().unwrap();
                    let hit_regions = if rt.hit_regions_3d.is_empty() {
                        rt.hit_regions.clone()
                    } else {
                        rt.hit_regions_3d.clone()
                    };
                    (
                        rt.stored.settings.click_through,
                        hit_regions,
                        rt.stored.settings.hover_fade,
                        rt.stored.settings.hover_opacity,
                        rt.hidden,
                        rt.win7_layered,
                        rt.input.buttons.iter().any(|b| b == "MouseLeft"),
                    )
                };
                let origin = window
                    .outer_position()
                    .map(|p| (p.x as f64, p.y as f64))
                    .unwrap_or((0.0, 0.0));
                let dpr = window.scale_factor().unwrap_or(1.0).max(0.1);
                let in_region = hit_regions.iter().any(|region| {
                    let lx = (cursor.x - origin.0) / dpr;
                    let ly = (cursor.y - origin.1) / dpr;
                    match region.kind.as_str() {
                        "ellipse" => {
                            let cx = region.x + region.width / 2.0;
                            let cy = region.y + region.height / 2.0;
                            let rx = (region.width / 2.0).max(1.0);
                            let ry = (region.height / 2.0).max(1.0);
                            let dx = (lx - cx) / rx;
                            let dy = (ly - cy) / ry;
                            dx * dx + dy * dy <= 1.0
                        }
                        _ => {
                            lx >= region.x
                                && lx <= region.x + region.width
                                && ly >= region.y
                                && ly <= region.y + region.height
                        }
                    }
                });
                let ignore = click_through || !in_region;
                if last_ignore != Some(ignore) {
                    last_ignore = Some(ignore);
                    let _ = window.set_ignore_cursor_events(ignore);
                }
                // In CPU-surface mode the DOM canvas that owns the frontend's
                // pointer-drag handler is hidden (display:none), so the window
                // drag is started natively when the left button goes down while
                // the cursor is inside a hit region.
                if left_down && !was_left_down && in_region {
                    crate::diag!(
                        "drag check regions={} click_through={} hidden={} win7={}",
                        hit_regions.len(),
                        click_through,
                        hidden,
                        win7_layered
                    );
                }
                if win7_layered
                    && left_down
                    && !was_left_down
                    && in_region
                    && !click_through
                    && !hidden
                {
                    let w = window.clone();
                    std::thread::spawn(move || {
                        if let Err(err) = w.start_dragging() {
                            crate::diag!("drag failed: {err}");
                        }
                    });
                }
                was_left_down = left_down;
                let hover = hover_fade && in_region && !hidden;
                if hover != last_hover {
                    last_hover = hover;
                    let alpha = if hover {
                        ((hover_opacity.clamp(1, 90) as f32 / 100.0) * 255.0).round() as u8
                    } else {
                        255
                    };
                    win7_surface::set_alpha(alpha);
                }
            }
        })
        .ok();
}

/// Tauri event handler for menu clicks.
pub fn on_menu_action(app: &AppHandle, id: &str) {
    diag!("Clack Clack menu action: {id}");
    if let Some(breed) = id.strip_prefix("swap-") {
        let _ = commands::apply_patch_from_menu(app, Some(("breed", breed.to_string())), None);
        return;
    }
    match id {
        "open-cats" => {
            let _ = open_settings_window(app, Some("cats"));
        }
        "settings" => {
            let _ = open_settings_window(app, None);
        }
        "visibility" => {
            let hidden = {
                let state = app.state::<AppState>();
                let h = state.runtime.lock().unwrap().hidden;
                h
            };
            let _ = commands::set_hidden_internal(app, !hidden);
        }
        "mode-desk" => {
            let _ = commands::apply_patch_from_menu(app, Some(("work_mode", "desk".into())), None);
        }
        "mode-dj" => {
            let _ = commands::apply_patch_from_menu(app, Some(("work_mode", "dj".into())), None);
        }
        "mode-game" => {
            let _ = commands::apply_patch_from_menu(app, Some(("work_mode", "game".into())), None);
        }
        "toggle-work-mode" => {
            let next = {
                let state = app.state::<AppState>();
                let rt = state.runtime.lock().unwrap();
                match rt.stored.settings.work_mode.as_str() {
                    "desk" => "dj",
                    "dj" => "game",
                    _ => "desk",
                }
                .to_string()
            };
            let _ = commands::apply_patch_from_menu(app, Some(("work_mode", next)), None);
        }
        "pause" => {
            let next = {
                let state = app.state::<AppState>();
                let v = !state.runtime.lock().unwrap().stored.settings.paused;
                v
            };
            let _ = commands::apply_patch_from_menu(app, Some(("paused", next.to_string())), None);
        }
        "privacy" => {
            let next = {
                let state = app.state::<AppState>();
                let v = !state.runtime.lock().unwrap().stored.settings.privacy_mode;
                v
            };
            let _ = commands::apply_patch_from_menu(
                app,
                Some(("privacy_mode", next.to_string())),
                None,
            );
        }
        "clickthrough" => {
            let next = {
                let state = app.state::<AppState>();
                let v = !state.runtime.lock().unwrap().stored.settings.click_through;
                v
            };
            let _ = commands::apply_patch_from_menu(
                app,
                Some(("click_through", next.to_string())),
                None,
            );
        }
        "reset" => {
            let _ = commands::reset_position_internal(app);
        }
        "restart" => {
            app.restart();
        }
        "quit" => {
            app.exit(0);
        }
        "no-favorites" => {}
        _ => {}
    }
}

/// Build (or rebuild) the tray icon and its localized menu.
pub fn build_tray(app: &AppHandle) -> tauri::Result<()> {
    let state = app.state::<AppState>();
    let (settings, hidden) = {
        let rt = state.runtime.lock().unwrap();
        (rt.stored.settings.clone(), rt.hidden)
    };
    let labels = MenuLabels::for_settings(&settings);
    let menu = build_menu(app, &settings, &labels, hidden)?;
    let tooltip = labels.tooltip.clone();
    if let Some(tray) = app.tray_by_id(TRAY_ID) {
        tray.set_menu(Some(menu))?;
        tray.set_tooltip(Some(tooltip))?;
        return Ok(());
    }
    let icon = app.default_window_icon().cloned();
    let mut builder = TrayIconBuilder::with_id(TRAY_ID)
        .menu(&menu)
        .show_menu_on_left_click(true)
        .tooltip(&tooltip);
    if let Some(icon) = icon {
        builder = builder.icon(icon);
    }
    let _ = builder.build(app)?;
    Ok(())
}

pub(crate) fn menu_labels_for(settings: &Settings) -> MenuLabels {
    MenuLabels::for_settings(settings)
}

pub(crate) fn build_menu(
    app: &AppHandle,
    settings: &Settings,
    labels: &MenuLabels,
    hidden: bool,
) -> tauri::Result<Menu<tauri::Wry>> {
    let mut swap_items: Vec<Box<dyn tauri::menu::IsMenuItem<tauri::Wry>>> = Vec::new();
    if settings.favorite_breeds.is_empty() {
        swap_items.push(Box::new(MenuItem::with_id(
            app,
            "no-favorites",
            &labels.no_favorites,
            false,
            None::<&str>,
        )?));
    } else {
        for breed in &settings.favorite_breeds {
            let name = settings
                .breed_names
                .get(breed)
                .cloned()
                .unwrap_or_else(|| default_breed_name(breed));
            swap_items.push(Box::new(MenuItem::with_id(
                app,
                format!("swap-{breed}"),
                name,
                true,
                None::<&str>,
            )?));
        }
    }
    swap_items.push(Box::new(PredefinedMenuItem::separator(app)?));
    swap_items.push(Box::new(MenuItem::with_id(
        app,
        "open-cats",
        &labels.more_cats,
        true,
        None::<&str>,
    )?));
    let swap_refs: Vec<&dyn tauri::menu::IsMenuItem<tauri::Wry>> =
        swap_items.iter().map(|i| i.as_ref()).collect();
    let swap_menu = Submenu::with_id_and_items(app, "swap", &labels.swap, true, &swap_refs)?;

    let modes = vec![
        CheckMenuItem::with_id(
            app,
            "mode-desk",
            &labels.work_mode,
            true,
            settings.work_mode == "desk",
            None::<&str>,
        )?,
        CheckMenuItem::with_id(
            app,
            "mode-dj",
            "Party Time",
            true,
            settings.work_mode == "dj",
            None::<&str>,
        )?,
        CheckMenuItem::with_id(
            app,
            "mode-game",
            "Game Time",
            true,
            settings.work_mode == "game",
            None::<&str>,
        )?,
    ];
    let mode_refs: Vec<&dyn tauri::menu::IsMenuItem<tauri::Wry>> =
        modes.iter().map(|i| i as _).collect();
    let mode_menu =
        Submenu::with_id_and_items(app, "work-mode-menu", &labels.mode_menu, true, &mode_refs)?;

    let items: Vec<Box<dyn tauri::menu::IsMenuItem<tauri::Wry>>> = vec![
        Box::new(swap_menu),
        Box::new(mode_menu),
        Box::new(PredefinedMenuItem::separator(app)?),
        Box::new(MenuItem::with_id(
            app,
            "visibility",
            &labels.visibility,
            true,
            None::<&str>,
        )?),
        Box::new(MenuItem::with_id(
            app,
            "settings",
            &labels.settings,
            true,
            None::<&str>,
        )?),
        Box::new(MenuItem::with_id(
            app,
            "pause",
            &labels.pause,
            true,
            None::<&str>,
        )?),
        Box::new(MenuItem::with_id(
            app,
            "privacy",
            &labels.privacy,
            true,
            None::<&str>,
        )?),
        Box::new(MenuItem::with_id(
            app,
            "clickthrough",
            &labels.clickthrough,
            true,
            None::<&str>,
        )?),
        Box::new(MenuItem::with_id(
            app,
            "reset",
            &labels.reset,
            true,
            None::<&str>,
        )?),
        Box::new(PredefinedMenuItem::separator(app)?),
        Box::new(MenuItem::with_id(
            app,
            "restart",
            &labels.restart,
            true,
            None::<&str>,
        )?),
        Box::new(MenuItem::with_id(
            app,
            "quit",
            &labels.quit,
            true,
            None::<&str>,
        )?),
    ];
    let refs: Vec<&dyn tauri::menu::IsMenuItem<tauri::Wry>> =
        items.iter().map(|i| i.as_ref() as _).collect();
    let _ = hidden;
    Menu::with_items(app, &refs)
}

fn default_breed_name(breed: &str) -> String {
    match breed {
        "black" => "黑猫",
        "wangcai" => "白猫",
        "siamese" => "暹罗猫",
        "tuxedo" => "奶牛猫",
        "huangzongzi" => "黄粽子",
        "golden" => "金渐层",
        "silver" => "银渐层",
        "ragdoll" => "布偶猫",
        "lioncat" => "狮子猫",
        "calico" => "三花猫",
        "lihua" => "狸花猫",
        "bengal" => "豹猫",
        "amshort" => "美短虎斑",
        "bluewhite" => "蓝白猫",
        "blue" => "蓝猫",
        _ => breed,
    }
    .to_string()
}

pub(crate) struct MenuLabels {
    pub(crate) swap: String,
    no_favorites: String,
    more_cats: String,
    mode_menu: String,
    work_mode: String,
    visibility: String,
    settings: String,
    pause: String,
    privacy: String,
    clickthrough: String,
    reset: String,
    restart: String,
    quit: String,
    tooltip: String,
}

impl MenuLabels {
    /// Resolve the UI language code the same way the frontend does (`auto` ->
    /// system language, fall back to `en`).
    fn resolve_language(settings: &Settings) -> &'static str {
        let lang = if settings.language == "auto" || settings.language.is_empty() {
            crate::commands::system_language()
        } else {
            settings.language.clone()
        };
        match lang.as_str() {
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
    }

    fn for_settings(settings: &Settings) -> Self {
        let lang = Self::resolve_language(settings);
        let l = |zh: &str,
                 en: &str,
                 fr: &str,
                 de: &str,
                 ja: &str,
                 ko: &str,
                 ru: &str,
                 es: &str,
                 uk: &str|
         -> String {
            match lang {
                "zh" => zh,
                "fr" => fr,
                "de" => de,
                "ja" => ja,
                "ko" => ko,
                "ru" => ru,
                "es" => es,
                "uk" => uk,
                _ => en,
            }
            .to_string()
        };
        Self {
            swap: l(
                "换班",
                "Switch cat",
                "Changer de chat",
                "Katze wechseln",
                "猫を交代",
                "고양이 교대",
                "Сменить кота",
                "Cambiar de gato",
                "Змінити кота",
            ),
            no_favorites: l(
                "暂无收藏…",
                "No favorites yet…",
                "Aucun favori…",
                "Noch keine Favoriten…",
                "お気に入りなし…",
                "즐겨찾기 없음…",
                "Нет избранных…",
                "Sin favoritos…",
                "Немає обраних…",
            ),
            more_cats: l(
                "更多猫猫（打开图鉴）…",
                "More cats (Gallery)…",
                "Plus de chats (Galerie)…",
                "Mehr Katzen (Galerie)…",
                "もっと見る（猫図鑑）…",
                "더 많은 고양이 (도감)…",
                "Все коты (Галерея)…",
                "Más gatos (Galería)…",
                "Усі коти (Галерея)…",
            ),
            mode_menu: l(
                "切换模式",
                "Work mode",
                "Mode",
                "Modus",
                "モード切替",
                "모드 전환",
                "Режим",
                "Modo",
                "Режим",
            ),
            work_mode: l(
                "牛马模式",
                "Work Mode",
                "Mode travail",
                "Arbeitsmodus",
                "お仕事モード",
                "업무 모드",
                "Рабочий режим",
                "Modo trabajo",
                "Робочий режим",
            ),
            visibility: l(
                "显示 / 隐藏桌宠",
                "Show / hide pet",
                "Afficher / masquer le chat",
                "Katze ein- / ausblenden",
                "表示 / 非表示",
                "펫 표시 / 숨기기",
                "Показать / скрыть питомца",
                "Mostrar / ocultar mascota",
                "Показати / сховати кота",
            ),
            settings: l(
                "设置…",
                "Settings…",
                "Réglages…",
                "Einstellungen…",
                "設定…",
                "설정…",
                "Настройки…",
                "Ajustes…",
                "Налаштування…",
            ),
            pause: l(
                "切换暂停 / 恢复",
                "Pause / resume",
                "Pause / reprendre",
                "Pause / Fortsetzen",
                "一時停止 / 再開",
                "일시 정지 / 재개",
                "Пауза / продолжить",
                "Pausar / reanudar",
                "Пауза / продовжити",
            ),
            privacy: l(
                "切换隐私模式",
                "Toggle privacy mode",
                "Mode confidentialité",
                "Datenschutzmodus umschalten",
                "プライバシーモード切替",
                "프라이버시 모드 전환",
                "Режим приватности",
                "Modo privacidad",
                "Режим приватності",
            ),
            clickthrough: l(
                "切换完全穿透",
                "Toggle full click-through",
                "Clics traversants",
                "Klick-Durchlass umschalten",
                "クリックスルー切替",
                "클릭 통과 전환",
                "Пропуск кликов",
                "Alternar clics a través",
                "Пропускання кліків",
            ),
            reset: l(
                "重置桌宠位置",
                "Reset pet position",
                "Réinitialiser la position",
                "Position zurücksetzen",
                "位置をリセット",
                "펫 위치 초기화",
                "Сбросить позицию",
                "Restablecer posición",
                "Скинути позицію",
            ),
            restart: l(
                "重启 Clack Clack",
                "Restart Clack Clack",
                "Redémarrer Clack Clack",
                "Clack Clack neu starten",
                "Clack Clack を再起動",
                "Clack Clack 다시 시작",
                "Перезапустить Clack Clack",
                "Reiniciar Clack Clack",
                "Перезапустити Clack Clack",
            ),
            quit: l(
                "退出 Clack Clack",
                "Quit Clack Clack",
                "Quitter Clack Clack",
                "Clack Clack beenden",
                "Clack Clack を終了",
                "Clack Clack 종료",
                "Выйти из Clack Clack",
                "Salir de Clack Clack",
                "Вийти з Clack Clack",
            ),
            tooltip: l(
                "Clack Clack — 键鼠桌面伙伴",
                "Clack Clack — a desktop companion for keyboard and mouse",
                "Clack Clack — compagnon clavier et souris",
                "Clack Clack — Begleiter für Tastatur und Maus",
                "Clack Clack — キーボード＆マウスの相棒猫",
                "Clack Clack — 키보드·마우스 데스크톱 반려묘",
                "Clack Clack — настольный кот для клавиатуры и мыши",
                "Clack Clack — compañero de teclado y ratón",
                "Clack Clack — настольний кіт для клавіатури й миші",
            ),
        }
    }
}

/// Open (or focus) the settings window, optionally navigating to a page.
pub fn open_settings_window(app: &AppHandle, page: Option<&str>) -> Result<(), String> {
    if let Some(window) = app.get_webview_window(SETTINGS_WINDOW) {
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.set_focus();
        if let Some(page) = page {
            let _ = app.emit_to(SETTINGS_WINDOW, EVENT_SETTINGS_NAVIGATE, page);
        }
        return Ok(());
    }
    let window = WebviewWindowBuilder::new(
        app,
        SETTINGS_WINDOW,
        WebviewUrl::App("settings.html".into()),
    )
    .title("Clack Clack 设置")
    .inner_size(844.0, 640.0)
    .resizable(false)
    .maximizable(false)
    .minimizable(true)
    .center()
    .additional_browser_args(WEBVIEW_ARGS)
    .build()
    .map_err(|err| {
        diag!("settings window build failed: {err}");
        format!("Clack Clack settings window: {err}")
    })?;
    if let Some(page) = page {
        let handle = app.clone();
        let page = page.to_string();
        std::thread::spawn(move || {
            std::thread::sleep(Duration::from_millis(800));
            let _ = handle.emit_to(SETTINGS_WINDOW, EVENT_SETTINGS_NAVIGATE, page);
        });
    }
    let _ = window.show();
    Ok(())
}

pub fn emit_panel_status(app: &AppHandle) {
    let state = app.state::<AppState>();
    let status = {
        let rt = state.runtime.lock().unwrap();
        PanelStatus {
            permissions: rt.permissions.clone(),
            paused: rt.stored.settings.paused,
            system_privacy: rt.input.system_privacy,
        }
    };
    let _ = app.emit_to(SETTINGS_WINDOW, EVENT_PANEL_STATUS, status);
}

/// Renderer heartbeat watchdog: reload the webview if the page stops
/// reporting in.
fn spawn_heartbeat_watcher(app: AppHandle) {
    std::thread::Builder::new()
        .name("mossling-heartbeat".into())
        .spawn(move || {
            let started = std::time::Instant::now();
            loop {
                std::thread::sleep(Duration::from_secs(1));
                let (stale_ms, allow_reload) = {
                    let state = app.state::<AppState>();
                    let rt = state.runtime.lock().unwrap();
                    (
                        rt.last_heartbeat.elapsed().as_millis() as u64,
                        rt.crash_count < 3,
                    )
                };
                if started.elapsed().as_secs() < 20 {
                    continue;
                }
                if stale_ms > 15_000 {
                    diag!(
                        "renderer heartbeat_timeout stale_ms={} allow_reload={}",
                        stale_ms,
                        allow_reload
                    );
                    if allow_reload {
                        let reloaded = app
                            .get_webview_window(MAIN_WINDOW)
                            .map(|w| w.eval("location.reload()").is_ok())
                            .unwrap_or(false);
                        diag!("renderer heartbeat_reload result={}", reloaded);
                        let state = app.state::<AppState>();
                        {
                            let mut rt = state.runtime.lock().unwrap();
                            rt.last_heartbeat = std::time::Instant::now();
                            rt.crash_count += 1;
                        }
                    } else {
                        diag!("webview2 recovery_exhausted");
                        let _ = app.emit(state::EVENT_PET_ACTION, "recovery_exhausted");
                    }
                }
            }
        })
        .ok();
}
