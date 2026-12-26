use std::collections::VecDeque;
use std::sync::Mutex;
use std::time::Instant;

use serde::{Deserialize, Serialize};

use crate::settings::StoredState;

pub const EVENT_PET_INPUT: &str = "pet-input";
pub const EVENT_PET_SETTINGS: &str = "pet-settings";
pub const EVENT_PET_ACTION: &str = "pet-action";
pub const EVENT_PANEL_STATUS: &str = "panel-status";
pub const EVENT_DPI_CHANGED: &str = "pet-dpi-changed";
pub const EVENT_DJ_AUDIO: &str = "dj-audio";
pub const EVENT_GAMEPAD_FRAME: &str = "gamepad-frame";
pub const EVENT_SETTINGS_NAVIGATE: &str = "settings-navigate";
pub const EVENT_UPDATE_PROGRESS: &str = "update-progress";

pub const MAX_PULSES: usize = 48;

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct HitRegion {
    pub x: f64,
    pub y: f64,
    pub width: f64,
    pub height: f64,
    pub kind: String,
}

#[derive(Serialize, Deserialize, Clone, Copy, Debug, Default, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct CursorPos {
    pub x: f64,
    pub y: f64,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct Pulse {
    pub id: u64,
    pub code: String,
    pub at_ms: u64,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct Permissions {
    pub supported: bool,
    pub listener_running: bool,
    pub input_monitoring: bool,
    pub accessibility: bool,
    pub message: String,
}

impl Default for Permissions {
    fn default() -> Self {
        Self {
            supported: true,
            listener_running: false,
            input_monitoring: !cfg!(target_os = "macos"),
            accessibility: !cfg!(target_os = "macos"),
            message: String::new(),
        }
    }
}

/// The frame pushed to the pet window through the `pet-input` event and
/// returned inside `get_state`.
#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct InputFrame {
    pub seq: u64,
    pub keys: Vec<String>,
    pub buttons: Vec<String>,
    pub pulses: Vec<Pulse>,
    pub cursor: CursorPos,
    pub mouse_delta: CursorPos,
    pub privacy: bool,
    pub system_privacy: bool,
    pub paused: bool,
    pub caps_lock: bool,
    pub input_layout: String,
    pub typing_active: bool,
    pub permissions: Permissions,
    pub at_ms: u64,
}

