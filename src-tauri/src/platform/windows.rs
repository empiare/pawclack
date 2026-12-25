//! Windows platform layer: raw input listener (keyboard + mouse), cursor and
//! keyboard-state polling, and the XInput gamepad poller.

use std::mem::size_of;
use std::sync::OnceLock;
use std::thread;
use std::time::Duration;

use tauri::{AppHandle, Emitter, Manager};
use windows::core::PCWSTR;
use windows::Win32::Foundation::{HWND, LPARAM, LRESULT, POINT, WPARAM};
use windows::Win32::System::LibraryLoader::{GetModuleHandleW, GetProcAddress, LoadLibraryW};
use windows::Win32::UI::Input::{
    GetRawInputData, RegisterRawInputDevices, HRAWINPUT, RAWINPUT, RAWINPUTDEVICE, RAWINPUTHEADER,
    RIDEV_INPUTSINK, RID_INPUT, RIM_TYPEKEYBOARD, RIM_TYPEMOUSE,
};
use windows::Win32::UI::WindowsAndMessaging::{
    CreateWindowExW, DefWindowProcW, DispatchMessageW, GetCursorPos, PeekMessageW,
    RegisterClassExW, TranslateMessage, MSG, PM_REMOVE, WINDOW_EX_STYLE, WNDCLASSEXW,
    WS_EX_NOACTIVATE, WS_EX_TOOLWINDOW, WS_POPUP,
};

use crate::state::{AppState, CursorPos, GamepadFrame, EVENT_GAMEPAD_FRAME, EVENT_PET_INPUT};
use crate::util;

static INPUT_APP: OnceLock<AppHandle> = OnceLock::new();

const RI_KEY_BREAK: u16 = 0x01;
const RI_KEY_E0: u16 = 0x02;

const RI_MOUSE_LEFT_BUTTON_DOWN: u16 = 0x0001;
const RI_MOUSE_LEFT_BUTTON_UP: u16 = 0x0002;
const RI_MOUSE_RIGHT_BUTTON_DOWN: u16 = 0x0004;
const RI_MOUSE_RIGHT_BUTTON_UP: u16 = 0x0008;
const RI_MOUSE_MIDDLE_BUTTON_DOWN: u16 = 0x0010;
const RI_MOUSE_MIDDLE_BUTTON_UP: u16 = 0x0020;
const RI_MOUSE_BUTTON_4_DOWN: u16 = 0x0040;
const RI_MOUSE_BUTTON_4_UP: u16 = 0x0080;
const RI_MOUSE_BUTTON_5_DOWN: u16 = 0x0100;
const RI_MOUSE_BUTTON_5_UP: u16 = 0x0200;
const RI_MOUSE_WHEEL: u16 = 0x0400;
const RI_MOUSE_HWHEEL: u16 = 0x0800;

