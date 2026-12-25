#[cfg(target_os = "windows")]
pub mod windows;

#[cfg(not(target_os = "windows"))]
pub mod windows {
    // Stub so that non-Windows builds keep compiling; the reconstructed
    // Windows build is the primary target.
    pub fn cursor_position() -> crate::state::CursorPos {
        crate::state::CursorPos::default()
    }
}
