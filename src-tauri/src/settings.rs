use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::PathBuf;

use crate::error::{AppError, AppResult};
use crate::util;

pub const SETTINGS_FILE_NAME: &str = "settings.json";
pub const SETTINGS_MAX_BYTES: u64 = 1024 * 1024;
pub const SETTINGS_TMP_PREFIX: &str = ".settings-";

/// All cat breed identifiers, mirroring the frontend list.
pub const BREEDS: [&str; 15] = [
    "black",
    "wangcai",
    "siamese",
    "tuxedo",
    "huangzongzi",
    "golden",
    "silver",
    "ragdoll",
    "lioncat",
    "calico",
    "lihua",
    "bengal",
    "amshort",
    "bluewhite",
    "blue",
];

pub const MAX_CAT_NAME_CHARS: usize = 16;

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct FullscreenTarget {
    pub id: String,
    pub name: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub dir: Option<String>,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase", default)]
pub struct Settings {
    pub language: String,
    pub keyboard_layout: String,
    pub work_mode: String,
    pub gamepad_style: String,
    pub christmas_accessory: String,
    pub christmas_test_mode: bool,
    pub breed: String,
    pub breed_names: HashMap<String, String>,
    pub favorite_breeds: Vec<String>,
    pub handover_animation: bool,
    pub duel_voice: bool,
    pub auto_swap: bool,
    pub auto_swap_minutes: u32,
    pub auto_swap_times: Vec<String>,
    pub auto_swap_favorites_only: bool,
    pub keyboard_sound: bool,
    pub mouse_sound: bool,
    pub keyboard_tone: String,
    pub mouse_tone: String,
    pub keyboard_volume: u32,
    pub mouse_volume: u32,
    pub scale: f64,
    pub mirror_mode: bool,
    pub show_key_labels: bool,
    pub show_numpad: bool,
    pub show_key_bubbles: bool,
    pub privacy_mode: bool,
    pub paused: bool,
    pub click_through: bool,
    pub hover_fade: bool,
    pub hover_opacity: u32,
    pub stream_background: String,
    pub always_on_top: bool,
    pub show_on_all_spaces: bool,
    pub reduced_motion: bool,
    pub hide_in_fullscreen: bool,
    pub fullscreen_targets: Vec<FullscreenTarget>,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            language: "auto".into(),
            keyboard_layout: "auto".into(),
            work_mode: "desk".into(),
            gamepad_style: "xbox".into(),
            christmas_accessory: "hat".into(),
            christmas_test_mode: false,
            breed: "black".into(),
            breed_names: HashMap::new(),
            favorite_breeds: Vec::new(),
            handover_animation: true,
            duel_voice: true,
            auto_swap: false,
            auto_swap_minutes: 30,
            auto_swap_times: Vec::new(),
            auto_swap_favorites_only: false,
            keyboard_sound: false,
            mouse_sound: false,
            keyboard_tone: "mx-blue".into(),
            mouse_tone: "crisp".into(),
            keyboard_volume: 100,
            mouse_volume: 100,
            scale: 1.0,
            mirror_mode: false,
            show_key_labels: true,
            show_numpad: false,
            show_key_bubbles: true,
            privacy_mode: false,
            paused: false,
            click_through: false,
            hover_fade: false,
            hover_opacity: 35,
            stream_background: "transparent".into(),
            always_on_top: true,
            show_on_all_spaces: true,
            reduced_motion: false,
            hide_in_fullscreen: true,
            fullscreen_targets: Vec::new(),
        }
    }
}

