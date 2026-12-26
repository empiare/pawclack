//! Native pet surface: a per-pixel-alpha layered popup window that displays
//! RGBA frames rendered on the JS side and shipped through the
//! `present_win7_frame` command.
//!
//! The original app can also install a dedicated D3D11 swapchain surface on
//! Windows 10+; this reconstruction uses the UpdateLayeredWindow path on all
//! supported Windows versions, which produces the same visible result.

use std::sync::OnceLock;

static LAYERED_INIT: OnceLock<bool> = OnceLock::new();

fn env_flag(name: &str) -> Option<bool> {
    std::env::var(name).ok().map(|v| {
        let lower = v.trim().to_ascii_lowercase();
        !(lower == "0" || lower == "false" || lower == "off" || lower == "no" || lower.is_empty())
    })
}

fn decide_layered() -> bool {
    if let Some(flag) = env_flag("CLACK_WIN7_LAYERED") {
        return flag;
    }
    if let Some(flag) = env_flag("CLACK_NATIVE_SURFACE") {
        return flag;
    }
    cfg!(target_os = "windows")
}

/// Whether the CPU surface pipeline (JS -> present_win7_frame -> layered
/// window) is active. On Windows this is the default.
pub fn is_win7_layered() -> bool {
    *LAYERED_INIT.get_or_init(decide_layered)
}

#[cfg(target_os = "windows")]
mod imp {
    use std::mem::size_of;
    use std::sync::Mutex;

    use windows::core::PCWSTR;
    use windows::Win32::Foundation::{
        COLORREF, HINSTANCE, HWND, LPARAM, LRESULT, POINT, SIZE, WPARAM,
    };
    use windows::Win32::Graphics::Gdi::{
        CreateCompatibleDC, CreateDIBSection, DeleteDC, DeleteObject, SelectObject, AC_SRC_ALPHA,
        AC_SRC_OVER, BITMAPINFO, BITMAPINFOHEADER, BI_RGB, BLENDFUNCTION, DIB_RGB_COLORS, HBITMAP,
        HDC, HGDIOBJ,
    };
    use windows::Win32::System::LibraryLoader::GetModuleHandleW;
    use windows::Win32::UI::WindowsAndMessaging::{
        CreateWindowExW, DefWindowProcW, RegisterClassExW, ShowWindow, UpdateLayeredWindow,
        SW_SHOWNOACTIVATE, ULW_ALPHA, WINDOW_EX_STYLE, WM_ERASEBKGND, WM_NCHITTEST, WNDCLASSEXW,
        WS_EX_LAYERED, WS_EX_NOACTIVATE, WS_EX_TOOLWINDOW, WS_EX_TOPMOST, WS_EX_TRANSPARENT,
        WS_POPUP,
    };

    use crate::diag;

    pub struct Surface {
        pub hwnd: HWND,
        hdc: HDC,
        hbitmap: HBITMAP,
        bits: *mut core::ffi::c_void,
        pub width: u32,
        pub height: u32,
        pub x: i32,
        pub y: i32,
        pub alpha: u8,
        pub visible: bool,
        /// Set while the pet is intentionally hidden (tray hide / fullscreen).
        /// Presenting frames must not pop the surface back up in that state.
        pub suppressed: bool,
    }

    unsafe impl Send for Surface {}

    static SURFACE: Mutex<Option<Surface>> = Mutex::new(None);

    unsafe extern "system" fn surface_wndproc(
        hwnd: HWND,
        msg: u32,
        wparam: WPARAM,
        lparam: LPARAM,
    ) -> LRESULT {
        match msg {
            WM_NCHITTEST => LRESULT(-1), // HTTRANSPARENT: never take mouse input
            WM_ERASEBKGND => LRESULT(1),
            _ => DefWindowProcW(hwnd, msg, wparam, lparam),
        }
    }

    fn ensure_class() -> HINSTANCE {
        unsafe {
            let hmodule = GetModuleHandleW(None).unwrap_or_default();
            let class_name: Vec<u16> = "ClackClackSurface\0".encode_utf16().collect();
            let wc = WNDCLASSEXW {
                cbSize: size_of::<WNDCLASSEXW>() as u32,
                lpfnWndProc: Some(surface_wndproc),
                hInstance: hmodule.into(),
                lpszClassName: PCWSTR(class_name.as_ptr()),
                ..Default::default()
            };
            let _ = RegisterClassExW(&wc);
            hmodule.into()
        }
    }

