//! WASAPI loopback audio monitor for Party Time (DJ) mode.
//!
//! Captures the default render endpoint through WASAPI loopback, computes a
//! small feature set (energy bands, VU levels, beat / BPM) and pushes it to
//! the pet window as `dj-audio` events.

use std::sync::atomic::{AtomicBool, Ordering};
use std::thread;
use std::time::Duration;

use tauri::{AppHandle, Emitter, Manager};

use crate::diag;
use crate::state::{AppState, AudioStatus, EVENT_DJ_AUDIO};
use crate::util;

pub static AUDIO_AVAILABLE: AtomicBool = AtomicBool::new(false);

pub fn spawn_audio_monitor(app: AppHandle) {
    thread::Builder::new()
        .name("clack-dj-audio".into())
        .spawn(move || monitor_loop(app))
        .ok();
}

fn monitor_loop(app: AppHandle) {
    #[cfg(target_os = "windows")]
    {
        win::run(app);
    }
    #[cfg(not(target_os = "windows"))]
    {
        let _ = app;
        AUDIO_AVAILABLE.store(false, Ordering::SeqCst);
    }
}

pub fn emit_status(app: &AppHandle, status: AudioStatus) {
    let _ = app.emit(EVENT_DJ_AUDIO, &status);
    if let Some(state) = app.try_state::<AppState>() {
        if let Ok(mut rt) = state.runtime.lock() {
            rt.audio = status;
        }
    }
}

#[cfg(target_os = "windows")]
mod win {
    use super::*;

    use windows::Win32::Media::Audio::{
        eConsole, eRender, IAudioCaptureClient, IAudioClient, IMMDeviceEnumerator,
        MMDeviceEnumerator, AUDCLNT_SHAREMODE_SHARED, AUDCLNT_STREAMFLAGS_LOOPBACK, WAVEFORMATEX,
    };
    use windows::Win32::System::Com::{
        CoCreateInstance, CoInitializeEx, CoTaskMemFree, CLSCTX_ALL, COINIT_MULTITHREADED,
    };

    struct Capture {
        client: IAudioClient,
        capture: IAudioCaptureClient,
        channels: u16,
        sample_rate: u32,
        is_float: bool,
        bits: u16,
        endpoint_id: String,
    }

    impl Drop for Capture {
        fn drop(&mut self) {
            unsafe {
                let _ = self.client.Stop();
            }
        }
    }

    struct Analyzer {
        bass: f32,
        mid_lp: f32,
        mid: f32,
        high: f32,
        energy_smooth: f32,
        energy_avg: f32,
        vu_l: f32,
        vu_r: f32,
        last_beat_ms: u64,
        beat_interval_ms: f32,
        bpm: f32,
        beat: bool,
        playing: bool,
        last_activity_ms: u64,
    }

    impl Analyzer {
        fn new() -> Self {
            Self {
                bass: 0.0,
                mid_lp: 0.0,
                mid: 0.0,
                high: 0.0,
                energy_smooth: 0.0,
                energy_avg: 0.05,
                vu_l: 0.0,
                vu_r: 0.0,
                last_beat_ms: 0,
                beat_interval_ms: 500.0,
                bpm: 0.0,
                beat: false,
                playing: false,
                last_activity_ms: 0,
            }
        }