impl Default for InputFrame {
    fn default() -> Self {
        Self {
            seq: 0,
            keys: Vec::new(),
            buttons: Vec::new(),
            pulses: Vec::new(),
            cursor: CursorPos {
                x: -10000.0,
                y: -10000.0,
            },
            mouse_delta: CursorPos::default(),
            privacy: false,
            system_privacy: false,
            paused: false,
            caps_lock: false,
            input_layout: "us".into(),
            typing_active: false,
            permissions: Permissions::default(),
            at_ms: 0,
        }
    }
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct GamepadFrame {
    pub connected: bool,
    pub lx: f64,
    pub ly: f64,
    pub rx: f64,
    pub ry: f64,
    pub lt: f64,
    pub rt: f64,
    pub a: bool,
    pub b: bool,
    pub x: bool,
    pub y: bool,
    pub lb: bool,
    pub rb: bool,
    pub ls: bool,
    pub rs: bool,
    pub up: bool,
    pub down: bool,
    pub left: bool,
    pub right: bool,
    pub view: bool,
    pub share: bool,
    pub guide: bool,
    pub menu: bool,
    pub touch_active: bool,
    pub touch_x: f64,
    pub touch_y: f64,
    pub seq: u64,
}

impl Default for GamepadFrame {
    fn default() -> Self {
        Self {
            connected: false,
            lx: 0.0,
            ly: 0.0,
            rx: 0.0,
            ry: 0.0,
            lt: 0.0,
            rt: 0.0,
            a: false,
            b: false,
            x: false,
            y: false,
            lb: false,
            rb: false,
            ls: false,
            rs: false,
            up: false,
            down: false,
            left: false,
            right: false,
            view: false,
            share: false,
            guide: false,
            menu: false,
            touch_active: false,
            touch_x: 0.0,
            touch_y: 0.0,
            seq: 0,
        }
    }
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct AudioStatus {
    pub status: String,
    pub playing: bool,
    pub energy: f64,
    pub bass: f64,
    pub mid: f64,
    pub high: f64,
    pub vu_left: f64,
    pub vu_right: f64,
    pub beat: bool,
    pub bpm: f64,
}

impl Default for AudioStatus {
    fn default() -> Self {
        Self {
            status: "idle".into(),
            playing: false,
            energy: 0.0,
            bass: 0.0,
            mid: 0.0,
            high: 0.0,
            vu_left: 0.0,
            vu_right: 0.0,
            beat: false,
            bpm: 0.0,
        }
    }
}

#[derive(Serialize, Deserialize, Clone, Debug, Default)]
#[serde(rename_all = "camelCase")]
pub struct UpdateCheckResult {
    pub available: bool,
    pub current: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub version: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub notes: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub size: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub file: Option<String>,
}

#[derive(Default)]
pub struct UpdateState {
    pub last_check: Option<UpdateCheckResult>,
}

/// The input pipeline state shared between the listener thread and the UI thread.
#[derive(Default)]
pub struct InputState {
    pub seq: u64,
    pub keys: Vec<String>,
    pub buttons: Vec<String>,
    pub pulses: VecDeque<Pulse>,
    pub next_pulse_id: u64,
    pub cursor: CursorPos,
    pub mouse_delta: CursorPos,
    pub caps_lock: bool,
    pub input_layout: String,
    pub typing_active: bool,
    pub last_input_at: u64,
    pub system_privacy: bool,
}

impl InputState {
    pub fn push_pulse(&mut self, code: &str, at_ms: u64) {
        self.next_pulse_id += 1;
        self.pulses.push_back(Pulse {
            id: self.next_pulse_id,
            code: code.to_string(),
            at_ms,
        });
        while self.pulses.len() > MAX_PULSES {
            self.pulses.pop_front();
        }
        self.last_input_at = at_ms;
    }
}

pub struct Runtime {
    pub stored: StoredState,
    pub hidden: bool,
    pub exposed: bool,
    pub hit_regions: Vec<HitRegion>,
    pub hit_regions_3d: Vec<HitRegion>,
    pub scale_factor: f64,
    pub win7_layered: bool,
    pub dev_gamepad_sim: bool,
    pub platform: String,
    pub last_heartbeat: Instant,
    pub crash_count: u32,
    pub update: UpdateState,
    pub input: InputState,
    pub gamepad: GamepadFrame,
    pub audio: AudioStatus,
    pub permissions: Permissions,
}

impl Default for Runtime {
    fn default() -> Self {
        Self {
            stored: StoredState::default(),
            hidden: false,
            exposed: true,
            hit_regions: Vec::new(),
            hit_regions_3d: Vec::new(),
            scale_factor: 1.0,
            win7_layered: false,
            dev_gamepad_sim: false,
            platform: if cfg!(target_os = "windows") {
                "windows"
            } else {
                "macos"
            }
            .into(),
            last_heartbeat: Instant::now(),
            crash_count: 0,
            update: UpdateState::default(),
            input: InputState::default(),
            gamepad: GamepadFrame::default(),
            audio: AudioStatus::default(),
            permissions: Permissions::default(),
        }
    }
}

impl Runtime {
    pub fn input_frame(&self) -> InputFrame {
        InputFrame {
            seq: self.input.seq,
            keys: self.input.keys.clone(),
            buttons: self.input.buttons.clone(),
            pulses: self.input.pulses.iter().cloned().collect(),
            cursor: self.input.cursor,
            mouse_delta: self.input.mouse_delta,
            privacy: self.stored.settings.privacy_mode,
            system_privacy: self.input.system_privacy,
            paused: self.stored.settings.paused,
            caps_lock: self.input.caps_lock,
            input_layout: self.input.input_layout.clone(),
            typing_active: self.input.typing_active,
            permissions: self.permissions.clone(),
            at_ms: crate::util::now_ms(),
        }
    }
}

#[derive(Default)]
pub struct AppState {
    pub runtime: Mutex<Runtime>,
}