    pub fn create(x: i32, y: i32, width: u32, height: u32) -> Result<(), String> {
        ensure_class();
        unsafe {
            let hmodule = GetModuleHandleW(None).unwrap_or_default();
            let class_name: Vec<u16> = "ClackClackSurface\0".encode_utf16().collect();
            let ex_style = WINDOW_EX_STYLE(
                WS_EX_LAYERED.0
                    | WS_EX_TOOLWINDOW.0
                    | WS_EX_NOACTIVATE.0
                    | WS_EX_TOPMOST.0
                    | WS_EX_TRANSPARENT.0,
            );
            let hwnd = CreateWindowExW(
                ex_style,
                PCWSTR(class_name.as_ptr()),
                PCWSTR(class_name.as_ptr()),
                WS_POPUP,
                x,
                y,
                width as i32,
                height as i32,
                None,
                None,
                Some(hmodule.into()),
                None,
            )
            .map_err(|err| format!("Failed to create native pet surface: {err}"))?;

            let screen_dc = windows::Win32::Graphics::Gdi::GetDC(None);
            let hdc = CreateCompatibleDC(Some(screen_dc));
            let mut surface = Surface {
                hwnd,
                hdc,
                hbitmap: HBITMAP::default(),
                bits: std::ptr::null_mut(),
                width: 0,
                height: 0,
                x,
                y,
                alpha: 255,
                visible: false,
                suppressed: false,
            };
            surface.resize(width, height)?;
            surface.x = x;
            surface.y = y;
            windows::Win32::Graphics::Gdi::ReleaseDC(None, screen_dc);
            *SURFACE.lock().unwrap() = Some(surface);
            diag!("win7 layered surface installed");
            Ok(())
        }
    }

    impl Surface {
        fn resize(&mut self, width: u32, height: u32) -> Result<(), String> {
            if self.width == width && self.height == height && !self.bits.is_null() {
                return Ok(());
            }
            unsafe {
                if !self.hbitmap.0.is_null() {
                    let _ = DeleteObject(HGDIOBJ(self.hbitmap.0));
                }
                let bmi = BITMAPINFO {
                    bmiHeader: BITMAPINFOHEADER {
                        biSize: size_of::<BITMAPINFOHEADER>() as u32,
                        biWidth: width as i32,
                        biHeight: -(height as i32),
                        biPlanes: 1,
                        biBitCount: 32,
                        biCompression: BI_RGB.0,
                        ..Default::default()
                    },
                    ..Default::default()
                };
                let mut bits: *mut core::ffi::c_void = std::ptr::null_mut();
                let hbitmap =
                    CreateDIBSection(Some(self.hdc), &bmi, DIB_RGB_COLORS, &mut bits, None, 0)
                        .map_err(|err| format!("Failed to create native pet surface: {err}"))?;
                SelectObject(self.hdc, HGDIOBJ(hbitmap.0));
                self.hbitmap = hbitmap;
                self.bits = bits;
                self.width = width;
                self.height = height;
                std::ptr::write_bytes(self.bits as *mut u8, 0, (width * height * 4) as usize);
            }
            Ok(())
        }

        fn push_layered(&mut self) -> Result<(), String> {
            unsafe {
                // The IPC callback may run with a DPI-virtualized thread context
                // (WebView2 switches it around callbacks); force per-monitor
                // aware so the coordinates below are physical pixels.
                let prev_ctx = windows::Win32::UI::HiDpi::SetThreadDpiAwarenessContext(
                    windows::Win32::UI::HiDpi::DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2,
                );
                let dst = POINT {
                    x: self.x,
                    y: self.y,
                };
                let size = SIZE {
                    cx: self.width as i32,
                    cy: self.height as i32,
                };
                let src = POINT { x: 0, y: 0 };
                let blend = BLENDFUNCTION {
                    BlendOp: AC_SRC_OVER as u8,
                    BlendFlags: 0,
                    SourceConstantAlpha: self.alpha,
                    AlphaFormat: AC_SRC_ALPHA as u8,
                };
                let update = UpdateLayeredWindow(
                    self.hwnd,
                    None,
                    Some(&dst),
                    Some(&size),
                    Some(self.hdc),
                    Some(&src),
                    COLORREF(0),
                    Some(&blend),
                    ULW_ALPHA,
                );
                if !prev_ctx.0.is_null() {
                    windows::Win32::UI::HiDpi::SetThreadDpiAwarenessContext(prev_ctx);
                }
                update.map_err(|err| format!("present failed: {err}"))?;
                if !self.visible && !self.suppressed {
                    let _ = ShowWindow(self.hwnd, SW_SHOWNOACTIVATE);
                    self.visible = true;
                }
            }
            Ok(())
        }
    }