        fn feed(&mut self, samples: &[f32], channels: u16, sample_rate: u32) {
            let ch = channels.max(1) as usize;
            let frames = samples.len() / ch;
            if frames == 0 {
                self.beat = false;
                return;
            }
            let rate = sample_rate.max(1) as f32;
            let a_bass = 1.0 - (-2.0 * std::f32::consts::PI * 150.0 / rate).exp();
            let a_mid = 1.0 - (-2.0 * std::f32::consts::PI * 2000.0 / rate).exp();
            let mut sum_mono = 0.0f32;
            let mut sum_l = 0.0f32;
            let mut sum_r = 0.0f32;
            let mut sum_bass = 0.0f32;
            let mut sum_mid = 0.0f32;
            let mut sum_high = 0.0f32;
            for f in 0..frames {
                let l = samples[f * ch];
                let r = if ch > 1 { samples[f * ch + 1] } else { l };
                let mono = (l + r) * 0.5;
                sum_mono += mono * mono;
                sum_l += l * l;
                sum_r += r * r;
                self.bass += a_bass * (mono - self.bass);
                self.mid_lp += a_mid * (mono - self.mid_lp);
                let m = self.mid_lp - self.bass;
                let h = mono - self.mid_lp;
                sum_bass += self.bass * self.bass;
                sum_mid += m * m;
                sum_high += h * h;
            }
            let n = frames as f32;
            let rms = (sum_mono / n).sqrt();
            let energy = (rms * 3.2).clamp(0.0, 1.0);
            let bass = ((sum_bass / n).sqrt() * 3.4).clamp(0.0, 1.0);
            let mid = ((sum_mid / n).sqrt() * 5.5).clamp(0.0, 1.0);
            let high = ((sum_high / n).sqrt() * 8.0).clamp(0.0, 1.0);
            let vu_l = ((sum_l / n).sqrt() * 3.4).clamp(0.0, 1.0);
            let vu_r = ((sum_r / n).sqrt() * 3.4).clamp(0.0, 1.0);
            let smooth = |old: f32, new: f32| old + (new - old) * 0.35;
            self.energy_smooth = smooth(self.energy_smooth, energy);
            self.vu_l = smooth(self.vu_l, vu_l);
            self.vu_r = smooth(self.vu_r, vu_r);
            self.mid = smooth(self.mid, mid);
            self.high = smooth(self.high, high);
            self.energy_avg += (self.energy_smooth - self.energy_avg) * 0.002;
            let _ = bass;

            let now = util::now_ms();
            let active = self.energy_smooth > 0.035;
            if active {
                self.last_activity_ms = now;
            }
            self.playing = active || now.saturating_sub(self.last_activity_ms) < 1500;
            self.beat = false;
            if active
                && self.energy_smooth > self.energy_avg * 1.45 + 0.03
                && now.saturating_sub(self.last_beat_ms) > 180
            {
                self.beat = true;
                if self.last_beat_ms != 0 {
                    let interval = now.saturating_sub(self.last_beat_ms) as f32;
                    self.beat_interval_ms += (interval - self.beat_interval_ms) * 0.25;
                    let bpm = 60000.0 / self.beat_interval_ms.max(120.0);
                    self.bpm += (bpm - self.bpm) * 0.3;
                }
                self.last_beat_ms = now;
            }
        }

        fn status(&self) -> AudioStatus {
            AudioStatus {
                status: if self.playing {
                    "playing".into()
                } else {
                    "listening".into()
                },
                playing: self.playing,
                energy: self.energy_smooth as f64,
                bass: self.bass.clamp(0.0, 1.0) as f64,
                mid: self.mid as f64,
                high: self.high as f64,
                vu_left: self.vu_l as f64,
                vu_right: self.vu_r as f64,
                beat: self.beat,
                bpm: self.bpm as f64,
            }
        }
    }