/// Map a (Set-1 scancode, E0 flag) pair to a `KeyboardEvent.code` style name.
pub fn code_for_scancode(make_code: u16, extended: bool) -> Option<&'static str> {
    let code = match (make_code, extended) {
        (0x01, _) => "Escape",
        (0x02, _) => "Digit1",
        (0x03, _) => "Digit2",
        (0x04, _) => "Digit3",
        (0x05, _) => "Digit4",
        (0x06, _) => "Digit5",
        (0x07, _) => "Digit6",
        (0x08, _) => "Digit7",
        (0x09, _) => "Digit8",
        (0x0A, _) => "Digit9",
        (0x0B, _) => "Digit0",
        (0x0C, _) => "Minus",
        (0x0D, _) => "Equal",
        (0x0E, _) => "Backspace",
        (0x0F, _) => "Tab",
        (0x10, _) => "KeyQ",
        (0x11, _) => "KeyW",
        (0x12, _) => "KeyE",
        (0x13, _) => "KeyR",
        (0x14, _) => "KeyT",
        (0x15, _) => "KeyY",
        (0x16, _) => "KeyU",
        (0x17, _) => "KeyI",
        (0x18, _) => "KeyO",
        (0x19, false) => "KeyP",
        (0x1A, _) => "BracketLeft",
        (0x1B, _) => "BracketRight",
        (0x1C, false) => "Enter",
        (0x1C, true) => "NumpadEnter",
        (0x1D, false) => "ControlLeft",
        (0x1D, true) => "ControlRight",
        (0x1E, _) => "KeyA",
        (0x1F, _) => "KeyS",
        (0x20, false) => "KeyD",
        (0x21, _) => "KeyF",
        (0x22, false) => "KeyG",
        (0x23, _) => "KeyH",
        (0x24, false) => "KeyJ",
        (0x25, _) => "KeyK",
        (0x26, _) => "KeyL",
        (0x27, _) => "Semicolon",
        (0x28, _) => "Quote",
        (0x29, _) => "Backquote",
        (0x2A, _) => "ShiftLeft",
        (0x2B, _) => "Backslash",
        (0x2C, _) => "KeyZ",
        (0x2D, _) => "KeyX",
        (0x2E, false) => "KeyC",
        (0x2F, _) => "KeyV",
        (0x30, false) => "KeyB",
        (0x31, _) => "KeyN",
        (0x32, false) => "KeyM",
        (0x33, _) => "Comma",
        (0x34, _) => "Period",
        (0x35, false) => "Slash",
        (0x35, true) => "NumpadDivide",
        (0x36, _) => "ShiftRight",
        (0x37, false) => "NumpadMultiply",
        (0x37, true) => "PrintScreen",
        (0x38, false) => "AltLeft",
        (0x38, true) => "AltRight",
        (0x39, _) => "Space",
        (0x3A, _) => "CapsLock",
        (0x3B, _) => "F1",
        (0x3C, _) => "F2",
        (0x3D, _) => "F3",
        (0x3E, _) => "F4",
        (0x3F, _) => "F5",
        (0x40, _) => "F6",
        (0x41, _) => "F7",
        (0x42, _) => "F8",
        (0x43, _) => "F9",
        (0x44, _) => "F10",
        (0x45, _) => "NumLock",
        (0x46, false) => "ScrollLock",
        (0x46, true) => "Pause",
        (0x47, false) => "Numpad7",
        (0x47, true) => "Home",
        (0x48, false) => "Numpad8",
        (0x48, true) => "ArrowUp",
        (0x49, false) => "Numpad9",
        (0x49, true) => "PageUp",
        (0x4A, _) => "NumpadSubtract",
        (0x4B, false) => "Numpad4",
        (0x4B, true) => "ArrowLeft",
        (0x4C, _) => "Numpad5",
        (0x4D, false) => "Numpad6",
        (0x4D, true) => "ArrowRight",
        (0x4E, _) => "NumpadAdd",
        (0x4F, false) => "Numpad1",
        (0x4F, true) => "End",
        (0x50, false) => "Numpad2",
        (0x50, true) => "ArrowDown",
        (0x51, false) => "Numpad3",
        (0x51, true) => "PageDown",
        (0x52, false) => "Numpad0",
        (0x52, true) => "Insert",
        (0x53, false) => "NumpadDecimal",
        (0x53, true) => "Delete",
        (0x56, _) => "IntlBackslash",
        (0x57, _) => "F11",
        (0x58, _) => "F12",
        (0x5B, true) => "MetaLeft",
        (0x5C, true) => "MetaRight",
        (0x5D, true) => "ContextMenu",
        (0x5E, _) => "Power",
        (0x5F, _) => "Sleep",
        (0x63, _) => "WakeUp",
        (0x64, _) => "F13",
        (0x65, _) => "F14",
        (0x66, _) => "F15",
        (0x67, _) => "F16",
        (0x68, _) => "F17",
        (0x69, _) => "F18",
        (0x6A, _) => "F19",
        (0x6B, _) => "F20",
        (0x6C, _) => "F21",
        (0x6D, _) => "F22",
        (0x6E, _) => "F23",
        (0x76, _) => "F24",
        // Media keys on the E0-extended set.
        (0x19, true) => "MediaTrackPrevious",
        (0x20, true) => "AudioVolumeMute",
        (0x22, true) => "MediaPlayPause",
        (0x24, true) => "MediaStop",
        (0x2E, true) => "AudioVolumeDown",
        (0x30, true) => "AudioVolumeUp",
        (0x32, true) => "MediaTrackNext",
        (0x5B, false) => "MetaLeft",
        (0x5C, false) => "MetaRight",
        (0x5D, false) => "ContextMenu",
        _ => return None,
    };
    Some(code)
}