/// Partial settings update coming from the frontend (`update_settings`).
/// Every field is optional; only present fields are applied.
#[derive(Serialize, Deserialize, Clone, Debug, Default)]
#[serde(rename_all = "camelCase", default)]
pub struct SettingsPatch {
    pub language: Option<String>,
    pub keyboard_layout: Option<String>,
    pub work_mode: Option<String>,
    pub gamepad_style: Option<String>,
    pub christmas_accessory: Option<String>,
    pub christmas_test_mode: Option<bool>,
    pub breed: Option<String>,
    pub breed_names: Option<HashMap<String, String>>,
    pub favorite_breeds: Option<Vec<String>>,
    pub handover_animation: Option<bool>,
    pub duel_voice: Option<bool>,
    pub auto_swap: Option<bool>,
    pub auto_swap_minutes: Option<u32>,
    pub auto_swap_times: Option<Vec<String>>,
    pub auto_swap_favorites_only: Option<bool>,
    pub keyboard_sound: Option<bool>,
    pub mouse_sound: Option<bool>,
    pub keyboard_tone: Option<String>,
    pub mouse_tone: Option<String>,
    pub keyboard_volume: Option<u32>,
    pub mouse_volume: Option<u32>,
    pub scale: Option<f64>,
    pub mirror_mode: Option<bool>,
    pub show_key_labels: Option<bool>,
    pub show_numpad: Option<bool>,
    pub show_key_bubbles: Option<bool>,
    pub privacy_mode: Option<bool>,
    pub paused: Option<bool>,
    pub click_through: Option<bool>,
    pub hover_fade: Option<bool>,
    pub hover_opacity: Option<u32>,
    pub stream_background: Option<String>,
    pub always_on_top: Option<bool>,
    pub show_on_all_spaces: Option<bool>,
    pub reduced_motion: Option<bool>,
    pub hide_in_fullscreen: Option<bool>,
    pub fullscreen_targets: Option<Vec<FullscreenTarget>>,
}

#[derive(Serialize, Deserialize, Clone, Copy, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct SavedPosition {
    pub x: i32,
    pub y: i32,
}

/// On-disk `settings.json` shape: settings plus remembered window positions.
#[derive(Serialize, Deserialize, Clone, Debug, Default)]
#[serde(rename_all = "camelCase", default)]
pub struct StoredState {
    pub settings: Settings,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub position: Option<SavedPosition>,
    pub positions: HashMap<String, SavedPosition>,
}

pub fn settings_path() -> Option<PathBuf> {
    util::config_dir().map(|dir| dir.join(SETTINGS_FILE_NAME))
}

/// Load stored state from disk. Missing files yield defaults.
pub fn load_state() -> AppResult<StoredState> {
    let Some(path) = settings_path() else {
        return Ok(StoredState::default());
    };
    let meta = match std::fs::metadata(&path) {
        Ok(meta) => meta,
        Err(err) if err.kind() == std::io::ErrorKind::NotFound => return Ok(StoredState::default()),
        Err(err) => return Err(AppError(format!("Cannot read settings: {err}"))),
    };
    if meta.len() > SETTINGS_MAX_BYTES {
        return Err(AppError("Settings file is too large".into()));
    }
    let text = std::fs::read_to_string(&path)
        .map_err(|err| AppError(format!("Cannot read settings: {err}")))?;
    let mut state: StoredState = serde_json::from_str(&text)
        .map_err(|_| AppError("Settings file is not valid JSON".into()))?;
    normalize_settings(&mut state.settings);
    Ok(state)
}

/// Persist state atomically via a temporary file in the same directory.
pub fn save_state(state: &StoredState) -> AppResult<()> {
    let Some(dir) = util::config_dir() else {
        return Err(AppError("Settings folder is unavailable".into()));
    };
    if !dir.exists() {
        std::fs::create_dir_all(&dir)
            .map_err(|err| AppError(format!("Cannot create settings folder: {err}")))?;
    }
    let json = serde_json::to_string_pretty(state)
        .map_err(|err| AppError(format!("Cannot save settings: {err}")))?;
    let tmp = dir.join(format!("{SETTINGS_TMP_PREFIX}{}", util::now_ms()));
    std::fs::write(&tmp, json.as_bytes())
        .map_err(|err| AppError(format!("Cannot save settings: {err}")))?;
    std::fs::rename(&tmp, dir.join(SETTINGS_FILE_NAME))
        .map_err(|err| AppError(format!("Cannot save settings: {err}")))
}

fn normalize_settings(settings: &mut Settings) {
    if !settings.scale.is_finite() {
        settings.scale = 1.0;
    }
    settings.scale = settings.scale.clamp(0.4, 1.4);
    settings.keyboard_volume = settings.keyboard_volume.min(100);
    settings.mouse_volume = settings.mouse_volume.min(100);
    settings.hover_opacity = settings.hover_opacity.clamp(1, 90);
    if settings.auto_swap_minutes == 0 {
        settings.auto_swap_minutes = 30;
    }
    if !BREEDS.contains(&settings.breed.as_str()) {
        settings.breed = "black".into();
    }
}