    unsafe fn create_capture() -> Result<Capture, String> {
        let enumerator: IMMDeviceEnumerator =
            CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)
                .map_err(|err| format!("Initialize failed hr=0x{:08x}", err.code().0 as u32))?;
        let device = enumerator
            .GetDefaultAudioEndpoint(eRender, eConsole)
            .map_err(|err| format!("Initialize failed hr=0x{:08x}", err.code().0 as u32))?;
        let id_ptr = device
            .GetId()
            .map_err(|_| "Initialize failed hr=0x0".to_string())?;
        let endpoint_id = id_ptr.to_string().unwrap_or_default();
        let _ = CoTaskMemFree(Some(id_ptr.0 as *const core::ffi::c_void));
        let client: IAudioClient = device
            .Activate(CLSCTX_ALL, None)
            .map_err(|err| format!("Initialize failed hr=0x{:08x}", err.code().0 as u32))?;
        let mix_format = client
            .GetMixFormat()
            .map_err(|_| "Initialize failed hr=0x0".to_string())?;
        let fmt: WAVEFORMATEX = *mix_format;
        let channels = fmt.nChannels;
        let bits = fmt.wBitsPerSample;
        let sample_rate = fmt.nSamplesPerSec;
        let is_float = fmt.wFormatTag == 3 || (fmt.wFormatTag == 0xFFFE && bits == 32);
        client
            .Initialize(
                AUDCLNT_SHAREMODE_SHARED,
                AUDCLNT_STREAMFLAGS_LOOPBACK,
                0,
                0,
                mix_format,
                None,
            )
            .map_err(|err| format!("Initialize failed hr=0x{:08x}", err.code().0 as u32))?;
        let _ = CoTaskMemFree(Some(mix_format as *const core::ffi::c_void));
        let capture: IAudioCaptureClient = client
            .GetService()
            .map_err(|err| format!("Initialize failed hr=0x{:08x}", err.code().0 as u32))?;
        client
            .Start()
            .map_err(|err| format!("Start failed hr=0x{:08x}", err.code().0 as u32))?;
        let float = if is_float { "float" } else { "int" };
        diag!(
            "dj-audio-win: started ch={} bits={} float={}",
            channels,
            bits,
            float
        );
        Ok(Capture {
            client,
            capture,
            channels,
            sample_rate,
            is_float,
            bits,
            endpoint_id,
        })
    }

    #[derive(Clone, Copy, PartialEq)]
    enum EventMode {
        Idle,
        Listening,
    }

    pub fn run(app: AppHandle) {
        unsafe {
            let _ = CoInitializeEx(None, COINIT_MULTITHREADED);
        }
        let mut capture: Option<Capture> = None;
        let mut analyzer = Analyzer::new();
        let mut last_emit = 0u64;
        let mut last_endpoint_check = 0u64;
        let mut mode = EventMode::Idle;
        let mut announced_unsupported = false;

        loop {
            let work_mode = {
                let state = app.state::<AppState>();
                let rt = state.runtime.lock().unwrap();
                rt.stored.settings.work_mode.clone()
            };

            if work_mode != "dj" {
                if mode != EventMode::Idle {
                    mode = EventMode::Idle;
                    capture = None;
                    analyzer = Analyzer::new();
                    emit_status(&app, AudioStatus::default());
                }
                thread::sleep(Duration::from_millis(400));
                continue;
            }

            if mode == EventMode::Idle {
                mode = EventMode::Listening;
            }

            if capture.is_none() {
                match unsafe { create_capture() } {
                    Ok(cap) => {
                        AUDIO_AVAILABLE.store(true, Ordering::SeqCst);
                        capture = Some(cap);
                    }
                    Err(err) => {
                        if !announced_unsupported {
                            announced_unsupported = true;
                            diag!("dj-audio-win: {}", err);
                            emit_status(
                                &app,
                                AudioStatus {
                                    status: "unsupported".into(),
                                    ..Default::default()
                                },
                            );
                        }
                        thread::sleep(Duration::from_secs(2));
                        continue;
                    }
                }
            }

            let now = util::now_ms();
            if now.saturating_sub(last_endpoint_check) >= 1000 {
                last_endpoint_check = now;
                let current_id = unsafe {
                    CoCreateInstance::<_, IMMDeviceEnumerator>(
                        &MMDeviceEnumerator,
                        None,
                        CLSCTX_ALL,
                    )
                    .ok()
                    .and_then(|en| en.GetDefaultAudioEndpoint(eRender, eConsole).ok())
                    .and_then(|dev| dev.GetId().ok())
                    .map(|id| {
                        let s = id.to_string().unwrap_or_default();
                        let _ = CoTaskMemFree(Some(id.0 as *const core::ffi::c_void));
                        s
                    })
                };
                if let (Some(cap), Some(id)) = (capture.as_ref(), current_id) {
                    if !cap.endpoint_id.is_empty() && id != cap.endpoint_id {
                        diag!("dj-audio-win: default audio endpoint changed, reconnecting");
                        capture = None;
                        continue;
                    }
                }
            }

            let Some(cap) = capture.as_mut() else {
                continue;
            };
            let mut got_frames = 0usize;
            let mut failed = false;
            loop {
                let packet_frames = match unsafe { cap.capture.GetNextPacketSize() } {
                    Ok(frames) => frames,
                    Err(_) => {
                        failed = true;
                        break;
                    }
                };
                if packet_frames == 0 {
                    break;
                }
                let mut data: *mut u8 = std::ptr::null_mut();
                let mut frames: u32 = 0;
                let mut flags: u32 = 0;
                if unsafe {
                    cap.capture
                        .GetBuffer(&mut data, &mut frames, &mut flags, None, None)
                }
                .is_err()
                {
                    failed = true;
                    break;
                }
                if frames > 0 && !data.is_null() {
                    let bytes_per_sample = (cap.bits / 8) as usize;
                    let total = frames as usize * cap.channels as usize;
                    let mut samples = Vec::with_capacity(total);
                    if cap.is_float && bytes_per_sample == 4 {
                        let src = unsafe { std::slice::from_raw_parts(data as *const f32, total) };
                        samples.extend_from_slice(src);
                    } else if bytes_per_sample == 2 {
                        let src = unsafe { std::slice::from_raw_parts(data as *const i16, total) };
                        samples.extend(src.iter().map(|v| *v as f32 / 32768.0));
                    } else if bytes_per_sample == 4 {
                        let src = unsafe { std::slice::from_raw_parts(data as *const i32, total) };
                        samples.extend(src.iter().map(|v| *v as f32 / 2147483648.0));
                    }
                    analyzer.feed(&samples, cap.channels, cap.sample_rate);
                    got_frames += frames as usize;
                }
                let _ = unsafe { cap.capture.ReleaseBuffer(frames) };
            }
            if failed {
                diag!("dj-audio-win: device lost, reconnecting");
                capture = None;
                thread::sleep(Duration::from_millis(500));
                continue;
            }

            if got_frames == 0 {
                analyzer.beat = false;
            }
            if now.saturating_sub(last_emit) >= 33 {
                last_emit = now;
                emit_status(&app, analyzer.status());
            }
            thread::sleep(Duration::from_millis(10));
        }
    }
}