/// Map the active Windows keyboard layout to one of the layout codes used by
/// the UI (`us`, `gb`, `fr`, `de`, `ja`, `ko`, `ru`, `es`, `uk`).
pub fn current_keyboard_layout() -> String {
    unsafe {
        let hkl = windows::Win32::UI::Input::KeyboardAndMouse::GetKeyboardLayout(0);
        let lang_id = ((hkl.0 as usize) & 0xFFFF) as u16;
        let primary = lang_id & 0x03FF;
        let sub = (lang_id >> 10) & 0x3F;
        let code = match primary {
            0x09 => {
                if sub == 2 {
                    "gb"
                } else {
                    "us"
                }
            }
            0x0C => "fr",
            0x07 => "de",
            0x11 => "ja",
            0x12 => "ko",
            0x19 => "ru",
            0x0A => "es",
            0x22 => "uk",
            _ => "us",
        };
        code.to_string()
    }
}

/// True when the secure desktop (UAC prompt / lock screen) is active.
pub fn secure_desktop_active() -> bool {
    use windows::Win32::System::StationsAndDesktops::{CloseDesktop, OpenInputDesktop};
    unsafe {
        match OpenInputDesktop(
            windows::Win32::System::StationsAndDesktops::DESKTOP_CONTROL_FLAGS(0),
            false,
            windows::Win32::System::StationsAndDesktops::DESKTOP_READOBJECTS,
        ) {
            Ok(desk) => {
                let _ = CloseDesktop(desk);
                false
            }
            Err(_) => true,
        }
    }
}

pub fn cursor_position() -> CursorPos {
    let mut pt = POINT::default();
    unsafe {
        if GetCursorPos(&mut pt).is_ok() {
            return CursorPos {
                x: pt.x as f64,
                y: pt.y as f64,
            };
        }
    }
    CursorPos {
        x: -10000.0,
        y: -10000.0,
    }
}

/// Cursor position in the pet window's local logical coordinates (the
/// coordinate space the frontend canvas uses: 564x480 at scale 1).
pub fn cursor_window_local(app: &AppHandle) -> CursorPos {
    let screen = cursor_position();
    if let Some(win) = app.get_webview_window("main") {
        if let (Ok(pos), Ok(dpr)) = (win.outer_position(), win.scale_factor()) {
            let dpr = if dpr > 0.0 { dpr } else { 1.0 };
            return CursorPos {
                x: (screen.x - pos.x as f64) / dpr,
                y: (screen.y - pos.y as f64) / dpr,
            };
        }
    }
    screen
}

unsafe extern "system" fn raw_input_wndproc(
    hwnd: HWND,
    msg: u32,
    wparam: WPARAM,
    lparam: LPARAM,
) -> LRESULT {
    if msg == windows::Win32::UI::WindowsAndMessaging::WM_INPUT {
        handle_raw_input(HRAWINPUT(lparam.0 as *mut core::ffi::c_void));
        return LRESULT(0);
    }
    DefWindowProcW(hwnd, msg, wparam, lparam)
}