    pub fn present(
        data: &[u8],
        canvas_width: u32,
        canvas_height: u32,
        rx: u32,
        ry: u32,
        rw: u32,
        rh: u32,
    ) -> Result<(), String> {
        if canvas_width == 0 || canvas_height == 0 || canvas_width > 8192 || canvas_height > 8192 {
            return Err("Invalid frame dimensions".into());
        }
        if rw == 0 || rh == 0 || rx >= canvas_width || ry >= canvas_height {
            return Err("Invalid frame sub-rectangle".into());
        }
        if rx.saturating_add(rw) > canvas_width || ry.saturating_add(rh) > canvas_height {
            return Err("Invalid frame sub-rectangle".into());
        }
        let expected = (rw as usize) * (rh as usize) * 4;
        if data.len() != expected {
            return Err("Frame byte length mismatch".into());
        }
        let mut guard = SURFACE.lock().unwrap();
        let Some(surface) = guard.as_mut() else {
            return Err("Failed to create native pet surface".into());
        };
        surface.resize(canvas_width, canvas_height)?;
        unsafe {
            let base = surface.bits as *mut u8;
            for row in 0..rh {
                let src_row = &data
                    [(row as usize) * (rw as usize) * 4..(row as usize + 1) * (rw as usize) * 4];
                let dst_off = ((ry + row) as usize * (canvas_width as usize) + rx as usize) * 4;
                let dst = std::slice::from_raw_parts_mut(base.add(dst_off), (rw as usize) * 4);
                for (i, px) in src_row.chunks_exact(4).enumerate() {
                    let r = px[0] as u32;
                    let g = px[1] as u32;
                    let b = px[2] as u32;
                    let a = px[3] as u32;
                    let o = i * 4;
                    dst[o] = ((b * a + 127) / 255) as u8;
                    dst[o + 1] = ((g * a + 127) / 255) as u8;
                    dst[o + 2] = ((r * a + 127) / 255) as u8;
                    dst[o + 3] = a as u8;
                }
            }
        }
        surface.push_layered()
    }

    pub fn set_position(x: i32, y: i32) {
        let mut guard = SURFACE.lock().unwrap();
        if let Some(surface) = guard.as_mut() {
            if surface.x != x || surface.y != y {
                surface.x = x;
                surface.y = y;
                if surface.visible {
                    let _ = surface.push_layered();
                }
            }
        }
    }

    pub fn set_alpha(alpha: u8) {
        let mut guard = SURFACE.lock().unwrap();
        if let Some(surface) = guard.as_mut() {
            if surface.alpha != alpha {
                surface.alpha = alpha;
                if surface.visible {
                    let _ = surface.push_layered();
                }
            }
        }
    }

    pub fn set_visible(visible: bool) {
        let mut guard = SURFACE.lock().unwrap();
        if let Some(surface) = guard.as_mut() {
            surface.suppressed = !visible;
            unsafe {
                let _ = ShowWindow(
                    surface.hwnd,
                    if visible {
                        SW_SHOWNOACTIVATE
                    } else {
                        windows::Win32::UI::WindowsAndMessaging::SW_HIDE
                    },
                );
            }
            surface.visible = visible;
        }
    }

    pub fn destroy() {
        let mut guard = SURFACE.lock().unwrap();
        if let Some(surface) = guard.take() {
            unsafe {
                let _ = DeleteObject(HGDIOBJ(surface.hbitmap.0));
                let _ = DeleteDC(surface.hdc);
                let _ = windows::Win32::UI::WindowsAndMessaging::DestroyWindow(surface.hwnd);
            }
        }
    }
}

#[cfg(target_os = "windows")]
pub use imp::{create, destroy, present, set_alpha, set_position, set_visible};

#[cfg(not(target_os = "windows"))]
pub fn present(
    _data: &[u8],
    _canvas_width: u32,
    _canvas_height: u32,
    _rx: u32,
    _ry: u32,
    _rw: u32,
    _rh: u32,
) -> Result<(), String> {
    Err("Invalid frame dimensions".into())
}

#[cfg(not(target_os = "windows"))]
pub fn set_position(_x: i32, _y: i32) {}
#[cfg(not(target_os = "windows"))]
pub fn set_alpha(_alpha: u8) {}
#[cfg(not(target_os = "windows"))]
pub fn set_visible(_visible: bool) {}