/// Validate a single custom cat name for the given breed id.
/// Mirrors the frontend `cat-name-*` error codes.
pub fn validate_cat_name(
    breed: &str,
    value: &str,
    names: &HashMap<String, String>,
) -> Result<String, String> {
    if !BREEDS.contains(&breed) {
        return Err("cat-name-unknown".into());
    }
    if value
        .chars()
        .any(|c| c.is_control() || c == '\u{2028}' || c == '\u{2029}')
    {
        return Err("cat-name-invalid".into());
    }
    let trimmed = value.trim();
    if trimmed.is_empty() {
        return Err("cat-name-empty".into());
    }
    if trimmed.chars().count() > MAX_CAT_NAME_CHARS {
        return Err("cat-name-long".into());
    }
    let lower = trimmed.to_lowercase();
    for other in BREEDS {
        if other == breed {
            continue;
        }
        if let Some(existing) = names.get(other) {
            if existing.trim().to_lowercase() == lower {
                return Err("cat-name-duplicate".into());
            }
        }
    }
    Ok(trimmed.to_string())
}

/// Apply a patch onto settings in place. Returns the new settings snapshot on success.
pub fn apply_patch(settings: &mut Settings, patch: SettingsPatch) -> AppResult<Settings> {
    if let Some(scale) = patch.scale {
        if !scale.is_finite() {
            return Err(AppError("Scale must be a finite number".into()));
        }
        settings.scale = scale.clamp(0.4, 1.4);
    }

    if let Some(patch_names) = patch.breed_names.clone() {
        let mut merged = settings.breed_names.clone();
        for (breed, value) in &patch_names {
            if !BREEDS.contains(&breed.as_str()) {
                return Err(AppError("cat-name-unknown".into()));
            }
            if value.is_empty() {
                merged.remove(breed);
                continue;
            }
            let cleaned = validate_cat_name(breed, value, &merged).map_err(AppError::new)?;
            merged.insert(breed.clone(), cleaned);
        }
        settings.breed_names = merged;
    }

    macro_rules! apply {
        ($field:ident) => {
            if let Some(value) = patch.$field {
                settings.$field = value;
            }
        };
    }
    apply!(language);
    apply!(keyboard_layout);
    if let Some(mode) = patch.work_mode {
        if ["desk", "dj", "game"].contains(&mode.as_str()) {
            settings.work_mode = mode;
        }
    }
    if let Some(style) = patch.gamepad_style {
        if ["xbox", "ps5", "hitbox"].contains(&style.as_str()) {
            settings.gamepad_style = style;
        }
    }
    if let Some(accessory) = patch.christmas_accessory {
        if ["hat", "antlers"].contains(&accessory.as_str()) {
            settings.christmas_accessory = accessory;
        }
    }
    apply!(christmas_test_mode);
    if let Some(breed) = patch.breed {
        if BREEDS.contains(&breed.as_str()) {
            settings.breed = breed;
        }
    }
    if let Some(favorites) = patch.favorite_breeds {
        settings.favorite_breeds = favorites
            .into_iter()
            .filter(|b| BREEDS.contains(&b.as_str()))
            .collect();
    }
    apply!(handover_animation);
    apply!(duel_voice);
    apply!(auto_swap);
    if let Some(minutes) = patch.auto_swap_minutes {
        settings.auto_swap_minutes = minutes.clamp(1, 24 * 60);
    }
    apply!(auto_swap_times);
    apply!(auto_swap_favorites_only);
    apply!(keyboard_sound);
    apply!(mouse_sound);
    if let Some(tone) = patch.keyboard_tone {
        if ["mx-clear", "mx-blue", "mahjong"].contains(&tone.as_str()) {
            settings.keyboard_tone = tone;
        }
    }
    if let Some(tone) = patch.mouse_tone {
        if ["crisp", "g502"].contains(&tone.as_str()) {
            settings.mouse_tone = tone;
        }
    }
    if let Some(volume) = patch.keyboard_volume {
        settings.keyboard_volume = volume.min(100);
    }
    if let Some(volume) = patch.mouse_volume {
        settings.mouse_volume = volume.min(100);
    }
    apply!(mirror_mode);
    apply!(show_key_labels);
    apply!(show_numpad);
    apply!(show_key_bubbles);
    apply!(privacy_mode);
    apply!(paused);
    apply!(click_through);
    apply!(hover_fade);
    if let Some(opacity) = patch.hover_opacity {
        settings.hover_opacity = opacity.clamp(1, 90);
    }
    if let Some(background) = patch.stream_background {
        if ["transparent", "green"].contains(&background.as_str()) {
            settings.stream_background = background;
        }
    }
    apply!(always_on_top);
    apply!(show_on_all_spaces);
    apply!(reduced_motion);
    apply!(hide_in_fullscreen);
    apply!(fullscreen_targets);

    Ok(settings.clone())
}