fn handle_raw_input(hraw: HRAWINPUT) {
    let Some(app) = INPUT_APP.get() else { return };
    let state = app.state::<AppState>();
    let mut size: u32 = 0;
    unsafe {
        GetRawInputData(
            hraw,
            RID_INPUT,
            None,
            &mut size,
            size_of::<RAWINPUTHEADER>() as u32,
        );
    }
    if size == 0 {
        return;
    }
    let mut buffer = vec![0u8; size as usize];
    let got = unsafe {
        GetRawInputData(
            hraw,
            RID_INPUT,
            Some(buffer.as_mut_ptr() as *mut core::ffi::c_void),
            &mut size,
            size_of::<RAWINPUTHEADER>() as u32,
        )
    };
    if got == u32::MAX || got == 0 {
        return;
    }
    let raw = unsafe { &*(buffer.as_ptr() as *const RAWINPUT) };
    let now = util::now_ms();
    if raw.header.dwType == RIM_TYPEKEYBOARD.0 {
        let kb = unsafe { raw.data.keyboard };
        let extended = (kb.Flags & RI_KEY_E0) != 0;
        let is_break = (kb.Flags & RI_KEY_BREAK) != 0;
        if kb.VKey == 0xFF {
            return;
        }
        let Some(code) = code_for_scancode(kb.MakeCode, extended) else {
            return;
        };
        let mut rt = state.runtime.lock().unwrap();
        if is_break {
            rt.input.keys.retain(|k| k != code);
        } else if !rt.input.keys.iter().any(|k| k == code) {
            rt.input.keys.push(code.to_string());
            rt.input.push_pulse(code, now);
        }
        rt.input.seq += 1;
    } else if raw.header.dwType == RIM_TYPEMOUSE.0 {
        let ms = unsafe { raw.data.mouse };
        let flags = unsafe { ms.Anonymous.Anonymous.usButtonFlags };
        let mut rt = state.runtime.lock().unwrap();
        if ms.lLastX != 0 || ms.lLastY != 0 {
            rt.input.mouse_delta.x += ms.lLastX as f64;
            rt.input.mouse_delta.y += ms.lLastY as f64;
        }
        if flags & RI_MOUSE_LEFT_BUTTON_DOWN != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseLeft", true);
            rt.input.push_pulse("MouseLeft", now);
        }
        if flags & RI_MOUSE_LEFT_BUTTON_UP != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseLeft", false);
        }
        if flags & RI_MOUSE_RIGHT_BUTTON_DOWN != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseRight", true);
            rt.input.push_pulse("MouseRight", now);
        }
        if flags & RI_MOUSE_RIGHT_BUTTON_UP != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseRight", false);
        }
        if flags & RI_MOUSE_MIDDLE_BUTTON_DOWN != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseMiddle", true);
            rt.input.push_pulse("MouseMiddle", now);
        }
        if flags & RI_MOUSE_MIDDLE_BUTTON_UP != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseMiddle", false);
        }
        if flags & RI_MOUSE_BUTTON_4_DOWN != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseBack", true);
            rt.input.push_pulse("MouseBack", now);
        }
        if flags & RI_MOUSE_BUTTON_4_UP != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseBack", false);
        }
        if flags & RI_MOUSE_BUTTON_5_DOWN != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseForward", true);
            rt.input.push_pulse("MouseForward", now);
        }
        if flags & RI_MOUSE_BUTTON_5_UP != 0 {
            set_mouse_button(&mut rt.input.buttons, "MouseForward", false);
        }
        if flags & RI_MOUSE_WHEEL != 0 {
            // usButtonData carries a signed 16-bit wheel delta (WHEEL_DELTA = 120).
            let delta = unsafe { ms.Anonymous.Anonymous.usButtonData } as i16;
            if delta > 0 {
                rt.input.push_pulse("WheelUp", now);
            } else if delta < 0 {
                rt.input.push_pulse("WheelDown", now);
            }
        }
        if flags & RI_MOUSE_HWHEEL != 0 {
            let delta = unsafe { ms.Anonymous.Anonymous.usButtonData } as i16;
            if delta > 0 {
                rt.input.push_pulse("WheelRight", now);
            } else if delta < 0 {
                rt.input.push_pulse("WheelLeft", now);
            }
        }
        rt.input.seq += 1;
    }
}

fn set_mouse_button(buttons: &mut Vec<String>, code: &str, down: bool) {
    if down {
        if !buttons.iter().any(|b| b == code) {
            buttons.push(code.to_string());
        }
    } else {
        buttons.retain(|b| b != code);
    }
}

/// Spawn the raw-input listener thread. Registers for keyboard and mouse raw
/// input on a hidden message-only window and emits `pet-input` frames.
pub fn spawn_input_listener(app: AppHandle) {
    let _ = INPUT_APP.set(app.clone());
    thread::Builder::new()
        .name("mossling-input-windows".into())
        .spawn(move || {
            unsafe {
                let hmodule = GetModuleHandleW(None).unwrap_or_default();
                let class_name: Vec<u16> = "ClackClackRawInputSink\0".encode_utf16().collect();
                let wc = WNDCLASSEXW {
                    cbSize: size_of::<WNDCLASSEXW>() as u32,
                    lpfnWndProc: Some(raw_input_wndproc),
                    hInstance: hmodule.into(),
                    lpszClassName: PCWSTR(class_name.as_ptr()),
                    ..Default::default()
                };
                let _ = RegisterClassExW(&wc);
                let hwnd = CreateWindowExW(
                    WINDOW_EX_STYLE(WS_EX_TOOLWINDOW.0 | WS_EX_NOACTIVATE.0),
                    PCWSTR(class_name.as_ptr()),
                    PCWSTR(class_name.as_ptr()),
                    WS_POPUP,
                    0,
                    0,
                    0,
                    0,
                    None,
                    None,
                    Some(hmodule.into()),
                    None,
                )
                .unwrap_or_default();
                let devices = [
                    RAWINPUTDEVICE {
                        usUsagePage: 0x01,
                        usUsage: 0x06,
                        dwFlags: RIDEV_INPUTSINK,
                        hwndTarget: hwnd,
                    },
                    RAWINPUTDEVICE {
                        usUsagePage: 0x01,
                        usUsage: 0x02,
                        dwFlags: RIDEV_INPUTSINK,
                        hwndTarget: hwnd,
                    },
                ];
                let _ = RegisterRawInputDevices(&devices, size_of::<RAWINPUTDEVICE>() as u32);
                {
                    let state = app.state::<AppState>();
                    let mut rt = state.runtime.lock().unwrap();
                    rt.permissions.listener_running = true;
                    rt.permissions.supported = true;
                }
                let mut last_layout_check = 0u64;
                loop {
                    let mut msg = MSG::default();
                    while PeekMessageW(&mut msg, None, 0, 0, PM_REMOVE).as_bool() {
                        if msg.message == windows::Win32::UI::WindowsAndMessaging::WM_QUIT {
                            return;
                        }
                        let _ = TranslateMessage(&msg);
                        DispatchMessageW(&msg);
                    }
                    let now = util::now_ms();
                    let state = app.state::<AppState>();
                    let local_cursor = cursor_window_local(&app);
                    let frame = {
                        let mut rt = state.runtime.lock().unwrap();
                        rt.input.cursor = local_cursor;
                        rt.input.caps_lock =
                            (windows::Win32::UI::Input::KeyboardAndMouse::GetKeyState(0x14) & 1)
                                != 0;
                        if now.saturating_sub(last_layout_check) >= 500 {
                            last_layout_check = now;
                            rt.input.input_layout = current_keyboard_layout();
                            rt.input.system_privacy = secure_desktop_active();
                        }
                        rt.input.typing_active = now.saturating_sub(rt.input.last_input_at) < 2500;
                        rt.input.seq += 1;
                        let built = rt.input_frame();
                        // mouseDelta is a per-frame delta: consume it once emitted.
                        rt.input.mouse_delta = CursorPos::default();
                        built
                    };
                    let _ = app.emit(EVENT_PET_INPUT, frame);
                    thread::sleep(Duration::from_millis(16));
                }
            }
        })
        .ok();
}

/// XInput polling thread: emits `gamepad-frame` events.
pub fn spawn_gamepad_listener(app: AppHandle) {
    thread::Builder::new()
        .name("clack-gamepad".into())
        .spawn(move || {
            let xinput = XInput::load();
            let mut seq: u64 = 0;
            let mut was_connected = false;
            loop {
                let poll_interval = if was_connected {
                    Duration::from_millis(16)
                } else {
                    Duration::from_millis(500)
                };
                if let Some(xinput) = &xinput {
                    let mut state = XINPUT_STATE::default();
                    let result = unsafe { (xinput.get_state)(0, &mut state) };
                    if result == 0 {
                        seq += 1;
                        let frame = gamepad_frame_from_state(&state, seq);
                        was_connected = true;
                        let _ = app.emit(EVENT_GAMEPAD_FRAME, &frame);
                        let app_state = app.state::<AppState>();
                        {
                            let mut rt = app_state.runtime.lock().unwrap();
                            rt.gamepad = frame;
                        }
                    } else if was_connected {
                        was_connected = false;
                        seq += 1;
                        let frame = GamepadFrame {
                            seq,
                            ..Default::default()
                        };
                        let _ = app.emit(EVENT_GAMEPAD_FRAME, &frame);
                        let app_state = app.state::<AppState>();
                        {
                            let mut rt = app_state.runtime.lock().unwrap();
                            rt.gamepad = frame;
                        }
                    }
                } else {
                    thread::sleep(Duration::from_secs(30));
                }
                thread::sleep(poll_interval);
            }
        })
        .ok();
}

#[repr(C)]
#[derive(Default, Clone, Copy)]
struct XINPUT_GAMEPAD {
    w_buttons: u16,
    b_left_trigger: u8,
    b_right_trigger: u8,
    s_thumb_lx: i16,
    s_thumb_ly: i16,
    s_thumb_rx: i16,
    s_thumb_ry: i16,
}

#[repr(C)]
#[derive(Default, Clone, Copy)]
struct XINPUT_STATE {
    dw_packet_number: u32,
    gamepad: XINPUT_GAMEPAD,
}

struct XInput {
    get_state: unsafe extern "system" fn(u32, *mut XINPUT_STATE) -> u32,
}

impl XInput {
    fn load() -> Option<Self> {
        for dll in ["xinput1_4.dll", "xinput1_3.dll", "xinput9_1_0.dll"] {
            let wide: Vec<u16> = dll.encode_utf16().chain(std::iter::once(0)).collect();
            unsafe {
                let Ok(module) = LoadLibraryW(PCWSTR(wide.as_ptr())) else {
                    continue;
                };
                let Some(proc) = GetProcAddress(module, windows::core::s!("XInputGetState")) else {
                    continue;
                };
                let get_state: unsafe extern "system" fn(u32, *mut XINPUT_STATE) -> u32 =
                    std::mem::transmute(proc);
                return Some(Self { get_state });
            }
        }
        None
    }
}

fn gamepad_frame_from_state(state: &XINPUT_STATE, seq: u64) -> GamepadFrame {
    let g = &state.gamepad;
    let b = g.w_buttons;
    let norm = |v: i16| -> f64 { (v as f64 / 32767.0).clamp(-1.0, 1.0) };
    GamepadFrame {
        connected: true,
        lx: norm(g.s_thumb_lx),
        ly: -norm(g.s_thumb_ly),
        rx: norm(g.s_thumb_rx),
        ry: -norm(g.s_thumb_ry),
        lt: (g.b_left_trigger as f64 / 255.0).clamp(0.0, 1.0),
        rt: (g.b_right_trigger as f64 / 255.0).clamp(0.0, 1.0),
        a: b & 0x1000 != 0,
        b: b & 0x2000 != 0,
        x: b & 0x4000 != 0,
        y: b & 0x8000 != 0,
        lb: b & 0x0100 != 0,
        rb: b & 0x0200 != 0,
        ls: b & 0x0040 != 0,
        rs: b & 0x0080 != 0,
        up: b & 0x0001 != 0,
        down: b & 0x0002 != 0,
        left: b & 0x0004 != 0,
        right: b & 0x0008 != 0,
        view: b & 0x0020 != 0,
        share: false,
        guide: b & 0x0400 != 0,
        menu: b & 0x0010 != 0,
        touch_active: false,
        touch_x: 0.0,
        touch_y: 0.0,
        seq,
    }
}
