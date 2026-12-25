import {
  S as _0x9e5ace,
  D as _0x116107,
  a as _0x52d28d,
  l as _0x599c66,
  p as _0x4472d8,
  t as _0x49a99d,
  _ as _0x521cc7,
  f as _0x317bb2,
  s as _0x5bb6cf,
  r as _0x16e889,
} from "./c-DwdWpPjb.js";
import {
  d as _0x186f90,
  D as _0x3f00bb,
  s as _0x23a11f,
  b as _0x1ba894,
  h as _0xc1eeb1,
  a as _0x3ca729,
  c as _0x53f3ee,
  R as _0x59814c,
  e as _0x1f0209,
  f as _0xfb1a93,
  r as _0x2eafc2,
  g as _0x10132b,
  k as _0x1e094a,
  i as _0x3dfe05,
  j as _0x2acfc4,
  l as _0x40e41a,
  C as _0x45123c,
  K as _0x5ad7c4,
  m as _0x2e7599,
  N as _0x503fc5,
  n as _0x1ee48f,
  o as _0x43de5e,
  p as _0x56aaea,
  q as _0x293dea,
  t as _0x351a94,
  u as _0x5b3e6c,
  v as _0x45dc61,
  w as _0x28b794,
  x as _0x91b412,
  B as _0x26ddf2,
  y as _0x5613c1,
  z as _0x22cd05,
  A as _0x317b72,
  E as _0x18e22c,
  F as _0x128c08,
  G as _0x2c614e,
  H as _0x5764f5,
  I as _0xb5ab27,
  J as _0x5b4ee0,
  L as _0x6a944e,
  M as _0x21912a,
  O as _0x43638a,
  S as _0x22fa31,
  P as _0x351b88,
  Q as _0x51dc65,
  T as _0x9c2f0e,
  U as _0x2bb543,
  V as _0x18f28a,
  W as _0x209f67,
  X as _0x44a06c,
  Y as _0x53f95,
  Z as _0x19e9cc,
  _ as _0x114540,
  $ as _0x9b587a,
  a0 as _0x43dad6,
  a1 as _0xde4946,
  a2 as _0x5bf15a,
  a3 as _0x164333,
  a4 as _0x27e6f6,
  a5 as _0x5cc668,
  a6 as _0xf898d4,
  a7 as _0x23cd82,
  a8 as _0x811252,
  a9 as _0x3020f6,
  aa as _0x3376d3,
  ab as _0x1e0df0,
  ac as _0x2267fe,
  ad as _0x1b6679,
  ae as _0x3eba55,
  af as _0x1ec73b,
  ag as _0x5d7cb4,
  ah as _0x5e3353,
  ai as _0x41b869,
  aj as _0x3b64a6,
  ak as _0x408032,
  al as _0x50ede7,
  am as _0xd38a3a,
  an as _0x2605e1,
  ao as _0x46be30,
  ap as _0xb7f8f1,
  aq as _0x62c06b,
  ar as _0x805041,
  as as _0x15f3ed,
  at as _0x290497,
  au as _0x4376af,
  av as _0xec7136,
  aw as _0x5c09e6,
  ax as _0x362e6a,
  ay as _0x4751cb,
  az as _0x14a0ee,
  aA as _0x1067c6,
  aB as _0x5c4549,
} from "./c-NnxDdNV-.js";
const pi = ["#8cd4ff", "#b7a0ff", "#f7c2d0", "#f7ceb2", "#78c8ff", "#a892ff", "#f08ec0", "#ffad73"];
const es = ["#f5c7b8", "#f7dcd4", "#edf0f7", "#ffba80", "#88a6ff", "#c68eff", "#e68fd8", "#ffb078"];
const is = ["♪", "♫", "✦"];
const ss = ["#9b82ff", "#f08ec0", "#78c8ff", "#ffbe6b", "#6df0c2"];
const os = {
  status: "idle",
  playing: false,
  energy: 0,
  bass: 0,
  mid: 0,
  high: 0,
  vuLeft: 0,
  vuRight: 0,
  beat: false,
  bpm: 0,
};
function ft(_0x11f095, _0x1c4f67, _0x367415) {
  return _0x11f095 + (_0x1c4f67 - _0x11f095) * _0x367415;
}
function Pt(_0x5bb7b1, _0x38fa96, _0x3ee86e) {
  return Math.max(_0x38fa96, Math.min(_0x3ee86e, _0x5bb7b1));
}
function as(_0x255b7c) {
  const _0x493a02 = _0x255b7c >= 8;
  const _0x4ec0a6 = _0x493a02 ? _0x255b7c - 8 : _0x255b7c;
  const _0x285867 = Math.floor(_0x4ec0a6 / 4);
  const _0x1436cd = _0x4ec0a6 % 4;
  return [
    _0x493a02 ? 0.35 + _0x1436cd * 0.104 + 0.044 : -0.76 + _0x1436cd * 0.104 + 0.044,
    _0x285867 === 0 ? 0.118 : 0.218,
  ];
}
class ra {
  constructor() {
    const _0x3c0b39 = {
      ...os,
    };
    this.audio = _0x3c0b39;
    this.routine = "idle";
    this.beatCount = 0;
    this.beatPulse = 0;
    this.leftAngle = -0.6;
    this.rightAngle = 0.8;
    this.crossfader = 0;
    this.ch1Fader = 0.58;
    this.ch2Fader = 0.58;
    this.vuLeft = 0;
    this.vuRight = 0;
    this.energy = 0;
    this.bass = 0;
    this.phase = 0;
    this.blinkTimer = 3.8;
    this.blinkTime = 0;
    this.activeLeftPad = 1;
    this.activeRightPad = 9;
    this.leftTapLift = 0;
    this.rightTapLift = 0;
    this.litPads = new Set();
    this.notes = [];
    this.noteCooldown = 0;
    this.bow = 0;
    this.trunkX = 0;
    this.trunkY = 0;
    this.headLeanX = 0;
    this.headLeanY = 0;
    this.turn = 0;
    this.headYaw = 0;
    this.headPitch = 0;
    this.gazeX = 0;
    this.gazeY = 0;
    this.leftPaw = {
      ..._0x186f90(-0.46, 0.16, _0x3f00bb.h + 4),
      vx: 0,
      vy: 0,
    };
    this.rightPaw = {
      ..._0x186f90(0.46, 0.16, _0x3f00bb.h + 4),
      vx: 0,
      vy: 0,
    };
    this.state = {
      leftAngle: -0.6,
      rightAngle: 0.8,
      crossfader: 0,
      ch1Fader: 0.58,
      ch2Fader: 0.58,
      vuLeft: 0,
      vuRight: 0,
      energy: 0,
      bass: 0,
      beatPulse: 0,
      bpm: 0,
      phase: 0,
      litPads: this.litPads,
      bow: 0,
      notes: [],
    };
  }
  receiveAudio(_0x2d4bab) {
    this.audio = _0x2d4bab;
    if (_0x2d4bab.beat && _0x2d4bab.playing) {
      this.onBeat();
    }
  }
  audioStatus() {
    return this.audio.status;
  }
  isPlaying() {
    return this.audio.playing;
  }
  reset() {
    const _0x343f1c = {
      ...os,
    };
    this.audio = _0x343f1c;
    this.routine = "idle";
    this.beatPulse = 0;
    this.litPads.clear();
    this.notes = [];
  }
  onBeat() {
    this.beatCount++;
    this.beatPulse = 1;
    this.activeLeftPad = (this.beatCount * 3 + Math.floor(this.audio.mid * 7)) % 8;
    this.activeRightPad = 8 + ((this.beatCount * 5 + Math.floor(this.audio.high * 7)) % 8);
    this.leftTapLift = 1;
    this.rightTapLift = 1;
    if (this.routine === "idle" || this.beatCount % 4 === 0) {
      const _0x5de1d7 = Math.floor(this.beatCount / 4);
      const _0x31a490 = [
        "dual-pads",
        "pads-crossfader",
        "fader-fx",
        "scratch-left",
        "dual-pads",
        "eq-bow",
        "play-cue-fader",
        "scratch-right",
      ];
      const _0x4e3df6 = [
        "pads-crossfader",
        "dual-pads",
        "fader-fx",
        "eq-bow",
        "play-cue-fader",
        "scratch-left",
        "pads-crossfader",
        "scratch-right",
      ];
      const _0x31763e = this.audio.energy > 0.62 ? _0x31a490 : _0x4e3df6;
      this.routine = _0x31763e[_0x5de1d7 % _0x31763e.length];
    }
    if (this.audio.energy > 0.25 && this.noteCooldown <= 0 && this.notes.length < 4) {
      const _0x3549fd = this.beatCount % 2 === 0;
      const _0xd44ae7 = is[this.beatCount % is.length];
      const _0x36c92d = ss[this.beatCount % ss.length];
      this.notes.push({
        x: _0x3549fd ? 316 + (this.beatCount % 3) * 14 : 114 + (this.beatCount % 3) * 12,
        y: 112 + (this.beatCount % 2) * 12,
        vx: (_0x3549fd ? 1 : -1) * (8 + (this.beatCount % 3) * 4),
        vy: -28 - this.audio.energy * 18,
        age: 0,
        life: 1.15,
        text: _0xd44ae7,
        color: _0x36c92d,
      });
      this.noteCooldown = 0.42;
    }
  }
  applyToPose(_0x476aac, _0x2f8516, _0x5663a9, _0x34e3d1) {
    const _0x2559e5 = Pt(_0x2f8516, 0.001, 0.05);
    const _0x2fa6f4 = !_0x5663a9 && this.audio.playing;
    const _0x822235 = _0x34e3d1 ? 0.35 : 1;
    const _0x1761a1 = _0x2fa6f4 ? this.audio.energy : 0;
    const _0x7d28fa = _0x2fa6f4 ? this.audio.bass : 0;
    this.energy = ft(this.energy, _0x1761a1, Pt(_0x2559e5 * 12, 0, 1));
    this.bass = ft(this.bass, _0x7d28fa, Pt(_0x2559e5 * 20, 0, 1));
    this.vuLeft = ft(this.vuLeft, _0x2fa6f4 ? this.audio.vuLeft : 0, Pt(_0x2559e5 * 14, 0, 1));
    this.vuRight = ft(this.vuRight, _0x2fa6f4 ? this.audio.vuRight : 0, Pt(_0x2559e5 * 14, 0, 1));
    this.beatPulse = Math.max(0, this.beatPulse - _0x2559e5 * 5.2);
    this.leftTapLift = Math.max(0, this.leftTapLift - _0x2559e5 * 8.5);
    this.rightTapLift = Math.max(0, this.rightTapLift - _0x2559e5 * 8.5);
    this.noteCooldown = Math.max(0, this.noteCooldown - _0x2559e5);
    this.blinkTimer -= _0x2559e5;
    if (this.blinkTimer <= 0) {
      this.blinkTime += _0x2559e5;
      if (this.blinkTime >= 0.14) {
        this.blinkTime = 0;
        this.blinkTimer = 3.2 + ((this.beatCount * 7) % 5) * 0.45;
      }
    }
    const _0x177994 = this.blinkTimer <= 0 ? Math.sin((this.blinkTime / 0.14) * Math.PI) : 0;
    if (_0x2fa6f4) {
      if (this.routine === "idle") {
        this.routine = "dual-pads";
      }
    } else {
      this.routine = "idle";
    }
    const _0x4f0cb0 = this.audio.bpm > 0 ? this.audio.bpm / 60 : 2;
    this.phase += _0x2559e5 * (_0x2fa6f4 ? _0x4f0cb0 * 1.4 : 0.25);
    if (_0x2fa6f4) {
      const _0x21d956 = (1.6 + this.energy * 2.8) * _0x2559e5 * _0x822235;
      const _0xd9daf1 = this.routine === "scratch-left" ? Math.sin(this.phase * 5.2) * 0.18 * _0x822235 : 0;
      const _0x35f921 = this.routine === "scratch-right" ? Math.cos(this.phase * 5.2) * 0.18 * _0x822235 : 0;
      this.leftAngle += _0x21d956 + _0xd9daf1;
      this.rightAngle -= _0x21d956 * 0.92 + _0x35f921;
    }
    const _0x460242 = _0x2fa6f4
      ? this.routine === "pads-crossfader" || this.routine === "dual-pads"
        ? Math.sin(this.phase * 1.1) * 0.72
        : this.routine === "scratch-left"
          ? -0.35
          : this.routine === "scratch-right"
            ? 0.35
            : Math.sin(this.phase * 0.5) * 0.22
      : 0;
    const _0x42f18c = _0x2fa6f4 ? 0.58 + this.audio.bass * 0.36 : 0.52;
    const _0x82367d = _0x2fa6f4 ? 0.58 + this.audio.mid * 0.36 : 0.52;
    this.crossfader = ft(this.crossfader, _0x460242, Pt(_0x2559e5 * 7, 0, 1));
    this.ch1Fader = ft(this.ch1Fader, _0x42f18c, Pt(_0x2559e5 * 8, 0, 1));
    this.ch2Fader = ft(this.ch2Fader, _0x82367d, Pt(_0x2559e5 * 8, 0, 1));
    this.litPads.clear();
    if (_0x2fa6f4) {
      this.litPads.add(this.activeLeftPad);
      this.litPads.add(this.activeRightPad);
      const _0x4e35e8 = Math.floor(this.energy * 6);
      const _0x3ac43a = Math.floor(this.phase * 2) % 8;
      for (let _0x5d68ad = 0; _0x5d68ad < _0x4e35e8; _0x5d68ad++) {
        this.litPads.add((_0x3ac43a + _0x5d68ad * 2) % 8);
        this.litPads.add(8 + ((7 - _0x3ac43a + _0x5d68ad * 2) % 8));
      }
      if (this.energy > 0.72 && this.beatPulse > 0.45) {
        for (let _0x882c9b = 0; _0x882c9b < 16; _0x882c9b++) {
          this.litPads.add(_0x882c9b);
        }
      }
    }
    let _0x39d227 = [-0.46, 0.16, 4];
    let _0x1b7121 = [0.46, 0.16, 4];
    this.pawGlowL = undefined;
    this.pawGlowR = undefined;
    if (_0x2fa6f4) {
      const _0x2221e4 = Math.sin(this.leftTapLift * Math.PI) * 10 * _0x822235;
      const _0x3dbd51 = Math.sin(this.rightTapLift * Math.PI) * 10 * _0x822235;
      const [_0x382707, _0x354d22] = as(this.activeLeftPad);
      const [_0x14a533, _0x521a86] = as(this.activeRightPad);
      switch (this.routine) {
        case "dual-pads":
          _0x39d227 = [_0x382707, _0x354d22, 3 + _0x2221e4];
          _0x1b7121 = [_0x14a533, _0x521a86, 3 + _0x3dbd51];
          this.pawGlowL = pi[this.activeLeftPad];
          this.pawGlowR = es[this.activeRightPad - 8];
          break;
        case "pads-crossfader":
          _0x39d227 = [_0x382707, _0x354d22, 3 + _0x2221e4];
          _0x1b7121 = [this.crossfader * 0.105, 0.12, 5];
          this.pawGlowL = pi[this.activeLeftPad];
          break;
        case "fader-fx":
          _0x39d227 = [-0.15, 0.24 + this.ch1Fader * 0.18, 5];
          _0x1b7121 = [0.02, 0.52 + (this.beatCount % 3) * 0.08, 3 + _0x3dbd51 * 0.6];
          this.pawGlowR = "#6df0c2";
          break;
        case "eq-bow":
          _0x39d227 = [-0.17, 0.56 + (this.beatCount % 2) * 0.12, 6];
          _0x1b7121 = [0.17, 0.64 + ((this.beatCount + 1) % 2) * 0.12, 6];
          this.pawGlowL = "#7f98ff";
          this.pawGlowR = "#7ae4ff";
          break;
        case "play-cue-fader":
          _0x39d227 = [-0.85, 0.14, 4 + _0x2221e4 * 0.5];
          _0x1b7121 = [0.15, 0.24 + this.ch2Fader * 0.18, 5];
          this.pawGlowL = "#78f0b8";
          break;
        case "scratch-left":
          _0x39d227 = [
            -0.58 + Math.sin(this.phase * 5.2) * 0.07 * _0x822235,
            0.52 + Math.cos(this.phase * 5.2) * 0.05 * _0x822235,
            6,
          ];
          _0x1b7121 = [_0x14a533, _0x521a86, 3 + _0x3dbd51];
          this.pawGlowL = "#c892ff";
          this.pawGlowR = es[this.activeRightPad - 8];
          break;
        case "scratch-right":
          _0x39d227 = [_0x382707, _0x354d22, 3 + _0x2221e4];
          _0x1b7121 = [
            0.58 + Math.cos(this.phase * 5.2) * 0.07 * _0x822235,
            0.52 + Math.sin(this.phase * 5.2) * 0.05 * _0x822235,
            6,
          ];
          this.pawGlowL = pi[this.activeLeftPad];
          this.pawGlowR = "#c892ff";
          break;
      }
    }
    const _0x59b2ec = _0x186f90(_0x39d227[0], _0x39d227[1], _0x3f00bb.h + _0x39d227[2]);
    const _0x3b723a = _0x186f90(_0x1b7121[0], _0x1b7121[1], _0x3f00bb.h + _0x1b7121[2]);
    _0x23a11f(this.leftPaw, _0x59b2ec, _0x2559e5, _0x34e3d1, _0x2fa6f4);
    _0x23a11f(this.rightPaw, _0x3b723a, _0x2559e5, _0x34e3d1, _0x2fa6f4);
    if (!_0x2fa6f4) {
      if (
        Math.hypot(_0x59b2ec.x - this.leftPaw.x, _0x59b2ec.y - this.leftPaw.y) < 0.25 &&
        Math.hypot(this.leftPaw.vx, this.leftPaw.vy) < 1
      ) {
        this.leftPaw.x = _0x59b2ec.x;
        this.leftPaw.y = _0x59b2ec.y;
        this.leftPaw.vx = 0;
        this.leftPaw.vy = 0;
      }
      if (
        Math.hypot(_0x3b723a.x - this.rightPaw.x, _0x3b723a.y - this.rightPaw.y) < 0.25 &&
        Math.hypot(this.rightPaw.vx, this.rightPaw.vy) < 1
      ) {
        this.rightPaw.x = _0x3b723a.x;
        this.rightPaw.y = _0x3b723a.y;
        this.rightPaw.vx = 0;
        this.rightPaw.vy = 0;
      }
    }
    _0x476aac.left.x = this.leftPaw.x;
    _0x476aac.left.y = this.leftPaw.y;
    _0x476aac.left.vx = this.leftPaw.vx;
    _0x476aac.left.vy = this.leftPaw.vy;
    _0x476aac.right.x = this.rightPaw.x;
    _0x476aac.right.y = this.rightPaw.y;
    _0x476aac.right.vx = this.rightPaw.vx;
    _0x476aac.right.vy = this.rightPaw.vy;
    const _0x66db27 = Math.hypot(_0x59b2ec.x - 200, _0x59b2ec.y - 310);
    const _0x2fd0e5 = Math.hypot(_0x3b723a.x - 265, _0x3b723a.y - 310);
    const _0x1c0da8 =
      _0x66db27 > _0x2fd0e5 + 18
        ? _0x59b2ec.x * 0.68 + _0x3b723a.x * 0.32
        : _0x2fd0e5 > _0x66db27 + 18
          ? _0x3b723a.x * 0.68 + _0x59b2ec.x * 0.32
          : (_0x59b2ec.x + _0x3b723a.x) / 2;
    const _0x3c06f4 = Math.max(_0x59b2ec.y, _0x3b723a.y);
    const _0xbc609e = _0x1c0da8 - 231;
    const _0x1e1316 = _0x2fa6f4 ? Pt((_0x3c06f4 - 356) / 60, 0, 1) : 0;
    const _0x30f413 = _0x2fa6f4 ? (Math.sin(this.phase * Math.PI) * 0.5 + 0.5) * this.energy * _0x822235 : 0;
    const _0x528560 = this.beatPulse * this.energy * _0x822235;
    const _0x2a0281 = Pt(_0x2559e5 * 9, 0, 1);
    this.bow = ft(this.bow, _0x1e1316, _0x2a0281);
    this.trunkX = ft(this.trunkX, _0x2fa6f4 ? Pt(_0xbc609e * 0.42, -44, 44) : 0, _0x2a0281);
    this.trunkY = ft(this.trunkY, _0x1e1316 * 44 + _0x30f413 * 4.5, _0x2a0281);
    this.headLeanX = ft(this.headLeanX, this.trunkX * 0.84, _0x2a0281);
    this.headLeanY = ft(this.headLeanY, _0x1e1316 * 38 + _0x528560 * 6 + _0x30f413 * 3.5, _0x2a0281);
    this.turn = ft(this.turn, _0x2fa6f4 ? Pt(_0xbc609e * 0.16, -18, 18) : 0, _0x2a0281);
    this.headYaw = ft(this.headYaw, _0x2fa6f4 ? Pt(_0xbc609e * 0.0024, -0.22, 0.22) : 0, _0x2a0281);
    this.headPitch = ft(this.headPitch, _0x2fa6f4 ? 0.04 + _0x1e1316 * 0.24 + _0x528560 * 0.1 : 0.02, _0x2a0281);
    this.gazeX = ft(this.gazeX, _0x2fa6f4 ? _0xbc609e * 0.075 : 0, _0x2a0281);
    this.gazeY = ft(this.gazeY, _0x2fa6f4 ? 3 + _0x1e1316 * 8 : 2, _0x2a0281);
    _0x476aac.trunk = {
      x: this.trunkX,
      y: this.trunkY,
    };
    _0x476aac.headLean = {
      x: this.headLeanX,
      y: this.headLeanY,
    };
    _0x476aac.turn = this.turn;
    _0x476aac.headYaw = this.headYaw;
    _0x476aac.headPitch = this.headPitch;
    _0x476aac.gaze = {
      x: this.gazeX,
      y: this.gazeY,
    };
    _0x476aac.keyboardReady = 0;
    _0x476aac.mouseReach = 0;
    _0x476aac.sleeping = false;
    _0x476aac.closed = _0x5663a9 ? 0 : _0x177994;
    _0x476aac.active = _0x2fa6f4 || this.energy > 0.02 || this.notes.length > 0;
    _0x476aac.smoothFrame = _0x2fa6f4 || this.energy > 0.02;
    _0x476aac.capsAlpha = 0;
    _0x476aac.bubbles.length = 0;
    _0x476aac.earLeft = _0x2fa6f4 ? _0x528560 * 0.45 : 0;
    _0x476aac.earRight = _0x2fa6f4 ? _0x528560 * 0.38 : 0;
    _0x476aac.tail = _0x2fa6f4
      ? Math.sin(this.phase * 1.8) * (14 + this.energy * 14) * _0x822235
      : Math.sin(_0x476aac.time * 1.4) * 5;
    _0x476aac.tailTip = _0x2fa6f4
      ? Math.cos(this.phase * 2.4) * (10 + this.energy * 10) * _0x822235
      : Math.cos(_0x476aac.time * 1.1) * 4;
    const _0x98fbeb = [];
    for (let _0x48bea7 = this.notes.length - 1; _0x48bea7 >= 0; _0x48bea7--) {
      const _0x431caa = this.notes[_0x48bea7];
      _0x431caa.age += _0x2559e5;
      if (_0x431caa.age >= _0x431caa.life) {
        this.notes.splice(_0x48bea7, 1);
        continue;
      }
      _0x431caa.x += _0x431caa.vx * _0x2559e5;
      _0x431caa.y += _0x431caa.vy * _0x2559e5;
      const _0x367749 = _0x431caa.age / _0x431caa.life;
      const _0x1f5d9a = Math.min(1, _0x367749 * 5) * Math.min(1, (1 - _0x367749) * 2.2);
      const _0x1af365 = {
        x: _0x431caa.x,
        y: _0x431caa.y,
        text: _0x431caa.text,
        alpha: _0x1f5d9a,
        color: _0x431caa.color,
      };
      _0x98fbeb.push(_0x1af365);
    }
    this.state.leftAngle = this.leftAngle;
    this.state.rightAngle = this.rightAngle;
    this.state.crossfader = this.crossfader;
    this.state.ch1Fader = this.ch1Fader;
    this.state.ch2Fader = this.ch2Fader;
    this.state.vuLeft = this.vuLeft;
    this.state.vuRight = this.vuRight;
    this.state.energy = this.energy;
    this.state.bass = this.bass;
    this.state.beatPulse = this.beatPulse;
    this.state.bpm = this.audio.bpm;
    this.state.phase = this.phase;
    this.state.pawGlowL = _0x2fa6f4 ? this.pawGlowL : undefined;
    this.state.pawGlowR = _0x2fa6f4 ? this.pawGlowR : undefined;
    this.state.bow = this.bow;
    this.state.notes = _0x98fbeb;
    return this.state;
  }
}
const Vt = {
  cx: 231,
  cy: 382,
  scale: 1.06,
  tiltY: 0.66,
  shellH: 14,
};
const Oe = 0.35;
function rt(_0x1ed557, _0x1703e9, _0x2d237b = 0) {
  const _0x389c9c = Math.max(0, Math.min(1, (86 - _0x1703e9) / 172));
  const _0x146088 = 0.88 + _0x389c9c * 0.19;
  const _0x5f123a = -_0x1ed557 * _0x146088;
  const _0x7ed243 = -_0x1703e9 * Vt.tiltY * (0.94 + _0x389c9c * 0.08) - _0x2d237b;
  return [_0x5f123a, _0x7ed243];
}
function At(_0x1101c9, _0x2b8c0c, _0x550c39, _0x1e96be, _0x2d052c) {
  const [_0xedf888, _0x553f12] = rt(_0x1101c9, _0x2b8c0c, _0x550c39);
  const _0x4cf1d = {
    x: Vt.cx + (_0xedf888 + _0x1e96be) * Vt.scale,
    y: Vt.cy + (_0x553f12 + _0x2d052c) * Vt.scale,
  };
  return _0x4cf1d;
}
function ns(_0x46a768, _0x5336f8, _0x51c9c0, _0x2e9375, _0x3fa245, _0x35dbf2) {
  const _0x390032 = Math.min(_0x35dbf2, _0x2e9375 * 0.5, _0x3fa245 * 0.5);
  _0x46a768.moveTo(_0x5336f8 + _0x390032, _0x51c9c0);
  _0x46a768.lineTo(_0x5336f8 + _0x2e9375 - _0x390032, _0x51c9c0);
  _0x46a768.quadraticCurveTo(_0x5336f8 + _0x2e9375, _0x51c9c0, _0x5336f8 + _0x2e9375, _0x51c9c0 + _0x390032);
  _0x46a768.lineTo(_0x5336f8 + _0x2e9375, _0x51c9c0 + _0x3fa245 - _0x390032);
  _0x46a768.quadraticCurveTo(
    _0x5336f8 + _0x2e9375,
    _0x51c9c0 + _0x3fa245,
    _0x5336f8 + _0x2e9375 - _0x390032,
    _0x51c9c0 + _0x3fa245,
  );
  _0x46a768.lineTo(_0x5336f8 + _0x390032, _0x51c9c0 + _0x3fa245);
  _0x46a768.quadraticCurveTo(_0x5336f8, _0x51c9c0 + _0x3fa245, _0x5336f8, _0x51c9c0 + _0x3fa245 - _0x390032);
  _0x46a768.lineTo(_0x5336f8, _0x51c9c0 + _0x390032);
  _0x46a768.quadraticCurveTo(_0x5336f8, _0x51c9c0, _0x5336f8 + _0x390032, _0x51c9c0);
  _0x46a768.closePath();
}
function zs(_0x55eb70) {
  const _0x57a041 = {
    left: _0x55eb70.left || _0x55eb70.lx <= -Oe,
    right: _0x55eb70.right || _0x55eb70.lx >= Oe,
    up: _0x55eb70.up || _0x55eb70.ly <= -Oe,
    down: _0x55eb70.down || _0x55eb70.ly >= Oe,
  };
  return _0x57a041;
}
function la(_0x2b051c) {
  const _0x5a63f4 = _0x2b051c.tiltX;
  const _0x58a270 = _0x2b051c.tiltY;
  const { shellH: _0xbc4440 } = Vt;
  const _0x4bc680 = zs(_0x2b051c);
  const _0x3bc021 = (_0x4cce1e, _0x43f995, _0x1e2891) =>
    At(_0x4cce1e, _0x43f995, _0xbc4440 + 0.8 + (_0x1e2891 ? 1 : 4), _0x5a63f4, _0x58a270);
  const _0x51d5a3 = _0x3bc021(-100, -4, _0x4bc680.left);
  const _0xf11716 = _0x3bc021(-72, -10, _0x4bc680.down);
  const _0x753cf5 = _0x3bc021(-44, -2, _0x4bc680.right);
  const _0x10f658 = _0x3bc021(-4, 45, _0x4bc680.up);
  return {
    lStick: At(74, -75, _0xbc4440 + (_0x2b051c.ls ? 0.4 : 1.2), _0x5a63f4, _0x58a270),
    rStick: At(94, -75, _0xbc4440 + (_0x2b051c.rs ? 0.4 : 1.2), _0x5a63f4, _0x58a270),
    dpad: _0xf11716,
    dpadUp: _0x10f658,
    dpadDown: _0xf11716,
    dpadLeft: _0x51d5a3,
    dpadRight: _0x753cf5,
    btnA: _0x3bc021(16, 12, _0x2b051c.a),
    btnB: _0x3bc021(44, 6, _0x2b051c.b),
    rt: _0x3bc021(72, 6, _0x2b051c.rt >= 0.2),
    lt: _0x3bc021(100, 12, _0x2b051c.lt >= 0.2),
    btnX: _0x3bc021(16, -18, _0x2b051c.x),
    btnY: _0x3bc021(44, -24, _0x2b051c.y),
    rb: _0x3bc021(72, -24, _0x2b051c.rb),
    lb: _0x3bc021(100, -18, _0x2b051c.lb),
    view: At(114, -75, _0xbc4440 + (_0x2b051c.view ? 0.4 : 1.2), _0x5a63f4, _0x58a270),
    menu: At(134, -75, _0xbc4440 + (_0x2b051c.menu ? 0.4 : 1.2), _0x5a63f4, _0x58a270),
    share: At(-42, 42, _0xbc4440 + (_0x2b051c.share ? 1.7 : 4.2), _0x5a63f4, _0x58a270),
    guide: At(-134, 60, _0xbc4440 + 1.4, _0x5a63f4, _0x58a270),
    catLeftGrip: At(-108, 54, _0xbc4440 + 1, _0x5a63f4, _0x58a270),
    catRightGrip: At(114, 54, _0xbc4440 + 1, _0x5a63f4, _0x58a270),
  };
}
function ha(_0x6e780d, _0x35badc, _0x156de0, _0x4c23b5, _0x36a48e, _0xd3f8d0 = false) {
  _0x6e780d.save();
  _0x6e780d.translate(_0x35badc, _0x156de0);
  _0x6e780d.scale(_0x4c23b5, _0x36a48e);
  _0x6e780d.rotate(Math.PI);
  const _0x5c1d93 = new Path2D();
  _0x5c1d93.moveTo(-49, 42);
  _0x5c1d93.bezierCurveTo(-62, 26, -62, 4, -49, -14);
  _0x5c1d93.bezierCurveTo(-49, -29, -47, -48, -42, -55);
  _0x5c1d93.bezierCurveTo(-37, -63, -28, -50, -19, -40);
  _0x5c1d93.quadraticCurveTo(-2, -43, 18, -40);
  _0x5c1d93.bezierCurveTo(26, -49, 35, -60, 42, -58);
  _0x5c1d93.bezierCurveTo(48, -55, 50, -31, 50, -15);
  _0x5c1d93.bezierCurveTo(60, 3, 61, 23, 49, 40);
  _0x5c1d93.bezierCurveTo(36, 56, -34, 58, -49, 42);
  _0x5c1d93.closePath();
  if (_0xd3f8d0) {
    _0x6e780d.shadowColor = "rgba(192, 132, 252, 0.9)";
    _0x6e780d.shadowBlur = 10;
  }
  _0x6e780d.fillStyle = _0xd3f8d0 ? "#ffffff" : "rgba(202, 178, 255, 0.72)";
  _0x6e780d.fill(_0x5c1d93);
  _0x6e780d.shadowBlur = 0;
  for (const [_0x1bbaf4, _0x132f01] of [
    [-23, 0.12],
    [23, -0.1],
  ]) {
    _0x6e780d.save();
    _0x6e780d.translate(_0x1bbaf4, 0);
    _0x6e780d.rotate(_0x132f01);
    _0x6e780d.beginPath();
    _0x6e780d.ellipse(0, 0, 16.4, 14.7, 0, 0, Math.PI * 2);
    _0x6e780d.fillStyle = _0xd3f8d0 ? "#92f0ff" : "#191624";
    _0x6e780d.fill();
    _0x6e780d.restore();
  }
  _0x6e780d.restore();
}
function da(_0x487bb5, _0x37ef08) {
  const { cx: _0x6e647f, cy: _0x4d2788, scale: _0x160616, tiltY: _0x579e80, shellH: _0xa373a3 } = Vt;
  const _0x28cfcc = _0x37ef08.tiltX;
  const _0x3bea7e = _0x37ef08.tiltY;
  const _0x554c9a = zs(_0x37ef08);
  _0x487bb5.save();
  _0x487bb5.translate(_0x6e647f + _0x28cfcc, _0x4d2788 + _0x3bea7e);
  _0x487bb5.scale(_0x160616, _0x160616);
  const _0x37d56a = (_0x5f07da, _0x9524a7, _0xc0507a, _0x4c2c62, _0x3960d8, _0x21b478) => {
    const _0x198623 = [
      rt(_0x5f07da, _0x9524a7, _0x3960d8),
      rt(_0xc0507a, _0x9524a7, _0x3960d8),
      rt(_0xc0507a, _0x4c2c62, _0x3960d8),
      rt(_0x5f07da, _0x4c2c62, _0x3960d8),
    ];
    const _0x4b9f55 = new Path2D();
    for (let _0x1032c9 = 0; _0x1032c9 < 4; _0x1032c9++) {
      const _0x45264e = _0x198623[(_0x1032c9 + 3) % 4];
      const _0x384105 = _0x198623[_0x1032c9];
      const _0x43408d = _0x198623[(_0x1032c9 + 1) % 4];
      const _0x40bd0f = _0x45264e[0] - _0x384105[0];
      const _0x39f553 = _0x45264e[1] - _0x384105[1];
      const _0x9756d9 = _0x43408d[0] - _0x384105[0];
      const _0x1266e4 = _0x43408d[1] - _0x384105[1];
      const _0x272cfa = Math.hypot(_0x40bd0f, _0x39f553) || 1;
      const _0x2aa82f = Math.hypot(_0x9756d9, _0x1266e4) || 1;
      const _0x3b6b8e = Math.min(_0x21b478, _0x272cfa * 0.4, _0x2aa82f * 0.4);
      const _0x5c0a80 = _0x384105[0] + (_0x40bd0f / _0x272cfa) * _0x3b6b8e;
      const _0x46e2ef = _0x384105[1] + (_0x39f553 / _0x272cfa) * _0x3b6b8e;
      const _0x160343 = _0x384105[0] + (_0x9756d9 / _0x2aa82f) * _0x3b6b8e;
      const _0x4434f8 = _0x384105[1] + (_0x1266e4 / _0x2aa82f) * _0x3b6b8e;
      if (_0x1032c9 === 0) {
        _0x4b9f55.moveTo(_0x5c0a80, _0x46e2ef);
      } else {
        _0x4b9f55.lineTo(_0x5c0a80, _0x46e2ef);
      }
      _0x4b9f55.quadraticCurveTo(_0x384105[0], _0x384105[1], _0x160343, _0x4434f8);
    }
    _0x4b9f55.closePath();
    return _0x4b9f55;
  };
  _0x487bb5.save();
  const _0x58911c = _0x487bb5.createRadialGradient(0, 12, 36, 0, 14, 195);
  _0x58911c.addColorStop(0, "rgba(18, 12, 32, 0.34)");
  _0x58911c.addColorStop(0.68, "rgba(18, 12, 32, 0.14)");
  _0x58911c.addColorStop(1, "rgba(18, 12, 32, 0)");
  _0x487bb5.fillStyle = _0x58911c;
  _0x487bb5.beginPath();
  _0x487bb5.ellipse(0, 15, 192, 66, 0, 0, Math.PI * 2);
  _0x487bb5.fill();
  _0x487bb5.restore();
  const _0x4e4190 = 12;
  for (let _0x124b36 = 0; _0x124b36 <= _0x4e4190; _0x124b36++) {
    const _0x4df156 = _0x124b36 / _0x4e4190;
    const _0x5eebd5 = _0x4df156 * _0xa373a3;
    const _0x54bb3f = _0x37d56a(-162, 86, 162, -86, _0x5eebd5, 14);
    const _0x7a848d = Math.round(42 + _0x4df156 * 44);
    const _0xf82425 = Math.round(24 + _0x4df156 * 24);
    const _0xd54a5a = Math.round(78 + _0x4df156 * 72);
    _0x487bb5.fillStyle = `rgb(${_0x7a848d},${_0xf82425},${_0xd54a5a})`;
    _0x487bb5.fill(_0x54bb3f);
  }
  _0x487bb5.strokeStyle = "rgba(26, 14, 48, 0.65)";
  _0x487bb5.lineWidth = 1.2;
  _0x487bb5.stroke(_0x37d56a(-162, 86, 162, -86, 0.8, 14));
  const [_0x495f8e, _0x4936db] = rt(0, -86, _0xa373a3 * 0.42);
  _0x487bb5.beginPath();
  ns(_0x487bb5, _0x495f8e - 8, _0x4936db - 2, 16, 4, 2);
  _0x487bb5.fillStyle = "#140c24";
  _0x487bb5.fill();
  const _0x1e0bad = _0x37d56a(-162, 86, 162, -86, _0xa373a3, 14);
  const _0x1c88d5 = _0x487bb5.createLinearGradient(0, rt(0, 86, _0xa373a3)[1], 0, rt(0, -86, _0xa373a3)[1]);
  _0x1c88d5.addColorStop(0, "#6a46b0");
  _0x1c88d5.addColorStop(0.45, "#543592");
  _0x1c88d5.addColorStop(1, "#3e2570");
  _0x487bb5.fillStyle = _0x1c88d5;
  _0x487bb5.fill(_0x1e0bad);
  _0x487bb5.save();
  _0x487bb5.clip(_0x1e0bad);
  for (let _0x522477 = -140; _0x522477 <= 140; _0x522477 += 28) {
    _0x487bb5.beginPath();
    _0x487bb5.moveTo(...rt(_0x522477, 86, _0xa373a3));
    _0x487bb5.lineTo(...rt(_0x522477, 74, _0xa373a3));
    _0x487bb5.moveTo(...rt(_0x522477, -86, _0xa373a3));
    _0x487bb5.lineTo(...rt(_0x522477, -74, _0xa373a3));
    _0x487bb5.strokeStyle = "rgba(208, 180, 255, 0.14)";
    _0x487bb5.lineWidth = 1.1;
    _0x487bb5.stroke();
  }
  _0x487bb5.strokeStyle = "rgba(220, 198, 255, 0.34)";
  _0x487bb5.lineWidth = 1.4;
  _0x487bb5.stroke(_0x1e0bad);
  _0x487bb5.restore();
  const _0x1ca2ec = -75;
  for (const _0x3990c8 of [-136, -112]) {
    const [_0x1e5dd6, _0x288dc6] = rt(_0x3990c8, _0x1ca2ec, _0xa373a3 + 1.4);
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x1e5dd6, _0x288dc6 + 1.5, 6.8, _0x579e80 * 6.8, 0, 0, Math.PI * 2);
    _0x487bb5.fillStyle = "#241442";
    _0x487bb5.fill();
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x1e5dd6, _0x288dc6, 6.6, _0x579e80 * 6.6, 0, 0, Math.PI * 2);
    const _0x219ca9 = _0x487bb5.createRadialGradient(_0x1e5dd6 - 1.5, _0x288dc6 - 1.5, 1, _0x1e5dd6, _0x288dc6, 7);
    _0x219ca9.addColorStop(0, "#7c56c7");
    _0x219ca9.addColorStop(1, "#3b246b");
    _0x487bb5.fillStyle = _0x219ca9;
    _0x487bb5.fill();
    _0x487bb5.strokeStyle = "rgba(218, 194, 255, 0.32)";
    _0x487bb5.lineWidth = 0.65;
    _0x487bb5.stroke();
    _0x487bb5.beginPath();
    _0x487bb5.moveTo(_0x1e5dd6, _0x288dc6);
    _0x487bb5.lineTo(_0x1e5dd6 - 2.5, _0x288dc6 + 2.2);
    _0x487bb5.strokeStyle = "#e5d4ff";
    _0x487bb5.lineWidth = 1.1;
    _0x487bb5.stroke();
  }
  for (const _0xe23194 of [-88, -72]) {
    const [_0x109fdf, _0x29539f] = rt(_0xe23194, _0x1ca2ec, _0xa373a3 + 1);
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x109fdf, _0x29539f, 4.4, _0x579e80 * 4.4, 0, 0, Math.PI * 2);
    _0x487bb5.fillStyle = "#4c3086";
    _0x487bb5.fill();
    _0x487bb5.strokeStyle = "rgba(218, 194, 255, 0.25)";
    _0x487bb5.lineWidth = 0.6;
    _0x487bb5.stroke();
  }
  const [_0x340ace, _0x220093] = rt(-56, _0x1ca2ec, _0xa373a3 + 0.8);
  _0x487bb5.save();
  _0x487bb5.beginPath();
  _0x487bb5.arc(_0x340ace, _0x220093, 1.7, 0, Math.PI * 2);
  _0x487bb5.fillStyle = "#92f0ff";
  _0x487bb5.shadowColor = "rgba(110, 232, 255, 0.9)";
  _0x487bb5.shadowBlur = 6;
  _0x487bb5.fill();
  _0x487bb5.restore();
  const _0x18f090 = {
    px: 74,
    active: _0x37ef08.ls,
  };
  const _0x204119 = {
    px: 94,
    active: _0x37ef08.rs,
  };
  const _0x443cce = {
    px: 114,
    active: _0x37ef08.view,
  };
  const _0x2ae707 = {
    px: 134,
    active: _0x37ef08.menu,
  };
  const _0x5661a0 = [_0x18f090, _0x204119, _0x443cce, _0x2ae707];
  for (const _0x5a93e8 of _0x5661a0) {
    const [_0x2d3cc8, _0x3aa0a1] = rt(_0x5a93e8.px, _0x1ca2ec, _0xa373a3 + (_0x5a93e8.active ? 0.4 : 1.2));
    _0x487bb5.beginPath();
    ns(_0x487bb5, _0x2d3cc8 - 6.2, _0x3aa0a1 - 2.4, 12.4, 4.8, 2.2);
    _0x487bb5.fillStyle = _0x5a93e8.active ? "#a855f7" : "#4e318a";
    _0x487bb5.fill();
    _0x487bb5.strokeStyle = _0x5a93e8.active ? "rgba(255,255,255,0.85)" : "rgba(218, 194, 255, 0.26)";
    _0x487bb5.lineWidth = 0.6;
    _0x487bb5.stroke();
  }
  const _0x56f385 = _0x37d56a(-150, 76, 150, -61, _0xa373a3 + 0.8, 8);
  const _0x53d527 = _0x487bb5.createLinearGradient(0, rt(0, 76, _0xa373a3)[1], 0, rt(0, -61, _0xa373a3)[1]);
  _0x53d527.addColorStop(0, "#272430");
  _0x53d527.addColorStop(0.5, "#1d1b24");
  _0x53d527.addColorStop(1, "#15131b");
  _0x487bb5.fillStyle = _0x53d527;
  _0x487bb5.fill(_0x56f385);
  _0x487bb5.save();
  _0x487bb5.clip(_0x56f385);
  const _0x312e84 = _0x487bb5.createLinearGradient(-150, -60, 110, 50);
  _0x312e84.addColorStop(0, "rgba(255,255,255,0)");
  _0x312e84.addColorStop(0.45, "rgba(220, 200, 255, 0.055)");
  _0x312e84.addColorStop(0.55, "rgba(255,255,255,0.02)");
  _0x312e84.addColorStop(1, "rgba(255,255,255,0)");
  _0x487bb5.fillStyle = _0x312e84;
  _0x487bb5.fillRect(-180, -80, 360, 160);
  _0x487bb5.restore();
  _0x487bb5.strokeStyle = "rgba(182, 152, 245, 0.20)";
  _0x487bb5.lineWidth = 0.85;
  _0x487bb5.stroke(_0x56f385);
  const [_0x580a35, _0x595759] = rt(-134, 60, _0xa373a3 + 1);
  ha(_0x487bb5, _0x580a35, _0x595759, 0.145, _0x579e80 * 0.145, _0x37ef08.guide);
  const _0x5ca87a = (_0x51f490, _0x4767ac, _0x2e6c3c, _0x3a3594, _0x3291d3, _0x108867 = "#c084fc") => {
    const _0x3689de = _0x3a3594 ? 1 : 4;
    const [_0x3c7c4f, _0xb4f763] = rt(_0x51f490, _0x4767ac, _0xa373a3 + 0.8);
    const _0x15e666 = _0xb4f763 - _0x3689de;
    const _0x2ec38b = _0x2e6c3c;
    const _0x3cd917 = _0x2e6c3c * _0x579e80;
    if (_0x3a3594) {
      _0x487bb5.save();
      _0x487bb5.translate(_0x3c7c4f, _0x15e666);
      _0x487bb5.scale(1, _0x579e80);
      const _0x4c24be = _0x487bb5.createRadialGradient(0, 0, _0x2e6c3c * 0.25, 0, 0, _0x2e6c3c * 2.1);
      _0x4c24be.addColorStop(0, _0x108867 + "cc");
      _0x4c24be.addColorStop(0.55, _0x108867 + "44");
      _0x4c24be.addColorStop(1, _0x108867 + "00");
      _0x487bb5.fillStyle = _0x4c24be;
      _0x487bb5.beginPath();
      _0x487bb5.arc(0, 0, _0x2e6c3c * 2.1, 0, Math.PI * 2);
      _0x487bb5.fill();
      _0x487bb5.restore();
    }
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x3c7c4f, _0xb4f763 + 0.8, _0x2ec38b + 1.3, _0x3cd917 + 1, 0, 0, Math.PI * 2);
    _0x487bb5.fillStyle = "rgba(8, 6, 14, 0.85)";
    _0x487bb5.fill();
    const _0x128723 = _0x487bb5.createLinearGradient(
      _0x3c7c4f - _0x2ec38b,
      _0x15e666,
      _0x3c7c4f + _0x2ec38b,
      _0x15e666,
    );
    _0x128723.addColorStop(0, _0x3a3594 ? "#7e48d8" : "#331c60");
    _0x128723.addColorStop(0.5, _0x3a3594 ? "#c084fc" : "#653cae");
    _0x128723.addColorStop(1, _0x3a3594 ? "#6d39c4" : "#29154e");
    _0x487bb5.fillStyle = _0x128723;
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x3c7c4f, _0xb4f763, _0x2ec38b, _0x3cd917, 0, 0, Math.PI);
    _0x487bb5.lineTo(_0x3c7c4f - _0x2ec38b, _0x15e666);
    _0x487bb5.ellipse(_0x3c7c4f, _0x15e666, _0x2ec38b, _0x3cd917, 0, Math.PI, 0, true);
    _0x487bb5.closePath();
    _0x487bb5.fill();
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x3c7c4f, _0x15e666, _0x2ec38b, _0x3cd917, 0, 0, Math.PI * 2);
    const _0x27cd78 = _0x487bb5.createRadialGradient(
      _0x3c7c4f - _0x2ec38b * 0.25,
      _0x15e666 - _0x3cd917 * 0.25,
      1,
      _0x3c7c4f,
      _0x15e666,
      _0x2ec38b * 1.15,
    );
    if (_0x3a3594) {
      _0x27cd78.addColorStop(0, "#f5e8ff");
      _0x27cd78.addColorStop(0.42, _0x108867);
      _0x27cd78.addColorStop(1, "#5829a8");
    } else {
      _0x27cd78.addColorStop(0, "#7c51c9");
      _0x27cd78.addColorStop(0.58, "#533194");
      _0x27cd78.addColorStop(1, "#361d66");
    }
    _0x487bb5.fillStyle = _0x27cd78;
    _0x487bb5.fill();
    _0x487bb5.save();
    _0x487bb5.translate(_0x3c7c4f, _0x15e666);
    _0x487bb5.scale(1, _0x579e80);
    _0x487bb5.strokeStyle = _0x3a3594 ? "rgba(255,255,255,0.42)" : "rgba(208, 178, 255, 0.22)";
    _0x487bb5.lineWidth = 1;
    _0x487bb5.strokeRect(-_0x2ec38b * 0.36, -_0x2ec38b * 0.36, _0x2ec38b * 0.72, _0x2ec38b * 0.72);
    _0x487bb5.beginPath();
    _0x487bb5.moveTo(-_0x2ec38b * 0.2, 0);
    _0x487bb5.lineTo(_0x2ec38b * 0.2, 0);
    _0x487bb5.moveTo(0, -_0x2ec38b * 0.2);
    _0x487bb5.lineTo(0, _0x2ec38b * 0.2);
    _0x487bb5.strokeStyle = _0x3a3594 ? "rgba(255,255,255,0.72)" : "rgba(220, 196, 255, 0.32)";
    _0x487bb5.lineWidth = 1.2;
    _0x487bb5.stroke();
    _0x487bb5.restore();
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(_0x3c7c4f, _0x15e666, _0x2ec38b, _0x3cd917, 0, 0, Math.PI * 2);
    _0x487bb5.strokeStyle = _0x3a3594 ? "rgba(255, 255, 255, 0.80)" : "rgba(210, 184, 255, 0.24)";
    _0x487bb5.lineWidth = _0x3a3594 ? 1 : 0.65;
    _0x487bb5.stroke();
    _0x487bb5.beginPath();
    _0x487bb5.ellipse(
      _0x3c7c4f - _0x2ec38b * 0.28,
      _0x15e666 - _0x3cd917 * 0.28,
      _0x2ec38b * 0.26,
      _0x3cd917 * 0.16,
      -0.35,
      0,
      Math.PI * 2,
    );
    _0x487bb5.fillStyle = "rgba(255,255,255,0.28)";
    _0x487bb5.fill();
    if (_0x3291d3) {
      const [_0x354596, _0x16c002] = rt(_0x51f490, _0x4767ac + _0x2e6c3c + 6.5, _0xa373a3 + 1);
      _0x487bb5.save();
      _0x487bb5.translate(_0x354596, _0x16c002);
      _0x487bb5.scale(1, _0x579e80);
      _0x487bb5.rotate(Math.PI);
      _0x487bb5.fillStyle = "rgba(232, 224, 248, 0.78)";
      _0x487bb5.font = "700 9px -apple-system, BlinkMacSystemFont, sans-serif";
      _0x487bb5.textAlign = "center";
      _0x487bb5.textBaseline = "middle";
      _0x487bb5.fillText(_0x3291d3, 0, 0);
      _0x487bb5.restore();
    }
  };
  const _0x29b34d = (_0x58cc65, _0x321233, _0x3ba673, _0x58da2b) => {
    const _0x33b8af = _0x58da2b ? 0.9 : 3.4;
    const [_0x2218c6, _0x13d7b4] = rt(_0x58cc65, _0x321233, _0xa373a3 + 0.8);
    const _0x57c150 = _0x13d7b4 - _0x33b8af;
    const _0x104b6b = (_0x50b598) => {
      _0x487bb5.save();
      _0x487bb5.translate(_0x2218c6, _0x57c150 + _0x50b598);
      _0x487bb5.scale(1, _0x579e80);
      _0x487bb5.rotate(_0x3ba673);
      _0x487bb5.beginPath();
      _0x487bb5.moveTo(-12, -3);
      _0x487bb5.bezierCurveTo(-15, -10, -4, -12, 2, -8);
      _0x487bb5.bezierCurveTo(9, -4, 15, 2, 11, 8);
      _0x487bb5.bezierCurveTo(7, 13, -1, 10, -5, 5);
      _0x487bb5.bezierCurveTo(-9, 1, -10, 1, -12, -3);
      _0x487bb5.closePath();
      _0x487bb5.restore();
    };
    if (_0x58da2b) {
      _0x487bb5.save();
      _0x487bb5.translate(_0x2218c6, _0x57c150);
      _0x487bb5.scale(1, _0x579e80);
      const _0x302438 = _0x487bb5.createRadialGradient(0, 0, 2, 0, 0, 22);
      _0x302438.addColorStop(0, "rgba(192, 132, 252, 0.85)");
      _0x302438.addColorStop(1, "rgba(192, 132, 252, 0)");
      _0x487bb5.fillStyle = _0x302438;
      _0x487bb5.beginPath();
      _0x487bb5.arc(0, 0, 22, 0, Math.PI * 2);
      _0x487bb5.fill();
      _0x487bb5.restore();
    }
    _0x104b6b(_0x33b8af + 0.7);
    _0x487bb5.fillStyle = "rgba(8, 6, 14, 0.82)";
    _0x487bb5.fill();
    _0x104b6b(_0x33b8af * 0.55);
    _0x487bb5.fillStyle = _0x58da2b ? "#8b5cf6" : "#3a206b";
    _0x487bb5.fill();
    _0x104b6b(0);
    const _0x416146 = _0x487bb5.createLinearGradient(_0x2218c6 - 10, _0x57c150 - 6, _0x2218c6 + 10, _0x57c150 + 6);
    if (_0x58da2b) {
      _0x416146.addColorStop(0, "#f3e8ff");
      _0x416146.addColorStop(1, "#a855f7");
    } else {
      _0x416146.addColorStop(0, "#7249be");
      _0x416146.addColorStop(1, "#3d2273");
    }
    _0x487bb5.fillStyle = _0x416146;
    _0x487bb5.fill();
    _0x487bb5.strokeStyle = _0x58da2b ? "rgba(255,255,255,0.82)" : "rgba(210, 184, 255, 0.24)";
    _0x487bb5.lineWidth = 0.65;
    _0x487bb5.stroke();
  };
  _0x29b34d(-96, -34, -0.35, false);
  _0x29b34d(-42, 42, 0.45, _0x37ef08.share);
  _0x29b34d(-16, -38, 0.25, false);
  _0x29b34d(36, 40, -0.45, false);
  _0x5ca87a(-4, 45, 16.5, _0x554c9a.up, "↑", "#60d6ff");
  _0x5ca87a(-100, -4, 12.2, _0x554c9a.left, "←", "#60d6ff");
  _0x5ca87a(-72, -10, 12.2, _0x554c9a.down, "↓", "#60d6ff");
  _0x5ca87a(-44, -2, 12.2, _0x554c9a.right, "→", "#60d6ff");
  _0x5ca87a(16, 12, 12.2, _0x37ef08.a, undefined, "#4ad66d");
  _0x5ca87a(44, 6, 12.2, _0x37ef08.b, undefined, "#f25555");
  _0x5ca87a(72, 6, 12.2, _0x37ef08.rt >= 0.2, undefined, "#c084fc");
  _0x5ca87a(100, 12, 12.2, _0x37ef08.lt >= 0.2, undefined, "#c084fc");
  _0x5ca87a(16, -18, 12.2, _0x37ef08.x, undefined, "#4aa8ff");
  _0x5ca87a(44, -24, 12.2, _0x37ef08.y, undefined, "#f4c531");
  _0x5ca87a(72, -24, 12.2, _0x37ef08.rb, undefined, "#c084fc");
  _0x5ca87a(100, -18, 12.2, _0x37ef08.lb, undefined, "#c084fc");
  _0x487bb5.restore();
}
const Jt = {
  cx: 231,
  cy: 382,
  scale: 1.2,
  tiltY: 0.74,
  shellH: 21,
};
function K(_0x316d52, _0x3eeee4, _0x109462 = 0) {
  const _0x37ce12 = Math.max(0, Math.min(1, (80 - _0x3eeee4) / 140));
  const _0x566588 = 0.9 + _0x37ce12 * 0.16;
  const _0x1e4155 = -_0x316d52 * _0x566588;
  const _0x2c020c = -_0x3eeee4 * Jt.tiltY * (0.95 + _0x37ce12 * 0.07) - _0x109462;
  return [_0x1e4155, _0x2c020c];
}
function bt(_0x56aed, _0x33729c, _0x39154d, _0xa4be95, _0x225ccc) {
  const [_0x5470bc, _0x5ab6d1] = K(_0x56aed, _0x33729c, _0x39154d);
  const _0x56caf4 = {
    x: Jt.cx + (_0x5470bc + _0xa4be95) * Jt.scale,
    y: Jt.cy + (_0x5ab6d1 + _0x225ccc) * Jt.scale,
  };
  return _0x56caf4;
}
function bi(_0x2c08c4, _0x34268f, _0x2f830c, _0x2b7f68, _0xf9d3af, _0x1b9479) {
  const _0x1d0904 = Math.min(_0x1b9479, _0x2b7f68 * 0.5, _0xf9d3af * 0.5);
  _0x2c08c4.moveTo(_0x34268f + _0x1d0904, _0x2f830c);
  _0x2c08c4.lineTo(_0x34268f + _0x2b7f68 - _0x1d0904, _0x2f830c);
  _0x2c08c4.quadraticCurveTo(_0x34268f + _0x2b7f68, _0x2f830c, _0x34268f + _0x2b7f68, _0x2f830c + _0x1d0904);
  _0x2c08c4.lineTo(_0x34268f + _0x2b7f68, _0x2f830c + _0xf9d3af - _0x1d0904);
  _0x2c08c4.quadraticCurveTo(
    _0x34268f + _0x2b7f68,
    _0x2f830c + _0xf9d3af,
    _0x34268f + _0x2b7f68 - _0x1d0904,
    _0x2f830c + _0xf9d3af,
  );
  _0x2c08c4.lineTo(_0x34268f + _0x1d0904, _0x2f830c + _0xf9d3af);
  _0x2c08c4.quadraticCurveTo(_0x34268f, _0x2f830c + _0xf9d3af, _0x34268f, _0x2f830c + _0xf9d3af - _0x1d0904);
  _0x2c08c4.lineTo(_0x34268f, _0x2f830c + _0x1d0904);
  _0x2c08c4.quadraticCurveTo(_0x34268f, _0x2f830c, _0x34268f + _0x1d0904, _0x2f830c);
  _0x2c08c4.closePath();
}
function fa(_0x3b4d12) {
  const _0x3aa753 = _0x3b4d12.tiltX;
  const _0x5d8661 = _0x3b4d12.tiltY;
  const { cx: _0x3289af, cy: _0x3888c3, scale: _0x1e8b05, tiltY: _0x9e2ea7, shellH: _0x5c567d } = Jt;
  const _0x569863 = (_0x3ecd5b, _0x50196d, _0x209e04, _0x49120a, _0x581025) => {
    const [_0x26a4cc, _0x29f6de] = K(_0x3ecd5b, _0x50196d, _0x5c567d);
    const _0x20d9db = -_0x209e04 * 6.8;
    const _0x4d86d2 = -_0x49120a * 6.8 * _0x9e2ea7;
    const _0x25c544 = _0x581025 ? 7 : 9.2;
    const _0x5cd575 = {
      x: _0x3289af + (_0x26a4cc + _0x20d9db + _0x3aa753) * _0x1e8b05,
      y: _0x3888c3 + (_0x29f6de + _0x4d86d2 - _0x25c544 + _0x5d8661) * _0x1e8b05,
    };
    return _0x5cd575;
  };
  const _0x1580bb = 65;
  const _0x9254ea = -20;
  const _0x479dc5 = 14.6;
  const _0x8f21ce = (_0x35afff, _0x4b1c18, _0x5a1d8d) =>
    bt(_0x35afff, _0x4b1c18, _0x5c567d + (_0x5a1d8d ? 0.9 : 4), _0x3aa753, _0x5d8661);
  return {
    lStick: _0x569863(-36, 10, _0x3b4d12.lx, _0x3b4d12.ly, _0x3b4d12.ls),
    rStick: _0x569863(36, 10, _0x3b4d12.rx, _0x3b4d12.ry, _0x3b4d12.rs),
    dpad: bt(-65, -20, _0x5c567d + 3, _0x3aa753, _0x5d8661),
    dpadUp: bt(-65, -32, _0x5c567d + (_0x3b4d12.up ? 0.6 : 3.2), _0x3aa753, _0x5d8661),
    dpadDown: bt(-65, -8, _0x5c567d + (_0x3b4d12.down ? 0.6 : 3.2), _0x3aa753, _0x5d8661),
    dpadLeft: bt(-77, -20, _0x5c567d + (_0x3b4d12.left ? 0.6 : 3.2), _0x3aa753, _0x5d8661),
    dpadRight: bt(-53, -20, _0x5c567d + (_0x3b4d12.right ? 0.6 : 3.2), _0x3aa753, _0x5d8661),
    btnA: _0x8f21ce(_0x1580bb, _0x9254ea + _0x479dc5, _0x3b4d12.a),
    btnB: _0x8f21ce(_0x1580bb + _0x479dc5, _0x9254ea, _0x3b4d12.b),
    btnX: _0x8f21ce(_0x1580bb - _0x479dc5, _0x9254ea, _0x3b4d12.x),
    btnY: _0x8f21ce(_0x1580bb, _0x9254ea - _0x479dc5, _0x3b4d12.y),
    lb: bt(-60, -49, _0x5c567d, _0x3aa753, _0x5d8661),
    rb: bt(60, -49, _0x5c567d, _0x3aa753, _0x5d8661),
    lt: bt(-60, -54, _0x5c567d * 0.55, _0x3aa753, _0x5d8661),
    rt: bt(60, -54, _0x5c567d * 0.55, _0x3aa753, _0x5d8661),
    view: bt(-44, -39, _0x5c567d + (_0x3b4d12.view ? 0.3 : 1.4), _0x3aa753, _0x5d8661),
    menu: bt(44, -39, _0x5c567d + (_0x3b4d12.menu ? 0.3 : 1.4), _0x3aa753, _0x5d8661),
    share: bt(
      _0x3b4d12.touchActive ? Math.max(-1, Math.min(1, _0x3b4d12.touchX ?? 0)) * 22 : 0,
      _0x3b4d12.touchActive ? -33 + Math.max(-1, Math.min(1, _0x3b4d12.touchY ?? 0)) * 12 : -33,
      _0x5c567d + (_0x3b4d12.share ? 0.3 : 1.4),
      _0x3aa753,
      _0x5d8661,
    ),
    guide: bt(0, 8.5, _0x5c567d + (_0x3b4d12.guide ? 0.4 : 1.2), _0x3aa753, _0x5d8661),
    catLeftGrip: bt(-91, 56, _0x5c567d, _0x3aa753, _0x5d8661),
    catRightGrip: bt(91, 56, _0x5c567d, _0x3aa753, _0x5d8661),
  };
}
function ua(_0xf355b3, _0x22f2c3, _0x401714, _0x2e9e82, _0x16db07, _0x6587f9 = false) {
  _0xf355b3.save();
  _0xf355b3.translate(_0x22f2c3, _0x401714);
  _0xf355b3.scale(_0x2e9e82, _0x16db07);
  _0xf355b3.rotate(Math.PI);
  const _0x55f075 = new Path2D();
  _0x55f075.moveTo(-49, 42);
  _0x55f075.bezierCurveTo(-62, 26, -62, 4, -49, -14);
  _0x55f075.bezierCurveTo(-49, -29, -47, -48, -42, -55);
  _0x55f075.bezierCurveTo(-37, -63, -28, -50, -19, -40);
  _0x55f075.quadraticCurveTo(-2, -43, 18, -40);
  _0x55f075.bezierCurveTo(26, -49, 35, -60, 42, -58);
  _0x55f075.bezierCurveTo(48, -55, 50, -31, 50, -15);
  _0x55f075.bezierCurveTo(60, 3, 61, 23, 49, 40);
  _0x55f075.bezierCurveTo(36, 56, -34, 58, -49, 42);
  _0x55f075.closePath();
  if (_0x6587f9) {
    _0xf355b3.shadowColor = "rgba(92, 206, 255, 0.9)";
    _0xf355b3.shadowBlur = 10;
  }
  _0xf355b3.fillStyle = _0x6587f9 ? "#ffffff" : "#dce3ee";
  _0xf355b3.fill(_0x55f075);
  _0xf355b3.shadowBlur = 0;
  for (const [_0x5c1156, _0xf8fa5a] of [
    [-23, 0.12],
    [23, -0.1],
  ]) {
    _0xf355b3.save();
    _0xf355b3.translate(_0x5c1156, 0);
    _0xf355b3.rotate(_0xf8fa5a);
    _0xf355b3.beginPath();
    _0xf355b3.ellipse(0, 0, 16.4, 14.7, 0, 0, Math.PI * 2);
    _0xf355b3.fillStyle = _0x6587f9 ? "#7ae0ff" : "#4cc4ff";
    _0xf355b3.fill();
    _0xf355b3.beginPath();
    _0xf355b3.ellipse(0, 0, 5.5, 10.1, 0, 0, Math.PI * 2);
    _0xf355b3.fillStyle = "#141822";
    _0xf355b3.fill();
    _0xf355b3.restore();
  }
  _0xf355b3.restore();
}
function ca(_0x2899a5, _0x11805d) {
  const { cx: _0x1aed69, cy: _0x163b8a, scale: _0x32e814, tiltY: _0x627676, shellH: _0x1e7021 } = Jt;
  const _0x5c22ac = _0x11805d.tiltX;
  const _0x30da77 = _0x11805d.tiltY;
  _0x2899a5.save();
  _0x2899a5.translate(_0x1aed69 + _0x5c22ac, _0x163b8a + _0x30da77);
  _0x2899a5.scale(_0x32e814, _0x32e814);
  const _0x30f2ed = (_0x54457a = 0, _0x33359b = 1) => {
    const _0x1ae614 = (_0x34b4fa, _0x1fc9c2) =>
      K(_0x34b4fa * _0x33359b, _0x1fc9c2 * (0.97 + _0x33359b * 0.03), _0x54457a);
    const _0x42fdce = new Path2D();
    _0x42fdce.moveTo(..._0x1ae614(0, -52));
    _0x42fdce.lineTo(..._0x1ae614(44, -52));
    _0x42fdce.bezierCurveTo(..._0x1ae614(66, -52), ..._0x1ae614(84, -44), ..._0x1ae614(94, -26));
    _0x42fdce.bezierCurveTo(..._0x1ae614(103, -8), ..._0x1ae614(108, 18), ..._0x1ae614(109, 44));
    _0x42fdce.bezierCurveTo(..._0x1ae614(110, 62), ..._0x1ae614(104, 75), ..._0x1ae614(93, 77));
    _0x42fdce.bezierCurveTo(..._0x1ae614(83, 78), ..._0x1ae614(75, 70), ..._0x1ae614(69, 57));
    _0x42fdce.bezierCurveTo(..._0x1ae614(62, 43), ..._0x1ae614(56, 33), ..._0x1ae614(44, 29));
    _0x42fdce.bezierCurveTo(..._0x1ae614(30, 26), ..._0x1ae614(14, 26), ..._0x1ae614(0, 26));
    _0x42fdce.bezierCurveTo(..._0x1ae614(-14, 26), ..._0x1ae614(-30, 26), ..._0x1ae614(-44, 29));
    _0x42fdce.bezierCurveTo(..._0x1ae614(-56, 33), ..._0x1ae614(-62, 43), ..._0x1ae614(-69, 57));
    _0x42fdce.bezierCurveTo(..._0x1ae614(-75, 70), ..._0x1ae614(-83, 78), ..._0x1ae614(-93, 77));
    _0x42fdce.bezierCurveTo(..._0x1ae614(-104, 75), ..._0x1ae614(-110, 62), ..._0x1ae614(-109, 44));
    _0x42fdce.bezierCurveTo(..._0x1ae614(-108, 18), ..._0x1ae614(-103, -8), ..._0x1ae614(-94, -26));
    _0x42fdce.bezierCurveTo(..._0x1ae614(-84, -44), ..._0x1ae614(-66, -52), ..._0x1ae614(-44, -52));
    _0x42fdce.closePath();
    return _0x42fdce;
  };
  _0x2899a5.save();
  const _0x591f2b = _0x2899a5.createRadialGradient(0, 14, 24, 0, 18, 142);
  _0x591f2b.addColorStop(0, "rgba(16, 20, 28, 0.30)");
  _0x591f2b.addColorStop(0.62, "rgba(16, 20, 28, 0.12)");
  _0x591f2b.addColorStop(1, "rgba(16, 20, 28, 0)");
  _0x2899a5.fillStyle = _0x591f2b;
  _0x2899a5.beginPath();
  _0x2899a5.ellipse(0, 18, 138, 54, 0, 0, Math.PI * 2);
  _0x2899a5.fill();
  _0x2899a5.restore();
  const _0x3ac120 = 16;
  for (let _0x2e0c35 = 0; _0x2e0c35 <= _0x3ac120; _0x2e0c35++) {
    const _0x2924ca = _0x2e0c35 / _0x3ac120;
    const _0x1f82c8 = _0x2924ca * _0x1e7021;
    const _0x1aedd4 = 0.935 + Math.sin(_0x2924ca * Math.PI * 0.68) * 0.065;
    const _0xfb5317 = _0x30f2ed(_0x1f82c8, _0x1aedd4);
    if (_0x2924ca < 0.48) {
      const _0x4b7d83 = Math.round(20 + _0x2924ca * 42);
      _0x2899a5.fillStyle = `rgb(${_0x4b7d83}, ${_0x4b7d83 + 3}, ${_0x4b7d83 + 8})`;
    } else {
      const _0x2eb577 = (_0x2924ca - 0.48) / 0.52;
      const _0x16e857 = Math.round(182 + _0x2eb577 * 62);
      _0x2899a5.fillStyle = `rgb(${_0x16e857}, ${_0x16e857 + 2}, ${Math.min(255, _0x16e857 + 6)})`;
    }
    _0x2899a5.fill(_0xfb5317);
  }
  _0x2899a5.strokeStyle = "rgba(20, 24, 34, 0.48)";
  _0x2899a5.lineWidth = 1.05;
  _0x2899a5.stroke(_0x30f2ed(1.5, 0.94));
  const [_0x4f2bf8, _0x32e3ca] = K(0, -53, _0x1e7021 * 0.36);
  _0x2899a5.save();
  _0x2899a5.beginPath();
  bi(_0x2899a5, _0x4f2bf8 - 8, _0x32e3ca - 2.1, 16, 4.2, 2.1);
  _0x2899a5.fillStyle = "#0e1118";
  _0x2899a5.fill();
  _0x2899a5.strokeStyle = "rgba(255,255,255,0.16)";
  _0x2899a5.lineWidth = 0.6;
  _0x2899a5.stroke();
  _0x2899a5.restore();
  for (const _0xd6905f of [-1, 1]) {
    const _0x438023 = _0xd6905f < 0 ? _0x11805d.lt : _0x11805d.rt;
    const [_0x4bd794, _0x1dea2f] = K(_0xd6905f * 60, -55, _0x1e7021 * 0.28);
    const _0x5ee62b = _0x438023 * 3.8;
    _0x2899a5.save();
    _0x2899a5.translate(_0x4bd794, _0x1dea2f - _0x5ee62b * 0.45);
    _0x2899a5.beginPath();
    _0x2899a5.moveTo(-_0xd6905f * -18, -6);
    _0x2899a5.lineTo(-_0xd6905f * 16, -6);
    _0x2899a5.lineTo(-_0xd6905f * 13, 9.5 - _0x5ee62b * 0.5);
    _0x2899a5.quadraticCurveTo(0, 12.2 - _0x5ee62b * 0.5, -_0xd6905f * -15, 9.5 - _0x5ee62b * 0.5);
    _0x2899a5.closePath();
    const _0x48474a = _0x2899a5.createLinearGradient(0, -6, 0, 12);
    _0x48474a.addColorStop(0, "#12151c");
    _0x48474a.addColorStop(0.55, _0x438023 > 0.1 ? "#44709e" : "#2a2f3a");
    _0x48474a.addColorStop(1, _0x438023 > 0.1 ? "#6ca8df" : "#1b1f27");
    _0x2899a5.fillStyle = _0x48474a;
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = _0x438023 > 0.1 ? "rgba(110, 218, 255, 0.78)" : "rgba(14, 16, 22, 0.45)";
    _0x2899a5.lineWidth = _0x438023 > 0.1 ? 1.15 : 0.7;
    _0x2899a5.stroke();
    _0x2899a5.restore();
  }
  for (const _0x1bd3c5 of [-1, 1]) {
    const _0x32f574 = _0x1bd3c5 < 0 ? _0x11805d.lb : _0x11805d.rb;
    const _0x519a51 = _0x32f574 ? -2.2 : 0;
    const _0x108df3 = (_0x37192f, _0x53bb4c, _0x457ac5 = 0) =>
      K(_0x37192f, _0x53bb4c, _0x1e7021 + _0x519a51 + _0x457ac5);
    const _0x103dfe = (_0x6aebd8) => {
      const _0x4fef7f = new Path2D();
      if (_0x1bd3c5 < 0) {
        _0x4fef7f.moveTo(..._0x108df3(-82, -37, _0x6aebd8));
        _0x4fef7f.bezierCurveTo(
          ..._0x108df3(-75, -53, _0x6aebd8),
          ..._0x108df3(-58, -57, _0x6aebd8),
          ..._0x108df3(-42, -55, _0x6aebd8),
        );
        _0x4fef7f.lineTo(..._0x108df3(-40, -47, _0x6aebd8));
        _0x4fef7f.bezierCurveTo(
          ..._0x108df3(-55, -49, _0x6aebd8),
          ..._0x108df3(-69, -46, _0x6aebd8),
          ..._0x108df3(-76, -32, _0x6aebd8),
        );
      } else {
        _0x4fef7f.moveTo(..._0x108df3(82, -37, _0x6aebd8));
        _0x4fef7f.bezierCurveTo(
          ..._0x108df3(75, -53, _0x6aebd8),
          ..._0x108df3(58, -57, _0x6aebd8),
          ..._0x108df3(42, -55, _0x6aebd8),
        );
        _0x4fef7f.lineTo(..._0x108df3(40, -47, _0x6aebd8));
        _0x4fef7f.bezierCurveTo(
          ..._0x108df3(55, -49, _0x6aebd8),
          ..._0x108df3(69, -46, _0x6aebd8),
          ..._0x108df3(76, -32, _0x6aebd8),
        );
      }
      _0x4fef7f.closePath();
      return _0x4fef7f;
    };
    for (let _0x10f6ed = -6; _0x10f6ed <= 0; _0x10f6ed += 1.5) {
      const _0x169ca9 = (_0x10f6ed + 6) / 6;
      _0x2899a5.fillStyle = _0x32f574
        ? `rgb(${Math.round(45 + _0x169ca9 * 45)}, ${Math.round(78 + _0x169ca9 * 64)}, ${Math.round(115 + _0x169ca9 * 78)})`
        : `rgb(${Math.round(22 + _0x169ca9 * 18)}, ${Math.round(25 + _0x169ca9 * 20)}, ${Math.round(31 + _0x169ca9 * 24)})`;
      _0x2899a5.fill(_0x103dfe(_0x10f6ed));
    }
    const _0x4506d0 = _0x103dfe(0.8);
    const _0x4ac78f = _0x2899a5.createLinearGradient(0, K(0, -40, _0x1e7021)[1], 0, K(0, -57, _0x1e7021)[1]);
    if (_0x32f574) {
      _0x4ac78f.addColorStop(0, "#3e73a8");
      _0x4ac78f.addColorStop(1, "#79c9ff");
    } else {
      _0x4ac78f.addColorStop(0, "#20242e");
      _0x4ac78f.addColorStop(1, "#363d4c");
    }
    _0x2899a5.fillStyle = _0x4ac78f;
    _0x2899a5.fill(_0x4506d0);
    _0x2899a5.strokeStyle = _0x32f574 ? "rgba(130, 228, 255, 0.82)" : "rgba(14, 16, 22, 0.42)";
    _0x2899a5.lineWidth = _0x32f574 ? 1.15 : 0.65;
    _0x2899a5.stroke(_0x4506d0);
    if (_0x32f574) {
      _0x2899a5.save();
      _0x2899a5.shadowColor = "rgba(84, 206, 255, 0.85)";
      _0x2899a5.shadowBlur = 10;
      _0x2899a5.strokeStyle = "rgba(145, 232, 255, 0.78)";
      _0x2899a5.lineWidth = 1.05;
      _0x2899a5.stroke(_0x4506d0);
      _0x2899a5.restore();
    }
  }
  const _0x2687a2 = _0x30f2ed(_0x1e7021, 1);
  const [, _0x40c213] = K(0, 78, _0x1e7021);
  const [, _0xfa896d] = K(0, -53, _0x1e7021);
  const _0x49b9f9 = _0x2899a5.createLinearGradient(0, _0x40c213, 0, _0xfa896d);
  _0x49b9f9.addColorStop(0, "#f9fbfd");
  _0x49b9f9.addColorStop(0.38, "#f0f3f8");
  _0x49b9f9.addColorStop(0.76, "#e2e7f0");
  _0x49b9f9.addColorStop(1, "#d4dce7");
  _0x2899a5.fillStyle = _0x49b9f9;
  _0x2899a5.fill(_0x2687a2);
  _0x2899a5.save();
  _0x2899a5.clip(_0x2687a2);
  const _0x5253e9 = new Path2D();
  _0x5253e9.moveTo(...K(-80, 78, _0x1e7021));
  _0x5253e9.bezierCurveTo(...K(-74, 52, _0x1e7021), ...K(-66, 22, _0x1e7021), ...K(-56, 6, _0x1e7021));
  _0x5253e9.bezierCurveTo(...K(-48, -6, _0x1e7021), ...K(-34, -10, _0x1e7021), ...K(-20, -10, _0x1e7021));
  _0x5253e9.lineTo(...K(20, -10, _0x1e7021));
  _0x5253e9.bezierCurveTo(...K(34, -10, _0x1e7021), ...K(48, -6, _0x1e7021), ...K(56, 6, _0x1e7021));
  _0x5253e9.bezierCurveTo(...K(66, 22, _0x1e7021), ...K(74, 52, _0x1e7021), ...K(80, 78, _0x1e7021));
  _0x5253e9.lineTo(...K(62, 82, _0x1e7021));
  _0x5253e9.lineTo(...K(-62, 82, _0x1e7021));
  _0x5253e9.closePath();
  const _0x58a58c = _0x2899a5.createLinearGradient(0, K(0, 76, _0x1e7021)[1], 0, K(0, -10, _0x1e7021)[1]);
  _0x58a58c.addColorStop(0, "#2c313d");
  _0x58a58c.addColorStop(0.45, "#1f232d");
  _0x58a58c.addColorStop(1, "#161922");
  _0x2899a5.fillStyle = _0x58a58c;
  _0x2899a5.fill(_0x5253e9);
  _0x2899a5.strokeStyle = "rgba(255, 255, 255, 0.35)";
  _0x2899a5.lineWidth = 1;
  _0x2899a5.stroke(_0x5253e9);
  for (const _0x4998b9 of [-1, 1]) {
    const [_0x595132, _0x565567] = K(_0x4998b9 * 90, 38, _0x1e7021);
    const _0x411106 = _0x2899a5.createRadialGradient(_0x595132, _0x565567, 3, _0x595132, _0x565567, 44);
    _0x411106.addColorStop(0, "rgba(255, 255, 255, 0.90)");
    _0x411106.addColorStop(0.55, "rgba(255, 255, 255, 0.25)");
    _0x411106.addColorStop(1, "rgba(255, 255, 255, 0)");
    _0x2899a5.fillStyle = _0x411106;
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x595132, _0x565567, 18, 44, _0x4998b9 * 0.14, 0, Math.PI * 2);
    _0x2899a5.fill();
    _0x2899a5.beginPath();
    _0x2899a5.moveTo(...K(_0x4998b9 * 86, -24, _0x1e7021));
    _0x2899a5.bezierCurveTo(
      ...K(_0x4998b9 * 97, 6, _0x1e7021),
      ...K(_0x4998b9 * 101, 38, _0x1e7021),
      ...K(_0x4998b9 * 96, 72, _0x1e7021),
    );
    _0x2899a5.strokeStyle = "rgba(130, 142, 162, 0.22)";
    _0x2899a5.lineWidth = 1.2;
    _0x2899a5.stroke();
  }
  _0x2899a5.beginPath();
  _0x2899a5.moveTo(...K(-74, -46, _0x1e7021));
  _0x2899a5.bezierCurveTo(...K(-36, -52, _0x1e7021), ...K(36, -52, _0x1e7021), ...K(74, -46, _0x1e7021));
  _0x2899a5.strokeStyle = "rgba(255, 255, 255, 0.85)";
  _0x2899a5.lineWidth = 1.5;
  _0x2899a5.stroke();
  _0x2899a5.restore();
  _0x2899a5.strokeStyle = "rgba(62, 72, 90, 0.38)";
  _0x2899a5.lineWidth = 1.05;
  _0x2899a5.stroke(_0x2687a2);
  const _0x15efcc = _0x11805d.share || !!_0x11805d.touchActive;
  const _0x24dbef = _0x1e7021 + (_0x11805d.share ? 0.3 : 1.4);
  const _0x432c40 = new Path2D();
  _0x432c40.moveTo(...K(-37, -52, _0x1e7021));
  _0x432c40.lineTo(...K(37, -52, _0x1e7021));
  _0x432c40.lineTo(...K(29, -15, _0x1e7021));
  _0x432c40.quadraticCurveTo(...K(0, -13, _0x1e7021), ...K(-29, -15, _0x1e7021));
  _0x432c40.closePath();
  _0x2899a5.fillStyle = "#171b24";
  _0x2899a5.fill(_0x432c40);
  const _0x58adf2 =
    _0x15efcc ||
    _0x11805d.a ||
    _0x11805d.b ||
    _0x11805d.x ||
    _0x11805d.y ||
    _0x11805d.lb ||
    _0x11805d.rb ||
    _0x11805d.lt > 0.1 ||
    _0x11805d.rt > 0.1;
  for (const _0x1ec656 of [-1, 1]) {
    _0x2899a5.save();
    _0x2899a5.beginPath();
    _0x2899a5.moveTo(...K(_0x1ec656 * 35.5, -50.5, _0x1e7021 + 0.9));
    _0x2899a5.lineTo(...K(_0x1ec656 * 28, -16.5, _0x1e7021 + 0.9));
    _0x2899a5.strokeStyle = _0x58adf2 ? "#6ce0ff" : "#3eb8ff";
    _0x2899a5.lineWidth = _0x58adf2 ? 2.2 : 1.7;
    _0x2899a5.lineCap = "round";
    _0x2899a5.shadowColor = _0x58adf2 ? "rgba(72, 212, 255, 0.95)" : "rgba(56, 182, 255, 0.72)";
    _0x2899a5.shadowBlur = _0x58adf2 ? 9 : 6;
    _0x2899a5.stroke();
    _0x2899a5.restore();
  }
  const _0x54e2c4 = new Path2D();
  _0x54e2c4.moveTo(...K(-34, -51, _0x24dbef));
  _0x54e2c4.lineTo(...K(34, -51, _0x24dbef));
  _0x54e2c4.lineTo(...K(26.5, -17, _0x24dbef));
  _0x54e2c4.quadraticCurveTo(...K(0, -15, _0x24dbef), ...K(-26.5, -17, _0x24dbef));
  _0x54e2c4.closePath();
  const _0x22ac5b = _0x2899a5.createLinearGradient(0, K(0, -15, _0x24dbef)[1], 0, K(0, -51, _0x24dbef)[1]);
  _0x22ac5b.addColorStop(0, _0x15efcc ? "#e4f5ff" : "#f8fafd");
  _0x22ac5b.addColorStop(1, _0x15efcc ? "#c9e9ff" : "#e6ebf3");
  _0x2899a5.fillStyle = _0x22ac5b;
  _0x2899a5.fill(_0x54e2c4);
  _0x2899a5.strokeStyle = "rgba(255, 255, 255, 0.78)";
  _0x2899a5.lineWidth = 0.65;
  _0x2899a5.stroke(_0x54e2c4);
  if (_0x11805d.touchActive) {
    const _0x182f7e = Math.max(-1, Math.min(1, _0x11805d.touchX ?? 0)) * 22;
    const _0x98ef73 = -33 + Math.max(-1, Math.min(1, _0x11805d.touchY ?? 0)) * 12;
    const [_0x4188df, _0x10222d] = K(_0x182f7e, _0x98ef73, _0x24dbef + 0.4);
    _0x2899a5.save();
    _0x2899a5.clip(_0x54e2c4);
    const _0x4cbfa8 = _0x2899a5.createRadialGradient(_0x4188df, _0x10222d, 1, _0x4188df, _0x10222d, 12);
    _0x4cbfa8.addColorStop(0, "rgba(78, 206, 255, 0.72)");
    _0x4cbfa8.addColorStop(0.55, "rgba(78, 206, 255, 0.24)");
    _0x4cbfa8.addColorStop(1, "rgba(78, 206, 255, 0)");
    _0x2899a5.fillStyle = _0x4cbfa8;
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x4188df, _0x10222d, 12, _0x627676 * 12, 0, 0, Math.PI * 2);
    _0x2899a5.fill();
    _0x2899a5.restore();
  }
  const [_0x19e298, _0x6ab598] = K(0, -14.2, _0x1e7021 + 1);
  _0x2899a5.save();
  _0x2899a5.beginPath();
  _0x2899a5.arc(_0x19e298, _0x6ab598, 1.4, 0, Math.PI * 2);
  _0x2899a5.fillStyle = "#ffffff";
  _0x2899a5.shadowColor = "rgba(180, 232, 255, 0.95)";
  _0x2899a5.shadowBlur = 5;
  _0x2899a5.fill();
  _0x2899a5.restore();
  for (const [_0x120360, _0x45d5cb] of [
    [-44, _0x11805d.view],
    [44, _0x11805d.menu],
  ]) {
    const [_0x2f0956, _0x3026e7] = K(_0x120360, -39, _0x1e7021);
    const _0x2d7425 = _0x3026e7 - (_0x45d5cb ? 0.3 : 1.4);
    _0x2899a5.save();
    _0x2899a5.translate(_0x2f0956, _0x2d7425);
    _0x2899a5.rotate(_0x120360 < 0 ? -0.24 : 0.24);
    _0x2899a5.beginPath();
    bi(_0x2899a5, -2, -4.4, 4, 8.8, 2);
    _0x2899a5.fillStyle = _0x45d5cb ? "#66d6ff" : "#dce2ec";
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = "rgba(70, 82, 102, 0.28)";
    _0x2899a5.lineWidth = 0.55;
    _0x2899a5.stroke();
    _0x2899a5.restore();
  }
  for (let _0xcdf4f0 = 0; _0xcdf4f0 < 2; _0xcdf4f0++) {
    for (let _0x334287 = -3; _0x334287 <= 3; _0x334287++) {
      const [_0x1fd840, _0x461cb6] = K(_0x334287 * 3.1, -4.5 + _0xcdf4f0 * 3.2, _0x1e7021 + 0.3);
      _0x2899a5.beginPath();
      _0x2899a5.arc(_0x1fd840, _0x461cb6, 0.72, 0, Math.PI * 2);
      _0x2899a5.fillStyle = "rgba(10, 12, 16, 0.85)";
      _0x2899a5.fill();
    }
  }
  const [_0x4941c6, _0x5f2317] = K(0, 8.5, _0x1e7021 + (_0x11805d.guide ? 0.4 : 1.2));
  ua(_0x2899a5, _0x4941c6, _0x5f2317, 0.145, _0x627676 * 0.145, _0x11805d.guide);
  const [_0x1fd6b7, _0x5a5c36] = K(0, 20, _0x1e7021 + 0.8);
  _0x2899a5.save();
  _0x2899a5.beginPath();
  bi(_0x2899a5, _0x1fd6b7 - 5.2, _0x5a5c36 - 1.3, 10.4, 2.6, 1.3);
  _0x2899a5.fillStyle = "#4c5466";
  _0x2899a5.fill();
  _0x2899a5.strokeStyle = "rgba(255,255,255,0.22)";
  _0x2899a5.lineWidth = 0.5;
  _0x2899a5.stroke();
  _0x2899a5.restore();
  const _0x5b2442 = (_0x2dbaed, _0x29b780, _0x1285f7, _0xa64393, _0x58246b) => {
    const [_0x1f3445, _0x2f99e2] = K(_0x2dbaed, _0x29b780, _0x1e7021);
    const _0x51a06a = Math.min(1, Math.hypot(_0x1285f7, _0xa64393));
    const _0xaa66c6 = -_0x1285f7 * 6.8;
    const _0x1b08ef = -_0xa64393 * 6.8 * _0x627676;
    const _0x3e9f46 = _0x51a06a > 0.15 || _0x58246b;
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x1f3445, _0x2f99e2, 16.2, _0x627676 * 16.2, 0, 0, Math.PI * 2);
    const _0x126a1 = _0x2899a5.createLinearGradient(_0x1f3445, _0x2f99e2 - 11, _0x1f3445, _0x2f99e2 + 11);
    _0x126a1.addColorStop(0, "#0a0c11");
    _0x126a1.addColorStop(1, "#1d222c");
    _0x2899a5.fillStyle = _0x126a1;
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = _0x3e9f46 ? "rgba(102, 220, 255, 0.78)" : "rgba(255,255,255,0.09)";
    _0x2899a5.lineWidth = _0x3e9f46 ? 1.2 : 0.65;
    _0x2899a5.stroke();
    if (_0x3e9f46) {
      _0x2899a5.save();
      _0x2899a5.translate(_0x1f3445 + _0xaa66c6, _0x2f99e2 + _0x1b08ef - 4);
      _0x2899a5.scale(1, _0x627676);
      const _0xea69e8 = _0x2899a5.createRadialGradient(0, 0, 3, 0, 0, 20);
      _0xea69e8.addColorStop(0, "rgba(84, 210, 255, 0.50)");
      _0xea69e8.addColorStop(1, "rgba(84, 210, 255, 0)");
      _0x2899a5.fillStyle = _0xea69e8;
      _0x2899a5.beginPath();
      _0x2899a5.arc(0, 0, 20, 0, Math.PI * 2);
      _0x2899a5.fill();
      _0x2899a5.restore();
    }
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(
      _0x1f3445 + _0xaa66c6 * 0.45,
      _0x2f99e2 + _0x1b08ef * 0.45 + 2.4,
      10.8,
      _0x627676 * 10.8,
      0,
      0,
      Math.PI * 2,
    );
    _0x2899a5.fillStyle = "rgba(0,0,0,0.52)";
    _0x2899a5.fill();
    const _0xe978aa = _0x58246b ? 7 : 9.2;
    const _0x427be9 = _0x1f3445 + _0xaa66c6;
    const _0x50525b = _0x2f99e2 + _0x1b08ef - _0xe978aa;
    _0x2899a5.beginPath();
    _0x2899a5.moveTo(_0x1f3445 - 6.3, _0x2f99e2 + 1);
    _0x2899a5.lineTo(_0x427be9 - 8, _0x50525b + 4);
    _0x2899a5.lineTo(_0x427be9 + 8, _0x50525b + 4);
    _0x2899a5.lineTo(_0x1f3445 + 6.3, _0x2f99e2 + 1);
    _0x2899a5.closePath();
    const _0x20e9de = _0x2899a5.createLinearGradient(_0x1f3445 - 7, _0x2f99e2, _0x1f3445 + 7, _0x2f99e2);
    _0x20e9de.addColorStop(0, "#12141a");
    _0x20e9de.addColorStop(0.4, "#363c48");
    _0x20e9de.addColorStop(1, "#0f1116");
    _0x2899a5.fillStyle = _0x20e9de;
    _0x2899a5.fill();
    for (let _0x4e6c19 = 4; _0x4e6c19 >= 0; _0x4e6c19 -= 1.35) {
      _0x2899a5.beginPath();
      _0x2899a5.ellipse(_0x427be9, _0x50525b + _0x4e6c19, 12.6, _0x627676 * 12.6, 0, 0, Math.PI * 2);
      _0x2899a5.fillStyle = _0x4e6c19 > 2 ? "#14171e" : "#252a34";
      _0x2899a5.fill();
    }
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x427be9, _0x50525b, 12.6, _0x627676 * 12.6, 0, 0, Math.PI * 2);
    const _0x528e60 = _0x2899a5.createLinearGradient(_0x427be9 - 10, _0x50525b - 8, _0x427be9 + 10, _0x50525b + 8);
    _0x528e60.addColorStop(0, "#5e6678");
    _0x528e60.addColorStop(0.5, "#373d4a");
    _0x528e60.addColorStop(1, "#1b1f27");
    _0x2899a5.fillStyle = _0x528e60;
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = "rgba(16, 18, 24, 0.40)";
    _0x2899a5.lineWidth = 0.6;
    _0x2899a5.stroke();
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x427be9, _0x50525b + 0.2, 8.6, _0x627676 * 8.6, 0, 0, Math.PI * 2);
    const _0x657874 = _0x2899a5.createRadialGradient(_0x427be9 - 2, _0x50525b - 2, 1, _0x427be9, _0x50525b, 9);
    _0x657874.addColorStop(0, "#3a404e");
    _0x657874.addColorStop(1, "#1c2028");
    _0x2899a5.fillStyle = _0x657874;
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = "rgba(255,255,255,0.11)";
    _0x2899a5.lineWidth = 0.55;
    _0x2899a5.stroke();
  };
  _0x5b2442(-36, 10, _0x11805d.lx, _0x11805d.ly, _0x11805d.ls);
  _0x5b2442(36, 10, _0x11805d.rx, _0x11805d.ry, _0x11805d.rs);
  const _0x83063e = -65;
  const _0x107fae = -20;
  const _0x2dd094 = (_0x5f32c9, _0x54d1af, _0x3794a6, _0x34a004) => {
    const _0x8db200 = _0x34a004 ? 0.6 : 3.2;
    const [_0x407c5f, _0x2bcaa4] = K(_0x83063e + _0x5f32c9, _0x107fae + _0x54d1af, _0x1e7021);
    const _0x2bb22f = _0x2bcaa4 - _0x8db200;
    if (_0x34a004) {
      _0x2899a5.save();
      _0x2899a5.translate(_0x407c5f, _0x2bb22f);
      _0x2899a5.scale(1, _0x627676);
      const _0x3de56e = _0x2899a5.createRadialGradient(0, 0, 1, 0, 0, 14);
      _0x3de56e.addColorStop(0, "rgba(92, 212, 255, 0.78)");
      _0x3de56e.addColorStop(1, "rgba(92, 212, 255, 0)");
      _0x2899a5.fillStyle = _0x3de56e;
      _0x2899a5.beginPath();
      _0x2899a5.arc(0, 0, 14, 0, Math.PI * 2);
      _0x2899a5.fill();
      _0x2899a5.restore();
    }
    const _0x3e315c = (_0x43f9a6) => {
      _0x2899a5.save();
      _0x2899a5.translate(_0x407c5f, _0x2bb22f + _0x43f9a6);
      _0x2899a5.scale(1, _0x627676);
      _0x2899a5.rotate(_0x3794a6);
      _0x2899a5.beginPath();
      _0x2899a5.moveTo(0, -6.2);
      _0x2899a5.lineTo(5.6, -1.6);
      _0x2899a5.lineTo(5.6, 5.2);
      _0x2899a5.quadraticCurveTo(5.6, 6.8, 4, 6.8);
      _0x2899a5.lineTo(-4, 6.8);
      _0x2899a5.quadraticCurveTo(-5.6, 6.8, -5.6, 5.2);
      _0x2899a5.lineTo(-5.6, -1.6);
      _0x2899a5.closePath();
      _0x2899a5.restore();
    };
    _0x3e315c(_0x8db200 + 0.6);
    _0x2899a5.fillStyle = "rgba(72, 84, 106, 0.30)";
    _0x2899a5.fill();
    _0x3e315c(_0x8db200 * 0.55);
    _0x2899a5.fillStyle = _0x34a004 ? "#4caee0" : "#bcc6d6";
    _0x2899a5.fill();
    _0x3e315c(0);
    const _0x5861dc = _0x2899a5.createLinearGradient(_0x407c5f - 5, _0x2bb22f - 5, _0x407c5f + 5, _0x2bb22f + 5);
    if (_0x34a004) {
      _0x5861dc.addColorStop(0, "#eefaff");
      _0x5861dc.addColorStop(1, "#62ceff");
    } else {
      _0x5861dc.addColorStop(0, "#ffffff");
      _0x5861dc.addColorStop(0.65, "#ebf0f7");
      _0x5861dc.addColorStop(1, "#d1dae7");
    }
    _0x2899a5.fillStyle = _0x5861dc;
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = _0x34a004 ? "rgba(255,255,255,0.9)" : "rgba(130, 144, 168, 0.28)";
    _0x2899a5.lineWidth = 0.6;
    _0x2899a5.stroke();
  };
  _0x2dd094(0, 12, Math.PI, _0x11805d.down);
  _0x2dd094(-12, 0, Math.PI / 2, _0x11805d.left);
  _0x2dd094(12, 0, -Math.PI / 2, _0x11805d.right);
  _0x2dd094(0, -12, 0, _0x11805d.up);
  const _0x9eacea = 65;
  const _0x1c52cf = -20;
  const _0x121052 = 14.6;
  const _0x215cb4 = (_0x12d08e, _0x49b52f, _0x324ad3, _0x26d18c) => {
    const _0x247545 = _0x26d18c ? 0.9 : 4;
    const [_0x49f8d4, _0x3372f7] = K(_0x12d08e, _0x49b52f, _0x1e7021);
    const _0x35b789 = _0x3372f7 - _0x247545;
    const _0x55f564 = 7.7;
    const _0x478ca5 = _0x55f564 * _0x627676;
    if (_0x26d18c) {
      _0x2899a5.save();
      _0x2899a5.translate(_0x49f8d4, _0x35b789);
      _0x2899a5.scale(1, _0x627676);
      const _0x26be73 = _0x2899a5.createRadialGradient(0, 0, 2, 0, 0, 18);
      _0x26be73.addColorStop(0, "rgba(72, 198, 255, 0.80)");
      _0x26be73.addColorStop(1, "rgba(72, 198, 255, 0)");
      _0x2899a5.fillStyle = _0x26be73;
      _0x2899a5.beginPath();
      _0x2899a5.arc(0, 0, 18, 0, Math.PI * 2);
      _0x2899a5.fill();
      _0x2899a5.restore();
    }
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x49f8d4, _0x3372f7 + 0.9, _0x55f564 + 0.8, _0x478ca5 + 0.7, 0, 0, Math.PI * 2);
    _0x2899a5.fillStyle = "rgba(65, 76, 98, 0.30)";
    _0x2899a5.fill();
    const _0x4c847e = _0x2899a5.createLinearGradient(
      _0x49f8d4 - _0x55f564,
      _0x35b789,
      _0x49f8d4 + _0x55f564,
      _0x35b789,
    );
    _0x4c847e.addColorStop(0, "#b2bdd0");
    _0x4c847e.addColorStop(0.5, "#e2e9f4");
    _0x4c847e.addColorStop(1, "#9ca8bc");
    _0x2899a5.fillStyle = _0x4c847e;
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x49f8d4, _0x3372f7, _0x55f564, _0x478ca5, 0, 0, Math.PI);
    _0x2899a5.lineTo(_0x49f8d4 - _0x55f564, _0x35b789);
    _0x2899a5.ellipse(_0x49f8d4, _0x35b789, _0x55f564, _0x478ca5, 0, Math.PI, 0, true);
    _0x2899a5.closePath();
    _0x2899a5.fill();
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x49f8d4, _0x35b789, _0x55f564, _0x478ca5, 0, 0, Math.PI * 2);
    const _0x28be06 = _0x2899a5.createRadialGradient(
      _0x49f8d4 - 2.2,
      _0x35b789 - 2,
      0.8,
      _0x49f8d4,
      _0x35b789,
      _0x55f564 + 1.5,
    );
    if (_0x26d18c) {
      _0x28be06.addColorStop(0, "#ffffff");
      _0x28be06.addColorStop(0.52, "#73d3ff");
      _0x28be06.addColorStop(1, "#3e96d4");
    } else {
      _0x28be06.addColorStop(0, "#ffffff");
      _0x28be06.addColorStop(0.65, "#f0f4fa");
      _0x28be06.addColorStop(1, "#d2dae7");
    }
    _0x2899a5.fillStyle = _0x28be06;
    _0x2899a5.fill();
    _0x2899a5.strokeStyle = _0x26d18c ? "rgba(255,255,255,0.92)" : "rgba(126, 139, 162, 0.26)";
    _0x2899a5.lineWidth = 0.6;
    _0x2899a5.stroke();
    _0x2899a5.save();
    _0x2899a5.translate(_0x49f8d4, _0x35b789);
    _0x2899a5.scale(1, _0x627676);
    _0x2899a5.rotate(Math.PI);
    _0x2899a5.strokeStyle = _0x26d18c ? "#ffffff" : "#535d6e";
    _0x2899a5.lineWidth = 1.55;
    _0x2899a5.lineCap = "round";
    _0x2899a5.lineJoin = "round";
    _0x2899a5.beginPath();
    if (_0x324ad3 === "triangle") {
      _0x2899a5.moveTo(0, -4);
      _0x2899a5.lineTo(3.9, 3);
      _0x2899a5.lineTo(-3.9, 3);
      _0x2899a5.closePath();
    } else if (_0x324ad3 === "circle") {
      _0x2899a5.arc(0, 0, 3.7, 0, Math.PI * 2);
    } else if (_0x324ad3 === "cross") {
      _0x2899a5.moveTo(-3.3, -3.3);
      _0x2899a5.lineTo(3.3, 3.3);
      _0x2899a5.moveTo(3.3, -3.3);
      _0x2899a5.lineTo(-3.3, 3.3);
    } else {
      _0x2899a5.rect(-3.3, -3.3, 6.6, 6.6);
    }
    _0x2899a5.stroke();
    _0x2899a5.restore();
    _0x2899a5.beginPath();
    _0x2899a5.ellipse(_0x49f8d4 - 2.6, _0x35b789 - 2.1, 2.3, 1.1, -0.35, 0, Math.PI * 2);
    _0x2899a5.fillStyle = "rgba(255,255,255,0.75)";
    _0x2899a5.fill();
  };
  _0x215cb4(_0x9eacea, _0x1c52cf + _0x121052, "cross", _0x11805d.a);
  _0x215cb4(_0x9eacea - _0x121052, _0x1c52cf, "square", _0x11805d.x);
  _0x215cb4(_0x9eacea + _0x121052, _0x1c52cf, "circle", _0x11805d.b);
  _0x215cb4(_0x9eacea, _0x1c52cf - _0x121052, "triangle", _0x11805d.y);
  _0x2899a5.restore();
}
const Zt = {
  cx: 231,
  cy: 382,
  scale: 1.2,
  tiltY: 0.74,
  shellH: 21,
};
function ot(_0x1f01e8, _0x28a7ed, _0x2b4afe = 0) {
  const _0xfd867b = Math.max(0, Math.min(1, (74 - _0x28a7ed) / 136));
  const _0x1d25b7 = 0.9 + _0xfd867b * 0.16;
  const _0x224eac = -_0x1f01e8 * _0x1d25b7;
  const _0x2e4e9f = -_0x28a7ed * Zt.tiltY * (0.95 + _0xfd867b * 0.07) - _0x2b4afe;
  return [_0x224eac, _0x2e4e9f];
}
function yt(_0x2cc4fa, _0x6f9a07, _0x53f5f7, _0x4d5c1e, _0x29308f) {
  const [_0x1b4de9, _0xc6c157] = ot(_0x2cc4fa, _0x6f9a07, _0x53f5f7);
  const _0x4e9384 = {
    x: Zt.cx + (_0x1b4de9 + _0x4d5c1e) * Zt.scale,
    y: Zt.cy + (_0xc6c157 + _0x29308f) * Zt.scale,
  };
  return _0x4e9384;
}
function ga(_0x18327f) {
  const _0x2561c3 = _0x18327f.tiltX;
  const _0x16f5ca = _0x18327f.tiltY;
  const { cx: _0x18accf, cy: _0x16e463, scale: _0x3619a7, tiltY: _0x2b4621, shellH: _0x3b183e } = Zt;
  const _0x5b99cf = (_0x560bd2, _0x1ac2e9, _0x28b520, _0x28a59a) => {
    const [_0x6854a3, _0x6f1252] = ot(_0x560bd2, _0x1ac2e9, _0x3b183e);
    const _0x4c23ca = -_0x28b520 * 7;
    const _0x346403 = -_0x28a59a * 7 * _0x2b4621;
    const _0x28a601 = {
      x: _0x18accf + (_0x6854a3 + _0x4c23ca + _0x2561c3) * _0x3619a7,
      y: _0x16e463 + (_0x6f1252 + _0x346403 - 9.5 + _0x16f5ca) * _0x3619a7,
    };
    return _0x28a601;
  };
  const _0x43b002 = 57;
  const _0x36addf = -17;
  const _0x3507b4 = 14.8;
  const _0x3c2dbf = (_0x5bce1b, _0x4bd219, _0x6cde14) =>
    yt(_0x5bce1b, _0x4bd219, _0x3b183e + (_0x6cde14 ? 1 : 4.2), _0x2561c3, _0x16f5ca);
  return {
    lStick: _0x5b99cf(-57, -17, _0x18327f.lx, _0x18327f.ly),
    rStick: _0x5b99cf(32, 14, _0x18327f.rx, _0x18327f.ry),
    dpad: yt(-32, 14, _0x3b183e + 3, _0x2561c3, _0x16f5ca),
    dpadUp: yt(-32, 7, _0x3b183e + 3, _0x2561c3, _0x16f5ca),
    dpadDown: yt(-32, 21, _0x3b183e + 3, _0x2561c3, _0x16f5ca),
    dpadLeft: yt(-39, 14, _0x3b183e + 3, _0x2561c3, _0x16f5ca),
    dpadRight: yt(-25, 14, _0x3b183e + 3, _0x2561c3, _0x16f5ca),
    btnA: _0x3c2dbf(_0x43b002, _0x36addf + _0x3507b4, _0x18327f.a),
    btnB: _0x3c2dbf(_0x43b002 + _0x3507b4, _0x36addf, _0x18327f.b),
    btnX: _0x3c2dbf(_0x43b002 - _0x3507b4, _0x36addf, _0x18327f.x),
    btnY: _0x3c2dbf(_0x43b002, _0x36addf - _0x3507b4, _0x18327f.y),
    lb: yt(-54, -49, _0x3b183e, _0x2561c3, _0x16f5ca),
    rb: yt(54, -49, _0x3b183e, _0x2561c3, _0x16f5ca),
    lt: yt(-53, -53, _0x3b183e * 0.55, _0x2561c3, _0x16f5ca),
    rt: yt(53, -53, _0x3b183e * 0.55, _0x2561c3, _0x16f5ca),
    view: yt(-20, -11, _0x3b183e + (_0x18327f.view ? 0.6 : 1.6), _0x2561c3, _0x16f5ca),
    menu: yt(20, -11, _0x3b183e + (_0x18327f.menu ? 0.6 : 1.6), _0x2561c3, _0x16f5ca),
    share: yt(0, -2, _0x3b183e + (_0x18327f.share ? 0.6 : 1.6), _0x2561c3, _0x16f5ca),
    guide: yt(0, -31, _0x3b183e + (_0x18327f.guide ? 0.8 : 2.2), _0x2561c3, _0x16f5ca),
    catLeftGrip: yt(-84, 48, _0x3b183e, _0x2561c3, _0x16f5ca),
    catRightGrip: yt(84, 48, _0x3b183e, _0x2561c3, _0x16f5ca),
  };
}
function pa(_0x4d67da, _0x41b9b8, _0x569d98, _0x21bcc8, _0x3e8c31) {
  _0x4d67da.save();
  _0x4d67da.translate(_0x41b9b8, _0x569d98);
  _0x4d67da.scale(_0x21bcc8, _0x3e8c31);
  _0x4d67da.rotate(Math.PI);
  const _0x3eb58e = new Path2D();
  _0x3eb58e.moveTo(-49, 42);
  _0x3eb58e.bezierCurveTo(-62, 26, -62, 4, -49, -14);
  _0x3eb58e.bezierCurveTo(-49, -29, -47, -48, -42, -55);
  _0x3eb58e.bezierCurveTo(-37, -63, -28, -50, -19, -40);
  _0x3eb58e.quadraticCurveTo(-2, -43, 18, -40);
  _0x3eb58e.bezierCurveTo(26, -49, 35, -60, 42, -58);
  _0x3eb58e.bezierCurveTo(48, -55, 50, -31, 50, -15);
  _0x3eb58e.bezierCurveTo(60, 3, 61, 23, 49, 40);
  _0x3eb58e.bezierCurveTo(36, 56, -34, 58, -49, 42);
  _0x3eb58e.closePath();
  _0x4d67da.fillStyle = "#1d212a";
  _0x4d67da.fill(_0x3eb58e);
  for (const [_0x577e2c, _0x5421de] of [
    [-23, 0.12],
    [23, -0.1],
  ]) {
    _0x4d67da.save();
    _0x4d67da.translate(_0x577e2c, 0);
    _0x4d67da.rotate(_0x5421de);
    _0x4d67da.beginPath();
    _0x4d67da.ellipse(0, 0, 16.4, 14.7, 0, 0, Math.PI * 2);
    _0x4d67da.fillStyle = "#e5f672";
    _0x4d67da.fill();
    _0x4d67da.beginPath();
    _0x4d67da.ellipse(0, 0, 5.5, 10.1, 0, 0, Math.PI * 2);
    _0x4d67da.fillStyle = "#151518";
    _0x4d67da.fill();
    _0x4d67da.restore();
  }
  _0x4d67da.restore();
}
function ne(_0x573925, _0x14ea61, _0x3f98bd, _0x2a4470, _0x465dca, _0x117267) {
  const _0x17bc82 = Math.min(_0x117267, _0x2a4470 * 0.5, _0x465dca * 0.5);
  _0x573925.moveTo(_0x14ea61 + _0x17bc82, _0x3f98bd);
  _0x573925.lineTo(_0x14ea61 + _0x2a4470 - _0x17bc82, _0x3f98bd);
  _0x573925.quadraticCurveTo(_0x14ea61 + _0x2a4470, _0x3f98bd, _0x14ea61 + _0x2a4470, _0x3f98bd + _0x17bc82);
  _0x573925.lineTo(_0x14ea61 + _0x2a4470, _0x3f98bd + _0x465dca - _0x17bc82);
  _0x573925.quadraticCurveTo(
    _0x14ea61 + _0x2a4470,
    _0x3f98bd + _0x465dca,
    _0x14ea61 + _0x2a4470 - _0x17bc82,
    _0x3f98bd + _0x465dca,
  );
  _0x573925.lineTo(_0x14ea61 + _0x17bc82, _0x3f98bd + _0x465dca);
  _0x573925.quadraticCurveTo(_0x14ea61, _0x3f98bd + _0x465dca, _0x14ea61, _0x3f98bd + _0x465dca - _0x17bc82);
  _0x573925.lineTo(_0x14ea61, _0x3f98bd + _0x17bc82);
  _0x573925.quadraticCurveTo(_0x14ea61, _0x3f98bd, _0x14ea61 + _0x17bc82, _0x3f98bd);
  _0x573925.closePath();
}
function ba(_0x29a17b, _0x25187c) {
  const { cx: _0x31e742, cy: _0x103a73, scale: _0x374f8f, tiltY: _0x278d8d, shellH: _0x1b6af9 } = Zt;
  const _0x240e57 = _0x25187c.tiltX;
  const _0x13d15c = _0x25187c.tiltY;
  _0x29a17b.save();
  _0x29a17b.translate(_0x31e742 + _0x240e57, _0x103a73 + _0x13d15c);
  _0x29a17b.scale(_0x374f8f, _0x374f8f);
  const _0x5a79c3 = (_0x399e2e = 0, _0x23a692 = 1) => {
    const _0x1873af = (_0x3aa05d, _0x4c7d05) =>
      ot(_0x3aa05d * _0x23a692, _0x4c7d05 * (0.97 + _0x23a692 * 0.03), _0x399e2e);
    const _0x45ac26 = new Path2D();
    _0x45ac26.moveTo(..._0x1873af(0, -53));
    _0x45ac26.bezierCurveTo(..._0x1873af(26, -53), ..._0x1873af(46, -55), ..._0x1873af(64, -50));
    _0x45ac26.bezierCurveTo(..._0x1873af(80, -45), ..._0x1873af(91, -33), ..._0x1873af(98, -12));
    _0x45ac26.bezierCurveTo(..._0x1873af(107, 12), ..._0x1873af(113, 36), ..._0x1873af(107, 55));
    _0x45ac26.bezierCurveTo(..._0x1873af(103, 68), ..._0x1873af(89, 74), ..._0x1873af(76, 68));
    _0x45ac26.bezierCurveTo(..._0x1873af(63, 62), ..._0x1873af(56, 46), ..._0x1873af(44, 38));
    _0x45ac26.bezierCurveTo(..._0x1873af(34, 32), ..._0x1873af(18, 31), ..._0x1873af(0, 31));
    _0x45ac26.bezierCurveTo(..._0x1873af(-18, 31), ..._0x1873af(-34, 32), ..._0x1873af(-44, 38));
    _0x45ac26.bezierCurveTo(..._0x1873af(-56, 46), ..._0x1873af(-63, 62), ..._0x1873af(-76, 68));
    _0x45ac26.bezierCurveTo(..._0x1873af(-89, 74), ..._0x1873af(-103, 68), ..._0x1873af(-107, 55));
    _0x45ac26.bezierCurveTo(..._0x1873af(-113, 36), ..._0x1873af(-107, 12), ..._0x1873af(-98, -12));
    _0x45ac26.bezierCurveTo(..._0x1873af(-91, -33), ..._0x1873af(-80, -45), ..._0x1873af(-64, -50));
    _0x45ac26.bezierCurveTo(..._0x1873af(-46, -55), ..._0x1873af(-26, -53), ..._0x1873af(0, -53));
    _0x45ac26.closePath();
    return _0x45ac26;
  };
  _0x29a17b.save();
  const _0x2a0a30 = _0x29a17b.createRadialGradient(0, 14, 24, 0, 18, 138);
  _0x2a0a30.addColorStop(0, "rgba(14, 16, 22, 0.34)");
  _0x2a0a30.addColorStop(0.62, "rgba(14, 16, 22, 0.14)");
  _0x2a0a30.addColorStop(1, "rgba(14, 16, 22, 0)");
  _0x29a17b.fillStyle = _0x2a0a30;
  _0x29a17b.beginPath();
  _0x29a17b.ellipse(0, 18, 134, 52, 0, 0, Math.PI * 2);
  _0x29a17b.fill();
  _0x29a17b.restore();
  const _0x3053fb = 16;
  for (let _0x2a7955 = 0; _0x2a7955 <= _0x3053fb; _0x2a7955++) {
    const _0xd6bc2d = _0x2a7955 / _0x3053fb;
    const _0x49e157 = _0xd6bc2d * _0x1b6af9;
    const _0x2a2a32 = 0.935 + Math.sin(_0xd6bc2d * Math.PI * 0.68) * 0.065;
    const _0x539c15 = _0x5a79c3(_0x49e157, _0x2a2a32);
    let _0x36b568;
    if (_0xd6bc2d < 0.25) {
      _0x36b568 = 18 + _0xd6bc2d * 52;
    } else if (_0xd6bc2d < 0.55) {
      _0x36b568 = 31 + (_0xd6bc2d - 0.25) * 30;
    } else if (_0xd6bc2d < 0.85) {
      _0x36b568 = 40 - (_0xd6bc2d - 0.55) * 26;
    } else {
      _0x36b568 = 32 + (_0xd6bc2d - 0.85) * 160;
    }
    const _0x3d0a67 = Math.round(_0x36b568);
    const _0x9b8c2d = Math.round(_0x36b568 + 3);
    const _0x47ba3c = Math.round(_0x36b568 + 9);
    _0x29a17b.fillStyle = `rgb(${_0x3d0a67},${_0x9b8c2d},${_0x47ba3c})`;
    _0x29a17b.fill(_0x539c15);
  }
  _0x29a17b.strokeStyle = "rgba(14, 16, 22, 0.72)";
  _0x29a17b.lineWidth = 1.25;
  _0x29a17b.stroke(_0x5a79c3(1.5, 0.94));
  const [_0x3c6eb2, _0x213a16] = ot(0, -54, _0x1b6af9 * 0.42);
  _0x29a17b.save();
  _0x29a17b.beginPath();
  ne(_0x29a17b, _0x3c6eb2 - 8, _0x213a16 - 2.3, 16, 4.6, 2.3);
  _0x29a17b.fillStyle = "#0d0f14";
  _0x29a17b.fill();
  _0x29a17b.strokeStyle = "rgba(255,255,255,0.10)";
  _0x29a17b.lineWidth = 0.7;
  _0x29a17b.stroke();
  _0x29a17b.restore();
  for (const _0x4c8ca0 of [-1, 1]) {
    const _0x34af89 = _0x4c8ca0 < 0 ? _0x25187c.lt : _0x25187c.rt;
    const [_0x47063f, _0x31d7de] = ot(_0x4c8ca0 * 55, -56, _0x1b6af9 * 0.28);
    const _0x1a687f = _0x34af89 * 3.8;
    _0x29a17b.save();
    _0x29a17b.translate(_0x47063f, _0x31d7de - _0x1a687f * 0.45);
    _0x29a17b.beginPath();
    _0x29a17b.moveTo(-_0x4c8ca0 * -17, -6);
    _0x29a17b.lineTo(-_0x4c8ca0 * 15, -6);
    _0x29a17b.lineTo(-_0x4c8ca0 * 12, 9.5 - _0x1a687f * 0.5);
    _0x29a17b.quadraticCurveTo(0, 12.5 - _0x1a687f * 0.5, -_0x4c8ca0 * -14, 9.5 - _0x1a687f * 0.5);
    _0x29a17b.closePath();
    const _0x3fedec = _0x29a17b.createLinearGradient(0, -6, 0, 12);
    _0x3fedec.addColorStop(0, "#161920");
    _0x3fedec.addColorStop(0.55, _0x34af89 > 0.1 ? "#5c6c82" : "#353b48");
    _0x3fedec.addColorStop(1, _0x34af89 > 0.1 ? "#7990ad" : "#242832");
    _0x29a17b.fillStyle = _0x3fedec;
    _0x29a17b.fill();
    _0x29a17b.strokeStyle = _0x34af89 > 0.1 ? "rgba(139, 232, 255, 0.72)" : "rgba(14, 16, 22, 0.55)";
    _0x29a17b.lineWidth = _0x34af89 > 0.1 ? 1.15 : 0.75;
    _0x29a17b.stroke();
    _0x29a17b.beginPath();
    _0x29a17b.moveTo(-_0x4c8ca0 * -12, 5.5 - _0x1a687f * 0.4);
    _0x29a17b.quadraticCurveTo(0, 8.2 - _0x1a687f * 0.4, -_0x4c8ca0 * 10, 5.5 - _0x1a687f * 0.4);
    _0x29a17b.strokeStyle = _0x34af89 > 0.1 ? "rgba(180,244,255,0.65)" : "rgba(255,255,255,0.14)";
    _0x29a17b.lineWidth = 0.9;
    _0x29a17b.stroke();
    _0x29a17b.restore();
  }
  for (const _0x2a54b7 of [-1, 1]) {
    const _0x2e9977 = _0x2a54b7 < 0 ? _0x25187c.lb : _0x25187c.rb;
    const _0x49027e = _0x2e9977 ? -2.2 : 0;
    const _0x2ee413 = (_0x1b71b4, _0x5c21c3, _0x13d945 = 0) =>
      ot(_0x1b71b4, _0x5c21c3, _0x1b6af9 + _0x49027e + _0x13d945);
    const _0x5622e0 = (_0x5a0d88) => {
      const _0x228006 = new Path2D();
      if (_0x2a54b7 < 0) {
        _0x228006.moveTo(..._0x2ee413(-83, -39, _0x5a0d88));
        _0x228006.bezierCurveTo(
          ..._0x2ee413(-76, -58, _0x5a0d88),
          ..._0x2ee413(-52, -64, _0x5a0d88),
          ..._0x2ee413(-30, -58, _0x5a0d88),
        );
        _0x228006.lineTo(..._0x2ee413(-28, -48, _0x5a0d88));
        _0x228006.bezierCurveTo(
          ..._0x2ee413(-50, -52, _0x5a0d88),
          ..._0x2ee413(-68, -48, _0x5a0d88),
          ..._0x2ee413(-76, -33, _0x5a0d88),
        );
      } else {
        _0x228006.moveTo(..._0x2ee413(83, -39, _0x5a0d88));
        _0x228006.bezierCurveTo(
          ..._0x2ee413(76, -58, _0x5a0d88),
          ..._0x2ee413(52, -64, _0x5a0d88),
          ..._0x2ee413(30, -58, _0x5a0d88),
        );
        _0x228006.lineTo(..._0x2ee413(28, -48, _0x5a0d88));
        _0x228006.bezierCurveTo(
          ..._0x2ee413(50, -52, _0x5a0d88),
          ..._0x2ee413(68, -48, _0x5a0d88),
          ..._0x2ee413(76, -33, _0x5a0d88),
        );
      }
      _0x228006.closePath();
      return _0x228006;
    };
    for (let _0x587b5a = -7; _0x587b5a <= 0; _0x587b5a += 1.5) {
      const _0x57d81e = (_0x587b5a + 7) / 7;
      _0x29a17b.fillStyle = _0x2e9977
        ? `rgb(${Math.round(52 + _0x57d81e * 38)}, ${Math.round(66 + _0x57d81e * 46)}, ${Math.round(86 + _0x57d81e * 56)})`
        : `rgb(${Math.round(28 + _0x57d81e * 24)}, ${Math.round(31 + _0x57d81e * 26)}, ${Math.round(39 + _0x57d81e * 30)})`;
      _0x29a17b.fill(_0x5622e0(_0x587b5a));
    }
    const _0x921a50 = _0x5622e0(0.8);
    const _0x3bc642 = _0x29a17b.createLinearGradient(0, ot(0, -42, _0x1b6af9)[1], 0, ot(0, -64, _0x1b6af9)[1]);
    if (_0x2e9977) {
      _0x3bc642.addColorStop(0, "#4f6078");
      _0x3bc642.addColorStop(1, "#7a91b0");
    } else {
      _0x3bc642.addColorStop(0, "#323744");
      _0x3bc642.addColorStop(0.55, "#474e5e");
      _0x3bc642.addColorStop(1, "#586073");
    }
    _0x29a17b.fillStyle = _0x3bc642;
    _0x29a17b.fill(_0x921a50);
    _0x29a17b.strokeStyle = _0x2e9977 ? "rgba(142, 233, 255, 0.78)" : "rgba(16, 18, 24, 0.45)";
    _0x29a17b.lineWidth = _0x2e9977 ? 1.2 : 0.75;
    _0x29a17b.stroke(_0x921a50);
    if (_0x2e9977) {
      _0x29a17b.save();
      _0x29a17b.shadowColor = "rgba(110, 224, 255, 0.85)";
      _0x29a17b.shadowBlur = 10;
      _0x29a17b.strokeStyle = "rgba(152, 236, 255, 0.72)";
      _0x29a17b.lineWidth = 1.1;
      _0x29a17b.stroke(_0x921a50);
      _0x29a17b.restore();
    }
  }
  const _0x237073 = _0x5a79c3(_0x1b6af9, 1);
  const [, _0x1883b7] = ot(0, 74, _0x1b6af9);
  const [, _0x11be40] = ot(0, -55, _0x1b6af9);
  const _0xa901d9 = _0x29a17b.createLinearGradient(0, _0x1883b7, 0, _0x11be40);
  _0xa901d9.addColorStop(0, "#474e5d");
  _0xa901d9.addColorStop(0.28, "#393f4c");
  _0xa901d9.addColorStop(0.7, "#2b303a");
  _0xa901d9.addColorStop(1, "#232730");
  _0x29a17b.fillStyle = _0xa901d9;
  _0x29a17b.fill(_0x237073);
  _0x29a17b.save();
  _0x29a17b.clip(_0x237073);
  const _0x32baa7 = _0x29a17b.createRadialGradient(
    0,
    (_0x1883b7 + _0x11be40) * 0.46,
    12,
    0,
    (_0x1883b7 + _0x11be40) * 0.46,
    118,
  );
  _0x32baa7.addColorStop(0, "rgba(255, 255, 255, 0.14)");
  _0x32baa7.addColorStop(0.55, "rgba(255, 255, 255, 0.04)");
  _0x32baa7.addColorStop(1, "rgba(0, 0, 0, 0.16)");
  _0x29a17b.fillStyle = _0x32baa7;
  _0x29a17b.fillRect(-135, _0x1883b7 - 10, 270, _0x11be40 - _0x1883b7 + 30);
  for (const _0x1fcf12 of [-1, 1]) {
    const [_0xd2c696, _0x210f3f] = ot(_0x1fcf12 * 86, 36, _0x1b6af9);
    const _0x3d0889 = _0x29a17b.createRadialGradient(_0xd2c696, _0x210f3f, 4, _0xd2c696, _0x210f3f, 44);
    _0x3d0889.addColorStop(0, "rgba(255, 255, 255, 0.15)");
    _0x3d0889.addColorStop(0.6, "rgba(255, 255, 255, 0.04)");
    _0x3d0889.addColorStop(1, "rgba(255, 255, 255, 0)");
    _0x29a17b.fillStyle = _0x3d0889;
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0xd2c696, _0x210f3f, 24, 42, _0x1fcf12 * 0.25, 0, Math.PI * 2);
    _0x29a17b.fill();
    _0x29a17b.beginPath();
    _0x29a17b.moveTo(...ot(_0x1fcf12 * 79, -34, _0x1b6af9));
    _0x29a17b.bezierCurveTo(
      ...ot(_0x1fcf12 * 90, -2, _0x1b6af9),
      ...ot(_0x1fcf12 * 95, 28, _0x1b6af9),
      ...ot(_0x1fcf12 * 84, 65, _0x1b6af9),
    );
    _0x29a17b.strokeStyle = "rgba(255,255,255,0.09)";
    _0x29a17b.lineWidth = 2.4;
    _0x29a17b.stroke();
    _0x29a17b.beginPath();
    _0x29a17b.moveTo(...ot(_0x1fcf12 * 56, 20, _0x1b6af9));
    _0x29a17b.bezierCurveTo(
      ...ot(_0x1fcf12 * 68, 35, _0x1b6af9),
      ...ot(_0x1fcf12 * 73, 52, _0x1b6af9),
      ...ot(_0x1fcf12 * 76, 67, _0x1b6af9),
    );
    _0x29a17b.strokeStyle = "rgba(0,0,0,0.26)";
    _0x29a17b.lineWidth = 2.2;
    _0x29a17b.stroke();
  }
  _0x29a17b.beginPath();
  _0x29a17b.moveTo(...ot(-74, -46, _0x1b6af9));
  _0x29a17b.bezierCurveTo(...ot(-40, -54, _0x1b6af9), ...ot(40, -54, _0x1b6af9), ...ot(74, -46, _0x1b6af9));
  _0x29a17b.strokeStyle = "rgba(255, 255, 255, 0.22)";
  _0x29a17b.lineWidth = 1.4;
  _0x29a17b.stroke();
  _0x29a17b.restore();
  _0x29a17b.strokeStyle = "rgba(16, 18, 24, 0.72)";
  _0x29a17b.lineWidth = 1.3;
  _0x29a17b.stroke(_0x237073);
  const [_0x388ace, _0x6e39b7] = ot(0, -31, _0x1b6af9);
  const _0x38fe6e = _0x6e39b7 - (_0x25187c.guide ? 0.8 : 2.2);
  const _0x4d7534 = 11.8;
  const _0x25f321 = _0x4d7534 * _0x278d8d;
  _0x29a17b.save();
  _0x29a17b.beginPath();
  _0x29a17b.ellipse(_0x388ace, _0x6e39b7 + 0.5, _0x4d7534 + 1.4, _0x25f321 + 1, 0, 0, Math.PI * 2);
  _0x29a17b.fillStyle = "rgba(12, 14, 20, 0.72)";
  _0x29a17b.fill();
  _0x29a17b.beginPath();
  _0x29a17b.ellipse(_0x388ace, _0x6e39b7 - 0.2, _0x4d7534, _0x25f321, 0, 0, Math.PI * 2);
  _0x29a17b.fillStyle = "#a8b2c0";
  _0x29a17b.fill();
  _0x29a17b.beginPath();
  _0x29a17b.ellipse(_0x388ace, _0x38fe6e, _0x4d7534, _0x25f321, 0, 0, Math.PI * 2);
  const _0x62e627 = _0x29a17b.createRadialGradient(
    _0x388ace - 2.5,
    _0x38fe6e - 2,
    1,
    _0x388ace,
    _0x38fe6e,
    _0x4d7534 + 1,
  );
  _0x62e627.addColorStop(0, "#ffffff");
  _0x62e627.addColorStop(0.68, "#eef3f9");
  _0x62e627.addColorStop(1, "#c6cfd9");
  _0x29a17b.fillStyle = _0x62e627;
  _0x29a17b.shadowColor = _0x25187c.guide ? "rgba(229, 246, 114, 0.85)" : "rgba(225, 244, 255, 0.52)";
  _0x29a17b.shadowBlur = _0x25187c.guide ? 13 : 8;
  _0x29a17b.fill();
  _0x29a17b.shadowBlur = 0;
  _0x29a17b.strokeStyle = "rgba(24, 27, 34, 0.32)";
  _0x29a17b.lineWidth = 0.75;
  _0x29a17b.stroke();
  pa(_0x29a17b, _0x388ace, _0x38fe6e + 0.3, 0.14, _0x278d8d * 0.14);
  _0x29a17b.restore();
  const _0x1ac39a = {
    lx: -20,
    ly: -11,
    r: 4.8,
    kind: "view",
    active: _0x25187c.view,
  };
  const _0x5a8e5d = {
    lx: 20,
    ly: -11,
    r: 4.8,
    kind: "menu",
    active: _0x25187c.menu,
  };
  const _0x405075 = {
    lx: 0,
    ly: -2,
    r: 4.5,
    kind: "share",
    active: _0x25187c.share,
  };
  const _0x214493 = [_0x1ac39a, _0x5a8e5d, _0x405075];
  for (const _0x2d29f8 of _0x214493) {
    const [_0x2de797, _0xcb2660] = ot(_0x2d29f8.lx, _0x2d29f8.ly, _0x1b6af9);
    const _0x53d0de = _0xcb2660 - (_0x2d29f8.active ? 0.6 : 1.6);
    _0x29a17b.beginPath();
    if (_0x2d29f8.kind === "share") {
      ne(_0x29a17b, _0x2de797 - 5.4, _0xcb2660 - 2.4, 10.8, 5.6, 2.5);
    } else {
      _0x29a17b.ellipse(_0x2de797, _0xcb2660 + 0.3, _0x2d29f8.r, _0x2d29f8.r * _0x278d8d, 0, 0, Math.PI * 2);
    }
    _0x29a17b.fillStyle = "rgba(12, 14, 20, 0.78)";
    _0x29a17b.fill();
    _0x29a17b.beginPath();
    if (_0x2d29f8.kind === "share") {
      ne(_0x29a17b, _0x2de797 - 5.4, _0x53d0de - 2.8, 10.8, 5.6, 2.5);
    } else {
      _0x29a17b.ellipse(_0x2de797, _0x53d0de, _0x2d29f8.r, _0x2d29f8.r * _0x278d8d, 0, 0, Math.PI * 2);
    }
    _0x29a17b.fillStyle = _0x2d29f8.active ? "#4b5a70" : "#2a2f3a";
    _0x29a17b.fill();
    _0x29a17b.strokeStyle = _0x2d29f8.active ? "rgba(142, 233, 255, 0.75)" : "rgba(255, 255, 255, 0.12)";
    _0x29a17b.lineWidth = 0.65;
    _0x29a17b.stroke();
    _0x29a17b.strokeStyle = _0x2d29f8.active ? "#ffffff" : "rgba(176, 186, 204, 0.72)";
    _0x29a17b.lineWidth = 0.7;
    if (_0x2d29f8.kind === "menu") {
      for (const _0x3e2f25 of [-1.2, 0, 1.2]) {
        _0x29a17b.beginPath();
        _0x29a17b.moveTo(_0x2de797 - 2.1, _0x53d0de + _0x3e2f25);
        _0x29a17b.lineTo(_0x2de797 + 2.1, _0x53d0de + _0x3e2f25);
        _0x29a17b.stroke();
      }
    } else if (_0x2d29f8.kind === "view") {
      _0x29a17b.strokeRect(_0x2de797 - 2.1, _0x53d0de - 1.3, 2.7, 1.8);
      _0x29a17b.strokeRect(_0x2de797 - 0.6, _0x53d0de - 0.4, 2.7, 1.8);
    } else {
      _0x29a17b.beginPath();
      _0x29a17b.moveTo(_0x2de797, _0x53d0de + 1.3);
      _0x29a17b.lineTo(_0x2de797, _0x53d0de - 1.1);
      _0x29a17b.moveTo(_0x2de797 - 1.5, _0x53d0de + 0.1);
      _0x29a17b.lineTo(_0x2de797, _0x53d0de + 1.5);
      _0x29a17b.lineTo(_0x2de797 + 1.5, _0x53d0de + 0.1);
      _0x29a17b.stroke();
    }
  }
  const _0x232576 = (_0x486a43, _0x19a0b3, _0x3258e6, _0x493637, _0x57a7e6) => {
    const [_0x20f3fb, _0x15fe8c] = ot(_0x486a43, _0x19a0b3, _0x1b6af9);
    const _0x45abcd = Math.min(1, Math.hypot(_0x3258e6, _0x493637));
    const _0x2dfd9e = 7;
    const _0x42a5c9 = _0x278d8d * 7;
    const _0x1c95b8 = -_0x3258e6 * _0x2dfd9e;
    const _0x4a3a43 = -_0x493637 * _0x42a5c9;
    const _0x179c3d = _0x45abcd > 0.15 || _0x57a7e6;
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x20f3fb, _0x15fe8c, 17.2, _0x278d8d * 17.2, 0, 0, Math.PI * 2);
    const _0x1b43d7 = _0x29a17b.createLinearGradient(_0x20f3fb, _0x15fe8c - 12, _0x20f3fb, _0x15fe8c + 12);
    _0x1b43d7.addColorStop(0, "#0c0e13");
    _0x1b43d7.addColorStop(1, "#20242d");
    _0x29a17b.fillStyle = _0x1b43d7;
    _0x29a17b.fill();
    _0x29a17b.strokeStyle = _0x179c3d ? "rgba(118, 224, 255, 0.72)" : "rgba(255,255,255,0.08)";
    _0x29a17b.lineWidth = _0x179c3d ? 1.25 : 0.75;
    _0x29a17b.stroke();
    if (_0x179c3d) {
      _0x29a17b.save();
      _0x29a17b.translate(_0x20f3fb + _0x1c95b8, _0x15fe8c + _0x4a3a43 - 4);
      _0x29a17b.scale(1, _0x278d8d);
      const _0x299293 = _0x29a17b.createRadialGradient(0, 0, 3, 0, 0, 21);
      _0x299293.addColorStop(0, "rgba(110, 225, 255, 0.50)");
      _0x299293.addColorStop(1, "rgba(110, 225, 255, 0)");
      _0x29a17b.fillStyle = _0x299293;
      _0x29a17b.beginPath();
      _0x29a17b.arc(0, 0, 21, 0, Math.PI * 2);
      _0x29a17b.fill();
      _0x29a17b.restore();
    }
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(
      _0x20f3fb + _0x1c95b8 * 0.45,
      _0x15fe8c + _0x4a3a43 * 0.45 + 2.5,
      11.5,
      _0x278d8d * 11.5,
      0,
      0,
      Math.PI * 2,
    );
    _0x29a17b.fillStyle = "rgba(0,0,0,0.52)";
    _0x29a17b.fill();
    const _0x4f24fc = _0x57a7e6 ? 7.2 : 9.5;
    const _0x29fe46 = _0x20f3fb + _0x1c95b8;
    const _0x4b59d0 = _0x15fe8c + _0x4a3a43 - _0x4f24fc;
    _0x29a17b.beginPath();
    _0x29a17b.moveTo(_0x20f3fb - 6.8, _0x15fe8c + 1);
    _0x29a17b.lineTo(_0x29fe46 - 8.5, _0x4b59d0 + 4);
    _0x29a17b.lineTo(_0x29fe46 + 8.5, _0x4b59d0 + 4);
    _0x29a17b.lineTo(_0x20f3fb + 6.8, _0x15fe8c + 1);
    _0x29a17b.closePath();
    const _0x34c5e3 = _0x29a17b.createLinearGradient(_0x20f3fb - 7, _0x15fe8c, _0x20f3fb + 7, _0x15fe8c);
    _0x34c5e3.addColorStop(0, "#12141a");
    _0x34c5e3.addColorStop(0.4, "#363c48");
    _0x34c5e3.addColorStop(0.75, "#1f232b");
    _0x34c5e3.addColorStop(1, "#0f1116");
    _0x29a17b.fillStyle = _0x34c5e3;
    _0x29a17b.fill();
    for (let _0x8d6ea7 = 4.2; _0x8d6ea7 >= 0; _0x8d6ea7 -= 1.4) {
      _0x29a17b.beginPath();
      _0x29a17b.ellipse(_0x29fe46, _0x4b59d0 + _0x8d6ea7, 13.4, _0x278d8d * 13.4, 0, 0, Math.PI * 2);
      _0x29a17b.fillStyle = _0x8d6ea7 > 2 ? "#14171e" : "#262b35";
      _0x29a17b.fill();
    }
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x29fe46, _0x4b59d0, 13.4, _0x278d8d * 13.4, 0, 0, Math.PI * 2);
    const _0x36d95b = _0x29a17b.createLinearGradient(_0x29fe46 - 11, _0x4b59d0 - 9, _0x29fe46 + 11, _0x4b59d0 + 9);
    _0x36d95b.addColorStop(0, "#646c7e");
    _0x36d95b.addColorStop(0.45, "#3c4250");
    _0x36d95b.addColorStop(1, "#1d2028");
    _0x29a17b.fillStyle = _0x36d95b;
    _0x29a17b.fill();
    _0x29a17b.strokeStyle = "rgba(16, 18, 24, 0.45)";
    _0x29a17b.lineWidth = 0.7;
    _0x29a17b.stroke();
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x29fe46, _0x4b59d0 + 0.4, 8.8, _0x278d8d * 8.8, 0, 0, Math.PI * 2);
    const _0x30c258 = _0x29a17b.createLinearGradient(_0x29fe46, _0x4b59d0 - 6, _0x29fe46, _0x4b59d0 + 7);
    _0x30c258.addColorStop(0, "#16181f");
    _0x30c258.addColorStop(0.6, "#262b34");
    _0x30c258.addColorStop(1, "#3f4656");
    _0x29a17b.fillStyle = _0x30c258;
    _0x29a17b.fill();
    _0x29a17b.strokeStyle = "rgba(255,255,255,0.12)";
    _0x29a17b.lineWidth = 0.6;
    _0x29a17b.stroke();
  };
  _0x232576(-57, -17, _0x25187c.lx, _0x25187c.ly, _0x25187c.ls);
  const [_0x3b7952, _0x10159c] = ot(-32, 14, _0x1b6af9);
  const _0x1d4879 = (_0x25187c.left ? 1.8 : 0) - (_0x25187c.right ? 1.8 : 0);
  const _0x496a70 = ((_0x25187c.up ? 1.8 : 0) - (_0x25187c.down ? 1.8 : 0)) * _0x278d8d;
  const _0x9d372 = _0x25187c.up || _0x25187c.down || _0x25187c.left || _0x25187c.right;
  _0x29a17b.save();
  _0x29a17b.translate(_0x3b7952, _0x10159c);
  _0x29a17b.beginPath();
  _0x29a17b.ellipse(0, 0.5, 16, _0x278d8d * 16, 0, 0, Math.PI * 2);
  _0x29a17b.fillStyle = "#111319";
  _0x29a17b.fill();
  _0x29a17b.strokeStyle = _0x9d372 ? "rgba(118, 224, 255, 0.65)" : "rgba(255,255,255,0.07)";
  _0x29a17b.lineWidth = _0x9d372 ? 1.1 : 0.7;
  _0x29a17b.stroke();
  _0x29a17b.save();
  _0x29a17b.translate(_0x1d4879 * 0.65, _0x496a70 * 0.65 - 3.2);
  _0x29a17b.scale(1, _0x278d8d);
  _0x29a17b.beginPath();
  for (let _0x37e633 = 0; _0x37e633 < 8; _0x37e633++) {
    const _0x5a0ae4 = (_0x37e633 * Math.PI) / 4 + Math.PI / 8;
    const _0x1b0afa = Math.cos(_0x5a0ae4) * 13.6;
    const _0x3f61ac = Math.sin(_0x5a0ae4) * 13.6 + 4.2;
    if (_0x37e633 === 0) {
      _0x29a17b.moveTo(_0x1b0afa, _0x3f61ac);
    } else {
      _0x29a17b.lineTo(_0x1b0afa, _0x3f61ac);
    }
  }
  _0x29a17b.closePath();
  _0x29a17b.fillStyle = "#14171e";
  _0x29a17b.fill();
  const _0x2ebfd4 = [];
  for (let _0x30b782 = 0; _0x30b782 < 8; _0x30b782++) {
    const _0x111e48 = (_0x30b782 * Math.PI) / 4 + Math.PI / 8;
    _0x2ebfd4.push([Math.cos(_0x111e48) * 13.6, Math.sin(_0x111e48) * 13.6]);
  }
  const _0x524690 = ["#4f5668", "#3e4454", "#282d37", "#222630", "#2b303b", "#383e4c", "#474e5f", "#575f73"];
  for (let _0x396eb5 = 0; _0x396eb5 < 8; _0x396eb5++) {
    const _0x9a7c23 = _0x2ebfd4[_0x396eb5];
    const _0xcfae15 = _0x2ebfd4[(_0x396eb5 + 1) % 8];
    _0x29a17b.beginPath();
    _0x29a17b.moveTo(0, 0);
    _0x29a17b.lineTo(_0x9a7c23[0], _0x9a7c23[1]);
    _0x29a17b.lineTo(_0xcfae15[0], _0xcfae15[1]);
    _0x29a17b.closePath();
    _0x29a17b.fillStyle = _0x524690[_0x396eb5];
    _0x29a17b.fill();
  }
  _0x29a17b.beginPath();
  _0x2ebfd4.forEach((_0x3c03b7, _0x1a078b) =>
    _0x1a078b === 0 ? _0x29a17b.moveTo(_0x3c03b7[0], _0x3c03b7[1]) : _0x29a17b.lineTo(_0x3c03b7[0], _0x3c03b7[1]),
  );
  _0x29a17b.closePath();
  _0x29a17b.strokeStyle = "rgba(14, 16, 22, 0.45)";
  _0x29a17b.lineWidth = 0.75;
  _0x29a17b.stroke();
  _0x29a17b.fillStyle = "#60687c";
  _0x29a17b.beginPath();
  ne(_0x29a17b, -3.6, -12, 7.2, 24, 2);
  ne(_0x29a17b, -12, -3.6, 24, 7.2, 2);
  _0x29a17b.fill();
  _0x29a17b.strokeStyle = "rgba(255,255,255,0.14)";
  _0x29a17b.lineWidth = 0.55;
  _0x29a17b.stroke();
  const _0x4da9e6 = {
    on: _0x25187c.down,
    x: -3.2,
    y: -11.4,
    w: 6.4,
    h: 7.8,
  };
  const _0x2b5d33 = {
    on: _0x25187c.up,
    x: -3.2,
    y: 3.6,
    w: 6.4,
    h: 7.8,
  };
  const _0x1e9a6d = {
    on: _0x25187c.right,
    x: -11.4,
    y: -3.2,
    w: 7.8,
    h: 6.4,
  };
  const _0x31601a = {
    on: _0x25187c.left,
    x: 3.6,
    y: -3.2,
    w: 7.8,
    h: 6.4,
  };
  const _0x40bd0b = [_0x4da9e6, _0x2b5d33, _0x1e9a6d, _0x31601a];
  for (const _0x37e4e9 of _0x40bd0b) {
    if (_0x37e4e9.on) {
      _0x29a17b.save();
      _0x29a17b.fillStyle = "#92ebff";
      _0x29a17b.shadowColor = "rgba(110, 224, 255, 0.95)";
      _0x29a17b.shadowBlur = 9;
      _0x29a17b.beginPath();
      ne(_0x29a17b, _0x37e4e9.x, _0x37e4e9.y, _0x37e4e9.w, _0x37e4e9.h, 2);
      _0x29a17b.fill();
      _0x29a17b.restore();
    }
  }
  _0x29a17b.beginPath();
  _0x29a17b.arc(0, 0, 3.2, 0, Math.PI * 2);
  _0x29a17b.fillStyle = "#242832";
  _0x29a17b.fill();
  _0x29a17b.restore();
  _0x29a17b.restore();
  _0x232576(32, 14, _0x25187c.rx, _0x25187c.ry, _0x25187c.rs);
  const _0x58cf55 = 57;
  const _0x57cb71 = -17;
  const _0x556f43 = 14.8;
  const _0x3f776e = (_0x163e97, _0x1d7015, _0x1f1cfe, _0x450661, _0x5aa26f, _0x34cc98) => {
    const _0x4f2441 = _0x34cc98 ? 1 : 4.2;
    const [_0x169a39, _0x3f1ecb] = ot(_0x163e97, _0x1d7015, _0x1b6af9);
    const _0x19469f = _0x3f1ecb - _0x4f2441;
    const _0x279ec0 = 7.9;
    const _0x3604f1 = _0x279ec0 * _0x278d8d;
    if (_0x34cc98) {
      _0x29a17b.save();
      _0x29a17b.translate(_0x169a39, _0x19469f);
      _0x29a17b.scale(1, _0x278d8d);
      const _0x13d1a2 = _0x29a17b.createRadialGradient(0, 0, 2, 0, 0, 18);
      _0x13d1a2.addColorStop(0, _0x5aa26f);
      _0x13d1a2.addColorStop(1, "rgba(0,0,0,0)");
      _0x29a17b.fillStyle = _0x13d1a2;
      _0x29a17b.beginPath();
      _0x29a17b.arc(0, 0, 18, 0, Math.PI * 2);
      _0x29a17b.fill();
      _0x29a17b.restore();
    }
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x169a39, _0x3f1ecb + 1, _0x279ec0 + 0.9, _0x3604f1 + 0.8, 0, 0, Math.PI * 2);
    _0x29a17b.fillStyle = "rgba(10, 12, 18, 0.78)";
    _0x29a17b.fill();
    const _0x36bade = _0x29a17b.createLinearGradient(
      _0x169a39 - _0x279ec0,
      _0x19469f,
      _0x169a39 + _0x279ec0,
      _0x19469f,
    );
    _0x36bade.addColorStop(0, "#141720");
    _0x36bade.addColorStop(0.45, "#343a48");
    _0x36bade.addColorStop(1, "#10131a");
    _0x29a17b.fillStyle = _0x36bade;
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x169a39, _0x3f1ecb, _0x279ec0, _0x3604f1, 0, 0, Math.PI);
    _0x29a17b.lineTo(_0x169a39 - _0x279ec0, _0x19469f);
    _0x29a17b.ellipse(_0x169a39, _0x19469f, _0x279ec0, _0x3604f1, 0, Math.PI, 0, true);
    _0x29a17b.closePath();
    _0x29a17b.fill();
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x169a39, _0x19469f, _0x279ec0, _0x3604f1, 0, 0, Math.PI * 2);
    const _0x150f2d = _0x29a17b.createRadialGradient(
      _0x169a39 - 2.4,
      _0x19469f - 2.2,
      0.8,
      _0x169a39,
      _0x19469f,
      _0x279ec0 + 1.5,
    );
    if (_0x34cc98) {
      _0x150f2d.addColorStop(0, "#ffffff");
      _0x150f2d.addColorStop(0.35, _0x450661);
      _0x150f2d.addColorStop(1, "#1c2028");
    } else {
      _0x150f2d.addColorStop(0, "#525b6e");
      _0x150f2d.addColorStop(0.46, "#272d38");
      _0x150f2d.addColorStop(1, "#151820");
    }
    _0x29a17b.fillStyle = _0x150f2d;
    _0x29a17b.fill();
    _0x29a17b.strokeStyle = _0x34cc98 ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.14)";
    _0x29a17b.lineWidth = _0x34cc98 ? 0.95 : 0.65;
    _0x29a17b.stroke();
    _0x29a17b.save();
    _0x29a17b.translate(_0x169a39, _0x19469f);
    _0x29a17b.scale(1, _0x278d8d);
    _0x29a17b.rotate(Math.PI);
    _0x29a17b.fillStyle = _0x34cc98 ? "#ffffff" : _0x450661;
    _0x29a17b.font = '800 9.8px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", sans-serif';
    _0x29a17b.textAlign = "center";
    _0x29a17b.textBaseline = "middle";
    _0x29a17b.fillText(_0x1f1cfe, 0, 0.5);
    _0x29a17b.restore();
    _0x29a17b.beginPath();
    _0x29a17b.ellipse(_0x169a39 - 2.6, _0x19469f - 2.2, 2.3, 1.15, -0.35, 0, Math.PI * 2);
    _0x29a17b.fillStyle = "rgba(255,255,255,0.34)";
    _0x29a17b.fill();
  };
  _0x3f776e(_0x58cf55, _0x57cb71 + _0x556f43, "A", "#4ad66d", "rgba(74, 214, 109, 0.80)", _0x25187c.a);
  _0x3f776e(_0x58cf55 - _0x556f43, _0x57cb71, "X", "#4aa8ff", "rgba(74, 168, 255, 0.74)", _0x25187c.x);
  _0x3f776e(_0x58cf55 + _0x556f43, _0x57cb71, "B", "#f25555", "rgba(242, 85, 85, 0.74)", _0x25187c.b);
  _0x3f776e(_0x58cf55, _0x57cb71 - _0x556f43, "Y", "#f4c531", "rgba(244, 197, 49, 0.74)", _0x25187c.y);
  _0x29a17b.restore();
}
const de = {
  connected: false,
  lx: 0,
  ly: 0,
  rx: 0,
  ry: 0,
  lt: 0,
  rt: 0,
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
  menu: false,
  share: false,
  guide: false,
  touchActive: false,
  touchX: 0,
  touchY: 0,
};
const ya = {
  xbox: {
    a: "A",
    b: "B",
    x: "X",
    y: "Y",
    rb: "RB",
    rt: "RT",
    lb: "LB",
    lt: "LT",
    ls: "L3",
    rs: "R3",
    view: "View",
    menu: "Menu",
    share: "Share",
    guide: "Guide",
  },
  ps5: {
    a: "×",
    b: "○",
    x: "□",
    y: "△",
    rb: "R1",
    rt: "R2",
    lb: "L1",
    lt: "L2",
    ls: "L3",
    rs: "R3",
    view: "Create",
    menu: "Options",
    share: "Touchpad",
    guide: "PS",
  },
  hitbox: {
    a: "A",
    b: "B",
    x: "X",
    y: "Y",
    rb: "RB",
    rt: "RT",
    lb: "LB",
    lt: "LT",
    ls: "L3",
    rs: "R3",
    view: "Select",
    menu: "Start",
    share: "P2",
    guide: "Home",
  },
};
function va(_0x33ff44, _0x5ea2b5) {
  if (_0x33ff44 === "ps5") {
    return fa(_0x5ea2b5);
  } else if (_0x33ff44 === "hitbox") {
    return la(_0x5ea2b5);
  } else {
    return ga(_0x5ea2b5);
  }
}
const $e = 0.24;
const xa = 0.36;
const qe = 0.2;
const wa = 1000;
function rs(_0x5c4156, _0x1ffcfd) {
  const _0x3bcc63 = Math.atan2(_0x1ffcfd, _0x5c4156);
  const _0x133c0f = ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"];
  const _0xf82e91 = ((Math.round(_0x3bcc63 / (Math.PI / 4)) % 8) + 8) % 8;
  return _0x133c0f[_0xf82e91];
}
function Sa(_0x732675) {
  const _0x3a7210 = new Set(_0x732675);
  const _0x3a9e31 = (_0x3a7210.has("KeyD") ? 1 : 0) - (_0x3a7210.has("KeyA") ? 1 : 0);
  const _0x4324dd = (_0x3a7210.has("KeyS") ? 1 : 0) - (_0x3a7210.has("KeyW") ? 1 : 0);
  const _0x53094c = Math.hypot(_0x3a9e31, _0x4324dd);
  const _0x45bf97 = (_0x3a7210.has("KeyL") ? 1 : 0) - (_0x3a7210.has("KeyJ") ? 1 : 0);
  const _0x3c8902 = (_0x3a7210.has("KeyK") ? 1 : 0) - (_0x3a7210.has("KeyI") ? 1 : 0);
  const _0x5e9499 = Math.hypot(_0x45bf97, _0x3c8902);
  return {
    connected: true,
    lx: _0x53094c > 0 ? _0x3a9e31 / _0x53094c : 0,
    ly: _0x53094c > 0 ? _0x4324dd / _0x53094c : 0,
    rx: _0x5e9499 > 0 ? _0x45bf97 / _0x5e9499 : 0,
    ry: _0x5e9499 > 0 ? _0x3c8902 / _0x5e9499 : 0,
    lt: _0x3a7210.has("KeyE") ? 1 : 0,
    rt: _0x3a7210.has("KeyO") ? 1 : 0,
    a: _0x3a7210.has("KeyZ") || _0x3a7210.has("Space"),
    b: _0x3a7210.has("KeyX"),
    x: _0x3a7210.has("KeyC"),
    y: _0x3a7210.has("KeyV"),
    lb: _0x3a7210.has("KeyQ"),
    rb: _0x3a7210.has("KeyU"),
    ls: _0x3a7210.has("ShiftLeft"),
    rs: _0x3a7210.has("Slash"),
    up: _0x3a7210.has("ArrowUp"),
    down: _0x3a7210.has("ArrowDown"),
    left: _0x3a7210.has("ArrowLeft"),
    right: _0x3a7210.has("ArrowRight"),
    view: _0x3a7210.has("Tab"),
    menu: _0x3a7210.has("Enter"),
    share: _0x3a7210.has("Backspace"),
    guide: _0x3a7210.has("Backquote"),
  };
}
class Pa {
  constructor() {
    const _0x37f52f = {
      ...de,
    };
    const _0x24e070 = {
      ...de,
    };
    this.raw = _0x37f52f;
    this.prev = _0x24e070;
    this.seq = 0;
    this.leftOrder = new Map();
    this.rightOrder = new Map();
    this.lastLsSnap = [0, 0];
    this.lastRsSnap = [0, 0];
    this.leftStrikeAt = 0;
    this.rightStrikeAt = 0;
    this.readyUntil = 0;
    this.actionDirection = 0;
    this.lx = 0;
    this.ly = 0;
    this.rx = 0;
    this.ry = 0;
    this.lt = 0;
    this.rt = 0;
    this.touchX = 0;
    this.touchY = 0;
    this.tiltX = 0;
    this.tiltY = 0;
    this.leftPaw = {
      x: 130,
      y: 342,
      vx: 0,
      vy: 0,
    };
    this.rightPaw = {
      x: 332,
      y: 342,
      vx: 0,
      vy: 0,
    };
    this.leftFold = 0.42;
    this.rightFold = 0.42;
    this.ready = 0;
    this.bow = 0;
    this.trunkX = 0;
    this.trunkY = 0;
    this.headLeanX = 0;
    this.headLeanY = 0;
    this.headYaw = 0;
    this.headPitch = 0;
    this.gazeX = 0;
    this.gazeY = 0;
    this.turn = 0;
    this.pawInit = false;
    this.settling = false;
    this.blinkTimer = 3.6;
    this.blinkTime = 0;
    this.bubbleId = 900000;
    this.lastBubbleKey = null;
    this.lastBubbleAt = -10000;
    this.pendingBubbles = [];
  }
  reset() {
    const _0x2c3b61 = {
      ...de,
    };
    const _0x300d26 = {
      ...de,
    };
    this.raw = _0x2c3b61;
    this.prev = _0x300d26;
    this.leftOrder.clear();
    this.rightOrder.clear();
    this.lastLsSnap = [0, 0];
    this.lastRsSnap = [0, 0];
    this.leftStrikeAt = 0;
    this.rightStrikeAt = 0;
    this.readyUntil = 0;
    this.actionDirection = 0;
    this.lx = this.ly = this.rx = this.ry = this.lt = this.rt = 0;
    this.touchX = this.touchY = 0;
    this.tiltX = this.tiltY = 0;
    this.leftPaw = {
      x: 130,
      y: 342,
      vx: 0,
      vy: 0,
    };
    this.rightPaw = {
      x: 332,
      y: 342,
      vx: 0,
      vy: 0,
    };
    this.leftFold = 0.42;
    this.rightFold = 0.42;
    this.ready = 0;
    this.bow = 0;
    this.trunkX = 0;
    this.trunkY = 0;
    this.headLeanX = 0;
    this.headLeanY = 0;
    this.headYaw = 0;
    this.headPitch = 0;
    this.gazeX = 0;
    this.gazeY = 0;
    this.turn = 0;
    this.pawInit = false;
    this.settling = false;
    this.blinkTimer = 3.6;
    this.blinkTime = 0;
    this.lastBubbleKey = null;
    this.lastBubbleAt = -10000;
    this.pendingBubbles = [];
  }
  isActive() {
    const _0x149fb0 = this.raw;
    return (
      Math.hypot(_0x149fb0.lx, _0x149fb0.ly) > 0.05 ||
      Math.hypot(_0x149fb0.rx, _0x149fb0.ry) > 0.05 ||
      _0x149fb0.lt > 0.05 ||
      _0x149fb0.rt > 0.05 ||
      _0x149fb0.a ||
      _0x149fb0.b ||
      _0x149fb0.x ||
      _0x149fb0.y ||
      _0x149fb0.lb ||
      _0x149fb0.rb ||
      _0x149fb0.ls ||
      _0x149fb0.rs ||
      _0x149fb0.up ||
      _0x149fb0.down ||
      _0x149fb0.left ||
      _0x149fb0.right ||
      _0x149fb0.view ||
      _0x149fb0.menu ||
      _0x149fb0.share ||
      _0x149fb0.guide ||
      !!_0x149fb0.touchActive ||
      Math.hypot(this.lx, this.ly) > 0.02 ||
      Math.hypot(this.rx, this.ry) > 0.02 ||
      this.settling ||
      this.pendingBubbles.length > 0
    );
  }
  receive(_0x2a9751, _0x4e5178 = Date.now(), _0x2e42df = true, _0x5edef8 = "xbox") {
    const _0x13caf5 = this.prev;
    const _0x4c939c = {
      ..._0x2a9751,
    };
    this.raw = _0x4c939c;
    const _0xe3e090 = Math.hypot(_0x2a9751.lx, _0x2a9751.ly) >= $e || _0x2a9751.ls;
    const _0x16e858 = Math.hypot(_0x13caf5.lx, _0x13caf5.ly) >= $e || _0x13caf5.ls;
    const _0x186bc3 = Math.hypot(_0x2a9751.rx, _0x2a9751.ry) >= $e || _0x2a9751.rs;
    const _0x54d34a = Math.hypot(_0x13caf5.rx, _0x13caf5.ry) >= $e || _0x13caf5.rs;
    const _0x316076 = _0x2a9751.up || _0x2a9751.down || _0x2a9751.left || _0x2a9751.right;
    const _0x2d306e = _0x13caf5.up || _0x13caf5.down || _0x13caf5.left || _0x13caf5.right;
    const _0x59ab65 = _0x2a9751.lt >= qe;
    const _0x17adb2 = _0x13caf5.lt >= qe;
    const _0x357c10 = _0x2a9751.rt >= qe;
    const _0x259b11 = _0x13caf5.rt >= qe;
    const _0x37504b = _0x5edef8 === "hitbox";
    const _0x46420a = _0x5edef8 === "ps5";
    const _0x449aba = _0x46420a && (_0x2a9751.share || !!_0x2a9751.touchActive);
    const _0x4c998f = _0x46420a && (_0x13caf5.share || !!_0x13caf5.touchActive);
    const _0x120be8 = _0x2a9751.up || _0x2a9751.ly <= -0.35;
    const _0x2adf4b = _0x13caf5.up || _0x13caf5.ly <= -0.35;
    const _0x41ec71 = _0x2a9751.down || _0x2a9751.ly >= 0.35;
    const _0x4be8bb = _0x13caf5.down || _0x13caf5.ly >= 0.35;
    const _0x5c1495 = _0x2a9751.left || _0x2a9751.lx <= -0.35;
    const _0x2516e = _0x13caf5.left || _0x13caf5.lx <= -0.35;
    const _0x2a1c89 = _0x2a9751.right || _0x2a9751.lx >= 0.35;
    const _0x45cf45 = _0x13caf5.right || _0x13caf5.lx >= 0.35;
    const _0xdcce7 = this.seq;
    if (_0x37504b) {
      this.updateDiscrete(this.leftOrder, "dirLeft", _0x5c1495, _0x2516e);
      this.updateDiscrete(this.leftOrder, "dirDown", _0x41ec71, _0x4be8bb);
      this.updateDiscrete(this.leftOrder, "dirRight", _0x2a1c89, _0x45cf45);
      this.updateDiscrete(this.leftOrder, "dirUp", _0x120be8, _0x2adf4b);
      this.updateDiscrete(this.leftOrder, "share", _0x2a9751.share, _0x13caf5.share);
      this.updateDiscrete(this.leftOrder, "guide", _0x2a9751.guide, _0x13caf5.guide);
      if (this.seq > _0xdcce7) {
        this.rightStrikeAt = _0x4e5178;
      }
    } else {
      this.updateDiscrete(this.leftOrder, "lb", _0x2a9751.lb, _0x13caf5.lb);
      this.updateDiscrete(this.leftOrder, "lt", _0x59ab65, _0x17adb2);
      this.updateDiscrete(this.leftOrder, "view", _0x2a9751.view, _0x13caf5.view);
      this.updateDiscrete(this.leftOrder, "dpad", _0x316076, _0x2d306e);
      this.updateDiscrete(
        this.leftOrder,
        "share",
        _0x46420a ? _0x449aba : _0x2a9751.share,
        _0x46420a ? _0x4c998f : _0x13caf5.share,
      );
      if (this.seq > _0xdcce7 && (!_0x46420a || _0x2a9751.share || !_0x2a9751.touchActive)) {
        this.rightStrikeAt = _0x4e5178;
      }
      this.updateStick(this.leftOrder, "lStick", _0xe3e090, _0x16e858, _0x2a9751.lx, _0x2a9751.ly, this.lastLsSnap);
    }
    const _0x550276 = this.seq;
    this.updateDiscrete(this.rightOrder, "btnA", _0x2a9751.a, _0x13caf5.a);
    this.updateDiscrete(this.rightOrder, "btnB", _0x2a9751.b, _0x13caf5.b);
    this.updateDiscrete(this.rightOrder, "btnX", _0x2a9751.x, _0x13caf5.x);
    this.updateDiscrete(this.rightOrder, "btnY", _0x2a9751.y, _0x13caf5.y);
    this.updateDiscrete(this.rightOrder, "rb", _0x2a9751.rb, _0x13caf5.rb);
    this.updateDiscrete(this.rightOrder, "rt", _0x357c10, _0x259b11);
    if (_0x37504b) {
      this.updateDiscrete(this.rightOrder, "lb", _0x2a9751.lb, _0x13caf5.lb);
      this.updateDiscrete(this.rightOrder, "lt", _0x59ab65, _0x17adb2);
      this.updateDiscrete(this.rightOrder, "ls", _0x2a9751.ls, _0x13caf5.ls);
      this.updateDiscrete(this.rightOrder, "rs", _0x2a9751.rs, _0x13caf5.rs);
      this.updateDiscrete(this.rightOrder, "view", _0x2a9751.view, _0x13caf5.view);
      this.updateDiscrete(this.rightOrder, "menu", _0x2a9751.menu, _0x13caf5.menu);
      if (this.seq > _0x550276) {
        this.leftStrikeAt = _0x4e5178;
      }
    } else {
      this.updateDiscrete(this.rightOrder, "guide", _0x2a9751.guide, _0x13caf5.guide);
      this.updateDiscrete(this.rightOrder, "menu", _0x2a9751.menu, _0x13caf5.menu);
      if (this.seq > _0x550276) {
        this.leftStrikeAt = _0x4e5178;
      }
      this.updateStick(this.rightOrder, "rStick", _0x186bc3, _0x54d34a, _0x2a9751.rx, _0x2a9751.ry, this.lastRsSnap);
    }
    if (this.leftOrder.size > 0 || this.rightOrder.size > 0) {
      this.readyUntil = _0x4e5178 + 440;
    }
    if (_0x2e42df) {
      const _0x2f1e96 = ya[_0x5edef8];
      const _0x4efd6c = (_0x38ca17, _0x142fea, _0x35300d, _0x3e4863, _0x236137) => {
        if (_0x35300d && !_0x3e4863) {
          this.tryEmitBubble(_0x38ca17, _0x142fea, _0x4e5178, _0x236137);
        }
      };
      _0x4efd6c("a", _0x2f1e96.a, _0x2a9751.a, _0x13caf5.a, 148);
      _0x4efd6c("b", _0x2f1e96.b, _0x2a9751.b, _0x13caf5.b, 134);
      _0x4efd6c("x", _0x2f1e96.x, _0x2a9751.x, _0x13caf5.x, 162);
      _0x4efd6c("y", _0x2f1e96.y, _0x2a9751.y, _0x13caf5.y, 148);
      _0x4efd6c("rb", _0x2f1e96.rb, _0x2a9751.rb, _0x13caf5.rb, 150);
      _0x4efd6c("rt", _0x2f1e96.rt, _0x357c10, _0x259b11, 150);
      _0x4efd6c("lb", _0x2f1e96.lb, _0x2a9751.lb, _0x13caf5.lb, _0x37504b ? 132 : 312);
      _0x4efd6c("lt", _0x2f1e96.lt, _0x59ab65, _0x17adb2, _0x37504b ? 132 : 312);
      _0x4efd6c(
        "up",
        "↑",
        _0x37504b ? _0x120be8 : _0x2a9751.up,
        _0x37504b ? _0x2adf4b : _0x13caf5.up,
        _0x37504b ? 236 : 286,
      );
      _0x4efd6c("down", "↓", _0x37504b ? _0x41ec71 : _0x2a9751.down, _0x37504b ? _0x4be8bb : _0x13caf5.down, 286);
      _0x4efd6c("left", "←", _0x37504b ? _0x5c1495 : _0x2a9751.left, _0x37504b ? _0x2516e : _0x13caf5.left, 286);
      _0x4efd6c("right", "→", _0x37504b ? _0x2a1c89 : _0x2a9751.right, _0x37504b ? _0x45cf45 : _0x13caf5.right, 286);
      _0x4efd6c("ls", _0x2f1e96.ls, _0x2a9751.ls, _0x13caf5.ls, _0x37504b ? 156 : 312);
      _0x4efd6c("rs", _0x2f1e96.rs, _0x2a9751.rs, _0x13caf5.rs, _0x37504b ? 142 : 176);
      _0x4efd6c("view", _0x2f1e96.view, _0x2a9751.view, _0x13caf5.view, _0x37504b ? 128 : 260);
      _0x4efd6c("menu", _0x2f1e96.menu, _0x2a9751.menu, _0x13caf5.menu, _0x37504b ? 116 : 202);
      _0x4efd6c(
        "share",
        _0x2f1e96.share,
        _0x46420a ? _0x449aba : _0x2a9751.share,
        _0x46420a ? _0x4c998f : _0x13caf5.share,
        231,
      );
      _0x4efd6c("guide", _0x2f1e96.guide, _0x2a9751.guide, _0x13caf5.guide, _0x37504b ? 344 : 231);
      if (!_0x37504b) {
        if (_0xe3e090 && !_0x16e858 && !_0x2a9751.ls) {
          this.tryEmitBubble("lStick", `LS ${rs(_0x2a9751.lx, _0x2a9751.ly)}`, _0x4e5178, 316);
        }
        if (_0x186bc3 && !_0x54d34a && !_0x2a9751.rs) {
          this.tryEmitBubble("rStick", `RS ${rs(_0x2a9751.rx, _0x2a9751.ry)}`, _0x4e5178, 176);
        }
      }
    }
    const _0x305f8a = {
      ..._0x2a9751,
    };
    this.prev = _0x305f8a;
  }
  updateDiscrete(_0x38574f, _0x1fd206, _0x4ff005, _0x343e86) {
    if (_0x4ff005 && !_0x343e86) {
      _0x38574f.set(_0x1fd206, ++this.seq);
    } else if (!_0x4ff005) {
      _0x38574f.delete(_0x1fd206);
    }
  }
  updateStick(_0x352f65, _0x19346d, _0x247c5e, _0x4fadc2, _0xbc163f, _0x35d5bd, _0x267a23) {
    if (!_0x247c5e) {
      _0x352f65.delete(_0x19346d);
      _0x267a23[0] = 0;
      _0x267a23[1] = 0;
      return;
    }
    if (!_0x4fadc2) {
      _0x352f65.set(_0x19346d, ++this.seq);
      _0x267a23[0] = _0xbc163f;
      _0x267a23[1] = _0x35d5bd;
      return;
    }
    if (Math.hypot(_0xbc163f - _0x267a23[0], _0x35d5bd - _0x267a23[1]) >= xa) {
      _0x352f65.set(_0x19346d, ++this.seq);
      _0x267a23[0] = _0xbc163f;
      _0x267a23[1] = _0x35d5bd;
    }
  }
  tryEmitBubble(_0x201530, _0x8e4d43, _0x11d872, _0xd5ba52) {
    if (this.lastBubbleKey !== _0x201530 || !(_0x11d872 - this.lastBubbleAt < wa)) {
      this.lastBubbleKey = _0x201530;
      this.lastBubbleAt = _0x11d872;
      this.pendingBubbles.push({
        id: ++this.bubbleId,
        code: `Gamepad:${_0x8e4d43}`,
        atMs: _0x11d872,
        x: _0xd5ba52,
        y: 306,
      });
      if (this.pendingBubbles.length > 8) {
        this.pendingBubbles.shift();
      }
    }
  }
  focusedLeft() {
    return this.pickLatest(this.leftOrder);
  }
  focusedRight() {
    return this.pickLatest(this.rightOrder);
  }
  pickLatest(_0x51f8d7) {
    let _0x77ecf2 = null;
    let _0x51f2cc = -1;
    for (const [_0x350645, _0x412fdf] of _0x51f8d7) {
      if (_0x412fdf > _0x51f2cc) {
        _0x51f2cc = _0x412fdf;
        _0x77ecf2 = _0x350645;
      }
    }
    return _0x77ecf2;
  }
  applyToPose(_0x39c55c, _0x1d7463, _0xa0d63c, _0x1fd602, _0x5df882, _0x1316a5, _0x5209d3 = "xbox") {
    const _0x5a425b = Math.min(0.05, Math.max(0.004, _0x1d7463));
    const _0x25059b = 1 - Math.exp(-_0x5a425b * 14);
    const _0x48e02d = 1 - Math.exp(-_0x5a425b * 11);
    const _0x21db17 = 1 - Math.exp(-_0x5a425b * 7.4);
    const _0x291919 = 1 - Math.exp(-_0x5a425b * 14);
    const _0x1d4be2 = 1 - Math.exp(-_0x5a425b * 8);
    const _0x3c7a64 = 1 - Math.exp(-_0x5a425b * 13);
    const _0x44353f = _0x1fd602 ? de : this.raw;
    this.lx += (_0x44353f.lx - this.lx) * _0x25059b;
    this.ly += (_0x44353f.ly - this.ly) * _0x25059b;
    this.rx += (_0x44353f.rx - this.rx) * _0x25059b;
    this.ry += (_0x44353f.ry - this.ry) * _0x25059b;
    this.lt += (_0x44353f.lt - this.lt) * _0x25059b;
    this.rt += (_0x44353f.rt - this.rt) * _0x25059b;
    this.touchX += ((_0x44353f.touchX ?? 0) - this.touchX) * _0x25059b;
    this.touchY += ((_0x44353f.touchY ?? 0) - this.touchY) * _0x25059b;
    const _0x544cf5 = _0x5df882
      ? 0
      : (this.lx + this.rx) * -2.6 +
        (_0x44353f.rb || _0x44353f.rt > 0.2 ? -2 : 0) +
        (_0x44353f.lb || _0x44353f.lt > 0.2 ? 2 : 0);
    const _0x469d25 = _0x5df882
      ? 0
      : (_0x44353f.lt + _0x44353f.rt) * 2 + (_0x44353f.a || _0x44353f.b || _0x44353f.x || _0x44353f.y ? 1.2 : 0);
    this.tiltX += (_0x544cf5 - this.tiltX) * _0x21db17;
    this.tiltY += (_0x469d25 - this.tiltY) * _0x21db17;
    const _0x4e5f6d = {
      ..._0x44353f,
    };
    _0x4e5f6d.lx = this.lx;
    _0x4e5f6d.ly = this.ly;
    _0x4e5f6d.rx = this.rx;
    _0x4e5f6d.ry = this.ry;
    _0x4e5f6d.lt = this.lt;
    _0x4e5f6d.rt = this.rt;
    _0x4e5f6d.touchX = this.touchX;
    _0x4e5f6d.touchY = this.touchY;
    _0x4e5f6d.tiltX = this.tiltX;
    _0x4e5f6d.tiltY = this.tiltY;
    _0x4e5f6d.leftFold = 0;
    _0x4e5f6d.rightFold = 0;
    _0x4e5f6d.bow = 0;
    const _0x1c8ef3 = _0x4e5f6d;
    const _0x3b7e3c = va(_0x5209d3, _0x1c8ef3);
    const _0x2bd6e8 = _0x1fd602 ? null : this.focusedRight();
    let _0x168ca8 = _0x3b7e3c.catRightGrip;
    if (_0x2bd6e8 === "btnA") {
      _0x168ca8 = _0x3b7e3c.btnA;
    } else if (_0x2bd6e8 === "btnB") {
      _0x168ca8 = _0x3b7e3c.btnB;
    } else if (_0x2bd6e8 === "btnX") {
      _0x168ca8 = _0x3b7e3c.btnX;
    } else if (_0x2bd6e8 === "btnY") {
      _0x168ca8 = _0x3b7e3c.btnY;
    } else if (_0x2bd6e8 === "rStick") {
      _0x168ca8 = _0x3b7e3c.rStick;
    } else if (_0x2bd6e8 === "rb") {
      _0x168ca8 = _0x3b7e3c.rb;
    } else if (_0x2bd6e8 === "rt") {
      _0x168ca8 = _0x3b7e3c.rt;
    } else if (_0x2bd6e8 === "lb") {
      _0x168ca8 = _0x3b7e3c.lb;
    } else if (_0x2bd6e8 === "lt") {
      _0x168ca8 = _0x3b7e3c.lt;
    } else if (_0x2bd6e8 === "ls") {
      _0x168ca8 = _0x3b7e3c.lStick;
    } else if (_0x2bd6e8 === "rs") {
      _0x168ca8 = _0x3b7e3c.rStick;
    } else if (_0x2bd6e8 === "view") {
      _0x168ca8 = _0x3b7e3c.view;
    } else if (_0x2bd6e8 === "menu") {
      _0x168ca8 = _0x3b7e3c.menu;
    } else if (_0x2bd6e8 === "guide") {
      _0x168ca8 = _0x3b7e3c.guide;
    }
    const _0x24ab4c = _0x1fd602 ? null : this.focusedLeft();
    let _0x2a630e = _0x3b7e3c.catLeftGrip;
    if (_0x24ab4c === "lStick") {
      _0x2a630e = _0x3b7e3c.lStick;
    } else if (_0x24ab4c === "dirUp") {
      _0x2a630e = _0x3b7e3c.dpadUp;
    } else if (_0x24ab4c === "dirDown") {
      _0x2a630e = _0x3b7e3c.dpadDown;
    } else if (_0x24ab4c === "dirLeft") {
      _0x2a630e = _0x3b7e3c.dpadLeft;
    } else if (_0x24ab4c === "dirRight") {
      _0x2a630e = _0x3b7e3c.dpadRight;
    } else if (_0x24ab4c === "lb") {
      _0x2a630e = _0x3b7e3c.lb;
    } else if (_0x24ab4c === "lt") {
      _0x2a630e = _0x3b7e3c.lt;
    } else if (_0x24ab4c === "view") {
      _0x2a630e = _0x3b7e3c.view;
    } else if (_0x24ab4c === "share") {
      _0x2a630e = _0x3b7e3c.share;
    } else if (_0x24ab4c === "guide") {
      _0x2a630e = _0x3b7e3c.guide;
    } else if (_0x24ab4c === "dpad") {
      if (_0x44353f.up) {
        _0x2a630e = _0x3b7e3c.dpadUp;
      } else if (_0x44353f.down) {
        _0x2a630e = _0x3b7e3c.dpadDown;
      } else if (_0x44353f.left) {
        _0x2a630e = _0x3b7e3c.dpadLeft;
      } else if (_0x44353f.right) {
        _0x2a630e = _0x3b7e3c.dpadRight;
      } else {
        _0x2a630e = _0x3b7e3c.dpad;
      }
    }
    const _0x5e922a = _0x2bd6e8 === null;
    const _0x51b5ee = _0x24ab4c === null;
    const _0x5c953e =
      !_0x5df882 && !_0x5e922a && _0x2bd6e8 !== "rStick"
        ? Math.max(0, Math.min(1, 1 - (_0xa0d63c - this.leftStrikeAt) / 60)) * 14
        : 0;
    const _0x185fa1 =
      !_0x5df882 && !_0x51b5ee && _0x24ab4c !== "lStick"
        ? Math.max(0, Math.min(1, 1 - (_0xa0d63c - this.rightStrikeAt) / 60)) * 14
        : 0;
    const _0x57e2e5 = _0x168ca8.x;
    const _0x4a80ac = _0x168ca8.y - (_0x5e922a ? 1 : 5) - _0x5c953e;
    const _0x21d21f = _0x2a630e.x;
    const _0x58dc1d = _0x2a630e.y - (_0x51b5ee ? 1 : 5) - _0x185fa1;
    const _0x1da043 = (_0x18d7c7, _0x273e85, _0x1bc2fa) => {
      if (_0x5df882) {
        _0x18d7c7.x = _0x273e85;
        _0x18d7c7.y = _0x1bc2fa;
        _0x18d7c7.vx = 0;
        _0x18d7c7.vy = 0;
        return;
      }
      const _0x9f45f0 = 210;
      const _0x4e2c39 = 20;
      const _0x46e4bc = (_0x273e85 - _0x18d7c7.x) * _0x9f45f0 - _0x18d7c7.vx * _0x4e2c39;
      const _0x2a0444 = (_0x1bc2fa - _0x18d7c7.y) * _0x9f45f0 - _0x18d7c7.vy * _0x4e2c39;
      _0x18d7c7.vx += _0x46e4bc * _0x5a425b;
      _0x18d7c7.vy += _0x2a0444 * _0x5a425b;
      _0x18d7c7.x += _0x18d7c7.vx * _0x5a425b;
      _0x18d7c7.y += _0x18d7c7.vy * _0x5a425b;
    };
    if (this.pawInit) {
      _0x1da043(this.leftPaw, _0x57e2e5, _0x4a80ac);
      _0x1da043(this.rightPaw, _0x21d21f, _0x58dc1d);
      this.leftFold += ((_0x5e922a ? 0.42 : 0) - this.leftFold) * _0x48e02d;
      this.rightFold += ((_0x51b5ee ? 0.42 : 0) - this.rightFold) * _0x48e02d;
    } else {
      this.leftPaw = {
        x: _0x57e2e5,
        y: _0x4a80ac,
        vx: 0,
        vy: 0,
      };
      this.rightPaw = {
        x: _0x21d21f,
        y: _0x58dc1d,
        vx: 0,
        vy: 0,
      };
      this.leftFold = _0x5e922a ? 0.42 : 0;
      this.rightFold = _0x51b5ee ? 0.42 : 0;
      this.pawInit = true;
    }
    _0x1c8ef3.leftFold = this.leftFold;
    _0x1c8ef3.rightFold = this.rightFold;
    _0x39c55c.left = {
      ..._0x39c55c.left,
      x: this.leftPaw.x,
      y: this.leftPaw.y,
    };
    _0x39c55c.right = {
      ..._0x39c55c.right,
      x: this.rightPaw.x,
      y: this.rightPaw.y,
    };
    _0x39c55c.mouseReach = 0;
    if (!_0x1fd602 && !_0x5df882) {
      this.blinkTimer -= _0x5a425b;
      if (this.blinkTimer <= 0) {
        this.blinkTime += _0x5a425b;
        if (this.blinkTime >= 0.14) {
          this.blinkTime = 0;
          this.blinkTimer = 3.2 + (this.seq % 5) * 0.45;
        }
      }
    }
    const _0x24423e =
      !_0x1fd602 && !_0x5df882 && this.blinkTimer <= 0 ? Math.sin((this.blinkTime / 0.14) * Math.PI) : 0;
    _0x39c55c.sleeping = false;
    _0x39c55c.closed = _0x24423e;
    const _0x3b1d7c = !_0x5e922a || !_0x51b5ee;
    if (_0x3b1d7c) {
      this.readyUntil = Math.max(this.readyUntil, _0xa0d63c + 440);
      const _0xe22f3c = !_0x5e922a && !_0x51b5ee ? (_0x57e2e5 + _0x21d21f) * 0.5 : _0x5e922a ? _0x21d21f : _0x57e2e5;
      const _0x20cbfc = (this.lx + this.rx) * -0.45;
      this.actionDirection = Math.max(-1, Math.min(1, (_0xe22f3c - 231) / 92 + _0x20cbfc));
    }
    const _0x34aa8f = !_0x1fd602 && (_0x3b1d7c || _0xa0d63c < this.readyUntil);
    const _0x293ca4 = 1 - Math.exp(-(_0x34aa8f ? 14 : 5) * _0x5a425b);
    this.ready += (Number(_0x34aa8f && !_0x5df882) - this.ready) * _0x293ca4;
    _0x39c55c.keyboardReady = this.ready;
    const _0x23000b =
      _0x5209d3 === "hitbox"
        ? _0x2bd6e8 === "ls" || _0x2bd6e8 === "rs" || _0x2bd6e8 === "view" || _0x2bd6e8 === "menu"
        : _0x5209d3 === "ps5"
          ? _0x2bd6e8 === "rb" ||
            _0x2bd6e8 === "rt" ||
            _0x24ab4c === "lb" ||
            _0x24ab4c === "lt" ||
            _0x24ab4c === "share"
          : _0x2bd6e8 === "rb" ||
            _0x2bd6e8 === "rt" ||
            _0x2bd6e8 === "guide" ||
            _0x24ab4c === "lb" ||
            _0x24ab4c === "lt";
    const _0x4e6b48 = !_0x1fd602 && !_0x5df882 && _0x23000b ? 1 : 0;
    this.bow += (_0x4e6b48 - this.bow) * (1 - Math.exp(-(_0x23000b ? 11 : 7) * _0x5a425b));
    _0x1c8ef3.bow = this.bow;
    const _0x520fad = _0x5df882 ? 0 : this.actionDirection * 20 * this.ready;
    const _0xccfed2 = _0x5df882 ? 0 : this.ready * 20 + this.bow * 18;
    this.trunkX += (_0x520fad - this.trunkX) * _0x21db17;
    this.trunkY += (_0xccfed2 - this.trunkY) * _0x21db17;
    this.headLeanX += (this.trunkX - this.headLeanX) * _0x291919;
    this.headLeanY += (this.trunkY - this.headLeanY) * _0x291919;
    const _0xadedfe = _0x5df882 ? 0 : this.actionDirection * 0.24 * this.ready;
    const _0x4b295b = _0x5df882 ? 0 : this.ready * 0.18 + this.bow * 0.1;
    this.headYaw += (_0xadedfe - this.headYaw) * _0x1d4be2;
    this.headPitch += (_0x4b295b - this.headPitch) * _0x1d4be2;
    const _0x4c0fe4 = _0x5df882 ? 0 : this.actionDirection * 6.5 * this.ready;
    const _0x2b9167 = _0x5df882 ? 0 : this.ready * 5.5 + this.bow * 2 + (1 - this.ready) * 1.5;
    this.gazeX += (_0x4c0fe4 - this.gazeX) * _0x3c7a64;
    this.gazeY += (_0x2b9167 - this.gazeY) * _0x3c7a64;
    this.turn += (this.gazeX * 0.7 - this.turn) * (1 - Math.exp(_0x5a425b * -6));
    _0x39c55c.trunk = {
      x: this.trunkX,
      y: this.trunkY,
    };
    _0x39c55c.headLean = {
      x: this.headLeanX,
      y: this.headLeanY,
    };
    _0x39c55c.headYaw = this.headYaw;
    _0x39c55c.headPitch = this.headPitch;
    _0x39c55c.gaze = {
      x: this.gazeX,
      y: this.gazeY,
    };
    _0x39c55c.turn = this.turn;
    if (!_0x34aa8f && this.ready < 0.004) {
      this.actionDirection = 0;
    }
    const _0x41b92f =
      Math.hypot(_0x57e2e5 - this.leftPaw.x, _0x4a80ac - this.leftPaw.y) +
      Math.hypot(_0x21d21f - this.rightPaw.x, _0x58dc1d - this.rightPaw.y) +
      Math.hypot(this.leftPaw.vx, this.leftPaw.vy) * 0.05 +
      Math.hypot(this.rightPaw.vx, this.rightPaw.vy) * 0.05;
    const _0x623c1f =
      Math.abs(_0x520fad - this.trunkX) +
      Math.abs(_0xccfed2 - this.trunkY) +
      Math.abs(this.trunkX - this.headLeanX) +
      Math.abs(this.trunkY - this.headLeanY) +
      Math.abs(_0xadedfe - this.headYaw) * 20 +
      Math.abs(_0x4e6b48 - this.bow) * 10 +
      Math.abs((_0x5e922a ? 0.42 : 0) - this.leftFold) * 10 +
      Math.abs((_0x51b5ee ? 0.42 : 0) - this.rightFold) * 10;
    this.settling = _0x34aa8f || this.ready > 0.01 || this.bow > 0.01 || _0x41b92f > 0.35 || _0x623c1f > 0.15;
    const _0x291fb7 = _0x1ba894("Gamepad:");
    this.pendingBubbles = this.pendingBubbles.filter((_0x57919d) => _0xa0d63c - _0x57919d.atMs < _0x291fb7);
    if (_0x1316a5 && !_0x1fd602) {
      _0x39c55c.bubbles = this.pendingBubbles.map((_0x3f22b5) => ({
        id: _0x3f22b5.id,
        code: _0x3f22b5.code,
        atMs: _0x3f22b5.atMs,
        x: _0x3f22b5.x,
        y: _0x3f22b5.y,
      }));
    } else {
      _0x39c55c.bubbles = [];
    }
    return _0x1c8ef3;
  }
}
const yi = {
  month: 12,
  startDay: 24,
  endDay: 26,
};
function vi(_0x40e0ce = new Date()) {
  const _0x41aee3 = _0x40e0ce.getMonth() + 1;
  const _0xec1e7d = _0x40e0ce.getDate();
  return _0x41aee3 === yi.month && _0xec1e7d >= yi.startDay && _0xec1e7d <= yi.endDay;
}
function Ma(_0x2386a8) {
  if (_0x2386a8 === "hat") {
    return "antlers";
  } else {
    return "hat";
  }
}
const ut = {
  reach_back: 460,
  pull_out: 540,
  hold_front: 700,
  lift_place: 660,
  settle: 420,
  fading_out: 650,
};
function $t(_0x48f289) {
  return Math.max(0, Math.min(1, _0x48f289));
}
function re(_0x4e46b0) {
  const _0x526307 = $t(_0x4e46b0);
  return _0x526307 * _0x526307 * (3 - _0x526307 * 2);
}
function ma(_0x1ed1f4) {
  const _0x4bc529 = 1 - $t(_0x1ed1f4);
  return 1 - _0x4bc529 * _0x4bc529 * _0x4bc529;
}
function N(_0x11ab1f, _0x17eb1f, _0x1cbbea) {
  return _0x11ab1f + (_0x17eb1f - _0x11ab1f) * _0x1cbbea;
}
function Ut(_0x4442d2, _0x3facb6, _0x4dcbeb) {
  return {
    x: N(_0x4442d2.x, _0x3facb6.x, _0x4dcbeb),
    y: N(_0x4442d2.y, _0x3facb6.y, _0x4dcbeb),
  };
}
class Ca {
  constructor() {
    this.stage = "hidden";
    this.stageStartMs = 0;
    this.donningCueMs = null;
    this.accessory = "hat";
    this.wasWindowActive = false;
    this.initialized = false;
    this.fadeFromAlpha = 1;
    this.pendingAfterHandover = false;
    this.lastSampleMs = 0;
    this.lastHeadSigX = 0;
    this.lastHeadSigY = 0;
    this.headSigInit = false;
    this.pomSwayX = 0;
    this.pomSwayY = 0;
    this.pomVelX = 0;
    this.pomVelY = 0;
  }
  currentStage() {
    return this.stage;
  }
  currentAccessory() {
    return this.accessory;
  }
  get donningStart() {
    return this.donningCueMs;
  }
  isDonning() {
    return (
      this.stage === "reach_back" ||
      this.stage === "pull_out" ||
      this.stage === "hold_front" ||
      this.stage === "lift_place" ||
      this.stage === "settle"
    );
  }
  isVisible() {
    return this.stage !== "hidden";
  }
  isAnimating() {
    return this.isDonning() || this.stage === "fading_out";
  }
  onColdStart(_0x46c0c4, _0xe5ca1b, _0x18e0f9, _0x489b59) {
    this.initialized = true;
    const _0x528721 = vi(_0xe5ca1b) || _0x18e0f9;
    this.wasWindowActive = _0x528721;
    if (!_0x528721) {
      this.accessory = _0x46c0c4;
      this.stage = "hidden";
      return {
        active: false,
        rotatedTo: null,
      };
    }
    const _0x79eabc = Ma(_0x46c0c4);
    this.accessory = _0x79eabc;
    this.triggerDonning(_0x489b59);
    return {
      active: true,
      rotatedTo: _0x79eabc,
    };
  }
  checkClock(_0x14bd15, _0xba119e, _0x1d052a, _0x33c7de) {
    const _0x5ba7af = vi(_0x14bd15) || _0xba119e;
    if (!this.initialized) {
      this.initialized = true;
      this.wasWindowActive = _0x5ba7af;
      if (_0x5ba7af && !_0x33c7de) {
        this.triggerDonning(_0x1d052a);
      }
      return;
    }
    if (_0x5ba7af && !this.wasWindowActive) {
      this.wasWindowActive = true;
      if (_0x33c7de) {
        this.pendingAfterHandover = true;
      } else {
        this.triggerDonning(_0x1d052a);
      }
    } else if (!_0x5ba7af && this.wasWindowActive) {
      this.wasWindowActive = false;
      this.pendingAfterHandover = false;
      this.beginFadeOut(_0x1d052a);
    }
  }
  triggerDonning(_0x595e2f) {
    this.stage = "reach_back";
    this.stageStartMs = _0x595e2f;
    this.donningCueMs = _0x595e2f;
    this.fadeFromAlpha = 1;
    this.pendingAfterHandover = false;
  }
  onHandoverStart(_0x3e8f1b) {
    if (this.stage !== "hidden" && this.stage !== "fading_out") {
      this.beginFadeOut(_0x3e8f1b);
    }
  }
  onHandoverEnd(_0x40f824, _0x1a3cdc, _0x892d03) {
    const _0x2ba560 = vi(_0x40f824) || _0x1a3cdc;
    this.wasWindowActive = _0x2ba560;
    if (_0x2ba560 || this.pendingAfterHandover) {
      this.triggerDonning(_0x892d03);
    } else {
      this.stage = "hidden";
    }
  }
  beginFadeOut(_0x421b87) {
    this.donningCueMs = null;
    if (this.stage !== "hidden") {
      this.fadeFromAlpha = 1;
      this.stage = "fading_out";
      this.stageStartMs = _0x421b87;
    }
  }
  advance(_0xee1026) {
    for (let _0x5dc9b5 = 0; _0x5dc9b5 < 8; _0x5dc9b5++) {
      const _0x39fcd7 = Math.max(0, _0xee1026 - this.stageStartMs);
      if (this.stage === "reach_back" && _0x39fcd7 >= ut.reach_back) {
        this.stageStartMs += ut.reach_back;
        this.stage = "pull_out";
      } else if (this.stage === "pull_out" && _0x39fcd7 >= ut.pull_out) {
        this.stageStartMs += ut.pull_out;
        this.stage = "hold_front";
      } else if (this.stage === "hold_front" && _0x39fcd7 >= ut.hold_front) {
        this.stageStartMs += ut.hold_front;
        this.stage = "lift_place";
      } else if (this.stage === "lift_place" && _0x39fcd7 >= ut.lift_place) {
        this.stageStartMs += ut.lift_place;
        this.stage = "settle";
      } else if (this.stage === "settle" && _0x39fcd7 >= ut.settle) {
        this.stageStartMs += ut.settle;
        this.stage = "worn";
      } else if (this.stage === "fading_out" && _0x39fcd7 >= ut.fading_out) {
        this.stage = "hidden";
        break;
      } else {
        break;
      }
    }
    return this.stage;
  }
  sample(_0x42ede7, _0xc55ac4, _0x3385fc) {
    if (this.stage === "hidden" || this.advance(_0xc55ac4) === "hidden") {
      return null;
    }
    const _0x32aa1d = _0xc1eeb1(_0x42ede7);
    const _0x3cc59c = 231 + _0x32aa1d.x;
    const _0x26ba5e = 126 + _0x32aa1d.y + _0x42ede7.breath;
    const _0x48a75e = _0x3ca729(_0x42ede7);
    const { project: _0x2b5ae1 } = _0x53f3ee(_0x42ede7.headYaw, _0x42ede7.headPitch);
    const [_0x118e92, _0x5086cc] = _0x2b5ae1(0, this.accessory === "hat" ? -29 : -30, -5);
    const _0x16dfa3 = Math.cos(_0x48a75e);
    const _0x14924e = Math.sin(_0x48a75e);
    const _0x1de149 = _0x3cc59c + _0x118e92 * _0x16dfa3 - _0x5086cc * _0x14924e;
    const _0x4748a0 = _0x26ba5e + _0x118e92 * _0x14924e + _0x5086cc * _0x16dfa3;
    const _0x47b11d = 0.86 + Math.cos(_0x42ede7.headYaw) * 0.14;
    const _0x36999d = _0xc55ac4 / 1000;
    const _0x38e3bd = this.accessory === "hat" ? 0.72 : 0.7;
    const _0x11d64f = _0x3cc59c + _0x42ede7.headYaw * 24 + _0x48a75e * 40;
    const _0x3a1409 = _0x26ba5e + _0x42ede7.headPitch * 18;
    const _0x40e4e0 =
      this.lastSampleMs > 0 ? Math.min(0.05, Math.max(0.004, (_0xc55ac4 - this.lastSampleMs) / 1000)) : 0.016;
    this.lastSampleMs = _0xc55ac4;
    if (_0x3385fc || !this.headSigInit) {
      this.lastHeadSigX = _0x11d64f;
      this.lastHeadSigY = _0x3a1409;
      this.headSigInit = true;
      if (_0x3385fc) {
        this.pomSwayX = 0;
        this.pomSwayY = 0;
        this.pomVelX = 0;
        this.pomVelY = 0;
      }
    } else {
      const _0x21bca5 = _0x11d64f - this.lastHeadSigX;
      const _0x1990f3 = _0x3a1409 - this.lastHeadSigY;
      this.lastHeadSigX = _0x11d64f;
      this.lastHeadSigY = _0x3a1409;
      this.pomVelX -= _0x21bca5 * 16;
      this.pomVelY -= _0x1990f3 * 12;
      const _0x119c60 = 11.5;
      this.pomVelX += (this.pomSwayX * -95 - _0x119c60 * this.pomVelX) * _0x40e4e0;
      this.pomVelY += (this.pomSwayY * -95 - _0x119c60 * this.pomVelY) * _0x40e4e0;
      this.pomSwayX = Math.max(-5.5, Math.min(5.5, this.pomSwayX + this.pomVelX * _0x40e4e0));
      this.pomSwayY = Math.max(-3.5, Math.min(3.5, this.pomSwayY + this.pomVelY * _0x40e4e0));
    }
    const _0x44b597 = {
      x: _0x59814c.left.x,
      y: _0x59814c.left.y,
    };
    const _0x271c47 = {
      x: _0x59814c.right.x,
      y: _0x59814c.right.y,
    };
    const _0x1a8ed8 = this.accessory === "hat" ? this.pomSwayX : 0;
    const _0x1e0b64 = this.accessory === "hat" ? this.pomSwayY : 0;
    const _0xa88729 = _0x44b597;
    const _0x604314 = _0x271c47;
    const _0x372f78 = {
      x: 304,
      y: 278,
    };
    const _0x1dde1e = this.accessory === "antlers" ? _0x38e3bd * 36 : _0x38e3bd * 37;
    const _0x518972 = this.accessory === "antlers" ? _0x38e3bd * 6.5 : _0x38e3bd * 4.5;
    const _0x1a4020 = {
      x: 264,
      y: 248,
    };
    const _0x459c11 = {
      x: _0x1a4020.x + _0x1dde1e,
      y: _0x1a4020.y + _0x518972,
    };
    const _0xdea234 = {
      x: 231,
      y: 242,
    };
    const _0x46b911 = {
      x: _0xdea234.x - _0x1dde1e,
      y: _0xdea234.y + _0x518972,
    };
    const _0x28e537 = {
      x: _0xdea234.x + _0x1dde1e,
      y: _0xdea234.y + _0x518972,
    };
    const _0x136763 = {
      x: 176,
      y: 120,
    };
    const _0x3fb617 = {
      x: 286,
      y: 120,
    };
    if (this.stage === "worn") {
      return {
        stage: "worn",
        accessory: this.accessory,
        x: _0x1de149,
        y: _0x4748a0,
        scale: _0x38e3bd,
        scaleXRatio: _0x47b11d,
        rotate: _0x48a75e,
        alpha: 1,
        timeSec: _0x36999d,
        pomSwayX: _0x1a8ed8,
        pomSwayY: _0x1e0b64,
        ownsPaws: false,
        leftPaw: _0xa88729,
        rightPaw: _0x604314,
        leftFold: 0,
        rightFold: 0,
        leftElbowOut: 20,
        rightElbowOut: 20,
        elbowDropY: 16,
        frontGripLeft: false,
        frontGripRight: false,
        raisedArmsInFront: false,
      };
    }
    if (this.stage === "fading_out") {
      const _0xfbdf77 = $t((_0xc55ac4 - this.stageStartMs) / ut.fading_out);
      const _0x7013df = this.fadeFromAlpha * (1 - re(_0xfbdf77));
      const _0x446f47 = {
        stage: "fading_out",
        accessory: this.accessory,
        x: _0x1de149,
        y: _0x4748a0 - _0xfbdf77 * 6,
        scale: _0x38e3bd * (1 - _0xfbdf77 * 0.04),
        scaleXRatio: _0x47b11d,
        rotate: _0x48a75e,
        alpha: _0x7013df,
        timeSec: _0x36999d,
        pomSwayX: _0x1a8ed8,
        pomSwayY: _0x1e0b64,
        ownsPaws: false,
        leftPaw: _0xa88729,
        rightPaw: _0x604314,
        leftFold: 0,
        rightFold: 0,
        leftElbowOut: 20,
        rightElbowOut: 20,
        elbowDropY: 16,
        frontGripLeft: false,
        frontGripRight: false,
        raisedArmsInFront: false,
      };
      return _0x446f47;
    }
    _0x42ede7.sleeping = false;
    _0x42ede7.closed = 0;
    if (this.stage === "reach_back") {
      const _0x5b2802 = re((_0xc55ac4 - this.stageStartMs) / ut.reach_back);
      if (!_0x3385fc) {
        _0x42ede7.headYaw = N(_0x42ede7.headYaw, 0.14, _0x5b2802);
        _0x42ede7.gaze = {
          x: N(_0x42ede7.gaze.x, 5, _0x5b2802),
          y: N(_0x42ede7.gaze.y, 1, _0x5b2802),
        };
        _0x42ede7.trunk = {
          x: N(_0x42ede7.trunk.x, -6, _0x5b2802),
          y: _0x42ede7.trunk.y,
        };
        _0x42ede7.headLean = {
          x: N(_0x42ede7.headLean.x, -5, _0x5b2802),
          y: _0x42ede7.headLean.y,
        };
      }
      return {
        stage: "reach_back",
        accessory: this.accessory,
        x: _0x372f78.x,
        y: _0x372f78.y,
        scale: 0.25,
        scaleXRatio: 1,
        rotate: 0.24,
        alpha: 0,
        timeSec: _0x36999d,
        pomSwayX: 0,
        pomSwayY: 0,
        ownsPaws: true,
        leftPaw: _0xa88729,
        rightPaw: Ut(_0x604314, _0x372f78, _0x5b2802),
        leftFold: 0.25,
        rightFold: N(0.25, 0, _0x5b2802),
        leftElbowOut: 20,
        rightElbowOut: 18,
        elbowDropY: 16,
        frontGripLeft: false,
        frontGripRight: false,
        raisedArmsInFront: false,
      };
    }
    if (this.stage === "pull_out") {
      const _0x1eda2a = $t((_0xc55ac4 - this.stageStartMs) / ut.pull_out);
      const _0x530143 = ma(_0x1eda2a);
      if (!_0x3385fc) {
        _0x42ede7.headYaw = N(0.14, 0.08, _0x530143);
        _0x42ede7.gaze = {
          x: N(5, 2.5, _0x530143),
          y: N(1, 3, _0x530143),
        };
        _0x42ede7.trunk = {
          x: N(-6, -2.5, _0x530143),
          y: 0,
        };
        _0x42ede7.headLean = {
          x: N(-5, -2, _0x530143),
          y: 0,
        };
      }
      const _0x43bef9 = Ut(_0x372f78, _0x459c11, _0x530143);
      const _0x5d6f42 = N(_0x372f78.x - 10, _0x1a4020.x, _0x530143);
      const _0x53bc74 = N(_0x372f78.y - 4, _0x1a4020.y, _0x530143) - Math.sin(_0x1eda2a * Math.PI) * 8;
      return {
        stage: "pull_out",
        accessory: this.accessory,
        x: _0x5d6f42,
        y: _0x53bc74,
        scale: N(_0x38e3bd * 0.55, _0x38e3bd * 0.94, _0x530143),
        scaleXRatio: 1,
        rotate: N(0.24, 0.12, _0x530143),
        alpha: $t(_0x1eda2a * 3.2),
        timeSec: _0x36999d,
        pomSwayX: (1 - _0x530143) * -2.2,
        pomSwayY: Math.sin(_0x1eda2a * Math.PI) * 1.6,
        ownsPaws: true,
        leftPaw: Ut(
          _0xa88729,
          {
            x: _0xa88729.x - 4,
            y: _0xa88729.y - 12,
          },
          _0x530143,
        ),
        rightPaw: _0x43bef9,
        leftFold: 0.25,
        rightFold: 0.5,
        leftElbowOut: 22,
        rightElbowOut: 38,
        elbowDropY: 16,
        frontGripLeft: false,
        frontGripRight: _0x1eda2a > 0.25,
        raisedArmsInFront: false,
      };
    }
    if (this.stage === "hold_front") {
      const _0x5e78c4 = $t((_0xc55ac4 - this.stageStartMs) / ut.hold_front);
      const _0x3ec973 = re(_0x5e78c4 / 0.45);
      const _0x1bb0c3 = _0x3385fc ? 0 : Math.sin((Math.max(0, _0x5e78c4 - 0.45) / 0.55) * Math.PI) * 3.5;
      if (!_0x3385fc) {
        _0x42ede7.headYaw = N(0.08, 0, _0x3ec973);
        _0x42ede7.headPitch = N(0.02, 0.08, _0x3ec973);
        _0x42ede7.gaze = {
          x: N(2.5, 0, _0x3ec973),
          y: N(3, 4.2, _0x3ec973),
        };
        _0x42ede7.trunk = {
          x: N(-2.5, 0, _0x3ec973),
          y: 0,
        };
        _0x42ede7.headLean = {
          x: N(-2, 0, _0x3ec973),
          y: 0,
        };
      }
      const _0x5bcb29 = {
        x: _0xa88729.x - 4,
        y: _0xa88729.y - 12,
      };
      const _0x7d6ce7 = N(_0x1a4020.x, _0xdea234.x, _0x3ec973);
      const _0x375bcf = N(_0x1a4020.y, _0xdea234.y, _0x3ec973) - _0x1bb0c3;
      const _0x443c55 = Ut(
        _0x5bcb29,
        {
          x: _0x46b911.x,
          y: _0x46b911.y - _0x1bb0c3,
        },
        _0x3ec973,
      );
      const _0x278999 = Ut(
        _0x459c11,
        {
          x: _0x28e537.x,
          y: _0x28e537.y - _0x1bb0c3,
        },
        _0x3ec973,
      );
      return {
        stage: "hold_front",
        accessory: this.accessory,
        x: _0x7d6ce7,
        y: _0x375bcf,
        scale: N(_0x38e3bd * 0.94, _0x38e3bd * 0.98, _0x3ec973),
        scaleXRatio: 1,
        rotate: N(0.12, 0, _0x3ec973),
        alpha: 1,
        timeSec: _0x36999d,
        pomSwayX: 0,
        pomSwayY: this.accessory === "hat" ? -4 + _0x1bb0c3 * 0.25 : _0x1bb0c3 * 0.4,
        ownsPaws: true,
        leftPaw: _0x443c55,
        rightPaw: _0x278999,
        leftFold: N(0.25, 0.5, _0x3ec973),
        rightFold: 0.5,
        leftElbowOut: N(22, 42, _0x3ec973),
        rightElbowOut: N(38, 42, _0x3ec973),
        elbowDropY: 16,
        frontGripLeft: _0x5e78c4 > 0.28,
        frontGripRight: true,
        raisedArmsInFront: false,
      };
    }
    if (this.stage === "lift_place") {
      const _0x4f57c2 = $t((_0xc55ac4 - this.stageStartMs) / ut.lift_place);
      const _0x17cab0 = re(_0x4f57c2 / 0.72);
      const _0x508459 = _0x4f57c2 > 0.72 ? Math.sin(((_0x4f57c2 - 0.72) / 0.28) * Math.PI) * 3.5 : 0;
      const _0x32d953 = Math.sin(_0x17cab0 * Math.PI) * 22;
      const _0x451c75 = N(_0xdea234.x, _0x1de149, _0x17cab0);
      const _0x54c437 = N(_0xdea234.y, _0x4748a0, _0x17cab0) - _0x32d953 + _0x508459;
      if (!_0x3385fc) {
        _0x42ede7.headPitch =
          N(0.08, 0.04, _0x17cab0) + (_0x4f57c2 > 0.72 ? Math.sin(((_0x4f57c2 - 0.72) / 0.28) * Math.PI) * 0.04 : 0);
        _0x42ede7.gaze = {
          x: 0,
          y: N(4.2, -3.5, _0x17cab0),
        };
        _0x42ede7.trunk = {
          x: 0,
          y: N(0, 4, _0x17cab0) + _0x508459 * 0.4,
        };
        _0x42ede7.headLean = {
          x: 0,
          y: N(0, 4, _0x17cab0) + _0x508459 * 0.5,
        };
      }
      const _0x22da41 = 1 - (1 - _0x17cab0) * (1 - _0x17cab0);
      const _0x3dc8a7 = _0x32d953 * 0.85;
      const _0x2f8af2 = {
        x: N(_0x46b911.x, _0x136763.x, _0x22da41),
        y: N(_0x46b911.y, _0x136763.y, _0x17cab0) - _0x3dc8a7,
      };
      const _0x1cef15 = {
        x: N(_0x28e537.x, _0x3fb617.x, _0x22da41),
        y: N(_0x28e537.y, _0x3fb617.y, _0x17cab0) - _0x3dc8a7,
      };
      const _0x4e45b9 = N(0.5, 0, re((_0x17cab0 - 0.55) / 0.35));
      const _0xf12ec4 = _0x17cab0 > 0.28;
      return {
        stage: "lift_place",
        accessory: this.accessory,
        x: _0x451c75,
        y: _0x54c437,
        scale: N(_0x38e3bd * 0.98, _0x38e3bd, _0x17cab0),
        scaleXRatio: N(1, _0x47b11d, _0x17cab0),
        rotate: N(0, _0x48a75e, _0x17cab0),
        alpha: 1,
        timeSec: _0x36999d,
        pomSwayX: 0,
        pomSwayY: Math.sin(_0x17cab0 * Math.PI) * 2.4,
        ownsPaws: true,
        leftPaw: _0x2f8af2,
        rightPaw: _0x1cef15,
        leftFold: _0x4e45b9,
        rightFold: _0x4e45b9,
        leftElbowOut: N(42, 22, _0x17cab0),
        rightElbowOut: N(42, 22, _0x17cab0),
        elbowDropY: N(16, 4, _0x17cab0),
        frontGripLeft: !_0xf12ec4,
        frontGripRight: !_0xf12ec4,
        raisedArmsInFront: _0xf12ec4,
      };
    }
    const _0x5b18aa = $t((_0xc55ac4 - this.stageStartMs) / ut.settle);
    const _0x30a29a = re(_0x5b18aa);
    if (!_0x3385fc) {
      _0x42ede7.trunk = {
        x: 0,
        y: N(4, 0, _0x30a29a),
      };
      _0x42ede7.headLean = {
        x: 0,
        y: N(4, 0, _0x30a29a),
      };
      _0x42ede7.gaze = {
        x: 0,
        y: N(-3.5, 0, _0x30a29a),
      };
      if (_0x5b18aa > 0.35 && _0x5b18aa < 0.75) {
        _0x42ede7.closed = Math.sin(((_0x5b18aa - 0.35) / 0.4) * Math.PI);
      }
    }
    return {
      stage: "settle",
      accessory: this.accessory,
      x: _0x1de149,
      y: _0x4748a0,
      scale: _0x38e3bd,
      scaleXRatio: _0x47b11d,
      rotate: _0x48a75e,
      alpha: 1,
      timeSec: _0x36999d,
      pomSwayX: _0x1a8ed8,
      pomSwayY: _0x1e0b64,
      ownsPaws: true,
      leftPaw: Ut(_0x136763, _0xa88729, _0x30a29a),
      rightPaw: Ut(_0x3fb617, _0x604314, _0x30a29a),
      leftFold: N(0, 0.25, _0x30a29a),
      rightFold: N(0, 0.25, _0x30a29a),
      leftElbowOut: N(24, 20, _0x30a29a),
      rightElbowOut: N(24, 20, _0x30a29a),
      elbowDropY: N(4, 16, _0x30a29a),
      frontGripLeft: false,
      frontGripRight: false,
      raisedArmsInFront: _0x5b18aa < 0.35,
    };
  }
}
const Ta = "/assets/r-BSxARjNa.wav";
const ls = 5150;
class ka {
  constructor() {
    this.cue = null;
    this.revision = 0;
  }
  sync(_0x36fb3d, _0x1b0dd5) {
    const _0x444b3a = _0x36fb3d !== null && _0x1b0dd5 < _0x36fb3d + ls ? _0x36fb3d : null;
    if (_0x444b3a === this.cue) {
      return;
    }
    this.cue = _0x444b3a;
    const _0x113694 = ++this.revision;
    this.stopActive();
    if (_0x444b3a !== null) {
      this.play(_0x444b3a, _0x113694).catch((_0x270391) => console.warn("圣诞串铃音频播放失败", _0x270391));
    }
  }
  stopActive() {
    const _0x5e21eb = this.source;
    const _0x4e67af = this.gainNode;
    this.source = undefined;
    this.gainNode = undefined;
    if (_0x5e21eb) {
      if (_0x4e67af && this.context) {
        const _0x5a144c = this.context.currentTime;
        try {
          _0x4e67af.gain.cancelScheduledValues(_0x5a144c);
          _0x4e67af.gain.setValueAtTime(Math.max(0.0001, _0x4e67af.gain.value), _0x5a144c);
          _0x4e67af.gain.exponentialRampToValueAtTime(0.0001, _0x5a144c + 0.06);
          _0x5e21eb.stop(_0x5a144c + 0.07);
          return;
        } catch {}
      }
      try {
        _0x5e21eb.stop();
      } catch {}
      try {
        _0x5e21eb.disconnect();
      } catch {}
    }
  }
  async play(_0x2fbafd, _0x4cde28) {
    if (typeof AudioContext === "undefined") {
      return;
    }
    const _0x38c6ea = (this.context ??= new AudioContext());
    this.recording ??= fetch(Ta)
      .then((_0x2c592c) => {
        if (!_0x2c592c.ok) {
          throw new Error("无法读取圣诞串铃音频");
        }
        return _0x2c592c.arrayBuffer();
      })
      .then((_0x300b58) => _0x38c6ea.decodeAudioData(_0x300b58))
      .catch((_0x43bdde) => {
        this.recording = undefined;
        throw _0x43bdde;
      });
    const [_0x528958] = await Promise.all([
      this.recording,
      _0x38c6ea.state === "running" ? undefined : _0x38c6ea.resume(),
    ]);
    if (_0x4cde28 !== this.revision) {
      return;
    }
    const _0x223464 = (_0x2fbafd - performance.now()) / 1000;
    const _0x3f5dde = Math.max(0, -_0x223464);
    const _0x40b565 = Math.min(ls / 1000, _0x528958.duration) - _0x3f5dde;
    if (_0x40b565 <= 0.05) {
      return;
    }
    const _0x590c90 = _0x38c6ea.createGain();
    _0x590c90.gain.setValueAtTime(0.65, _0x38c6ea.currentTime);
    _0x590c90.connect(_0x38c6ea.destination);
    const _0x1db4db = _0x38c6ea.createBufferSource();
    _0x1db4db.buffer = _0x528958;
    _0x1db4db.connect(_0x590c90);
    _0x1db4db.start(_0x38c6ea.currentTime + Math.max(0, _0x223464), _0x3f5dde, _0x40b565);
    this.source = _0x1db4db;
    this.gainNode = _0x590c90;
  }
  dispose() {
    this.sync(null, performance.now());
    if (this.context) {
      this.context.close();
    }
  }
}
const Je = 1870;
const it = {
  windEnd: 220,
  swipeEnd: 650,
  pauseEnd: 850,
  reachEnd: 1130,
  carryEnd: 1690,
  end: Je,
};
function Ei(_0x1cf946) {
  return Math.max(0, Math.min(1, _0x1cf946));
}
function Et(_0x1e2e22, _0x43525a, _0x132732) {
  return Ei((_0x1e2e22 - _0x43525a) / (_0x132732 - _0x43525a));
}
function le(_0x1e54e1) {
  return 1 - Math.pow(1 - _0x1e54e1, 3);
}
function xi(_0x9802c7) {
  if (_0x9802c7 < 0.5) {
    return _0x9802c7 * 4 * _0x9802c7 * _0x9802c7;
  } else {
    return 1 - Math.pow(_0x9802c7 * -2 + 2, 3) / 2;
  }
}
function H(_0x42ca3a, _0x2f0007, _0x3f8ca3) {
  return _0x42ca3a + (_0x2f0007 - _0x42ca3a) * _0x3f8ca3;
}
function Ke(_0x393a54, _0x16e3db, _0x2f2928) {
  const _0xc1dd7c = Math.cos(_0x2f2928.rotate);
  const _0x4f7136 = Math.sin(_0x2f2928.rotate);
  const _0x5b9b80 = {
    x: _0x2f2928.pivotX + _0x2f2928.x + _0x393a54 * _0xc1dd7c - _0x16e3db * _0x4f7136,
    y: _0x2f2928.pivotY + _0x2f2928.y + _0x393a54 * _0x4f7136 + _0x16e3db * _0xc1dd7c,
  };
  return _0x5b9b80;
}
function wi(_0x5654ae) {
  const _0x4c030e = {
    pivotX: 231,
    pivotY: 380,
    lx: -60,
    rx: 60,
    gy: -24,
  };
  const _0x170818 = {
    pivotX: 231,
    pivotY: 382,
    lx: -72,
    rx: 72,
    gy: -30,
  };
  const _0x2db6ff = {
    pivotX: 256,
    pivotY: 368,
    lx: -56,
    rx: 56,
    gy: -14,
  };
  if (_0x5654ae === "dj") {
    return _0x4c030e;
  } else if (_0x5654ae === "game") {
    return _0x170818;
  } else {
    return _0x2db6ff;
  }
}
class La {
  constructor() {
    this.current = null;
    this.from = "desk";
    this.to = "desk";
    this.startMs = 0;
    this.active = false;
  }
  get playing() {
    return this.active;
  }
  select(_0x466bc6, _0x160173, _0x479ba2) {
    if (this.current === null) {
      this.current = _0x466bc6;
      this.from = _0x466bc6;
      this.to = _0x466bc6;
      this.active = false;
      return;
    }
    if (_0x466bc6 === this.current) {
      return;
    }
    const _0xe95387 = this.current;
    this.current = _0x466bc6;
    if (!_0x479ba2) {
      this.from = _0x466bc6;
      this.to = _0x466bc6;
      this.active = false;
      return;
    }
    this.from = _0xe95387;
    this.to = _0x466bc6;
    this.startMs = _0x160173;
    this.active = true;
  }
  finish() {
    this.active = false;
    if (this.current) {
      this.from = this.current;
      this.to = this.current;
    }
  }
  frame(_0xccfae5, _0x3d4c8d) {
    if (!this.active) {
      return null;
    }
    const _0x33009a = _0xccfae5 - this.startMs;
    if (_0x33009a >= Je) {
      this.active = false;
      return null;
    }
    const _0x5ef667 = {
      x: _0x9e5ace.width - 6,
      y: 0,
    };
    const _0x35d31d = _0x33009a;
    const _0x47a065 = Ei(_0x35d31d / Je);
    const _0x32b723 = Math.max(
      -52,
      _0x1f0209(
        {
          x: 4,
          y: 0,
        },
        _0x3d4c8d,
      ).x,
    );
    const _0x2474b1 = Math.min(518, _0x1f0209(_0x5ef667, _0x3d4c8d).x);
    const _0x117f6b = Et(_0x35d31d, it.windEnd + 40, it.swipeEnd);
    const _0x37e0dc = Et(_0x35d31d, it.reachEnd, it.carryEnd);
    const _0x462fda = _0x35d31d < it.swipeEnd + 30;
    const _0x2eb56b = _0x35d31d >= it.reachEnd - 80;
    const _0x5bce0d = wi(this.from);
    const _0x32ae9f = Math.max(360, _0x2474b1 - _0x5bce0d.pivotX + 230);
    const _0x59dbee = {
      x: _0x117f6b * _0x32ae9f,
      y: -_0x117f6b * 36,
      rotate: -_0x117f6b * 0.26,
      alpha: 1,
      pivotX: _0x5bce0d.pivotX,
      pivotY: _0x5bce0d.pivotY,
    };
    const _0xe39c40 = wi(this.to);
    const _0x35856f = this.to === "dj" ? -104 : -124;
    const _0x1a8b6f = xi(_0x37e0dc);
    const _0x5eec07 = -Math.sin(_0x37e0dc * Math.PI) * 42;
    const _0x1837bc = {
      x: _0x35d31d < it.carryEnd ? H(_0x35856f, 0, _0x1a8b6f) : 0,
      y: _0x35d31d < it.carryEnd ? _0x5eec07 : 0,
      rotate: _0x35d31d < it.carryEnd ? H(0.11, 0, _0x1a8b6f) - Math.sin(_0x37e0dc * Math.PI) * 0.04 : 0,
      alpha: _0x35d31d < it.reachEnd ? Et(_0x35d31d, it.reachEnd - 80, it.reachEnd) : 1,
      pivotX: _0xe39c40.pivotX,
      pivotY: _0xe39c40.pivotY,
    };
    let _0x551c92 = 0;
    if (_0x35d31d < 190) {
      _0x551c92 = le(_0x35d31d / 190);
    } else if (_0x35d31d < it.swipeEnd) {
      _0x551c92 = 1;
    } else if (_0x35d31d < it.swipeEnd + 140) {
      _0x551c92 = 1 - le((_0x35d31d - it.swipeEnd) / 140);
    }
    const _0x58417c = [];
    if (_0x117f6b > 0.03 && _0x117f6b < 0.98) {
      const _0x415e2e = _0x117f6b;
      const _0x36f1f3 = this.from === "desk";
      const _0x2726c0 = [
        {
          x0: 278,
          y0: 360,
          vx: 250,
          vy: -150,
          g: 260,
          spin: 7.5,
          color: _0x36f1f3 ? "#f4ede0" : "#c892ff",
        },
        {
          x0: 312,
          y0: 354,
          vx: 300,
          vy: -185,
          g: 290,
          spin: -9,
          color: _0x36f1f3 ? "#f4b545" : "#8cd4ff",
        },
        {
          x0: 248,
          y0: 372,
          vx: 215,
          vy: -115,
          g: 240,
          spin: 5.5,
          color: _0x36f1f3 ? "#e6ded0" : "#f08ec0",
        },
      ];
      for (const _0x1f2b70 of _0x2726c0) {
        _0x58417c.push({
          x: _0x1f2b70.x0 + _0x1f2b70.vx * _0x415e2e,
          y: _0x1f2b70.y0 + _0x1f2b70.vy * _0x415e2e + _0x1f2b70.g * 0.5 * _0x415e2e * _0x415e2e,
          rotate: _0x1f2b70.spin * _0x415e2e,
          alpha: 1,
          kind: _0x36f1f3 ? "keycap" : "spark",
          color: _0x1f2b70.color,
        });
      }
    }
    const _0x3f014d = {
      from: this.from,
      to: this.to,
      t: _0x47a065,
      leftEdge: _0x32b723,
      rightEdge: _0x2474b1,
      showOld: _0x462fda,
      showNew: _0x2eb56b,
      oldProp: _0x59dbee,
      newProp: _0x1837bc,
      leftFold: 0,
      rightFold: _0x551c92,
      debris: _0x58417c,
    };
    return _0x3f014d;
  }
  applyToPose(_0x512722, _0x35aafc) {
    const _0xb66797 = _0x35aafc.t;
    const _0x55c698 = _0xb66797 * Je;
    let _0x4fad6d = 0;
    let _0x272147 = 0;
    let _0x1779ee = 0;
    let _0x3473f6 = 0;
    let _0x16527f = 0;
    let _0x3d46a4 = 0;
    let _0x5928ac = 0;
    let _0x102d41 = 0;
    let _0x19a244 = 2;
    let _0x5f5dbf = 0;
    let _0x1e9158 = 0;
    let _0x226394 = 0;
    let _0x12d379 = {
      x: 204,
      y: 336,
    };
    let _0x5c28b9 = {
      x: 256,
      y: 336,
    };
    const _0x1fd1ee = (_0x4e4f8d, _0x505ea5) => ({
      x: 251 + _0x4e4f8d * 0.25,
      y: 260 + _0x505ea5 * 0.25,
    });
    if (_0x55c698 < it.windEnd) {
      const _0xf6740c = le(Et(_0x55c698, 0, it.windEnd));
      _0x4fad6d = H(0, -20, _0xf6740c);
      _0x272147 = H(0, 12, _0xf6740c);
      _0x1779ee = H(0, -15, _0xf6740c);
      _0x3473f6 = H(0, 10, _0xf6740c);
      _0x16527f = H(0, -12, _0xf6740c);
      _0x3d46a4 = H(0, -0.16, _0xf6740c);
      _0x5928ac = H(0, 0.12, _0xf6740c);
      _0x102d41 = H(0, -5, _0xf6740c);
      _0x19a244 = H(2, 6, _0xf6740c);
      _0x5f5dbf = H(0, 0.5, _0xf6740c);
      _0x1e9158 = H(0, 0.5, _0xf6740c);
      _0x12d379 = {
        x: H(204, 134, _0xf6740c),
        y: H(336, 320, _0xf6740c),
      };
      const _0x189f77 = _0x1fd1ee(_0x4fad6d, _0x272147);
      _0x5c28b9 = {
        x: H(256, _0x189f77.x, _0xf6740c),
        y: H(336, _0x189f77.y, _0xf6740c),
      };
    } else if (_0x55c698 < it.swipeEnd) {
      const _0x10e5bc = Et(_0x55c698, it.windEnd, it.swipeEnd);
      const _0x514642 = le(Ei(_0x10e5bc * 1.45));
      _0x4fad6d = H(-20, 22, _0x514642);
      _0x272147 = H(12, 16, _0x514642);
      _0x1779ee = H(-15, 18, _0x514642);
      _0x3473f6 = H(10, 12, _0x514642);
      _0x16527f = H(-12, 14, _0x514642);
      _0x3d46a4 = H(-0.16, 0.2, _0x514642);
      _0x5928ac = H(0.12, 0.14, _0x514642);
      _0x102d41 = H(-5, 9, _0x514642);
      _0x19a244 = 5;
      _0x5f5dbf = (1 - _0x10e5bc * 0.45) * 0.55;
      _0x1e9158 = (1 - _0x10e5bc * 0.45) * 0.55;
      _0x12d379 = {
        x: H(134, 282, _0x514642),
        y: 334 - Math.sin(_0x514642 * Math.PI) * 20 - _0x514642 * 8,
      };
      _0x5c28b9 = _0x1fd1ee(_0x4fad6d, _0x272147);
    } else if (_0x55c698 < it.pauseEnd) {
      const _0x41219f = le(Et(_0x55c698, it.swipeEnd, it.pauseEnd));
      _0x4fad6d = H(22, 0, _0x41219f);
      _0x272147 = H(16, 0, _0x41219f);
      _0x1779ee = H(18, 0, _0x41219f);
      _0x3473f6 = H(12, 0, _0x41219f);
      _0x16527f = H(14, 0, _0x41219f);
      _0x3d46a4 = H(0.2, 0, _0x41219f);
      _0x5928ac = H(0.14, 0.02, _0x41219f);
      _0x102d41 = H(9, 0, _0x41219f);
      _0x19a244 = H(5, 2, _0x41219f);
      _0x226394 = Math.sin(_0x41219f * Math.PI) * 0.85;
      _0x12d379 = {
        x: H(282, 206, _0x41219f),
        y: H(326, 332, _0x41219f),
      };
      const _0x28c315 = _0x1fd1ee(22, 16);
      _0x5c28b9 = {
        x: H(_0x28c315.x, 254, _0x41219f),
        y: H(_0x28c315.y, 332, _0x41219f),
      };
    } else {
      const _0x3f7943 = wi(_0x35aafc.to);
      const _0x224272 = {
        ..._0x35aafc.newProp,
        x: _0x35aafc.to === "dj" ? -104 : -124,
        y: 0,
        rotate: 0.11,
      };
      const _0x18451d = Ke(_0x3f7943.lx, _0x3f7943.gy, _0x224272);
      const _0x3f08b1 = Ke(_0x3f7943.rx, _0x3f7943.gy, _0x224272);
      const _0x5717fb = Ke(_0x3f7943.lx, _0x3f7943.gy, _0x35aafc.newProp);
      const _0x2a99f2 = Ke(_0x3f7943.rx, _0x3f7943.gy, _0x35aafc.newProp);
      if (_0x55c698 < it.reachEnd) {
        const _0x4dc8e9 = xi(Et(_0x55c698, it.pauseEnd, it.reachEnd));
        _0x4fad6d = H(0, -44, _0x4dc8e9);
        _0x272147 = H(0, 34, _0x4dc8e9);
        _0x1779ee = H(0, -36, _0x4dc8e9);
        _0x3473f6 = H(0, 28, _0x4dc8e9);
        _0x16527f = H(0, -22, _0x4dc8e9);
        _0x3d46a4 = H(0, -0.24, _0x4dc8e9);
        _0x5928ac = H(0.02, 0.24, _0x4dc8e9);
        _0x102d41 = H(0, -10, _0x4dc8e9);
        _0x19a244 = H(2, 8, _0x4dc8e9);
        _0x12d379 = {
          x: H(206, _0x18451d.x, _0x4dc8e9),
          y: H(332, _0x18451d.y, _0x4dc8e9),
        };
        _0x5c28b9 = {
          x: H(254, _0x3f08b1.x, _0x4dc8e9),
          y: H(332, _0x3f08b1.y, _0x4dc8e9),
        };
      } else if (_0x55c698 < it.carryEnd) {
        const _0x468b5c = Et(_0x55c698, it.reachEnd, it.carryEnd);
        const _0x2f3abf = xi(_0x468b5c);
        const _0x575430 = Math.sin(_0x468b5c * Math.PI);
        _0x4fad6d = H(-44, 0, _0x2f3abf);
        _0x272147 = H(34, 0, _0x2f3abf) - _0x575430 * 12;
        _0x1779ee = H(-36, 0, _0x2f3abf);
        _0x3473f6 = H(28, 0, _0x2f3abf) - _0x575430 * 10;
        _0x16527f = H(-22, 0, _0x2f3abf);
        _0x3d46a4 = H(-0.24, 0, _0x2f3abf);
        _0x5928ac = H(0.24, 0.04, _0x2f3abf) - _0x575430 * 0.08;
        _0x102d41 = H(-10, 0, _0x2f3abf);
        _0x19a244 = H(8, 3, _0x2f3abf);
        _0x12d379 = _0x5717fb;
        _0x5c28b9 = _0x2a99f2;
      } else {
        const _0x4f3e71 = Et(_0x55c698, it.carryEnd, it.end);
        const _0x587b48 = le(_0x4f3e71);
        const _0x23d575 = Math.sin(_0x4f3e71 * Math.PI) * 8;
        const _0x3145ef =
          _0x35aafc.to === "dj"
            ? {
                x: 152,
                y: 334,
              }
            : {
                x: 209,
                y: 322,
              };
        const _0x11a364 =
          _0x35aafc.to === "dj"
            ? {
                x: 310,
                y: 334,
              }
            : {
                x: 250,
                y: 323,
              };
        _0x4fad6d = 0;
        _0x272147 = 0;
        _0x1779ee = 0;
        _0x3473f6 = 0;
        _0x16527f = 0;
        _0x3d46a4 = 0;
        _0x5928ac = H(0.04, 0.02, _0x587b48);
        _0x102d41 = 0;
        _0x19a244 = H(3, 2, _0x587b48);
        _0x12d379 = {
          x: H(_0x5717fb.x, _0x3145ef.x, _0x587b48),
          y: H(_0x5717fb.y, _0x3145ef.y, _0x587b48) - _0x23d575,
        };
        _0x5c28b9 = {
          x: H(_0x2a99f2.x, _0x11a364.x, _0x587b48),
          y: H(_0x2a99f2.y, _0x11a364.y, _0x587b48) - _0x23d575,
        };
      }
    }
    const _0x34739c = {
      x: _0x4fad6d,
      y: _0x272147,
    };
    const _0x101d8b = {
      x: _0x1779ee,
      y: _0x3473f6,
    };
    const _0x34e926 = {
      x: _0x102d41,
      y: _0x19a244,
    };
    _0x512722.trunk = _0x34739c;
    _0x512722.headLean = _0x101d8b;
    _0x512722.turn = _0x16527f;
    _0x512722.headYaw = _0x3d46a4;
    _0x512722.headPitch = _0x5928ac;
    _0x512722.gaze = _0x34e926;
    _0x512722.earLeft = _0x5f5dbf;
    _0x512722.earRight = _0x1e9158;
    _0x512722.closed = _0x226394;
    _0x512722.sleeping = false;
    _0x512722.keyboardReady = 0;
    _0x512722.mouseReach = 0;
    _0x512722.active = true;
    _0x512722.smoothFrame = true;
    _0x512722.capsAlpha = 0;
    _0x512722.bubbles.length = 0;
    _0x512722.left.x = _0x12d379.x;
    _0x512722.left.y = _0x12d379.y;
    _0x512722.left.vx = 0;
    _0x512722.left.vy = 0;
    _0x512722.right.x = _0x5c28b9.x;
    _0x512722.right.y = _0x5c28b9.y;
    _0x512722.right.vx = 0;
    _0x512722.right.vy = 0;
    _0x512722.tail = Math.sin(_0xb66797 * Math.PI * 3.5) * 16;
    _0x512722.tailTip = Math.cos(_0xb66797 * Math.PI * 3.5) * 12;
  }
}
function Le(_0xb59eb6, _0x127b35, _0xce55f1, _0x1ed5e6, _0x31c272, _0x3b7046) {
  const _0x44cc32 = Math.max(0, Math.min(_0x3b7046, Math.abs(_0x1ed5e6) / 2, Math.abs(_0x31c272) / 2));
  _0xb59eb6.moveTo(_0x127b35 + _0x44cc32, _0xce55f1);
  _0xb59eb6.lineTo(_0x127b35 + _0x1ed5e6 - _0x44cc32, _0xce55f1);
  _0xb59eb6.arcTo(_0x127b35 + _0x1ed5e6, _0xce55f1, _0x127b35 + _0x1ed5e6, _0xce55f1 + _0x44cc32, _0x44cc32);
  _0xb59eb6.lineTo(_0x127b35 + _0x1ed5e6, _0xce55f1 + _0x31c272 - _0x44cc32);
  _0xb59eb6.arcTo(
    _0x127b35 + _0x1ed5e6,
    _0xce55f1 + _0x31c272,
    _0x127b35 + _0x1ed5e6 - _0x44cc32,
    _0xce55f1 + _0x31c272,
    _0x44cc32,
  );
  _0xb59eb6.lineTo(_0x127b35 + _0x44cc32, _0xce55f1 + _0x31c272);
  _0xb59eb6.arcTo(_0x127b35, _0xce55f1 + _0x31c272, _0x127b35, _0xce55f1 + _0x31c272 - _0x44cc32, _0x44cc32);
  _0xb59eb6.lineTo(_0x127b35, _0xce55f1 + _0x44cc32);
  _0xb59eb6.arcTo(_0x127b35, _0xce55f1, _0x127b35 + _0x44cc32, _0xce55f1, _0x44cc32);
  _0xb59eb6.closePath();
}
function Dt(_0x3b8ef8, _0x52ae0d) {
  const _0xa4b826 = new Path2D();
  const _0x37b6d1 = (_0x363154, _0x2f3c8c) => ({
    x: (_0x363154.x + _0x2f3c8c.x) / 2,
    y: (_0x363154.y + _0x2f3c8c.y) / 2,
  });
  const _0x7c1164 = _0x37b6d1(_0x3b8ef8[_0x3b8ef8.length - 1], _0x3b8ef8[0]);
  _0xa4b826.moveTo(_0x7c1164.x, _0x7c1164.y);
  for (let _0x56abd1 = 0; _0x56abd1 < _0x3b8ef8.length; _0x56abd1++) {
    const _0xd10f1b = _0x3b8ef8[_0x56abd1];
    const _0x1e6da1 = _0x37b6d1(_0xd10f1b, _0x3b8ef8[(_0x56abd1 + 1) % _0x3b8ef8.length]);
    _0xa4b826.arcTo(_0xd10f1b.x, _0xd10f1b.y, _0x1e6da1.x, _0x1e6da1.y, _0x52ae0d);
    _0xa4b826.lineTo(_0x1e6da1.x, _0x1e6da1.y);
  }
  _0xa4b826.closePath();
  return _0xa4b826;
}
function It(_0x1edf20, _0x4bd946, _0x41ad42) {
  _0x1edf20.fillStyle = _0x41ad42;
  _0x1edf20.fill(_0x4bd946);
}
function Ra(_0x352fcc, _0x39648b, _0x182193, _0x453f02, _0x39d3ca, _0x3e4872, _0x570ad7) {
  const _0x1626a7 = _0x40e41a(_0x352fcc, _0x39648b, _0x182193, _0x453f02, _0x3e4872);
  const _0x18e8c7 = _0x40e41a(_0x352fcc, _0x39648b, _0x182193, _0x453f02, _0x39d3ca);
  return {
    edge: Dt([_0x1626a7[0], _0x1626a7[1], _0x1626a7[2], _0x18e8c7[2], _0x18e8c7[3], _0x1626a7[3]], _0x570ad7),
    top: Dt(_0x1626a7, _0x570ad7),
  };
}
function hs(_0x77cf9, _0x254a02) {
  const _0xcc0665 = _0x5ad7c4 - (_0x254a02 ? 1.9 : 0);
  const _0x4f2986 = 1.15;
  const _0x5b9ff9 = Math.min(1.05, _0x77cf9.height * 0.12);
  const _0x1322a3 = _0x40e41a(_0x77cf9.x, _0x77cf9.y, _0x77cf9.width, _0x77cf9.height, _0x45123c);
  const _0x4f915d = _0x40e41a(
    _0x77cf9.x + _0x4f2986,
    _0x77cf9.y + _0x5b9ff9,
    _0x77cf9.width - _0x4f2986 * 2,
    _0x77cf9.height - _0x5b9ff9 * 2,
    _0xcc0665,
  );
  const _0x5aa68d = _0x77cf9.x + _0x77cf9.width / 2;
  const _0x202c83 = _0x77cf9.y + _0x77cf9.height / 2;
  const _0x5dcfc9 = _0x2acfc4(_0x5aa68d, _0x202c83, _0xcc0665);
  const _0x41cb2e = _0x2acfc4(_0x5aa68d + 1, _0x202c83, _0xcc0665);
  const _0x35b8e4 = _0x2acfc4(_0x5aa68d, _0x202c83 + 1, _0xcc0665);
  const _0x30c8d7 = {
    skirt: Dt([_0x4f915d[0], _0x4f915d[1], _0x1322a3[1], _0x1322a3[2], _0x1322a3[3], _0x1322a3[0]], 0.75),
    front: Dt([_0x4f915d[3], _0x4f915d[2], _0x1322a3[2], _0x1322a3[3]], 0.55),
    top: Dt(_0x4f915d, 0.85),
    center: _0x5dcfc9,
    xx: _0x5dcfc9.x - _0x41cb2e.x,
    xy: _0x5dcfc9.y - _0x41cb2e.y,
    yx: _0x5dcfc9.x - _0x35b8e4.x,
    yy: _0x5dcfc9.y - _0x35b8e4.y,
  };
  if (_0x77cf9.extension) {
    const { width: _0xd9b8d, height: _0x462d07 } = _0x77cf9.extension;
    const _0x71b37 = (_0xcd4ae8, _0x47eba5) => {
      const _0x3effdc = _0x77cf9.x + _0xcd4ae8;
      const _0x5d7286 = _0x77cf9.x + _0x77cf9.width - _0xcd4ae8;
      const _0x543b09 = _0x77cf9.x + _0xd9b8d - _0xcd4ae8;
      const _0x2c0777 = _0x77cf9.y + _0xcd4ae8;
      const _0x36bf0a = _0x77cf9.y + _0x77cf9.height + 1 + _0xcd4ae8;
      const _0x106884 = _0x77cf9.y + _0x77cf9.height + _0x462d07 - _0xcd4ae8;
      return [
        [_0x3effdc, _0x2c0777],
        [_0x5d7286, _0x2c0777],
        [_0x5d7286, _0x36bf0a],
        [_0x543b09, _0x36bf0a],
        [_0x543b09, _0x106884],
        [_0x3effdc, _0x106884],
      ].map(([_0x427c12, _0x514e2b]) => _0x2acfc4(_0x427c12, _0x514e2b, _0x47eba5));
    };
    const _0x5a8664 = _0x71b37(1, _0xcc0665);
    const _0x2194f7 = _0x71b37(0, _0x45123c);
    _0x30c8d7.skirt = Dt(_0x2194f7, 0.75);
    _0x30c8d7.front = Dt([_0x5a8664[5], _0x5a8664[4], _0x2194f7[4], _0x2194f7[5]], 0.55);
    _0x30c8d7.top = Dt(_0x5a8664, 0.85);
  }
  return _0x30c8d7;
}
function Aa(_0x498a2f, _0x226f79, _0x3793df) {
  const _0x264979 = _0x2e7599;
  const _0x17e685 = _0x3793df ? _0x264979.x + _0x43de5e - _0x503fc5 - _0x1ee48f : _0x264979.x;
  const _0xe05034 = _0x3793df ? _0x264979.width + _0x503fc5 + _0x1ee48f : _0x264979.width;
  return {
    board: Ra(_0x17e685, _0x264979.y, _0xe05034, _0x264979.height, 0, _0x45123c, 3.1),
    plate: Dt(_0x40e41a(_0x17e685 + 5, _0x264979.y + 5, _0xe05034 - 10, _0x264979.height - 10, _0x45123c), 2),
    caps: [..._0x3dfe05(_0x498a2f, _0x226f79, _0x3793df)]
      .sort((_0x4c88ba, _0x2f0a31) => _0x4c88ba.y - _0x2f0a31.y)
      .map((_0x3ac3d0) => ({
        key: _0x3ac3d0,
        up: hs(_0x3ac3d0, false),
        down: hs(_0x3ac3d0, true),
      })),
  };
}
const ds = new Map();
function Ue(_0x45a6c5, _0x574176, _0x4383a0, _0x2021ca) {
  const _0x3df265 = _0x2eafc2(_0x4383a0.keyboardLayout, _0x574176.layout);
  const _0x47f4c5 = _0x574176.platform ?? _0x10132b();
  const _0x58eeca = !!_0x4383a0.showNumpad;
  const _0x5c99d3 = `${_0x3df265}:${_0x47f4c5}:${_0x58eeca ? 1 : 0}`;
  let _0x58ed1e = ds.get(_0x5c99d3);
  if (!_0x58ed1e) {
    _0x58ed1e = Aa(_0x3df265, _0x47f4c5, _0x58eeca);
    ds.set(_0x5c99d3, _0x58ed1e);
  }
  const { board: _0x160a9b, plate: _0x4e9a6c, caps: _0x277c7f } = _0x58ed1e;
  const _0x27f15b = _0x4383a0.streamBackground === "green";
  It(_0x45a6c5, _0x160a9b.edge, "#232226");
  It(_0x45a6c5, _0x160a9b.top, "#39373b");
  It(_0x45a6c5, _0x4e9a6c, "#aba69d");
  for (const { key: _0x42a2bb, up: _0x1af4ba, down: _0x48b139 } of _0x277c7f) {
    const _0x4fef90 =
      !_0x574176.privacy &&
      !_0x574176.paused &&
      (_0x574176.pressed.has(_0x42a2bb.code) || _0x2021ca - (_0x574176.flashes.get(_0x42a2bb.code) ?? 0) < 135);
    const _0x2c1700 = _0x4fef90 ? _0x48b139 : _0x1af4ba;
    const _0x33c0c2 = _0x42a2bb.code === "Escape" || _0x42a2bb.code === "Enter" || _0x42a2bb.code === "NumpadEnter";
    It(_0x45a6c5, _0x2c1700.skirt, _0x4fef90 ? (_0x27f15b ? "#d8a358" : "#b6c36b") : _0x33c0c2 ? "#d8a358" : "#d3cdbf");
    It(_0x45a6c5, _0x2c1700.front, _0x4fef90 ? (_0x27f15b ? "#b88948" : "#98a454") : _0x33c0c2 ? "#b88948" : "#b7b0a4");
    It(_0x45a6c5, _0x2c1700.top, _0x4fef90 ? (_0x27f15b ? "#ffe08a" : "#d8ea82") : _0x33c0c2 ? "#f6bf60" : "#faf8f1");
    if (_0x4383a0.showKeyLabels) {
      const _0x188b77 = _0x1e094a(_0x42a2bb.code, _0x3df265, _0x47f4c5, _0x58eeca);
      if (_0x188b77) {
        _0x45a6c5.save();
        _0x45a6c5.transform(
          _0x2c1700.xx,
          _0x2c1700.xy,
          _0x2c1700.yx,
          _0x2c1700.yy,
          _0x2c1700.center.x,
          _0x2c1700.center.y,
        );
        if (_0x4383a0.mirrorMode) {
          _0x45a6c5.scale(1, -1);
        }
        _0x45a6c5.fillStyle = "#5c5752";
        _0x45a6c5.textAlign = "center";
        _0x45a6c5.textBaseline = "middle";
        const _0x4fb4b0 = _0x42a2bb.height < 6 ? 3.8 : _0x188b77.length >= 3 && _0x42a2bb.width < 18 ? 4.4 : 5.4;
        _0x45a6c5.font = `${_0x4fb4b0}px -apple-system, "Segoe UI", sans-serif`;
        _0x45a6c5.fillText(_0x188b77, 0, 0);
        _0x45a6c5.restore();
      }
    }
  }
}
function Si(_0xb4c10c, _0x182cdb, _0x832b3, _0xc5aba1 = false) {
  const _0x353fdb = {
    x: _0x182cdb.mouse.x,
    y: _0x182cdb.mouse.y + 7,
  };
  const _0x13a454 = _0xfb1a93(_0x353fdb);
  const _0x576b25 = (_0x153b57, _0x42c7ce, _0x2f489f = 0) =>
    _0x2acfc4(_0x13a454.x + _0x153b57, _0x13a454.y + _0x42c7ce, _0x2f489f);
  const _0x11689c = (_0x89ff48, _0x5cd226, _0x210ed4, _0x53267f) =>
    _0x89ff48.bezierCurveTo(_0x5cd226.x, _0x5cd226.y, _0x210ed4.x, _0x210ed4.y, _0x53267f.x, _0x53267f.y);
  const _0x34dabe = new Path2D();
  const _0x1a9735 = _0x576b25(0, -23, 10);
  const _0x14d3f0 = _0x576b25(0, 27, 3);
  _0x34dabe.moveTo(_0x1a9735.x, _0x1a9735.y);
  _0x11689c(_0x34dabe, _0x576b25(12, -23, 11), _0x576b25(21, -14, 11), _0x576b25(21, -1, 8));
  _0x11689c(_0x34dabe, _0x576b25(21, 6, 7), _0x576b25(19, 13, 5), _0x576b25(17, 17, 4));
  _0x11689c(_0x34dabe, _0x576b25(14, 24, 3), _0x576b25(7, 27, 3), _0x14d3f0);
  _0x11689c(_0x34dabe, _0x576b25(-7, 27, 3), _0x576b25(-14, 24, 3), _0x576b25(-17, 17, 4));
  _0x11689c(_0x34dabe, _0x576b25(-19, 13, 5), _0x576b25(-21, 6, 7), _0x576b25(-21, -1, 8));
  _0x11689c(_0x34dabe, _0x576b25(-21, -14, 11), _0x576b25(-12, -23, 11), _0x1a9735);
  _0x34dabe.closePath();
  _0xb4c10c.save();
  _0xb4c10c.translate(0, 2.7);
  It(_0xb4c10c, _0x34dabe, "#a69e96");
  _0xb4c10c.lineWidth = 1.1;
  _0xb4c10c.strokeStyle = "#625d5b";
  _0xb4c10c.stroke(_0x34dabe);
  _0xb4c10c.restore();
  const _0x2463ab = _0x576b25(-8, -12, 12);
  const _0x575e5c = _0xb4c10c.createRadialGradient(
    _0x2463ab.x,
    _0x2463ab.y,
    1,
    _0x2463ab.x,
    _0x2463ab.y,
    _0x14d3f0.y - _0x1a9735.y,
  );
  _0x575e5c.addColorStop(0, "#fffdf6");
  _0x575e5c.addColorStop(0.55, "#f5f1e8");
  _0x575e5c.addColorStop(1, "#dad4ca");
  _0xb4c10c.fillStyle = _0x575e5c;
  _0xb4c10c.fill(_0x34dabe);
  const _0x2ee192 = (_0x2d9a27) =>
    _0x182cdb.buttons.has(_0x2d9a27) || _0x832b3 - (_0x182cdb.flashes.get(_0x2d9a27) ?? 0) < 135;
  const _0x204bd0 = _0xc5aba1 ? "#ffe08a" : "#d8e58e";
  const _0x215222 = _0x576b25(0, 0, 10);
  _0xb4c10c.save();
  _0xb4c10c.clip(_0x34dabe);
  for (const [_0x41ebb9, _0x355872] of [
    ["MouseLeft", 1],
    ["MouseRight", -1],
  ]) {
    const _0x91d696 = new Path2D();
    _0x91d696.moveTo(_0x215222.x, _0x215222.y);
    _0x11689c(
      _0x91d696,
      _0x576b25(_0x355872 * 6, 0, 10),
      _0x576b25(_0x355872 * 13, 3, 8),
      _0x576b25(_0x355872 * 24, 4, 6),
    );
    const _0x59da03 = new Path2D(_0x91d696);
    const _0x4e87f8 = _0x576b25(_0x355872 * 26, 32);
    const _0x5a5612 = _0x576b25(0, 32);
    _0x59da03.lineTo(_0x4e87f8.x, _0x4e87f8.y);
    _0x59da03.lineTo(_0x5a5612.x, _0x5a5612.y);
    _0x59da03.lineTo(_0x14d3f0.x, _0x14d3f0.y);
    _0x11689c(_0x59da03, _0x576b25(0, 20, 5), _0x576b25(0, 8, 10), _0x215222);
    _0x59da03.closePath();
    It(_0xb4c10c, _0x59da03, _0x2ee192(_0x41ebb9) ? _0x204bd0 : "rgba(255,253,247,0.38)");
    _0xb4c10c.strokeStyle = "#cec7bb";
    _0xb4c10c.lineWidth = 0.8;
    _0xb4c10c.stroke(_0x91d696);
  }
  const _0x3d8698 = new Path2D();
  _0x3d8698.moveTo(_0x215222.x, _0x215222.y);
  _0x11689c(_0x3d8698, _0x576b25(0, 8, 10), _0x576b25(0, 20, 5), _0x14d3f0);
  _0xb4c10c.strokeStyle = "#b6aea3";
  _0xb4c10c.lineWidth = 1.05;
  _0xb4c10c.stroke(_0x3d8698);
  for (const [_0x5ef0f1, _0x197463, _0x471b98] of [
    ["MouseForward", 1, 7],
    ["MouseBack", -7, -1],
  ]) {
    const _0x161da5 = new Path2D();
    const _0x134a93 = _0x576b25(16.6, _0x197463, 7.6);
    const _0x11ee36 = _0x576b25(20.4, _0x197463, 7.4);
    const _0x5e71a1 = _0x576b25(20.4, _0x471b98, 6.8);
    const _0x163590 = _0x576b25(16.6, _0x471b98, 7);
    _0x161da5.moveTo(_0x134a93.x, _0x134a93.y);
    _0x161da5.lineTo(_0x11ee36.x, _0x11ee36.y);
    _0x161da5.lineTo(_0x5e71a1.x, _0x5e71a1.y);
    _0x161da5.lineTo(_0x163590.x, _0x163590.y);
    _0x161da5.closePath();
    It(_0xb4c10c, _0x161da5, _0x2ee192(_0x5ef0f1) ? _0x204bd0 : "#e9e3d8");
    _0xb4c10c.strokeStyle = "#b6aea3";
    _0xb4c10c.lineWidth = 0.7;
    _0xb4c10c.stroke(_0x161da5);
  }
  const _0x3cad4d = _0x576b25(0, 15, 7.5);
  const _0x4f3728 = _0x576b25(0, 18, 6.5);
  const _0x129d7e = _0x576b25(1, 15, 7.5).x - _0x3cad4d.x;
  _0xb4c10c.translate(_0x3cad4d.x, _0x3cad4d.y);
  _0xb4c10c.rotate(Math.atan2(_0x3cad4d.x - _0x4f3728.x, _0x4f3728.y - _0x3cad4d.y));
  _0xb4c10c.scale(_0x129d7e, _0x129d7e);
  _0xb4c10c.beginPath();
  Le(_0xb4c10c, -3, -5.2, 6, 10.4, 3);
  _0xb4c10c.fillStyle = "#756b60";
  _0xb4c10c.fill();
  _0xb4c10c.beginPath();
  Le(_0xb4c10c, -2.05, -4.45, 4.1, 8.4, 2.05);
  _0xb4c10c.fillStyle = ["MouseMiddle", "WheelUp", "WheelDown"].some(_0x2ee192) ? "#b58a3d" : "#e0b56b";
  _0xb4c10c.fill();
  _0xb4c10c.beginPath();
  _0xb4c10c.moveTo(-1.2, -0.7);
  _0xb4c10c.lineTo(1.2, -0.7);
  _0xb4c10c.strokeStyle = "#a17e4f";
  _0xb4c10c.lineWidth = 0.8;
  _0xb4c10c.stroke();
  _0xb4c10c.restore();
  _0xb4c10c.strokeStyle = "#7d766e";
  _0xb4c10c.lineWidth = 0.95;
  _0xb4c10c.stroke(_0x34dabe);
}
const _i = {
  bulbRadiusRatio: 0.028,
  glowRadiusRatio: 2.8,
  brightness: 0.92,
  wireWidth: 1.3,
  twinkleSpeed: 3.4,
};
const fs = [
  {
    core: "#fff7cc",
    fill: "#ffcf48",
    glow: "rgba(255, 204, 64, 0.72)",
  },
  {
    core: "#ffe0e0",
    fill: "#ff5252",
    glow: "rgba(255, 82, 82, 0.68)",
  },
  {
    core: "#dcffe9",
    fill: "#3ee082",
    glow: "rgba(62, 224, 130, 0.66)",
  },
  {
    core: "#dff4ff",
    fill: "#57c4ff",
    glow: "rgba(87, 196, 255, 0.68)",
  },
];
function Ea(_0x17452c, _0x97fe2e, _0x4124d5, _0x5de6e3, _0x5c4c38, _0x5c3e20 = _i) {
  if (_0x97fe2e.length < 2) {
    return;
  }
  const _0x4b3ace = Math.max(1.8, Math.min(4, _0x4124d5 * _0x5c3e20.bulbRadiusRatio));
  _0x17452c.save();
  _0x17452c.beginPath();
  _0x17452c.moveTo(_0x97fe2e[0][0], _0x97fe2e[0][1]);
  for (let _0x4d65c9 = 1; _0x4d65c9 < _0x97fe2e.length; _0x4d65c9++) {
    const [_0x1f367f, _0x353306] = _0x97fe2e[_0x4d65c9 - 1];
    const [_0x453921, _0x1a4841] = _0x97fe2e[_0x4d65c9];
    const _0x4684d3 = (_0x1f367f + _0x453921) * 0.5;
    const _0x26954b = (_0x353306 + _0x1a4841) * 0.5 + 3;
    _0x17452c.quadraticCurveTo(_0x4684d3, _0x26954b, _0x453921, _0x1a4841);
  }
  _0x17452c.strokeStyle = "rgba(26, 56, 38, 0.76)";
  _0x17452c.lineWidth = _0x5c3e20.wireWidth;
  _0x17452c.lineCap = "round";
  _0x17452c.stroke();
  for (let _0x540c0f = 0; _0x540c0f < _0x97fe2e.length; _0x540c0f++) {
    const [_0x4d17f9, _0x5481f1] = _0x97fe2e[_0x540c0f];
    const _0x59aa27 = fs[_0x540c0f % fs.length];
    const _0x314fdc = _0x5c4c38 ? 0.92 : 0.74 + Math.sin(_0x5de6e3 * _0x5c3e20.twinkleSpeed + _0x540c0f * 1.35) * 0.26;
    const _0x19f104 = _0x5c3e20.brightness * _0x314fdc;
    const _0x284e20 = _0x4b3ace * _0x5c3e20.glowRadiusRatio * (0.9 + _0x314fdc * 0.15);
    const _0x44c3d4 = _0x17452c.createRadialGradient(
      _0x4d17f9,
      _0x5481f1,
      _0x4b3ace * 0.2,
      _0x4d17f9,
      _0x5481f1,
      _0x284e20,
    );
    _0x44c3d4.addColorStop(0, _0x59aa27.glow);
    _0x44c3d4.addColorStop(1, "rgba(0,0,0,0)");
    _0x17452c.save();
    _0x17452c.globalAlpha = _0x19f104;
    _0x17452c.fillStyle = _0x44c3d4;
    _0x17452c.beginPath();
    _0x17452c.arc(_0x4d17f9, _0x5481f1, _0x284e20, 0, Math.PI * 2);
    _0x17452c.fill();
    _0x17452c.restore();
    _0x17452c.fillStyle = "#254230";
    _0x17452c.beginPath();
    _0x17452c.arc(_0x4d17f9, _0x5481f1 - _0x4b3ace * 0.85, _0x4b3ace * 0.44, 0, Math.PI * 2);
    _0x17452c.fill();
    _0x17452c.beginPath();
    _0x17452c.ellipse(_0x4d17f9, _0x5481f1 + _0x4b3ace * 0.15, _0x4b3ace * 0.86, _0x4b3ace * 1.1, 0, 0, Math.PI * 2);
    _0x17452c.fillStyle = _0x59aa27.fill;
    _0x17452c.fill();
    _0x17452c.beginPath();
    _0x17452c.arc(_0x4d17f9 - _0x4b3ace * 0.22, _0x5481f1 - _0x4b3ace * 0.1, _0x4b3ace * 0.4, 0, Math.PI * 2);
    _0x17452c.fillStyle = _0x59aa27.core;
    _0x17452c.globalAlpha = Math.min(1, _0x19f104 + 0.15);
    _0x17452c.fill();
    _0x17452c.globalAlpha = 1;
  }
  _0x17452c.restore();
}
function Ya(
  _0x16a92e,
  _0x5a4550,
  _0x1dc399,
  _0x1e7ef9 = 1,
  _0xc71ad4 = 0,
  _0xf46343 = 0,
  _0x43955e = false,
  _0x170679 = _i,
  _0x3bfbdc = 1,
  _0x3a2607 = 0,
  _0x91dd6d = 0,
) {
  _0x16a92e.save();
  _0x16a92e.translate(_0x5a4550, _0x1dc399);
  _0x16a92e.rotate(_0xc71ad4);
  _0x16a92e.scale(_0x1e7ef9 * _0x3bfbdc, _0x1e7ef9);
  const _0x45cbff = Math.max(-6, Math.min(6, _0x3a2607));
  const _0x57c8fa = Math.max(-4, Math.min(4, _0x91dd6d));
  const _0x49f644 = new Path2D();
  _0x49f644.moveTo(-36, -6);
  _0x49f644.bezierCurveTo(-31, -24, -18, -44, -6 + _0x45cbff * 0.15, -48 + _0x57c8fa * 0.15);
  _0x49f644.bezierCurveTo(
    2 + _0x45cbff * 0.2,
    -50 + _0x57c8fa * 0.2,
    9 + _0x45cbff * 0.35,
    -43 + _0x57c8fa * 0.25,
    18 + _0x45cbff * 0.45,
    -42 + _0x57c8fa * 0.3,
  );
  _0x49f644.bezierCurveTo(
    29 + _0x45cbff * 0.65,
    -41 + _0x57c8fa * 0.4,
    38 + _0x45cbff * 0.85,
    -33 + _0x57c8fa * 0.55,
    41 + _0x45cbff * 0.92,
    -18 + _0x57c8fa * 0.7,
  );
  _0x49f644.bezierCurveTo(
    43 + _0x45cbff,
    -8 + _0x57c8fa * 0.85,
    45 + _0x45cbff,
    _0x57c8fa,
    46 + _0x45cbff,
    6 + _0x57c8fa,
  );
  _0x49f644.bezierCurveTo(
    43 + _0x45cbff,
    10 + _0x57c8fa,
    36 + _0x45cbff,
    10 + _0x57c8fa,
    34 + _0x45cbff * 0.9,
    4 + _0x57c8fa * 0.85,
  );
  _0x49f644.bezierCurveTo(
    32 + _0x45cbff * 0.55,
    -4 + _0x57c8fa * 0.45,
    30 + _0x45cbff * 0.25,
    -11 + _0x57c8fa * 0.2,
    28,
    -14,
  );
  _0x49f644.lineTo(-36, -6);
  _0x49f644.closePath();
  const _0x543e0c = _0x16a92e.createLinearGradient(-22, -48, 40, 6);
  _0x543e0c.addColorStop(0, "#f02028");
  _0x543e0c.addColorStop(0.45, "#d4131b");
  _0x543e0c.addColorStop(0.78, "#aa0c13");
  _0x543e0c.addColorStop(1, "#84080e");
  _0x16a92e.fillStyle = _0x543e0c;
  _0x16a92e.fill(_0x49f644);
  _0x16a92e.save();
  _0x16a92e.clip(_0x49f644);
  const _0x5bdf57 = new Path2D();
  _0x5bdf57.moveTo(-8, -46);
  _0x5bdf57.bezierCurveTo(4, -36, 14, -24, 24, -16);
  _0x5bdf57.bezierCurveTo(30, -11, 35, -18, 32, -25);
  _0x5bdf57.bezierCurveTo(24, -22, 16, -29, 6, -38);
  _0x5bdf57.bezierCurveTo(0, -43, -4, -47, -8, -46);
  _0x5bdf57.closePath();
  const _0x501cb9 = _0x16a92e.createLinearGradient(-4, -44, 28, -14);
  _0x501cb9.addColorStop(0, "rgba(92, 4, 8, 0.56)");
  _0x501cb9.addColorStop(0.6, "rgba(72, 2, 6, 0.70)");
  _0x501cb9.addColorStop(1, "rgba(72, 2, 6, 0.18)");
  _0x16a92e.fillStyle = _0x501cb9;
  _0x16a92e.fill(_0x5bdf57);
  const _0x3f2c67 = new Path2D();
  _0x3f2c67.moveTo(-30, -21);
  _0x3f2c67.bezierCurveTo(-16, -28, 0, -24, 15, -16);
  _0x3f2c67.bezierCurveTo(10, -11, -8, -14, -26, -15);
  _0x3f2c67.closePath();
  const _0xb817d7 = _0x16a92e.createLinearGradient(-24, -26, 8, -12);
  _0xb817d7.addColorStop(0, "rgba(84, 4, 8, 0.48)");
  _0xb817d7.addColorStop(0.55, "rgba(68, 2, 6, 0.58)");
  _0xb817d7.addColorStop(1, "rgba(84, 4, 8, 0.08)");
  _0x16a92e.fillStyle = _0xb817d7;
  _0x16a92e.fill(_0x3f2c67);
  const _0x27b5f3 = _0x16a92e.createRadialGradient(28, -17, 2, 28, -17, 15);
  _0x27b5f3.addColorStop(0, "rgba(60, 2, 6, 0.65)");
  _0x27b5f3.addColorStop(1, "rgba(60, 2, 6, 0)");
  _0x16a92e.fillStyle = _0x27b5f3;
  _0x16a92e.beginPath();
  _0x16a92e.arc(28, -17, 15, 0, Math.PI * 2);
  _0x16a92e.fill();
  const _0x368789 = _0x16a92e.createRadialGradient(-10, -36, 2, -10, -34, 20);
  _0x368789.addColorStop(0, "rgba(255, 118, 118, 0.52)");
  _0x368789.addColorStop(0.6, "rgba(255, 76, 76, 0.20)");
  _0x368789.addColorStop(1, "rgba(255, 76, 76, 0)");
  _0x16a92e.fillStyle = _0x368789;
  _0x16a92e.beginPath();
  _0x16a92e.ellipse(-10, -34, 18, 11, -0.32, 0, Math.PI * 2);
  _0x16a92e.fill();
  const _0x27d677 = _0x16a92e.createRadialGradient(21, -33, 2, 21, -32, 16);
  _0x27d677.addColorStop(0, "rgba(255, 112, 112, 0.48)");
  _0x27d677.addColorStop(0.65, "rgba(255, 72, 72, 0.16)");
  _0x27d677.addColorStop(1, "rgba(255, 72, 72, 0)");
  _0x16a92e.fillStyle = _0x27d677;
  _0x16a92e.beginPath();
  _0x16a92e.ellipse(21, -32, 15, 9, 0.42, 0, Math.PI * 2);
  _0x16a92e.fill();
  const _0x131d12 = _0x16a92e.createRadialGradient(-6, -15, 2, -6, -15, 18);
  _0x131d12.addColorStop(0, "rgba(255, 108, 108, 0.28)");
  _0x131d12.addColorStop(1, "rgba(255, 108, 108, 0)");
  _0x16a92e.fillStyle = _0x131d12;
  _0x16a92e.beginPath();
  _0x16a92e.ellipse(-6, -15, 18, 6, 0.08, 0, Math.PI * 2);
  _0x16a92e.fill();
  _0x16a92e.restore();
  _0x16a92e.strokeStyle = "#730b11";
  _0x16a92e.lineWidth = 1.5;
  _0x16a92e.lineJoin = "round";
  _0x16a92e.stroke(_0x49f644);
  const _0x188e52 = new Path2D();
  _0x188e52.moveTo(-36, -12);
  _0x188e52.bezierCurveTo(-22, -16, 18, -16, 32, -12);
  _0x188e52.bezierCurveTo(40, -10, 41, 4, 34, 6);
  _0x188e52.bezierCurveTo(18, 8, -22, 8, -36, 6);
  _0x188e52.bezierCurveTo(-43, 4, -42, -10, -36, -12);
  _0x188e52.closePath();
  const _0x414281 = _0x16a92e.createLinearGradient(0, -16, 0, 9);
  _0x414281.addColorStop(0, "#ffffff");
  _0x414281.addColorStop(0.58, "#f5f6f8");
  _0x414281.addColorStop(1, "#d9dde3");
  _0x16a92e.fillStyle = _0x414281;
  _0x16a92e.fill(_0x188e52);
  _0x16a92e.strokeStyle = "rgba(150, 156, 168, 0.26)";
  _0x16a92e.lineWidth = 1.05;
  _0x16a92e.lineCap = "round";
  for (const [_0x57bc92, _0x15297e] of [
    [-24, -4],
    [-10, -6],
    [4, -6],
    [18, -5],
    [29, -3],
  ]) {
    _0x16a92e.beginPath();
    _0x16a92e.moveTo(_0x57bc92, _0x15297e);
    _0x16a92e.lineTo(_0x57bc92 + 1.5, _0x15297e + 4.5);
    _0x16a92e.stroke();
  }
  _0x16a92e.strokeStyle = "rgba(130, 134, 144, 0.45)";
  _0x16a92e.lineWidth = 1.3;
  _0x16a92e.stroke(_0x188e52);
  Da(_0x16a92e, _0x45cbff, _0x57c8fa);
  _0x16a92e.restore();
}
function Da(_0x2e1a86, _0x11ddfc, _0x16ad56) {
  _0x2e1a86.save();
  _0x2e1a86.translate(44 + _0x11ddfc, 10 + _0x16ad56);
  const _0x240d45 = _0x2e1a86.createRadialGradient(-3.5, -3.5, 1.5, 0, 0, 13);
  _0x240d45.addColorStop(0, "#ffffff");
  _0x240d45.addColorStop(0.65, "#f2f4f7");
  _0x240d45.addColorStop(1, "#cfd4dc");
  _0x2e1a86.beginPath();
  _0x2e1a86.arc(0, 0, 11.2, 0, Math.PI * 2);
  _0x2e1a86.fillStyle = _0x240d45;
  _0x2e1a86.fill();
  _0x2e1a86.strokeStyle = "rgba(128, 132, 142, 0.45)";
  _0x2e1a86.lineWidth = 1.25;
  _0x2e1a86.stroke();
  _0x2e1a86.restore();
}
function Ia(
  _0x161f13,
  _0x3de73f,
  _0x55a9b1,
  _0xe9f6c9 = 1,
  _0x573c0e = 0,
  _0x52bc0c = 0,
  _0x53d378 = false,
  _0x1353bd = _i,
  _0x8d7bf2 = 1,
) {
  _0x161f13.save();
  _0x161f13.translate(_0x3de73f, _0x55a9b1);
  _0x161f13.rotate(_0x573c0e);
  _0x161f13.scale(_0xe9f6c9 * _0x8d7bf2, _0xe9f6c9);
  for (const _0x4cbce7 of [-1, 1]) {
    _0x161f13.save();
    _0x161f13.scale(_0x4cbce7, 1);
    const _0x43e821 = new Path2D();
    _0x43e821.moveTo(15, -6);
    _0x43e821.bezierCurveTo(16, -24, 19, -38, 15, -52);
    _0x43e821.bezierCurveTo(13, -58, 20, -61, 23, -55);
    _0x43e821.bezierCurveTo(25, -50, 25, -44, 27, -40);
    _0x43e821.bezierCurveTo(32, -52, 37, -64, 43, -64);
    _0x43e821.bezierCurveTo(49, -64, 51, -56, 46, -47);
    _0x43e821.bezierCurveTo(43, -41, 40, -35, 42, -31);
    _0x43e821.bezierCurveTo(48, -36, 55, -39, 59, -34);
    _0x43e821.bezierCurveTo(62, -29, 56, -23, 49, -21);
    _0x43e821.bezierCurveTo(39, -18, 30, -12, 26, -2);
    _0x43e821.closePath();
    const _0x41690d = _0x161f13.createLinearGradient(16, -64, 54, -4);
    _0x41690d.addColorStop(0, "#c68b52");
    _0x41690d.addColorStop(0.5, "#9d6233");
    _0x41690d.addColorStop(1, "#75441f");
    _0x161f13.fillStyle = _0x41690d;
    _0x161f13.fill(_0x43e821);
    _0x161f13.save();
    _0x161f13.clip(_0x43e821);
    _0x161f13.beginPath();
    _0x161f13.moveTo(21, -12);
    _0x161f13.bezierCurveTo(24, -28, 31, -46, 42, -58);
    _0x161f13.strokeStyle = "rgba(255, 224, 184, 0.34)";
    _0x161f13.lineWidth = 3.2;
    _0x161f13.lineCap = "round";
    _0x161f13.stroke();
    _0x161f13.restore();
    _0x161f13.strokeStyle = "#532c11";
    _0x161f13.lineWidth = 1.65;
    _0x161f13.lineJoin = "round";
    _0x161f13.stroke(_0x43e821);
    _0x161f13.restore();
  }
  const _0x3c6e57 = new Path2D();
  _0x3c6e57.moveTo(-42, 0);
  _0x3c6e57.bezierCurveTo(-28, -9, -14, -12, 0, -12);
  _0x3c6e57.bezierCurveTo(14, -12, 28, -9, 42, 0);
  _0x3c6e57.bezierCurveTo(45, 2, 42, 7, 38, 5);
  _0x3c6e57.bezierCurveTo(26, -1, 13, -4, 0, -4);
  _0x3c6e57.bezierCurveTo(-13, -4, -26, -1, -38, 5);
  _0x3c6e57.bezierCurveTo(-42, 7, -45, 2, -42, 0);
  _0x3c6e57.closePath();
  const _0x39cac7 = _0x161f13.createLinearGradient(0, -12, 0, 7);
  _0x39cac7.addColorStop(0, "#d82834");
  _0x39cac7.addColorStop(0.55, "#ae1824");
  _0x39cac7.addColorStop(1, "#7d1019");
  _0x161f13.fillStyle = _0x39cac7;
  _0x161f13.fill(_0x3c6e57);
  _0x161f13.strokeStyle = "#5b0b12";
  _0x161f13.lineWidth = 1.45;
  _0x161f13.stroke(_0x3c6e57);
  for (const _0x2f1477 of [-1, 1]) {
    _0x161f13.save();
    _0x161f13.translate(0, -9);
    _0x161f13.scale(_0x2f1477, 1);
    _0x161f13.rotate(-0.22);
    _0x161f13.beginPath();
    _0x161f13.moveTo(2, 0);
    _0x161f13.bezierCurveTo(7, -6, 14, -6, 17, -1);
    _0x161f13.bezierCurveTo(14, 4, 7, 5, 2, 0);
    _0x161f13.closePath();
    _0x161f13.fillStyle = "#2d8a4e";
    _0x161f13.fill();
    _0x161f13.strokeStyle = "#1b5730";
    _0x161f13.lineWidth = 1.05;
    _0x161f13.stroke();
    _0x161f13.restore();
  }
  for (const [_0x2ce42f, _0x45e7c6] of [
    [-3.4, -7.2],
    [3.4, -7.2],
    [0, -10.4],
  ]) {
    _0x161f13.beginPath();
    _0x161f13.arc(_0x2ce42f, _0x45e7c6, 3, 0, Math.PI * 2);
    _0x161f13.fillStyle = "#ef2b37";
    _0x161f13.fill();
    _0x161f13.strokeStyle = "#7e0f17";
    _0x161f13.lineWidth = 0.85;
    _0x161f13.stroke();
    _0x161f13.beginPath();
    _0x161f13.arc(_0x2ce42f - 0.9, _0x45e7c6 - 0.9, 0.9, 0, Math.PI * 2);
    _0x161f13.fillStyle = "rgba(255,255,255,0.75)";
    _0x161f13.fill();
  }
  Ea(
    _0x161f13,
    [
      [-51, -29],
      [-40, -49],
      [-23, -32],
      [-14, -12],
      [14, -12],
      [23, -32],
      [40, -49],
      [51, -29],
    ],
    102,
    _0x52bc0c,
    _0x53d378,
    _0x1353bd,
  );
  _0x161f13.restore();
}
const Ye = {
  approachEnd: 1550,
  braceEnd: 2420,
  duelEnd: 5420,
  turnEnd: 6000,
  exitEnd: 7220,
  watchEnd: 7450,
  walkEnd: 8550,
  sitEnd: 9500,
  end: 9880,
};
function V(_0x277fd9, _0x1ae2bb, _0x5342aa) {
  return _0x277fd9 + (_0x1ae2bb - _0x277fd9) * _0x5342aa;
}
function vt(_0x2dd182) {
  return _0x2dd182 * _0x2dd182 * (3 - _0x2dd182 * 2);
}
function ct(_0x22e658, _0x5de932, _0x974919) {
  return Math.max(0, Math.min(1, (_0x22e658 - _0x5de932) / (_0x974919 - _0x5de932)));
}
function us(_0x1045f5, _0x3fa489, _0x4d0e21, _0xdf1e35) {
  const _0x4d8b58 = {
    x: _0x9e5ace.width - 6,
    y: 0,
  };
  const _0x118924 = Ye;
  const _0xbfaa94 = vt(ct(_0x4d0e21, 0, _0x118924.approachEnd));
  const _0x209e5c = vt(ct(_0x4d0e21, _0x118924.approachEnd, _0x118924.braceEnd));
  const _0x155d6c = vt(ct(_0x4d0e21, _0x118924.approachEnd + 190, _0x118924.braceEnd));
  const _0x2f8e1e = vt(ct(_0x4d0e21, _0x118924.duelEnd + 40, _0x118924.duelEnd + 365));
  const _0x2c9040 = vt(ct(_0x4d0e21, _0x118924.duelEnd + 140, _0x118924.turnEnd));
  const _0x2dc581 = ct(_0x4d0e21, _0x118924.turnEnd, _0x118924.exitEnd);
  const _0x2e085c = vt(ct(_0x4d0e21, _0x118924.duelEnd + 100, _0x118924.duelEnd + 680));
  const _0x2d6eb9 = vt(ct(_0x4d0e21, _0x118924.watchEnd, _0x118924.walkEnd));
  const _0x31e0c6 = vt(ct(_0x4d0e21, _0x118924.walkEnd + 280, _0x118924.sitEnd));
  const _0x3322b1 = Math.max(
    -52,
    _0x1f0209(
      {
        x: 4,
        y: 0,
      },
      _0xdf1e35,
    ).x,
  );
  const _0x23f995 = Math.min(518, _0x1f0209(_0x4d8b58, _0xdf1e35).x);
  const _0x48884e = _0x3322b1 - 140;
  const _0x50f202 = vt(ct(_0x4d0e21, _0x118924.walkEnd - 80, _0x118924.walkEnd + 420));
  const _0x2870c6 = Math.max(
    0,
    _0x1f0209(
      {
        x: 5,
        y: 0,
      },
      _0xdf1e35,
    ).x - 4,
  );
  const _0x200a67 = V(V(V(_0x48884e, 54, _0xbfaa94), 115 + _0x2870c6, _0x209e5c), 231, _0x2d6eb9);
  const _0x2f0cd2 = ct(_0x4d0e21, _0x118924.braceEnd, _0x118924.duelEnd);
  const _0xb1c5b8 = vt(ct(_0x2f0cd2, 0, 0.16)) * 1.55 + Math.sin(_0x2f0cd2 * Math.PI * 4) * 0.3;
  const _0x40763b = Math.sin(Math.PI * _0xbfaa94) + Math.sin(Math.PI * _0x209e5c) * 0.5 + Math.sin(Math.PI * _0x2d6eb9);
  const _0xeb18b5 = {
    breed: _0x3fa489,
    x: _0x200a67,
    y: V(324, 330, _0x2d6eb9),
    settlingAtKeys: _0x50f202 > 0,
    stand: 1 - _0x31e0c6,
    heading: 1 - _0x50f202,
    look: (0.53 + _0x155d6c * 0.12 + _0x2e085c * 0.09 - _0x2d6eb9 * 0.21) * (1 - _0x50f202) * (1 - _0x31e0c6),
    pitch: _0x2e085c * -0.035 * (1 - _0x2d6eb9),
    tension: _0x155d6c * (1 - _0x2e085c),
    lean: _0xb1c5b8 * _0x155d6c * (1 - _0x2e085c),
    stride: _0x40763b,
    step: ((_0x200a67 - _0x48884e) / 86) * 2 * Math.PI,
    crouch: vt(ct(_0x4d0e21, _0x118924.walkEnd + 130, _0x118924.walkEnd + 350)) * (1 - _0x31e0c6),
    working: vt(ct(_0x4d0e21, _0x118924.sitEnd, _0x118924.end)),
  };
  const _0x2899ad = 344 + _0x2870c6;
  const _0x49cf97 = _0x2dc581 < 0.16 ? (_0x2dc581 * _0x2dc581) / 0.32 : _0x2dc581 - 0.08;
  const _0x5eb1ac = ((_0x23f995 + 136 - _0x2899ad) * _0x49cf97) / 0.92;
  const _0x11998b = {
    breed: _0x1045f5,
    x: V(231, _0x2899ad, _0x209e5c) + _0x5eb1ac,
    y: V(330, 324, _0x209e5c),
    stand: _0x209e5c,
    turningToExit: _0x2c9040 > 0 && _0x2c9040 < 1,
    heading: V(-1, 1, _0x2c9040),
    look: V(-0.53 - _0x155d6c * 0.12, 0.6, _0x2f8e1e) * vt(ct(_0x4d0e21, 470, _0x118924.approachEnd)),
    pitch: 0,
    tension: _0x155d6c * (1 - _0x2f8e1e),
    lean: _0xb1c5b8 * _0x155d6c * (1 - _0x2f8e1e),
    stride: Math.sin(Math.PI * _0x209e5c) * 0.75 + Math.sin(Math.PI * _0x2c9040) * 0.38 + vt(ct(_0x2dc581, 0, 0.16)),
    step: _0x209e5c * Math.PI * 2.5 + _0x2c9040 * Math.PI + (_0x5eb1ac / 82) * 2 * Math.PI,
    crouch: Math.sin(Math.PI * _0x209e5c) + Math.sin(Math.PI * _0x2c9040) * 0.22,
    working: 1 - vt(ct(_0x4d0e21, 540, _0x118924.approachEnd)),
  };
  const _0x44be25 = {
    resident: _0x4d0e21 < _0x118924.exitEnd ? _0x11998b : null,
    visitor: _0xeb18b5,
    leftEdge: _0x3322b1,
    rightEdge: _0x23f995,
  };
  return _0x44be25;
}
class Ga {
  get playing() {
    return this.play !== undefined;
  }
  get duelStart() {
    if (this.play) {
      return this.play.start + Ye.braceEnd;
    } else {
      return null;
    }
  }
  select(_0x61669f, _0x4e97fa, _0x13564e) {
    const _0x57b843 = this.chosen;
    this.chosen = _0x61669f;
    if (_0x13564e) {
      if (_0x57b843 && _0x57b843 !== _0x61669f && !this.play) {
        this.play = {
          from: _0x57b843,
          to: _0x61669f,
          start: _0x4e97fa,
        };
      }
    } else {
      this.play = undefined;
    }
  }
  frame(_0x28cae1, _0x533205) {
    const _0x13435c = this.play;
    if (_0x13435c) {
      if (_0x28cae1 - _0x13435c.start < Ye.end) {
        return us(_0x13435c.from, _0x13435c.to, _0x28cae1 - _0x13435c.start, _0x533205);
      } else {
        this.play = undefined;
        if (this.chosen && this.chosen !== _0x13435c.to) {
          this.play = {
            from: _0x13435c.to,
            to: this.chosen,
            start: _0x28cae1,
          };
          return us(_0x13435c.to, this.chosen, 0, _0x533205);
        } else {
          return null;
        }
      }
    } else {
      return null;
    }
  }
}
const se = new _0x56aaea(_0x116107).pose;
function Xa(_0x1f59fa, _0x28dee0) {
  const _0x1e3626 = _0x1f59fa.working;
  if (_0x1e3626 === 1) {
    return _0x28dee0;
  }
  const _0x56596a = (_0x33299e, _0xd0656b) => ({
    x: V(_0x33299e.x, _0xd0656b.x, _0x1e3626),
    y: V(_0x33299e.y, _0xd0656b.y, _0x1e3626),
  });
  return {
    ..._0x28dee0,
    headYaw: V(_0x1f59fa.look, _0x28dee0.headYaw, _0x1e3626),
    headPitch: V(_0x1f59fa.pitch, _0x28dee0.headPitch, _0x1e3626),
    gaze: _0x56596a(
      {
        x: _0x1f59fa.look * 9,
        y: _0x1f59fa.pitch * 12,
      },
      _0x28dee0.gaze,
    ),
    turn: _0x28dee0.turn * _0x1e3626,
    headLean: _0x56596a(se.headLean, _0x28dee0.headLean),
    trunk: _0x56596a(se.trunk, _0x28dee0.trunk),
    left: {
      ..._0x28dee0.left,
      ..._0x56596a(_0x59814c.left, _0x28dee0.left),
    },
    right: {
      ..._0x28dee0.right,
      ..._0x56596a(_0x59814c.right, _0x28dee0.right),
    },
    closed: _0x28dee0.closed * _0x1e3626,
    breath: _0x28dee0.breath * _0x1e3626,
    tail: _0x28dee0.tail * _0x1e3626,
    tailTip: _0x28dee0.tailTip * _0x1e3626,
    earLeft: _0x28dee0.earLeft * _0x1e3626,
    earRight: _0x28dee0.earRight * _0x1e3626,
    keyboardReady: _0x28dee0.keyboardReady * _0x1e3626,
    mouseReach: _0x28dee0.mouseReach * _0x1e3626,
  };
}
function je(_0x4a99d3, _0x1af3f4, _0x3f2c74) {
  const _0x72d3d = _0x4a99d3.step + (_0x3f2c74 ? 0 : Math.PI) + (_0x1af3f4 ? 0 : Math.PI);
  return {
    x: _0x4a99d3.stride * 24 * Math.sin(_0x72d3d),
    y: -_0x4a99d3.stride * 19 * Math.max(0, Math.cos(_0x72d3d)),
  };
}
function Ba(_0x35a739, _0x27bbcc) {
  const _0x32b780 = _0x35a739.stand;
  const _0x213b10 = _0x35a739.stride * -2.4 * Math.sin(_0x35a739.step) ** 2;
  const _0x221b34 = _0x35a739.crouch * 12 + _0x213b10;
  const _0x1ebd16 = _0x32b780 * _0x35a739.heading * (69 + _0x35a739.lean);
  const _0x3ca469 = V(-147, -111, _0x35a739.tension);
  const _0x29bc01 = _0x35a739.settlingAtKeys ? -211 : -134;
  const _0xd7e177 = V(-204, V(_0x29bc01, _0x3ca469, Math.abs(_0x35a739.heading)), _0x32b780) + _0x221b34;
  const _0x249c74 = _0x32b780 * Math.min(1, Math.abs(_0x35a739.look) / 0.49);
  const _0x5b7f3e = _0x27bbcc ?? _0x28b794[_0x35a739.breed];
  const _0x58b718 =
    !!_0x5b7f3e.tabby ||
    !!_0x5b7f3e.tuxedo ||
    !!_0x5b7f3e.ragdoll ||
    !!_0x5b7f3e.bengal ||
    !!_0x5b7f3e.lihua ||
    !!_0x5b7f3e.amshort ||
    !!_0x5b7f3e.calico ||
    !!_0x5b7f3e.bluewhite ||
    !!_0x5b7f3e.golden ||
    !!_0x5b7f3e.silver ||
    !!_0x5b7f3e.farFur;
  const _0x122521 = _0x35a739.settlingAtKeys || _0x35a739.turningToExit || (_0x32b780 < 1 && _0x58b718);
  const _0x4674e2 = !_0x35a739.settlingAtKeys && !_0x35a739.turningToExit && _0x35a739.heading < 0;
  const _0x1a0bac = _0x35a739.tension * 0.08 + _0x35a739.pitch * 0.56;
  return {
    bob: _0x221b34,
    headX: _0x1ebd16,
    headY: _0xd7e177,
    profile: _0x249c74,
    nod: _0x1a0bac,
    landingArms: _0x122521 ? (_0x4674e2 ? Ua : Ka).map((_0x1bb8e2) => ja(_0x35a739, _0x1bb8e2)) : undefined,
    landingBelly: _0x122521 ? qa(_0x35a739) : undefined,
    fore: je(_0x35a739, true, true),
    hind: je(_0x35a739, false, true),
    farFore: je(_0x35a739, true, false),
    farHind: je(_0x35a739, false, false),
  };
}
const _0x21fe2a = {
  seated: [
    [40, -182],
    [34, -207, -34, -193, -43, -166],
    [-52, -139, -61, -115, -68, -76],
    [-72, -57, -70, -36, -56, -16],
    [-61, -11, -60, -4, -55, -1],
    [-52, 3, -47, 3, -43, 0],
    [-40, 0, -37, -3, -37, -8],
    [-36, -8, -34, -7, -33, -7],
    [-32, -7, -30, -7, -29, -8],
    [-29, -8, -29, -8, -29, -7],
    [-29, -1, -25, 3, -19, 3],
    [-13, 3, -9, 0, -9, -7],
    [26, -15, 73, -62, 63, -101],
    [54, -127, 46, -157, 40, -182],
  ],
  walking: [
    [51, -159],
    [21, -143, -1, -170, -39, -161],
    [-69, -156, -84, -128, -83, -100],
    [-82, -71, -92, -54, -90, -18],
    [-91, -12, -95, -2, -85, 0],
    [-80, 1, -73, 1, -68, 0],
    [-62, -1, -63, -11, -69, -15],
    [-69, -34, -48, -50, -29, -67],
    [-12, -62, 6, -61, 19, -64],
    [16, -46, 22, -28, 25, -13],
    [21, 0, 29, 2, 40, 1],
    [50, 2, 55, -7, 46, -15],
    [48, -34, 65, -65, 75, -84],
    [106, -96, 89, -139, 51, -159],
  ],
  braced: [
    [55, -148],
    [27, -182, 6, -197, -22, -190],
    [-57, -189, -82, -160, -90, -120],
    [-94, -95, -90, -59, -96, -16],
    [-99, -11, -101, -2, -91, 0],
    [-84, 1, -78, 1, -73, 0],
    [-66, -2, -69, -13, -76, -16],
    [-74, -36, -56, -54, -37, -69],
    [-18, -68, 0, -63, 14, -60],
    [22, -43, 32, -25, 36, -14],
    [34, -2, 42, 2, 52, 0],
    [64, 2, 70, -10, 58, -17],
    [53, -32, 44, -51, 46, -67],
    [100, -49, 96, -115, 55, -148],
  ],
};
const _0x3e2411 = {
  walking: [
    [45, -154],
    [16, -152, -14, -166, -45, -162],
    [-74, -156, -90, -127, -89, -98],
    [-88, -69, -96, -50, -93, -18],
    [-94, -12, -98, -2, -88, 0],
    [-82, 1, -75, 1, -70, 0],
    [-64, -1, -65, -11, -72, -15],
    [-69, -34, -50, -50, -31, -66],
    [-14, -61, 4, -60, 19, -64],
    [18, -46, 22, -28, 24, -13],
    [20, 0, 28, 2, 39, 1],
    [49, 2, 53, -7, 45, -15],
    [47, -32, 58, -54, 67, -73],
    [75, -94, 71, -134, 45, -154],
  ],
  braced: [
    [52, -146],
    [24, -178, 2, -193, -28, -188],
    [-62, -186, -88, -158, -94, -118],
    [-97, -92, -94, -56, -99, -16],
    [-102, -11, -104, -2, -94, 0],
    [-87, 1, -80, 1, -75, 0],
    [-68, -2, -71, -13, -78, -16],
    [-74, -36, -56, -54, -37, -69],
    [-18, -68, 0, -63, 14, -60],
    [22, -43, 30, -25, 34, -14],
    [32, -2, 40, 2, 50, 0],
    [62, 2, 68, -10, 56, -17],
    [52, -31, 46, -49, 50, -65],
    [94, -52, 90, -114, 52, -146],
  ],
};
const si = _0x21fe2a;
const cs = _0x3e2411;
const za = [
  [26, -135],
  [9, -148, -9, -146, -28, -136],
  [-47, -126, -57, -90, -52, -61],
  [-50, -44, -45, -23, -44, -13],
  [-48, -6, -46, 0, -39, 1],
  [-34, 2, -29, 2, -24, 0],
  [-17, -3, -19, -10, -24, -13],
  [-25, -25, -27, -33, -25, -39],
  [-23, -43, -17, -46, -19, -51],
  [-21, -37, -23, -20, -25, -13],
  [-29, -5, -27, 1, -18, 1],
  [-11, 2, -6, 0, -7, -10],
  [16, -18, 44, -58, 46, -83],
  [45, -108, 41, -124, 26, -135],
];
const Wa = [
  [-67, -156, -64, -142, -64, -122],
  [-62, -91, -59, -48, -59, -15],
  [-62, -10, -62, -1, -55, 0],
  [-50, 1, -42, 1, -38, 0],
  [-32, -2, -34, -12, -40, -15],
  [-41, -47, -39, -88, -34, -119],
];
const _a = [
  [22, -116, 25, -110, 26, -101],
  [30, -79, 34, -30, 34, -9],
  [32, -3, 35, 2, 41, 2],
  [48, 3, 54, 1, 55, -4],
  [56, -9, 55, -13, 53, -15],
  [68, -36, 73, -70, 63, -101],
];
const Fa = [
  [20, -117, 20, -119, 19, -119],
  [15, -84, 9, -36, 9, -7],
  [9, -1, 13, 3, 19, 3],
  [25, 3, 29, 0, 29, -7],
  [29, -39, 46, -85, 49, -119],
];
const fi = ([_0x5cd54f, _0x3941d0]) => [_0x5cd54f - 231, _0x3941d0 - 330];
function Ws(_0x337031) {
  return [0, 3, 6].map((_0x5e42e9) => _0x337031.slice(_0x5e42e9, _0x5e42e9 + 3).flatMap(fi));
}
const Ha = [
  [40, -182],
  [28, -200, -36, -208, -41, -182],
  [-46, -147, -62, -114, -68, -76],
  [-73, -53, -70, -28, ...fi(_0x22fa31.left.start)],
  ...Ws(_0x22fa31.left.curves),
];
const Yi = [73, -35, 73, -70, 63, -101];
const Oa = [57, -121, 46, -154, 40, -182];
const $a = [
  [28, -89, 28, -82, 26, -76],
  [31, -56, 35, -24, ...fi(_0x22fa31.right.start)],
  ...Ws(_0x22fa31.right.curves),
  [57, -31, 56, -56, 48, -77],
];
function Tt(_0x86254b, _0x420792, _0x1ae919, _0x850659 = false) {
  const _0x5d5928 = _0x86254b.stand;
  const _0x1e3459 = _0x850659 ? Math.max(0, 1 - (_0x420792 / 37) ** 2) * 12 : 0;
  if (_0x86254b.turningToExit) {
    const _0x5308e1 = _0x850659 ? Math.max(0, 1 - (_0x420792 / 45) ** 2) * 32 : 0;
    return [_0x420792 * 0.9, _0x1ae919 * 0.67 - _0x5308e1];
  }
  const _0x4254c3 = Math.max(0, Math.min(1, (-_0x1ae919 - 16) / 60));
  const _0x150a23 =
    Math.min(1, Math.max(0, (Math.abs(_0x420792) - 30) / 30)) * Math.max(0, 1 - Math.abs(_0x1ae919 + 65) / 65);
  return [
    _0x420792 * (1 - _0x5d5928 * 0.09 * _0x4254c3),
    _0x1ae919 +
      _0x5d5928 *
        (Math.max(0, Math.min(1, (-_0x1ae919 - 16) / 166)) * (_0x86254b.crouch * 12 - 7) -
          _0x150a23 * 15 * _0x4254c3 -
          _0x1e3459),
  ];
}
function ee([_0x47dbd0, _0x27c956]) {
  const _0x3a739e = {
    x: _0x47dbd0,
    y: _0x27c956,
  };
  return _0x3a739e;
}
function qa(_0x1cf58c) {
  const _0x9408a8 = _0x2bb543((_0x5801fe, _0x322749, _0x144c05) =>
    Tt(_0x1cf58c, _0x5801fe - 231, _0x322749 - 330, _0x144c05),
  );
  return _0x18f28a(..._0x9408a8);
}
const Ka = ["left", "right"].map((_0x3b344d) => {
  const _0x55cb46 = _0x293dea(se, _0x3b344d);
  const _0x5b9ab3 = _0x59814c[_0x3b344d];
  const _0x379509 = [_0x55cb46.x - 231, _0x55cb46.y - 330];
  const _0x255a88 = [_0x5b9ab3.x - 231, _0x5b9ab3.y - 330];
  const _0x331406 = [
    (_0x379509[0] + _0x255a88[0]) / 2 + (_0x3b344d === "left" ? -4 : 4),
    (_0x379509[1] + _0x255a88[1]) / 2 + 9,
  ];
  const _0xb356c5 = _0x351a94(ee(_0x379509), ee(_0x331406), ee(_0x255a88)).contour[6];
  const _0xf6d505 = {
    start: _0x379509,
    control: _0x331406,
    end: _0x255a88,
    toe: _0xb356c5,
  };
  return _0xf6d505;
});
const Ua = ["right", "left"].map((_0x415b3c) => {
  const _0x20acd8 = _0x293dea(se, _0x415b3c);
  const _0x496dad = _0x59814c[_0x415b3c];
  const _0x5e71c4 = [231 - _0x20acd8.x, _0x20acd8.y - 330];
  const _0x8f03fc = [231 - _0x496dad.x, _0x496dad.y - 330];
  const _0x1a1462 = [
    (_0x5e71c4[0] + _0x8f03fc[0]) / 2 + (_0x415b3c === "right" ? -4 : 4),
    (_0x5e71c4[1] + _0x8f03fc[1]) / 2 + 9,
  ];
  const _0x3591eb = _0x351a94(ee(_0x5e71c4), ee(_0x1a1462), ee(_0x8f03fc)).contour[6];
  const _0x1033ec = {
    start: _0x5e71c4,
    control: _0x1a1462,
    end: _0x8f03fc,
    toe: _0x3591eb,
  };
  return _0x1033ec;
});
function ui(_0x2cd34b) {
  if (_0x2cd34b.settlingAtKeys) {
    return Math.abs(_0x2cd34b.heading);
  } else {
    return _0x2cd34b.stand * Math.abs(_0x2cd34b.heading);
  }
}
function ja(_0x2d6b93, _0x140f2c) {
  const _0x5adc95 = (_0x15461f) => ee(Tt(_0x2d6b93, ..._0x15461f));
  const _0x3c6046 = _0x351a94(_0x5adc95(_0x140f2c.start), _0x5adc95(_0x140f2c.control), _0x5adc95(_0x140f2c.end));
  const _0x5cfa90 = _0x140f2c.toe[0] - _0x3c6046.contour[6][0];
  const _0x1db1af = _0x140f2c.toe[1] - _0x3c6046.contour[6][1];
  for (const _0x1f1d13 of _0x3c6046.contour) {
    _0x1f1d13[0] += _0x5cfa90;
    _0x1f1d13[1] += _0x1db1af;
  }
  return _0x3c6046;
}
function Di(_0xb843cc, _0x4982f9, _0x1c1f8e, _0x5591c3, _0x4d8427 = false) {
  const _0x119d4d = _0xb843cc.breed === "ragdoll";
  const _0x31c24c = (_0x119d4d ? cs.walking : si.walking)[_0x1c1f8e];
  const _0x421eaf = (_0x119d4d ? cs.braced : si.braced)[_0x1c1f8e];
  const _0x2b70dc = _0x4d8427 && _0x1c1f8e >= 2 && _0x1c1f8e <= 7;
  const _0x370678 = _0x2b70dc ? Wa[_0x1c1f8e - 2] : _0x421eaf;
  let _0x10f792 = V(_0x31c24c[_0x5591c3], _0x370678[_0x5591c3], _0xb843cc.tension);
  let _0x4dfcf3 = V(_0x31c24c[_0x5591c3 + 1], _0x370678[_0x5591c3 + 1], _0xb843cc.tension);
  const _0x14b516 = _0x4dfcf3;
  const _0x3e9954 = _0x1c1f8e >= 8;
  const _0x4f6196 = _0x4d8427
    ? _0x3e9954
      ? _0x4982f9.farFore
      : _0x4982f9.farHind
    : _0x3e9954
      ? _0x4982f9.fore
      : _0x4982f9.hind;
  const _0x35b14c = Math.max(0, Math.min(1, (_0x14b516 + (_0x119d4d ? 68 : 82)) / (_0x119d4d ? 55 : 69)));
  _0x10f792 += _0x4f6196.x * _0x35b14c;
  _0x4dfcf3 += _0x4f6196.y * _0x35b14c;
  if (_0x4d8427) {
    _0x10f792 +=
      (_0x3e9954 ? (_0x119d4d ? 12 : 17) : _0x119d4d ? 32 : 35) *
      (0.2 + _0x35b14c * 0.8) *
      (_0x2b70dc ? 1 - _0xb843cc.tension : 1);
    _0x4dfcf3 -= _0x35b14c * 8;
  }
  _0x4dfcf3 += (1 - _0x35b14c) * _0x4982f9.bob;
  return {
    x: _0x10f792,
    y: _0x4dfcf3,
    alongLeg: _0x35b14c,
  };
}
function at(_0x53039b, _0x3f5b78, _0x5370c5, _0x498322, _0x457347 = false, _0x51aedd = false) {
  const _0x82c981 = _0x53039b.stand;
  const _0x503544 = _0x3f5b78.landingArms ? ui(_0x53039b) : Math.abs(_0x53039b.heading);
  const _0x32eec3 = si.seated[_0x5370c5];
  const _0x42f0e2 = za[_0x5370c5];
  const { x: _0x96c283, y: _0x367a11, alongLeg: _0x39910f } = Di(_0x53039b, _0x3f5b78, _0x5370c5, _0x498322, _0x457347);
  const _0xb8c595 = _0x5370c5 >= 8;
  if (_0x3f5b78.landingArms) {
    const _0x3195e1 = _0xb8c595 && (_0x457347 || _0x51aedd || (_0x5370c5 >= 9 && _0x5370c5 <= 11));
    let _0x373046;
    if (_0x3195e1) {
      const _0x18106f = _0x5370c5 === 8 ? 0 : 1 + (_0x5370c5 - 9) * 3 + _0x498322 / 2;
      _0x373046 = _0x3f5b78.landingArms[_0x457347 ? 1 : 0].contour[_0x18106f];
    } else if (!_0x457347 && (_0x5370c5 === 7 || _0x5370c5 === 8)) {
      _0x373046 = _0x3f5b78.landingBelly[(_0x5370c5 - 7) * 3 + _0x498322 / 2];
    } else {
      const _0x2fd956 = _0x457347 ? $a[_0x5370c5 - 2] : _0x5370c5 === 12 ? Yi : _0x5370c5 === 13 ? Oa : Ha[_0x5370c5];
      _0x373046 = Tt(_0x53039b, _0x2fd956[_0x498322], _0x2fd956[_0x498322 + 1]);
      if (!_0x457347 && (_0x5370c5 === 13 || (_0x5370c5 === 12 && _0x498322 === 4))) {
        return [V(_0x373046[0], _0x96c283, _0x503544 * _0x503544), V(_0x373046[1], _0x367a11, _0x503544)];
      }
    }
    return [V(_0x373046[0], _0x96c283, _0x503544), V(_0x373046[1], _0x367a11, _0x503544)];
  }
  let _0x53ae4e = _0x32eec3[_0x498322];
  let _0x2e2901 = _0x32eec3[_0x498322 + 1];
  let _0x345366 = _0x42f0e2[_0x498322];
  let _0x4a5497 = _0x42f0e2[_0x498322 + 1];
  if (_0x457347 && !_0xb8c595) {
    const _0x4d74e9 = _a[_0x5370c5 - 2];
    _0x53ae4e = _0x4d74e9[_0x498322];
    _0x2e2901 = _0x4d74e9[_0x498322 + 1];
    _0x345366 += 64 + _0x39910f * 16;
    _0x4a5497 -= _0x39910f * 6;
  } else if (_0xb8c595 && (_0x457347 || _0x51aedd)) {
    const _0x11b5d9 = Fa[_0x5370c5 - 8];
    _0x2e2901 = _0x11b5d9[_0x498322 + 1];
    const _0x115229 = Math.max(0, Math.min(1, (-_0x2e2901 - 16) / 100));
    _0x53ae4e = _0x11b5d9[_0x498322] - (_0x457347 ? 0 : 38 + _0x115229 * 26);
    _0x345366 += _0x53ae4e - _0x32eec3[_0x498322];
    _0x4a5497 += _0x2e2901 - _0x32eec3[_0x498322 + 1];
    if (_0x457347) {
      _0x4a5497 -= _0x39910f * 4;
    }
  }
  return [
    V(_0x53ae4e, V(_0x345366, _0x96c283, _0x503544), _0x82c981),
    V(_0x2e2901, V(_0x4a5497 + (1 - _0x39910f) * _0x3f5b78.bob, _0x367a11, _0x503544), _0x82c981),
  ];
}
function Re(_0x405546, _0x74fec5, _0x6329a0 = false) {
  return {
    fore: at(_0x405546, _0x74fec5, 10, 4, _0x6329a0),
    hind: at(_0x405546, _0x74fec5, 5, 4, _0x6329a0),
  };
}
function Fi(_0x3e3666, _0x49e22e, _0x3d0bfa, _0x56b171, _0x34173e, _0x575f66, _0x248fb5) {
  const _0x2321a9 = {
    tStart: 0.46,
    tEnd: 0.82,
    flowDir: 1,
    amount: _0x248fb5,
    tips: [
      {
        out: 2.6,
        sweep: 4,
        span: 0.52,
      },
      {
        out: 3.1,
        sweep: 4.6,
        span: 0.48,
      },
    ],
  };
  if (_0x49e22e === 1) {
    _0x351b88(_0x3e3666, _0x3d0bfa, _0x56b171, _0x34173e, _0x575f66, _0x2321a9);
  } else if (_0x49e22e === 2) {
    _0x351b88(_0x3e3666, _0x3d0bfa, _0x56b171, _0x34173e, _0x575f66, {
      tStart: 0.28,
      tEnd: 0.78,
      flowDir: 1,
      tips: [
        {
          out: 3.3,
          sweep: 4.7,
          span: 0.52,
        },
        {
          out: 3.7,
          sweep: 5.1,
          span: 0.48,
        },
      ],
    });
  } else if (_0x49e22e === 3) {
    _0x351b88(_0x3e3666, _0x3d0bfa, _0x56b171, _0x34173e, _0x575f66, {
      tStart: 0.14,
      tEnd: 0.52,
      flowDir: 1,
      tips: [
        {
          out: 3,
          sweep: 4.2,
          span: 0.55,
        },
        {
          out: 2.4,
          sweep: 3.4,
          span: 0.45,
        },
      ],
    });
  } else if (_0x49e22e === 8) {
    const _0x3d96cf = Math.max(0, (_0x248fb5 - 0.35) / 0.65);
    const _0x5e1c1f = {
      tStart: 0.26,
      tEnd: 0.74,
      flowDir: -1,
      amount: _0x3d96cf,
      tips: [
        {
          out: 2.6,
          sweep: 3.9,
          span: 0.52,
        },
        {
          out: 3,
          sweep: 4.4,
          span: 0.48,
        },
      ],
    };
    _0x351b88(_0x3e3666, _0x3d0bfa, _0x56b171, _0x34173e, _0x575f66, _0x5e1c1f);
  } else {
    _0x3e3666.bezierCurveTo(..._0x56b171, ..._0x34173e, ..._0x575f66);
  }
}
function gs(_0x4d111f, _0x4519fa, _0x2c520d = false, _0xf879ff = false) {
  const _0x2e5edb = new Path2D();
  const _0x3b1992 = _0x4d111f.stand * Math.abs(_0x4d111f.heading);
  let _0x758f34 = at(_0x4d111f, _0x4519fa, 0, 0);
  _0x2e5edb.moveTo(..._0x758f34);
  for (let _0x1e9539 = 1; _0x1e9539 < si.seated.length; _0x1e9539++) {
    if (_0x2c520d && _0x1e9539 === 3) {
      const _0xb9e8dd = at(_0x4d111f, _0x4519fa, 2, 4);
      const _0x5e42b5 = at(_0x4d111f, _0x4519fa, 7, 4);
      _0x2e5edb.quadraticCurveTo(_0xb9e8dd[0], _0x5e42b5[1], ..._0x5e42b5);
      _0x758f34 = _0x5e42b5;
      _0x1e9539 = 7;
      continue;
    }
    if (_0x2c520d && _0x1e9539 === 9) {
      const _0x1b7165 = at(_0x4d111f, _0x4519fa, 8, 4);
      const _0x1db87b = at(_0x4d111f, _0x4519fa, 12, 4);
      const _0x1af6db = _0x4d111f.stand * 18 * Math.abs(_0x4d111f.heading);
      _0x2e5edb.bezierCurveTo(
        _0x1b7165[0],
        _0x1b7165[1] - _0x1af6db,
        _0x1db87b[0],
        _0x1db87b[1] - _0x1af6db,
        ..._0x1db87b,
      );
      _0x758f34 = _0x1db87b;
      _0x1e9539 = 12;
      continue;
    }
    const _0x176f64 = at(_0x4d111f, _0x4519fa, _0x1e9539, 0);
    const _0x224e59 = at(_0x4d111f, _0x4519fa, _0x1e9539, 2);
    const _0x1115c2 = at(_0x4d111f, _0x4519fa, _0x1e9539, 4);
    if (_0xf879ff) {
      Fi(_0x2e5edb, _0x1e9539, _0x758f34, _0x176f64, _0x224e59, _0x1115c2, _0x3b1992);
    } else {
      _0x2e5edb.bezierCurveTo(..._0x176f64, ..._0x224e59, ..._0x1115c2);
    }
    _0x758f34 = _0x1115c2;
  }
  _0x2e5edb.closePath();
  return _0x2e5edb;
}
function Ii(_0x1e8577, _0x296ce0) {
  const _0xcacb96 =
    _0x1e8577.heading < 0 && !_0x1e8577.settlingAtKeys
      ? _0x1e8577.turningToExit
        ? Math.abs(_0x1e8577.heading)
        : 1
      : 0;
  if (_0x296ce0) {
    return 1 - _0xcacb96;
  } else {
    return _0xcacb96;
  }
}
function oi(
  _0x526ba7,
  _0x571427,
  _0x47ff62,
  _0x3d05d2,
  _0x2ceddf,
  _0x19dc94 = false,
  _0x4fa4ed = 1,
  _0x2cb624 = _0x2ceddf,
) {
  if (_0x571427.lioncat) {
    if (!_0x2ceddf) {
      return "#ffffff";
    }
    const _0x1a54d9 = _0x526ba7.createLinearGradient(0, _0x47ff62, 0, Math.max(_0x47ff62 + 1, _0x3d05d2));
    _0x1a54d9.addColorStop(0, "#f3f6fa");
    _0x1a54d9.addColorStop(1, "#e8edf4");
    return _0x1a54d9;
  }
  if (_0x571427.amshort) {
    return _0x44a06c(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2ceddf ? _0x4fa4ed : 0, 0, _0x19dc94);
  }
  if (_0x571427.lihua) {
    return _0x53f95(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2ceddf ? _0x4fa4ed : 0, 0, _0x19dc94);
  }
  if (_0x571427.bengal) {
    return _0x19e9cc(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2ceddf ? _0x4fa4ed : 0);
  }
  if (_0x571427.golden) {
    return _0x114540(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2ceddf ? _0x4fa4ed : 0);
  }
  if (_0x571427.silver) {
    return _0x9b587a(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2ceddf ? _0x4fa4ed : 0);
  }
  if (_0x571427.tabby) {
    return _0x43dad6(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2ceddf, _0x2ceddf ? 1 : 0);
  }
  if (_0x571427.tuxedo) {
    const _0x3e9511 = _0x2ceddf ? Math.max(0, (_0x4fa4ed - 0.68) / 0.32) : 0;
    return _0xde4946(_0x526ba7, [0, _0x3d05d2 - 66], [0, _0x3d05d2], _0x2cb624, _0x3e9511, false, _0x19dc94, _0x4fa4ed);
  }
  const _0x1f5785 = _0x526ba7.createLinearGradient(0, _0x47ff62, 0, Math.max(_0x47ff62 + 1, _0x3d05d2));
  if (_0x571427.point) {
    _0x1f5785.addColorStop(0, _0x2ceddf ? "#b49a81" : _0x571427.fur);
    _0x1f5785.addColorStop(0.57, _0x2ceddf ? "#ac9178" : _0x571427.fur);
    _0x1f5785.addColorStop(0.85, _0x2ceddf ? "#705945" : "#b8a18a");
    _0x1f5785.addColorStop(1, _0x2ceddf ? "#584333" : "#79614c");
  } else if (_0x571427.farFur) {
    _0x1f5785.addColorStop(0, _0x2ceddf ? _0x571427.farFur[0] : _0x571427.fur);
    _0x1f5785.addColorStop(1, _0x2ceddf ? _0x571427.farFur[1] : _0x571427.fur);
  } else if (_0x571427.calico || _0x571427.bluewhite) {
    _0x1f5785.addColorStop(0, _0x571427.fur);
    _0x1f5785.addColorStop(0.32, _0x2ceddf ? "#eee9e1" : _0x571427.fur);
    _0x1f5785.addColorStop(1, _0x2ceddf ? "#e5dfd6" : _0x571427.fur);
  } else if (_0x571427.light) {
    _0x1f5785.addColorStop(0, _0x2ceddf ? "#e3ded6" : _0x571427.fur);
    _0x1f5785.addColorStop(1, _0x2ceddf ? "#dad4cb" : _0x571427.fur);
  } else {
    _0x1f5785.addColorStop(0, _0x2ceddf ? "#211f22" : _0x571427.fur);
    _0x1f5785.addColorStop(1, _0x2ceddf ? "#171619" : _0x571427.fur);
  }
  return _0x1f5785;
}
function jt(_0xf8d75e, _0x495d00, _0x4cfada, _0x2ea694) {
  const _0x49b926 = _0x4cfada ? 9 : 3;
  const _0x119464 = _0x4cfada ? 12 : 7;
  const _0x144394 = (_0x1679dc, _0xc676b7) => at(_0xf8d75e, _0x495d00, _0x1679dc, _0xc676b7, _0x2ea694, _0x4cfada);
  const _0x444aef = new Path2D();
  const _0xeef92d = _0x144394(_0x49b926 - 1, 4);
  _0x444aef.moveTo(..._0xeef92d);
  for (let _0xe6a495 = _0x49b926; _0xe6a495 <= _0x119464; _0xe6a495++) {
    _0x444aef.bezierCurveTo(..._0x144394(_0xe6a495, 0), ..._0x144394(_0xe6a495, 2), ..._0x144394(_0xe6a495, 4));
  }
  _0x444aef.quadraticCurveTo(_0xeef92d[0], Math.min(_0xeef92d[1] - 5, -98), ..._0xeef92d);
  _0x444aef.closePath();
  return _0x444aef;
}
function ps(_0x53470a, _0x238a6c, _0x561c32, _0x5a13a9, _0x4c980d = false, _0x174b90 = true) {
  _0x53470a.fillStyle = oi(_0x53470a, _0x561c32, -137, _0x5a13a9, true, _0x4c980d, 1, _0x174b90);
  _0x53470a.fill(_0x238a6c);
  _0x53470a.strokeStyle = _0x561c32.edge;
  _0x53470a.lineWidth = 1.7;
  _0x53470a.stroke(_0x238a6c);
}
function _s(_0x5a4fc2, _0x466ace, _0x5bc7fb) {
  const _0x372a79 = new Path2D();
  _0x372a79.rect(-350, -350, 700, 700);
  _0x372a79.addPath(_0x466ace, new DOMMatrix().translate(0, _0x5bc7fb * -240));
  _0x5a4fc2.clip(_0x372a79, "evenodd");
}
function Na(_0x4db041, _0x5afb2b, _0x232e39, _0x346440) {
  const _0x1048a3 = Va(_0x5afb2b, _0x346440);
  if (_0x232e39.ragdoll) {
    _0x91b412(
      _0x4db041,
      _0x1048a3,
      _0x5afb2b.stand,
      _0x5afb2b.heading,
      _0x346440.bob,
      _0x5afb2b.tension,
      _0x5afb2b.step,
      _0x5afb2b.stride,
      !!_0x232e39.lioncat,
    );
    return;
  }
  _0x4db041.save();
  _0x4db041.lineCap = "round";
  _0x4db041.lineJoin = "round";
  _0x4db041.beginPath();
  _0x4db041.moveTo(..._0x1048a3[0]);
  _0x4db041.bezierCurveTo(..._0x1048a3[1], ..._0x1048a3[2], ..._0x1048a3[3]);
  _0x4db041.bezierCurveTo(..._0x1048a3[4], ..._0x1048a3[5], ..._0x1048a3[6]);
  _0x4db041.strokeStyle = _0x232e39.bluewhite ? _0x26ddf2 : _0x232e39.edge;
  _0x4db041.lineWidth = V(18.5, 22, _0x5afb2b.stand);
  _0x4db041.stroke();
  _0x4db041.strokeStyle = _0x232e39.bluewhite ? _0x5613c1 : (_0x232e39.point ?? _0x232e39.fur);
  _0x4db041.lineWidth = V(17, 20, _0x5afb2b.stand);
  _0x4db041.stroke();
  if (_0x232e39.bengal || _0x232e39.lihua || _0x232e39.amshort) {
    _0x22cd05(
      _0x4db041,
      _0x1048a3[3],
      _0x1048a3[4],
      _0x1048a3[5],
      _0x1048a3[6],
      _0x4db041.lineWidth,
      _0x232e39.amshort ? _0x317b72 : _0x232e39.lihua ? _0x18e22c : _0x128c08,
    );
  }
  if (_0x232e39.golden) {
    _0x2c614e(_0x4db041, _0x1048a3[3], _0x1048a3[4], _0x1048a3[5], _0x1048a3[6], _0x4db041.lineWidth);
  }
  if (_0x232e39.silver) {
    _0x5764f5(_0x4db041, _0x1048a3[3], _0x1048a3[4], _0x1048a3[5], _0x1048a3[6], _0x4db041.lineWidth);
  }
  if (_0x232e39.tabby) {
    _0x22cd05(_0x4db041, _0x1048a3[3], _0x1048a3[4], _0x1048a3[5], _0x1048a3[6], _0x4db041.lineWidth);
  }
  if (_0x232e39.tuxedo) {
    _0xb5ab27(_0x4db041, _0x1048a3[3], _0x1048a3[4], _0x1048a3[5], _0x1048a3[6], _0x4db041.lineWidth);
  }
  if (_0x232e39.calico) {
    _0x5b4ee0(_0x4db041, _0x1048a3[3], _0x1048a3[4], _0x1048a3[5], _0x1048a3[6], _0x4db041.lineWidth);
  }
  _0x4db041.restore();
}
function Va(_0x50900e, _0xa99aca) {
  const _0x2253a2 = [
    [-67, -112],
    [-91, -131],
    [-102, -162],
    [-99, -193],
    [-98, -215],
    [-86, -234],
    [-70, -239],
  ];
  return [
    [51, -42],
    [73, -41],
    [83, -33],
    [94, -51],
    [104, -68],
    [112, -78],
    [132, -78],
  ].map(([_0x5f0ee5, _0x3eb6a6], _0x43053f) => {
    const _0x183a65 = _0x43053f / 6;
    const _0x4ff057 = Math.abs(_0x50900e.heading);
    const _0x2d74b1 = _0x50900e.heading < 0 ? -1 : 1;
    const _0x388cea = _0x2253a2[_0x43053f][1] + (1 - _0x50900e.tension) * 21 * _0x183a65;
    const _0x4bbc00 = _0x183a65 * 4 * _0x50900e.stride * Math.sin(_0x50900e.step - _0x183a65);
    const _0x27436a = V(_0x5f0ee5 * _0x2d74b1, _0x2253a2[_0x43053f][0], _0x4ff057);
    return [
      V(_0x5f0ee5 * _0x2d74b1, _0x27436a, _0x50900e.stand),
      V(_0x3eb6a6, V(_0x3eb6a6, _0x388cea, _0x4ff057) + _0x4bbc00 + _0xa99aca.bob, _0x50900e.stand),
    ];
  });
}
function Fs(_0x452bfd, _0x3a2bb3, _0x56f0cb, _0x542323 = false) {
  const _0x25490a = (_0x278655, _0xbb462c) => at(_0x452bfd, _0x3a2bb3, _0x278655, _0xbb462c, _0x56f0cb, true);
  const _0x18687d = new Path2D();
  const _0x2f4813 = _0x25490a(8, 4);
  _0x18687d.moveTo(..._0x2f4813);
  for (let _0x2f31e8 = 9; _0x2f31e8 <= 12; _0x2f31e8++) {
    _0x18687d.bezierCurveTo(..._0x25490a(_0x2f31e8, 0), ..._0x25490a(_0x2f31e8, 2), ..._0x25490a(_0x2f31e8, 4));
  }
  if (_0x542323) {
    _0x18687d.closePath();
  }
  return _0x18687d;
}
function we(_0x50db92, _0x1a49ea, _0x2aec99, _0xde6872, _0x415127) {
  const _0x3a18d6 = ui(_0x1a49ea);
  const _0x895c96 = _0x2aec99.landingArms[_0x415127 ? 1 : 0];
  const _0xc9b2fd = (_0x1362a0, _0x532777) => at(_0x1a49ea, _0x2aec99, _0x1362a0, _0x532777, _0x415127, true);
  const _0x2006e5 = Fs(_0x1a49ea, _0x2aec99, _0x415127);
  const _0x332675 = _0xc9b2fd(8, 4);
  const _0x102526 = (_0x3212ca, _0x3db801) => ({
    x: (_0x3212ca[0] + _0x3db801[0]) / 2,
    y: (_0x3212ca[1] + _0x3db801[1]) / 2,
  });
  const _0x3bdec3 = _0x102526(_0x332675, _0xc9b2fd(12, 4));
  const _0x49b9ac = _0x102526(_0xc9b2fd(9, 4), _0xc9b2fd(11, 4));
  const _0x24deff = _0x102526(_0xc9b2fd(9, 0), _0xc9b2fd(12, 2));
  const _0x17c7ab = {
    x: _0x24deff.x * 1.5 - _0x3bdec3.x * 0.5,
    y: _0x24deff.y * 1.5 - _0x3bdec3.y * 0.5,
  };
  const _0x176753 = Math.round(_0x3a18d6 * 255) / 255;
  const _0x452fc9 =
    _0x176753 > 0
      ? {
          amount: _0x176753,
          far: _0x415127,
          top: _0x415127 ? -137 : -148 + _0x2aec99.bob,
          bottom: _0xc9b2fd(10, 4)[1],
        }
      : undefined;
  const _0x591bc0 = !_0x1a49ea.settlingAtKeys && !_0x1a49ea.turningToExit && _0x1a49ea.heading < 0;
  _0x209f67(
    _0x50db92,
    _0x2006e5,
    _0x3bdec3,
    _0x17c7ab,
    _0x49b9ac,
    _0x895c96.width,
    _0xde6872,
    0,
    _0x452fc9,
    _0xde6872.tuxedo ? Ii(_0x1a49ea, _0x415127) : _0x591bc0 && _0x3a18d6 < 0.5 ? !_0x415127 : _0x415127,
  );
}
function ge(_0x51ae7f, _0x302256, _0xa978a5) {
  return (_0x143a71, _0x1c7dd4) => {
    const _0x225778 = _0x302256.landingArms ? Tt(_0x51ae7f, _0x143a71, _0x1c7dd4) : [_0x143a71, _0x1c7dd4];
    const _0x1d8ef3 = Math.min(1, Math.max(0, -_0x1c7dd4 / 120));
    return [
      V(_0x225778[0], _0x143a71, _0xa978a5),
      V(_0x225778[1], _0x1c7dd4 + _0x302256.bob * _0x1d8ef3 + (1 - _0x51ae7f.tension) * 18 * _0x1d8ef3, _0xa978a5),
    ];
  };
}
function me(_0x9620a0, _0x3eb2c2, _0x14955d, _0x2b5743, _0x589fb6) {
  const _0x43ceac = _0x2b5743.landingArms ? ui(_0x14955d) : _0x14955d.stand * Math.abs(_0x14955d.heading);
  const _0x485a22 = at(_0x14955d, _0x2b5743, 2, 4);
  const _0x8eed4c = at(_0x14955d, _0x2b5743, 12, 4);
  const _0x724b9c = at(_0x14955d, _0x2b5743, 1, 4);
  const _0x2686a8 = at(_0x14955d, _0x2b5743, 8, 2);
  const _0x53461a = Math.max(40, _0x8eed4c[0] - _0x485a22[0]) / 158;
  const _0x15d6df = (_0x485a22[0] + _0x8eed4c[0]) * 0.5 - _0x53461a * -4;
  const _0x1b04fe = Math.max(30, _0x2686a8[1] - _0x724b9c[1]) / 100;
  const _0x3aee83 = _0x2686a8[1] - _0x1b04fe * -61;
  const _0x3697c5 = ge(_0x14955d, _0x2b5743, 0);
  const _0xd9c272 = (_0x53e5ed, _0x26cbbc) => {
    const [_0x838e36, _0x1ee047] = _0x3697c5(_0x53e5ed, _0x26cbbc);
    return [
      V(_0x838e36, _0x15d6df + _0x53e5ed * _0x53461a, _0x43ceac),
      V(_0x1ee047, _0x3aee83 + _0x26cbbc * _0x1b04fe, _0x43ceac),
    ];
  };
  const _0x15fd1b = _0x14955d.heading >= 0;
  const _0x2c8155 = (_0x221dcc, _0x2ecaf2) => {
    const [_0x1ef659, _0x894a7] = _0x3697c5(_0x221dcc, _0x2ecaf2);
    return [
      V(_0x1ef659, _0x221dcc, _0x43ceac),
      V(_0x894a7, _0x2ecaf2 * (1 + (29 / 161) * _0x14955d.tension) + _0x2b5743.bob, _0x43ceac),
    ];
  };
  _0x9620a0.save();
  _0x9620a0.clip(_0x3eb2c2);
  if (_0x589fb6.amshort) {
    _0x21912a(_0x2c8155(0, 0), _0x2c8155(60, 0), _0x2c8155(0, -150), _0x43ceac);
    _0x5bf15a(_0x9620a0, _0x43ceac, _0x2c8155, _0x15fd1b);
  } else if (_0x589fb6.bengal || _0x589fb6.lihua) {
    (_0x589fb6.lihua ? _0x164333 : _0x27e6f6)(_0x9620a0, _0x43ceac, _0x2c8155, _0x15fd1b);
  }
  if (_0x589fb6.golden) {
    _0x21912a(_0x2c8155(0, 0), _0x2c8155(60, 0), _0x2c8155(0, -150), _0x43ceac);
    _0x5cc668(_0x9620a0, _0x43ceac, _0x2c8155);
    _0xf898d4(_0x9620a0, _0x43ceac, _0x2c8155);
  }
  if (_0x589fb6.silver) {
    _0x21912a(_0x2c8155(0, 0), _0x2c8155(60, 0), _0x2c8155(0, -150), _0x43ceac);
    _0x23cd82(_0x9620a0, _0x43ceac, _0x2c8155);
    _0x811252(_0x9620a0, _0x43ceac, _0x2c8155);
  }
  if (_0x589fb6.tabby) {
    _0x3020f6(_0x9620a0, _0x43ceac, ge(_0x14955d, _0x2b5743, _0x43ceac));
  }
  if (_0x589fb6.tuxedo) {
    _0x3376d3(_0x9620a0, _0x43ceac, ge(_0x14955d, _0x2b5743, _0x43ceac));
  }
  if (_0x589fb6.ragdoll && !_0x589fb6.lioncat) {
    _0x1e0df0(_0x9620a0, _0x43ceac, _0xd9c272);
  }
  if (_0x589fb6.calico) {
    _0x2267fe(_0x9620a0, _0x43ceac, _0xd9c272, _0x15fd1b);
  }
  if (_0x589fb6.bluewhite) {
    _0x1b6679(_0x9620a0, _0x43ceac, _0xd9c272, _0x15fd1b);
  }
  _0x9620a0.restore();
}
function fe(_0x27afaf, _0x4c82be, _0x4e9e07, _0x26558a, _0x20e64e) {
  const _0xcc1eca = _0x4e9e07.stand * Math.abs(_0x4e9e07.heading);
  if (_0x20e64e.ragdoll) {
    const _0x220324 = _0x4e9e07.heading < 0 ? -1 : 1;
    _0x41b869(
      _0x27afaf,
      _0xcc1eca,
      ge(_0x4e9e07, _0x26558a, _0xcc1eca),
      {
        hx: _0x220324 * _0x26558a.headX,
        hy: _0x26558a.headY,
        tension: _0x4e9e07.tension,
      },
      !!_0x20e64e.lioncat,
    );
    return;
  }
  _0x27afaf.save();
  _0x27afaf.clip(_0x4c82be);
  if (_0x20e64e.tabby) {
    _0x3b64a6(_0x27afaf, _0xcc1eca, ge(_0x4e9e07, _0x26558a, _0xcc1eca));
  }
  if (_0x20e64e.tuxedo) {
    _0x408032(_0x27afaf, _0xcc1eca, ge(_0x4e9e07, _0x26558a, _0xcc1eca));
  }
  _0x27afaf.restore();
}
function Hs(_0x5e9d4f, _0x573cba, _0x3f663f, _0x1e7578) {
  if (_0x1e7578.ragdoll || _0x573cba.tension * _0x573cba.stand <= 0.03) {
    return;
  }
  const _0x523b50 = at(_0x573cba, _0x3f663f, 1, 4);
  const _0x183549 = _0x573cba.tension * _0x573cba.stand;
  _0x5e9d4f.save();
  _0x5e9d4f.translate(..._0x523b50);
  _0x5e9d4f.scale(_0x183549, _0x183549 * (_0x1e7578.silver ? 1.55 : 1));
  const _0x470fa6 = new Path2D();
  _0x470fa6.moveTo(-14, 4);
  _0x470fa6.quadraticCurveTo(-8, 0, -3, 0);
  _0x470fa6.lineTo(-8, -3);
  _0x470fa6.quadraticCurveTo(0, -3, 5, 0);
  _0x470fa6.lineTo(1, -4);
  _0x470fa6.quadraticCurveTo(10, -2, 17, 4);
  const _0xf928d = new Path2D(_0x470fa6);
  _0xf928d.lineTo(16, 7);
  _0xf928d.lineTo(-14, 7);
  _0x5e9d4f.fillStyle = _0x1e7578.silver
    ? _0x1ec73b(_0x5e9d4f)
    : _0x1e7578.golden
      ? _0x5d7cb4(_0x5e9d4f)
      : _0x1e7578.amshort
        ? _0x3eba55
        : _0x1e7578.calico
          ? _0x5e3353(_0x573cba.heading >= 0)
          : _0x1e7578.bluewhite
            ? _0x5613c1
            : _0x1e7578.fur;
  _0x5e9d4f.fill(_0xf928d);
  _0x5e9d4f.strokeStyle = _0x1e7578.edge;
  _0x5e9d4f.lineWidth = 1.4;
  _0x5e9d4f.stroke(_0x470fa6);
  _0x5e9d4f.restore();
}
function Ja(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601) {
  const _0x1860f7 = ui(_0xa14c93);
  const _0x240c9d = 1 - _0x1860f7;
  if (_0x1860f7 === 0) {
    const _0x1d6a21 = (_0x184b74, _0x147f90, _0x2e2ada = false) => {
      const [_0x2d15d4, _0x3a9c5f] = Tt(_0xa14c93, _0x184b74 - 231, _0x147f90 - 330, _0x2e2ada);
      return [231 + _0x2d15d4, 330 + _0x3a9c5f];
    };
    const _0x58cb49 = _0xa14c93.heading < 0 ? -1 : 1;
    _0x2237a2.save();
    _0x2237a2.scale(_0x58cb49, 1);
    _0x2237a2.translate(-231, -330);
    _0x6a944e(_0x2237a2, se, _0x30d601, _0x1d6a21);
    _0x2237a2.restore();
    if (_0x30d601.golden || _0x30d601.silver || _0x30d601.amshort) {
      const _0x59218b = Tt(_0xa14c93, 0, 0);
      const _0x1c39e6 = Tt(_0xa14c93, 60, 0);
      const _0x29bac1 = Tt(_0xa14c93, 0, -150);
      _0x21912a(
        [_0x58cb49 * _0x59218b[0], _0x59218b[1]],
        [_0x58cb49 * _0x1c39e6[0], _0x1c39e6[1]],
        [_0x58cb49 * _0x29bac1[0], _0x29bac1[1]],
        0,
      );
    }
    we(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601, true);
    we(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601, false);
    if (_0x30d601.tabby || _0x30d601.tuxedo || _0x30d601.ragdoll) {
      _0x2237a2.save();
      _0x2237a2.scale(_0x58cb49, 1);
      _0x2237a2.translate(-231, -330);
      _0x43638a(_0x2237a2, se, _0x30d601, _0x1d6a21);
      _0x2237a2.restore();
    }
    return;
  }
  const _0x5c9ddd = (_0x9e5cf2, _0x47b615) => at(_0xa14c93, _0xb0b7ed, _0x9e5cf2, _0x47b615);
  const _0x54dcb7 = new Path2D();
  let _0x440553 = _0x5c9ddd(0, 0);
  _0x54dcb7.moveTo(..._0x440553);
  for (let _0xb7b32f = 1; _0xb7b32f <= 8; _0xb7b32f++) {
    const _0x9c1f81 = _0x5c9ddd(_0xb7b32f, 0);
    const _0x43d873 = _0x5c9ddd(_0xb7b32f, 2);
    const _0xebd00a = _0x5c9ddd(_0xb7b32f, 4);
    if (_0x30d601.ragdoll) {
      Fi(_0x54dcb7, _0xb7b32f, _0x440553, _0x9c1f81, _0x43d873, _0xebd00a, _0x1860f7);
    } else {
      _0x54dcb7.bezierCurveTo(..._0x9c1f81, ..._0x43d873, ..._0xebd00a);
    }
    _0x440553 = _0xebd00a;
  }
  const _0xe814d7 = new Path2D(_0x54dcb7);
  const _0x2dbf69 = Tt(_0xa14c93, ...fi(_0x22fa31.right.end));
  const _0x3072ae = Di(_0xa14c93, _0xb0b7ed, 8, 4);
  const _0x51d5cd = Di(_0xa14c93, _0xb0b7ed, 12, 4);
  const _0x28a59d = [V(_0x2dbf69[0], _0x3072ae.x, _0x1860f7), V(_0x2dbf69[1], _0x3072ae.y, _0x1860f7)];
  _0x54dcb7.lineTo(..._0x28a59d);
  const _0x4ec707 = 1 - (1 - _0x1860f7) * (1 - _0x1860f7);
  const _0x2b8e2 = (_0x3b02ae, _0xbaa71c) => {
    const _0x2cc193 = Tt(_0xa14c93, Yi[_0x3b02ae], Yi[_0x3b02ae + 1]);
    return [
      V(_0x2cc193[0], V(_0x3072ae.x, _0x51d5cd.x, _0xbaa71c), _0x4ec707),
      V(_0x2cc193[1], V(_0x3072ae.y, _0x51d5cd.y, _0xbaa71c), _0x1860f7),
    ];
  };
  const _0x125b56 = _0x2b8e2(0, 1 / 3);
  const _0x4b4764 = _0x2b8e2(2, 2 / 3);
  const _0x270c4a = _0x1860f7 * 3;
  const _0x3bc94f = _0x5c9ddd(12, 4);
  const _0x56b20b = new Path2D();
  _0x56b20b.moveTo(..._0x28a59d);
  if (_0x30d601.ragdoll && _0x240c9d > 0.04) {
    const _0x6284e5 = {
      tStart: 0.28,
      tEnd: 0.78,
      flowDir: -1,
      amount: _0x240c9d,
      tips: [
        {
          out: 2.8,
          sweep: 4,
          span: 0.48,
        },
        {
          out: 3.4,
          sweep: 4.8,
          span: 0.52,
        },
      ],
    };
    const _0xf7914d = _0x6284e5;
    _0x351b88(_0x56b20b, _0x28a59d, _0x125b56, _0x4b4764, _0x3bc94f, _0xf7914d);
    _0x351b88(
      _0x54dcb7,
      _0x28a59d,
      [_0x125b56[0], _0x125b56[1] + _0x270c4a],
      [_0x4b4764[0], _0x4b4764[1] + _0x270c4a],
      _0x3bc94f,
      _0xf7914d,
    );
  } else {
    _0x56b20b.bezierCurveTo(..._0x125b56, ..._0x4b4764, ..._0x3bc94f);
    _0x54dcb7.bezierCurveTo(
      _0x125b56[0],
      _0x125b56[1] + _0x270c4a,
      _0x4b4764[0],
      _0x4b4764[1] + _0x270c4a,
      ..._0x3bc94f,
    );
  }
  _0xe814d7.moveTo(..._0x3bc94f);
  _0x54dcb7.bezierCurveTo(..._0x5c9ddd(13, 0), ..._0x5c9ddd(13, 2), ..._0x5c9ddd(13, 4));
  if (!_0x30d601.ragdoll) {
    _0xe814d7.bezierCurveTo(..._0x5c9ddd(13, 0), ..._0x5c9ddd(13, 2), ..._0x5c9ddd(13, 4));
  }
  _0x54dcb7.closePath();
  const _0x5e353b = jt(_0xa14c93, _0xb0b7ed, false, true);
  const _0x77de73 = Re(_0xa14c93, _0xb0b7ed);
  const _0x4febfd = Re(_0xa14c93, _0xb0b7ed, true);
  const _0x3a0767 =
    !!_0x30d601.tabby ||
    !!_0x30d601.tuxedo ||
    !!_0x30d601.ragdoll ||
    !!_0x30d601.bengal ||
    !!_0x30d601.lihua ||
    !!_0x30d601.amshort ||
    !!_0x30d601.calico ||
    !!_0x30d601.bluewhite ||
    !!_0x30d601.golden ||
    !!_0x30d601.silver ||
    !!_0x30d601.farFur;
  const _0x321e23 = Math.max(0, (_0x1860f7 - 0.38) / 0.62);
  const _0x227e9e = _0x3a0767 ? _0x321e23 : _0x1860f7;
  const _0x282a13 = _0x3a0767 ? Math.min(1, _0x240c9d / 0.62) : _0x240c9d;
  _0x2237a2.strokeStyle = _0x30d601.edge;
  _0x2237a2.lineWidth = V(1, 1.9, _0x1860f7);
  _0x2237a2.fillStyle = _0x30d601.fur;
  _0x2237a2.fill(_0x5e353b);
  if (_0x227e9e > 0) {
    _0x2237a2.save();
    _0x2237a2.globalAlpha *= _0x227e9e;
    _0x2237a2.fillStyle = oi(_0x2237a2, _0x30d601, -137, _0x4febfd.hind[1], true, true, _0x321e23);
    _0x2237a2.fill(_0x5e353b);
    _0x2237a2.restore();
  }
  _0x2237a2.stroke(_0x5e353b);
  const _0x568b6a = Math.min(1, _0x240c9d / 0.5);
  if (!_0x3a0767 && _0x568b6a < 1) {
    _0x2237a2.save();
    we(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601, true);
    _0x2237a2.restore();
  }
  _0x2237a2.fillStyle = _0x30d601.fur;
  _0x2237a2.fill(_0x54dcb7);
  if (_0x227e9e > 0) {
    _0x2237a2.save();
    _0x2237a2.globalAlpha *= _0x227e9e;
    if (_0x3a0767) {
      _0x2237a2.clip(jt(_0xa14c93, _0xb0b7ed, false, false));
    }
    _0x2237a2.fillStyle = oi(_0x2237a2, _0x30d601, -148 + _0xb0b7ed.bob, _0x77de73.hind[1], false, true, _0x321e23);
    _0x2237a2.fill(_0x54dcb7);
    _0x2237a2.restore();
  }
  if (_0x3a0767) {
    me(_0x2237a2, _0x54dcb7, _0xa14c93, _0xb0b7ed, _0x30d601);
  }
  if (_0x30d601.ragdoll && _0x240c9d > 0.25) {
    const _0x3acd01 = _0x30d601.lioncat ? "154, 163, 176" : "125, 98, 80";
    const _0x1e24dd = _0x2237a2.createLinearGradient(0, _0xb0b7ed.headY + 26, 0, _0xb0b7ed.headY + 86);
    _0x1e24dd.addColorStop(0, `rgba(${_0x3acd01}, 0)`);
    _0x1e24dd.addColorStop(0.55, `rgba(${_0x3acd01}, 0.55)`);
    _0x1e24dd.addColorStop(1, _0x30d601.edge);
    _0x2237a2.save();
    _0x2237a2.strokeStyle = _0x1e24dd;
    _0x2237a2.stroke(_0xe814d7);
    _0x2237a2.restore();
  } else {
    _0x2237a2.stroke(_0xe814d7);
  }
  _0x2237a2.save();
  _0x2237a2.globalAlpha *= _0x240c9d;
  _0x2237a2.stroke(_0x56b20b);
  _0x2237a2.restore();
  Hs(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601);
  if (
    (_0x30d601.point ||
      _0x30d601.tabby ||
      _0x30d601.tuxedo ||
      _0x30d601.bengal ||
      _0x30d601.lihua ||
      _0x30d601.amshort ||
      _0x30d601.golden ||
      _0x30d601.silver) &&
    _0x282a13 > 0
  ) {
    const _0x171053 = new Path2D(_0x54dcb7);
    _0x171053.addPath(_0x5e353b);
    _0x2237a2.save();
    _0x2237a2.clip(_0x171053);
    _0x2237a2.globalAlpha *= _0x282a13;
    for (const [_0x108c05, _0x5f41dc] of [
      [_0x22fa31.left, _0x77de73.hind],
      [_0x22fa31.right, _0x4febfd.hind],
    ]) {
      const _0x6dabd1 = _0x108c05.toe;
      _0x51dc65(
        _0x2237a2,
        _0x30d601,
        _0x5f41dc[0] + (_0x108c05.marking[0] - _0x6dabd1[0]),
        _0x5f41dc[1] + (_0x108c05.marking[1] - _0x6dabd1[1]),
      );
    }
    _0x2237a2.restore();
  }
  _0x2237a2.save();
  if (_0x3a0767) {
    _s(_0x2237a2, _0x54dcb7, _0x568b6a);
  } else if (_0x568b6a < 1) {
    _0x2237a2.clip(_0x54dcb7);
    _0x2237a2.globalAlpha *= _0x568b6a * _0x568b6a * (3 - _0x568b6a * 2);
  }
  const _0x247971 = new Path2D();
  _0x247971.rect(-350, -350, 700, 700);
  _0x247971.addPath(Fs(_0xa14c93, _0xb0b7ed, false, true));
  _0x2237a2.clip(_0x247971, "evenodd");
  we(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601, true);
  _0x2237a2.restore();
  we(_0x2237a2, _0xa14c93, _0xb0b7ed, _0x30d601, false);
  if (_0x3a0767 && (fe(_0x2237a2, _0x54dcb7, _0xa14c93, _0xb0b7ed, _0x30d601), !_0x30d601.ragdoll)) {
    const _0xa4f93c = new Path2D();
    _0xa4f93c.moveTo(..._0x5c9ddd(12, 4));
    _0xa4f93c.bezierCurveTo(..._0x5c9ddd(13, 0), ..._0x5c9ddd(13, 2), ..._0x5c9ddd(13, 4));
    _0x2237a2.save();
    _0x2237a2.globalAlpha *= _0x1860f7;
    _0x2237a2.strokeStyle = _0x30d601.edge;
    _0x2237a2.lineWidth = V(1, 1.9, _0x1860f7);
    _0x2237a2.stroke(_0xa4f93c);
    _0x2237a2.restore();
  }
  return _0x54dcb7;
}
function Za(_0x128782, _0x2627af, _0x198e6e = false, _0x171319) {
  const _0x1de4d5 = _0x5b3e6c(_0x2627af.breed, _0x198e6e);
  const _0x5db163 = Ba(_0x2627af, _0x1de4d5);
  const _0x1683b2 = _0x2627af.heading < 0 ? -1 : 1;
  _0x128782.save();
  _0x128782.translate(_0x2627af.x, _0x2627af.y);
  _0x128782.scale(_0x1683b2, 1);
  Na(_0x128782, _0x2627af, _0x1de4d5, _0x5db163);
  const _0x1ff693 = _0x5db163.landingArms
    ? Ja(_0x128782, _0x2627af, _0x5db163, _0x1de4d5)
    : Qa(_0x128782, _0x2627af, _0x5db163, _0x1de4d5);
  const _0x133b63 = _0x1ff693 && {
    path: _0x1ff693,
    transform: _0x128782.getTransform(),
  };
  _0x128782.translate(_0x1683b2 * _0x5db163.headX, _0x5db163.headY);
  const _0x2f77cf = (_0x2627af.look < 0 ? -1 : 1) * _0x1683b2;
  _0x128782.scale(_0x2f77cf, 1);
  _0x128782.rotate(_0x5db163.nod);
  _0x128782.translate(-231, -126);
  _0x45dc61(
    _0x128782,
    {
      ...se,
      headYaw: Math.abs(_0x2627af.look),
      headPitch: _0x2627af.pitch,
      gaze: {
        x: Math.abs(_0x2627af.look) * 10,
        y: _0x2627af.pitch * 10,
      },
    },
    _0x1de4d5,
    _0x2627af.tension,
    _0x5db163.profile,
    _0x133b63,
    _0x2627af.look >= 0,
  );
  _0x128782.restore();
}
function Qa(_0xa6371a, _0x55a8fa, _0x595b1d, _0x150453) {
  const _0x59dac5 = jt(_0x55a8fa, _0x595b1d, true, true);
  const _0x1777ae = Re(_0x55a8fa, _0x595b1d, true);
  ps(_0xa6371a, jt(_0x55a8fa, _0x595b1d, false, true), _0x150453, _0x1777ae.hind[1], true);
  ps(_0xa6371a, _0x59dac5, _0x150453, _0x1777ae.fore[1], false, Ii(_0x55a8fa, true));
  const _0x4ecaf0 = gs(_0x55a8fa, _0x595b1d, false, !!_0x150453.ragdoll);
  const _0x4fab2e = _0x55a8fa.stand * Math.abs(_0x55a8fa.heading);
  const _0x1d99f5 = Math.max(0, 1 - _0x4fab2e / 0.7);
  if (
    _0x150453.tabby ||
    _0x150453.tuxedo ||
    _0x150453.bengal ||
    _0x150453.lihua ||
    _0x150453.amshort ||
    _0x150453.golden ||
    _0x150453.silver
  ) {
    const _0x32cce1 = gs(_0x55a8fa, _0x595b1d, true);
    const _0x422d45 = Re(_0x55a8fa, _0x595b1d);
    const _0x3e4ee0 = jt(_0x55a8fa, _0x595b1d, false, false);
    const _0x5c8d24 = jt(_0x55a8fa, _0x595b1d, true, false);
    const _0x28e3f8 = (_0x44df64, _0x4a5e4c, _0x5a590c, _0x29d93a = false) => {
      const _0x59cd38 = [_0x4a5e4c[0], _0x150453.tuxedo ? _0x4a5e4c[1] - 66 : V(_0x4a5e4c[1] - 66, -118, _0x1d99f5)];
      _0xa6371a.fillStyle = _0x150453.amshort
        ? _0x44a06c(_0xa6371a, _0x59cd38, _0x4a5e4c, _0x5a590c ? _0x4fab2e : 0, 0, _0x29d93a)
        : _0x150453.lihua
          ? _0x53f95(_0xa6371a, _0x59cd38, _0x4a5e4c, _0x5a590c ? _0x4fab2e : 0, 0, _0x29d93a)
          : _0x150453.golden
            ? _0x114540(_0xa6371a, _0x59cd38, _0x4a5e4c, _0x5a590c ? _0x4fab2e : 0)
            : _0x150453.silver
              ? _0x9b587a(_0xa6371a, _0x59cd38, _0x4a5e4c, _0x5a590c ? _0x4fab2e : 0)
              : _0x150453.bengal
                ? _0x19e9cc(_0xa6371a, _0x59cd38, _0x4a5e4c, _0x5a590c ? _0x4fab2e : 0)
                : _0x150453.tabby
                  ? _0x43dad6(_0xa6371a, _0x59cd38, _0x4a5e4c, _0x5a590c)
                  : _0xde4946(_0xa6371a, _0x59cd38, _0x4a5e4c, Ii(_0x55a8fa, _0x5a590c), 0, false, _0x29d93a);
      _0xa6371a.fill(_0x44df64);
      const _0x5af381 = _0xa6371a.createLinearGradient(..._0x59cd38, ..._0x4a5e4c);
      _0x5af381.addColorStop(0, "transparent");
      _0x5af381.addColorStop(_0x150453.tuxedo ? 0.45 : 0.65, _0x150453.edge);
      _0xa6371a.strokeStyle = _0x5af381;
      _0xa6371a.lineWidth = 1.7;
      _0xa6371a.stroke(_0x44df64);
    };
    _0xa6371a.fillStyle = _0x150453.fur;
    _0xa6371a.fill(_0x4ecaf0);
    if (_0x150453.tuxedo) {
      _0xa6371a.save();
      _0xa6371a.clip(_0x4ecaf0);
      me(_0xa6371a, _0x4ecaf0, _0x55a8fa, _0x595b1d, _0x150453);
      _0x28e3f8(_0x3e4ee0, _0x422d45.hind, false, true);
      _0x28e3f8(_0x5c8d24, _0x422d45.fore, false, false);
      if (_0x1d99f5 === 0) {
        fe(_0xa6371a, _0x4ecaf0, _0x55a8fa, _0x595b1d, _0x150453);
      }
      _0xa6371a.restore();
      _0xa6371a.strokeStyle = _0x150453.edge;
      _0xa6371a.lineWidth = V(1, 1.9, _0x55a8fa.stand);
      _0xa6371a.stroke(_0x4ecaf0);
      if (_0x1d99f5 > 0) {
        _0xa6371a.save();
        _0xa6371a.beginPath();
        _0xa6371a.rect(-350, V(-130, -56, _0x4fab2e), 700, 300);
        _0xa6371a.clip();
        _0x28e3f8(_0x59dac5, _0x1777ae.fore, true, false);
        _0xa6371a.restore();
        _0xa6371a.save();
        _0xa6371a.clip(_0x4ecaf0);
        _0x28e3f8(_0x5c8d24, _0x422d45.fore, false, false);
        fe(_0xa6371a, _0x4ecaf0, _0x55a8fa, _0x595b1d, _0x150453);
        _0xa6371a.restore();
      }
    } else {
      _0xa6371a.save();
      _0xa6371a.clip(_0x4ecaf0);
      _0x28e3f8(_0x3e4ee0, _0x422d45.hind, false, true);
      _0x28e3f8(_0x5c8d24, _0x422d45.fore, false, false);
      _0xa6371a.restore();
      _0xa6371a.fillStyle = _0x150453.fur;
      _0xa6371a.fill(_0x32cce1);
      _0xa6371a.save();
      _0xa6371a.clip(_0x4ecaf0);
      me(
        _0xa6371a,
        _0x150453.golden || _0x150453.silver || _0x150453.amshort ? _0x4ecaf0 : _0x32cce1,
        _0x55a8fa,
        _0x595b1d,
        _0x150453,
      );
      if (_0x1d99f5 === 0) {
        fe(_0xa6371a, _0x32cce1, _0x55a8fa, _0x595b1d, _0x150453);
      }
      _0xa6371a.restore();
      _0xa6371a.strokeStyle = _0x150453.edge;
      _0xa6371a.lineWidth = V(1, 1.9, _0x55a8fa.stand);
      _0xa6371a.stroke(_0x4ecaf0);
      if (_0x1d99f5 > 0) {
        _0xa6371a.save();
        _0xa6371a.clip(_0x4ecaf0);
        _s(_0xa6371a, _0x4ecaf0, _0x1d99f5);
        _0x28e3f8(_0x59dac5, _0x1777ae.fore, true, false);
        _0x28e3f8(_0x5c8d24, _0x422d45.fore, false, false);
        if (_0x150453.golden || _0x150453.silver || _0x150453.amshort) {
          const _0x18cd74 = [_0x1777ae.fore[0], V(_0x1777ae.fore[1] - 66, -118, _0x1d99f5)];
          const _0x2e0141 = [_0x422d45.fore[0], V(_0x422d45.fore[1] - 66, -118, _0x1d99f5)];
          const _0x12d33a = {
            x: _0x18cd74[0],
            y: _0x18cd74[1],
          };
          const _0x295886 = {
            x: _0x1777ae.fore[0],
            y: _0x1777ae.fore[1],
          };
          if (_0x1d99f5 > 0.5) {
            _0x9c2f0e(_0xa6371a, _0x59dac5, _0x12d33a, _0x295886, _0x150453);
          }
          _0x9c2f0e(
            _0xa6371a,
            _0x5c8d24,
            {
              x: _0x2e0141[0],
              y: _0x2e0141[1],
            },
            {
              x: _0x422d45.fore[0],
              y: _0x422d45.fore[1],
            },
            _0x150453,
          );
        }
        _0xa6371a.restore();
        _0xa6371a.save();
        _0xa6371a.clip(_0x4ecaf0);
        fe(_0xa6371a, _0x32cce1, _0x55a8fa, _0x595b1d, _0x150453);
        _0xa6371a.restore();
      }
    }
  } else {
    _0xa6371a.fillStyle = _0x150453.fur;
    _0xa6371a.fill(_0x4ecaf0);
    if (_0x55a8fa.stand > 0) {
      _0xa6371a.save();
      _0xa6371a.clip(_0x4ecaf0);
      const _0x253c12 = at(_0x55a8fa, _0x595b1d, 8, 2)[0];
      for (const _0x407161 of [false, true]) {
        const _0x15ba8e = at(_0x55a8fa, _0x595b1d, _0x407161 ? 10 : 5, 4);
        _0xa6371a.fillStyle = oi(
          _0xa6371a,
          _0x150453,
          V(-17, -148 + _0x595b1d.bob, _0x55a8fa.stand),
          _0x15ba8e[1],
          false,
        );
        if (_0x407161) {
          _0xa6371a.fillRect(_0x253c12, -300, 320, 410);
        } else {
          _0xa6371a.fillRect(-300, -300, _0x253c12 + 300, 410);
        }
      }
      _0xa6371a.restore();
    }
    if (_0x150453.calico || _0x150453.bluewhite) {
      me(_0xa6371a, _0x4ecaf0, _0x55a8fa, _0x595b1d, _0x150453);
    }
    if (_0x150453.ragdoll) {
      me(_0xa6371a, _0x4ecaf0, _0x55a8fa, _0x595b1d, _0x150453);
      const _0x19c58b = new Path2D();
      let _0x36bcbf = at(_0x55a8fa, _0x595b1d, 0, 0);
      _0x19c58b.moveTo(..._0x36bcbf);
      for (let _0x4348e2 = 1; _0x4348e2 <= 12; _0x4348e2++) {
        const _0x336e5e = at(_0x55a8fa, _0x595b1d, _0x4348e2, 0);
        const _0x2d6a2e = at(_0x55a8fa, _0x595b1d, _0x4348e2, 2);
        const _0x42785c = at(_0x55a8fa, _0x595b1d, _0x4348e2, 4);
        Fi(_0x19c58b, _0x4348e2, _0x36bcbf, _0x336e5e, _0x2d6a2e, _0x42785c, _0x4fab2e);
        _0x36bcbf = _0x42785c;
      }
      _0xa6371a.strokeStyle = _0x150453.edge;
      _0xa6371a.lineWidth = V(1, 1.75, _0x55a8fa.stand);
      _0xa6371a.stroke(_0x19c58b);
    } else {
      _0xa6371a.strokeStyle = _0x150453.edge;
      _0xa6371a.lineWidth = V(1, 1.9, _0x55a8fa.stand);
      _0xa6371a.stroke(_0x4ecaf0);
    }
  }
  Hs(_0xa6371a, _0x55a8fa, _0x595b1d, _0x150453);
  if (
    !_0x150453.tabby &&
    !_0x150453.tuxedo &&
    !_0x150453.bengal &&
    !_0x150453.lihua &&
    !_0x150453.amshort &&
    !_0x150453.golden &&
    !_0x150453.silver &&
    _0x1d99f5 > 0
  ) {
    const _0x4c8034 = jt(_0x55a8fa, _0x595b1d, true, false);
    const _0x37e1d6 = _0x1d99f5 * _0x1d99f5 * (3 - _0x1d99f5 * 2);
    for (const _0x4facdb of [true, false]) {
      _0xa6371a.save();
      _0xa6371a.globalAlpha *= _0x37e1d6;
      if (_0x4facdb) {
        const _0x4d9675 = new Path2D();
        _0x4d9675.rect(-350, -350, 700, 700);
        _0x4d9675.addPath(_0x4c8034);
        _0xa6371a.clip(_0x4d9675, "evenodd");
      } else {
        _0xa6371a.clip(_0x4ecaf0);
      }
      const _0x9158e7 = _0x4facdb ? _0x59dac5 : _0x4c8034;
      const _0x47915b = Re(_0x55a8fa, _0x595b1d, _0x4facdb).fore;
      const _0xf86ae5 = _0xa6371a.createLinearGradient(0, -118, 0, _0x47915b[1]);
      _0xf86ae5.addColorStop(0.22, _0x150453.fur);
      _0xf86ae5.addColorStop(0.76, _0x150453.point ? "#856a55" : _0x150453.fur);
      _0xf86ae5.addColorStop(1, _0x150453.point ?? _0x150453.fur);
      _0xa6371a.fillStyle = _0xf86ae5;
      _0xa6371a.fill(_0x9158e7);
      const _0x17c2a7 = _0xa6371a.createLinearGradient(0, -118, 0, _0x47915b[1]);
      _0x17c2a7.addColorStop(0.28, "transparent");
      _0x17c2a7.addColorStop(1, _0x150453.point || _0x150453.tabby || _0x150453.light ? _0x150453.edge : "#eeece6");
      _0xa6371a.strokeStyle = _0x17c2a7;
      _0xa6371a.lineWidth = 1.7;
      _0xa6371a.stroke(_0x9158e7);
      _0xa6371a.restore();
    }
  }
  if (_0x150453.ragdoll) {
    fe(_0xa6371a, _0x4ecaf0, _0x55a8fa, _0x595b1d, _0x150453);
  }
  return _0x4ecaf0;
}
function tn(_0x14f609, _0x378add) {
  const _0x309d62 = _0x14f609.rightEdge - _0x14f609.leftEdge;
  if (_0x309d62 > 0) {
    return [
      {
        kind: "rect",
        x: _0x14f609.leftEdge,
        y: 76,
        width: _0x309d62,
        height: 266,
      },
    ];
  } else {
    return [];
  }
}
function en(_0x525b22, _0x23cb30, _0x3d7cc2) {
  const _0x303aa0 = {
    x: _0x525b22.x + (_0x23cb30.x - _0x525b22.x) * _0x3d7cc2,
    y: _0x525b22.y + (_0x23cb30.y - _0x525b22.y) * _0x3d7cc2,
  };
  return _0x303aa0;
}
function Pi(_0x2fe78a, _0x3a62de) {
  const _0x1eb965 = _0x293dea(_0x2fe78a, _0x3a62de);
  const _0x44cb16 = _0x2fe78a[_0x3a62de];
  const _0x57adf6 = _0x2fe78a.keyboardReady * Math.max(0, Math.min(1, (_0x59814c[_0x3a62de].y - _0x44cb16.y) / 48));
  const _0x300a0e = {
    x: (_0x1eb965.x + _0x44cb16.x) / 2 + (_0x3a62de === "left" ? -1 : 1) * (4 + _0x57adf6 * 20),
    y: (_0x1eb965.y + _0x44cb16.y) / 2 + 9 + _0x57adf6 * 27,
  };
  const _0x1d9233 =
    Math.min(1, _0x2fe78a.mouseReach / 0.85) * Math.max(0, Math.min(1, (_0x1eb965.x - _0x44cb16.x - 8) / 42));
  const _0x218f10 = {
    start: _0x1eb965,
    control: _0x300a0e,
    paw: _0x44cb16,
    grip: 0,
    fold: _0x57adf6,
  };
  if (_0x3a62de === "right" || _0x1d9233 === 0) {
    return _0x218f10;
  }
  const _0x3b35ae = _0x1eb965.x - _0x44cb16.x;
  const _0xd907f0 = _0x1eb965.y - _0x44cb16.y;
  const _0x2be4d1 = Math.hypot(_0x3b35ae, _0xd907f0);
  const _0x122be6 = Math.sqrt(Math.max(0, 9604 - (_0x2be4d1 / 2) ** 2)) * 0.13;
  const _0x5d4a31 = {
    x: (_0x1eb965.x + _0x44cb16.x) / 2 + ((_0xd907f0 * 2) / _0x2be4d1) * _0x122be6,
    y: (_0x1eb965.y + _0x44cb16.y) / 2 - ((_0x3b35ae * 2) / _0x2be4d1) * _0x122be6,
  };
  return {
    start: _0x1eb965,
    control: en(_0x300a0e, _0x5d4a31, _0x1d9233),
    paw: _0x44cb16,
    grip: _0x1d9233,
    fold: _0x57adf6 * (1 - _0x1d9233),
  };
}
class sn {
  constructor(_0x4814ab) {
    this.cpuMode = false;
    this.dirtyRect = null;
    this.canvas = _0x4814ab;
    this.surfaceCanvas = _0x4814ab;
    const _0x4bc452 = _0x4814ab.getContext("2d");
    if (!_0x4bc452) {
      throw new Error("当前系统无法创建 Canvas 2D 画布。");
    }
    this.ctx = _0x4bc452;
    this.resize();
  }
  setCpuSurface(_0x217411) {
    if (this.cpuMode !== _0x217411) {
      this.cpuMode = _0x217411;
      if (_0x217411) {
        const _0x2b731d = document.createElement("canvas");
        const _0x3ac955 = _0x2b731d.getContext("2d", {
          willReadFrequently: true,
        });
        if (!_0x3ac955) {
          this.cpuMode = false;
          return;
        }
        this.surfaceCanvas = _0x2b731d;
        this.ctx = _0x3ac955;
        this.canvas.hidden = true;
      } else {
        const _0x1ec8d7 = this.canvas.getContext("2d");
        if (!_0x1ec8d7) {
          return;
        }
        this.surfaceCanvas = this.canvas;
        this.ctx = _0x1ec8d7;
        this.canvas.hidden = false;
      }
      this.keyboardLayer = undefined;
      this.resize();
    }
  }
  drawTargetContext() {
    return this.ctx;
  }
  resize() {
    const _0x583c01 = Math.min(window.devicePixelRatio || 1, 2.5);
    const _0x579a29 = Math.round(_0x9e5ace.width * _0x583c01);
    const _0x42ef61 = Math.round(_0x9e5ace.height * _0x583c01);
    this.canvas.width = _0x579a29;
    this.canvas.height = _0x42ef61;
    this.canvas.style.width = `${_0x9e5ace.width}px`;
    this.canvas.style.height = `${_0x9e5ace.height}px`;
    if (this.surfaceCanvas !== this.canvas) {
      this.surfaceCanvas.width = _0x579a29;
      this.surfaceCanvas.height = _0x42ef61;
    }
    this.keyboardLayer = undefined;
    this.dirtyRect = null;
  }
  readPixels() {
    const { width: _0x352716, height: _0x5d92e1 } = this.surfaceCanvas;
    if (_0x352716 <= 0 || _0x5d92e1 <= 0) {
      return null;
    }
    const _0xa463ae = {
      x: 0,
      y: 0,
      width: _0x352716,
      height: _0x5d92e1,
    };
    const _0x45188b = this.dirtyRect ?? _0xa463ae;
    const _0x4fa4e8 = Math.max(0, Math.min(_0x352716 - 1, _0x45188b.x));
    const _0x100309 = Math.max(0, Math.min(_0x5d92e1 - 1, _0x45188b.y));
    const _0x147de6 = Math.max(1, Math.min(_0x352716 - _0x4fa4e8, _0x45188b.width));
    const _0x54b8b2 = Math.max(1, Math.min(_0x5d92e1 - _0x100309, _0x45188b.height));
    return {
      data: this.ctx.getImageData(_0x4fa4e8, _0x100309, _0x147de6, _0x54b8b2).data,
      canvasWidth: _0x352716,
      canvasHeight: _0x5d92e1,
      x: _0x4fa4e8,
      y: _0x100309,
      width: _0x147de6,
      height: _0x54b8b2,
    };
  }
  updateDirtyRect(_0x485816, _0x3a759f, _0x449823, _0x5ba31b, _0x1bda63) {
    const _0x174563 = this.surfaceCanvas.width;
    const _0x48bd2d = this.surfaceCanvas.height;
    if (_0x1bda63) {
      const _0x3b91d0 = {
        x: 0,
        y: 0,
        width: _0x174563,
        height: _0x48bd2d,
      };
      this.dirtyRect = _0x3b91d0;
      return;
    }
    const _0x74d096 = _0x3a759f.workMode === "dj";
    const _0x4382b9 = _0x3a759f.workMode === "game";
    let _0x1d6ce2 = _0x74d096 ? 16 : _0x4382b9 ? 28 : 32;
    let _0x2b5d7 = _0x74d096 ? 446 : _0x4382b9 ? 434 : 416;
    let _0x424e0a = 38;
    const _0x12cd81 = _0x74d096 || _0x4382b9 ? 458 : 420;
    if (_0x449823) {
      _0x1d6ce2 = Math.min(_0x1d6ce2, _0x449823.leftEdge - 20);
      _0x2b5d7 = Math.max(_0x2b5d7, _0x449823.rightEdge + 20);
      _0x424e0a = Math.min(_0x424e0a, 24);
    }
    const _0x3af394 =
      !_0x449823 &&
      !_0x74d096 &&
      ((_0x485816.capsAlpha ?? 0) > 0 ||
        (_0x3a759f.showKeyBubbles && !_0x485816.privacy && !_0x485816.paused && _0x485816.bubbles.length > 0));
    if (_0x3af394) {
      _0x1d6ce2 = Math.min(_0x1d6ce2, 16);
      _0x2b5d7 = Math.max(_0x2b5d7, 432);
    }
    const _0x45c500 = Math.max(0.4, Math.min(1.4, _0x3a759f.scale)) * _0x50ede7;
    const [_0x5a5873, _0x332ddf] = _0x3a759f.mirrorMode
      ? [_0x9e5ace.anchorX * 2 - _0x2b5d7, _0x9e5ace.anchorX * 2 - _0x1d6ce2]
      : [_0x1d6ce2, _0x2b5d7];
    const _0x22c56b = (_0x4fb799) => (_0x4fb799 - _0x9e5ace.anchorX) * _0x45c500 + _0x9e5ace.anchorX;
    const _0xe488b6 = (_0x39af6d) => (_0x39af6d - _0x9e5ace.anchorY) * _0x45c500 + _0x9e5ace.anchorY;
    const _0x456dde = Math.ceil(_0x5ba31b * 8);
    const _0x117552 = Math.max(0, Math.floor(_0x22c56b(_0x5a5873) * _0x5ba31b) - _0x456dde);
    const _0x4cc86f = Math.min(_0x174563, Math.ceil(_0x22c56b(_0x332ddf) * _0x5ba31b) + _0x456dde);
    const _0x5d4a43 = _0x3af394 ? 0 : Math.max(0, Math.floor(_0xe488b6(_0x424e0a) * _0x5ba31b) - _0x456dde);
    const _0x3d8c75 = Math.min(_0x48bd2d, Math.ceil(_0xe488b6(_0x12cd81) * _0x5ba31b) + _0x456dde);
    this.dirtyRect = {
      x: _0x117552,
      y: _0x5d4a43,
      width: Math.max(1, _0x4cc86f - _0x117552),
      height: Math.max(1, _0x3d8c75 - _0x5d4a43),
    };
  }
  draw(
    _0x21f29e,
    _0x46e37e,
    _0x8ad369,
    _0x1074d8 = null,
    _0x3844da = null,
    _0x28a5cc = null,
    _0x6bd3d3 = null,
    _0x43071d = null,
    _0x31b12c = 1,
  ) {
    const _0x33ee1f = this.ctx;
    const _0x2deeca = this.surfaceCanvas.width / _0x9e5ace.width;
    const _0x327c71 = _0x46e37e.streamBackground === "green";
    const _0x5cf4d1 = _0x46e37e.workMode === "dj" && _0x3844da !== null;
    const _0x390a5e = _0x46e37e.workMode === "game";
    this.updateDirtyRect(
      _0x21f29e,
      _0x46e37e,
      _0x1074d8,
      _0x2deeca,
      _0x327c71 || _0x28a5cc !== null || _0x43071d !== null,
    );
    _0x33ee1f.setTransform(_0x2deeca, 0, 0, _0x2deeca, 0, 0);
    if (_0x327c71) {
      _0x33ee1f.fillStyle = _0x52d28d.green;
      _0x33ee1f.fillRect(0, 0, _0x9e5ace.width, _0x9e5ace.height);
    } else {
      _0x33ee1f.clearRect(0, 0, _0x9e5ace.width, _0x9e5ace.height);
    }
    _0x33ee1f.save();
    _0x33ee1f.translate(_0x9e5ace.anchorX, _0x9e5ace.anchorY);
    _0x33ee1f.scale((_0x46e37e.mirrorMode ? -1 : 1) * _0x46e37e.scale * _0x50ede7, _0x46e37e.scale * _0x50ede7);
    _0x33ee1f.translate(-230, -405);
    _0x33ee1f.lineJoin = "round";
    _0x33ee1f.lineCap = "round";
    const _0x5e625b = _0x1074d8 ? new Path2D() : null;
    if (_0x1074d8 && _0x5e625b) {
      _0x5e625b.rect(_0x1074d8.leftEdge, -480, _0x1074d8.rightEdge - _0x1074d8.leftEdge, _0x9e5ace.height * 3);
      _0x33ee1f.save();
      _0x33ee1f.clip(_0x5e625b);
      for (const _0x11bb16 of [_0x1074d8.resident, _0x1074d8.visitor]) {
        if (_0x11bb16) {
          this.shadow(_0x11bb16.x, _0x11bb16.y, 75, 6, 0.23);
        }
      }
      _0x33ee1f.restore();
    } else {
      this.shadow(229, 330, 75, 6, 0.23);
    }
    if (!_0x5cf4d1 && !_0x390a5e && !_0x28a5cc) {
      this.shadow(257, 382, 140, 7, 0.1);
      this.shadow(_0x21f29e.mouse.x - 4, _0x21f29e.mouse.y + 20, 19, 4.3, 0.2);
    }
    let _0x569647 = _0x1074d8 ? null : _0x21f29e;
    let _0x8e9c61 = _0x5b3e6c(_0x46e37e.breed, _0x327c71);
    if (_0x1074d8 && _0x5e625b) {
      const { resident: _0x47919d, visitor: _0x2a2592 } = _0x1074d8;
      _0x33ee1f.save();
      _0x33ee1f.clip(_0x5e625b);
      const _0x363ee5 = _0x47919d && _0x47919d.y > _0x2a2592.y ? [_0x2a2592, _0x47919d] : [_0x47919d, _0x2a2592];
      for (const _0x46c1b4 of _0x363ee5) {
        if (_0x46c1b4) {
          if (_0x46c1b4.stand > 0) {
            Za(_0x33ee1f, _0x46c1b4, _0x327c71);
          } else {
            _0x569647 = Xa(_0x46c1b4, _0x21f29e);
            _0x8e9c61 = _0x5b3e6c(_0x46c1b4.breed, _0x327c71);
          }
        }
      }
      _0x33ee1f.restore();
    }
    if (_0x569647) {
      _0xd38a3a(_0x33ee1f, _0x569647, _0x8e9c61);
      _0x6a944e(_0x33ee1f, _0x569647, _0x8e9c61);
    }
    const _0x57c382 = {
      ...de,
    };
    _0x57c382.tiltX = 0;
    _0x57c382.tiltY = 0;
    const _0x589e36 = _0x57c382;
    const _0x5f0b28 = (_0x1ee0b6) => {
      if (_0x46e37e.gamepadStyle === "ps5") {
        ca(_0x33ee1f, _0x1ee0b6);
      } else if (_0x46e37e.gamepadStyle === "hitbox") {
        da(_0x33ee1f, _0x1ee0b6);
      } else {
        ba(_0x33ee1f, _0x1ee0b6);
      }
    };
    const _0x5c4c4d = (_0x12589c, _0x271094) => {
      _0x33ee1f.save();
      if (_0x271094) {
        _0x33ee1f.globalAlpha = _0x271094.alpha;
        _0x33ee1f.translate(_0x271094.pivotX + _0x271094.x, _0x271094.pivotY + _0x271094.y);
        _0x33ee1f.rotate(_0x271094.rotate);
        _0x33ee1f.translate(-_0x271094.pivotX, -_0x271094.pivotY);
      }
      if (_0x12589c === "dj" && _0x3844da) {
        _0x2605e1(_0x33ee1f, _0x3844da, _0x327c71);
      } else if (_0x12589c === "game") {
        _0x5f0b28(_0x6bd3d3 ?? _0x589e36);
      } else if (_0x271094) {
        Ue(_0x33ee1f, _0x21f29e, _0x46e37e, _0x8ad369);
        Si(_0x33ee1f, _0x21f29e, _0x8ad369, _0x327c71);
      } else {
        this.keyboard(_0x21f29e, _0x46e37e, _0x8ad369, _0x2deeca);
        Si(_0x33ee1f, _0x21f29e, _0x8ad369, _0x327c71);
      }
      _0x33ee1f.restore();
    };
    if (_0x28a5cc) {
      const _0x2316c7 = new Path2D();
      _0x2316c7.rect(_0x28a5cc.leftEdge, -480, _0x28a5cc.rightEdge - _0x28a5cc.leftEdge, _0x9e5ace.height * 3);
      _0x33ee1f.save();
      _0x33ee1f.clip(_0x2316c7);
      if (_0x28a5cc.showOld) {
        _0x5c4c4d(_0x28a5cc.from, _0x28a5cc.oldProp);
      }
      if (_0x28a5cc.showNew) {
        _0x5c4c4d(_0x28a5cc.to, _0x28a5cc.newProp);
      }
      if (_0x28a5cc.debris.length > 0) {
        _0x33ee1f.save();
        for (const _0x5b72e4 of _0x28a5cc.debris) {
          _0x33ee1f.save();
          _0x33ee1f.globalAlpha = _0x5b72e4.alpha;
          _0x33ee1f.translate(_0x5b72e4.x, _0x5b72e4.y);
          _0x33ee1f.rotate(_0x5b72e4.rotate);
          if (_0x5b72e4.kind === "keycap") {
            _0x33ee1f.fillStyle = "#5f5850";
            _0x33ee1f.beginPath();
            Le(_0x33ee1f, -6, -4, 12, 10, 2.5);
            _0x33ee1f.fill();
            _0x33ee1f.fillStyle = _0x5b72e4.color;
            _0x33ee1f.strokeStyle = "#47413c";
            _0x33ee1f.lineWidth = 1.1;
            _0x33ee1f.beginPath();
            Le(_0x33ee1f, -6, -6, 12, 9, 2.5);
            _0x33ee1f.fill();
            _0x33ee1f.stroke();
          } else {
            _0x33ee1f.fillStyle = _0x5b72e4.color;
            _0x33ee1f.shadowColor = _0x5b72e4.color;
            _0x33ee1f.shadowBlur = 6;
            _0x33ee1f.beginPath();
            _0x33ee1f.arc(0, 0, 3.8, 0, Math.PI * 2);
            _0x33ee1f.fill();
          }
          _0x33ee1f.restore();
        }
        _0x33ee1f.restore();
      }
      _0x33ee1f.restore();
    } else if (_0x5cf4d1 && _0x3844da) {
      _0x2605e1(_0x33ee1f, _0x3844da, _0x327c71);
    } else if (_0x390a5e) {
      _0x5f0b28(_0x6bd3d3 ?? _0x589e36);
    } else {
      this.keyboard(_0x21f29e, _0x46e37e, _0x8ad369, _0x2deeca);
      Si(_0x33ee1f, _0x21f29e, _0x8ad369, _0x327c71);
    }
    const _0x5ba957 = (_0x42bfb3) => {
      if (_0x42bfb3.alpha <= 0.01) {
        return;
      }
      const _0x12eaa0 = _0x42bfb3.ownsPaws
        ? 1
        : _0x8e9c61.golden || _0x8e9c61.silver
          ? 1.065
          : _0x8e9c61.amshort
            ? 1.042
            : _0x8e9c61.farFur || _0x8e9c61.bluewhite
              ? 1.05
              : 1;
      _0x33ee1f.save();
      _0x33ee1f.globalAlpha *= _0x42bfb3.alpha;
      if (_0x42bfb3.accessory === "hat") {
        Ya(
          _0x33ee1f,
          _0x42bfb3.x,
          _0x42bfb3.y,
          _0x42bfb3.scale,
          _0x42bfb3.rotate,
          _0x42bfb3.timeSec,
          _0x46e37e.reducedMotion,
          undefined,
          _0x42bfb3.scaleXRatio * _0x12eaa0,
          _0x42bfb3.pomSwayX,
          _0x42bfb3.pomSwayY,
        );
      } else {
        Ia(
          _0x33ee1f,
          _0x42bfb3.x,
          _0x42bfb3.y,
          _0x42bfb3.scale,
          _0x42bfb3.rotate,
          _0x42bfb3.timeSec,
          _0x46e37e.reducedMotion,
          undefined,
          _0x42bfb3.scaleXRatio * _0x12eaa0,
        );
      }
      _0x33ee1f.restore();
    };
    if (_0x569647) {
      if (_0x43071d?.ownsPaws && !_0x28a5cc && !_0x1074d8) {
        const _0x10ae52 = _0x293dea(_0x569647, "left");
        const _0x319e8b = _0x293dea(_0x569647, "right");
        const _0x38a89a = _0x43071d.leftPaw;
        const _0x46c79b = _0x43071d.rightPaw;
        const _0x117357 = {
          x: (_0x10ae52.x + _0x38a89a.x) * 0.5 - _0x43071d.leftElbowOut,
          y: (_0x10ae52.y + _0x38a89a.y) * 0.5 + _0x43071d.elbowDropY,
        };
        const _0xed07c9 = {
          x: (_0x319e8b.x + _0x46c79b.x) * 0.5 + _0x43071d.rightElbowOut,
          y: (_0x319e8b.y + _0x46c79b.y) * 0.5 + _0x43071d.elbowDropY,
        };
        if (_0x43071d.raisedArmsInFront) {
          _0x43638a(_0x33ee1f, _0x569647, _0x8e9c61);
          _0x45dc61(_0x33ee1f, _0x569647, _0x8e9c61);
          _0x5ba957(_0x43071d);
          _0x46be30(_0x33ee1f, _0x10ae52, _0x117357, _0x38a89a, 0, _0x8e9c61, 0, false, _0x43071d.leftFold);
          _0x46be30(_0x33ee1f, _0x319e8b, _0xed07c9, _0x46c79b, 0, _0x8e9c61, 0, true, _0x43071d.rightFold);
        } else {
          _0x46be30(_0x33ee1f, _0x10ae52, _0x117357, _0x38a89a, 0, _0x8e9c61, 0, false, _0x43071d.leftFold);
          _0x46be30(_0x33ee1f, _0x319e8b, _0xed07c9, _0x46c79b, 0, _0x8e9c61, 0, true, _0x43071d.rightFold);
          _0x43638a(
            _0x33ee1f,
            _0x569647,
            _0x8e9c61,
            undefined,
            _0x8e9c61.tuxedo
              ? [
                  {
                    start: _0x10ae52,
                    control: _0x117357,
                    paw: _0x38a89a,
                    grip: 0,
                    fold: _0x43071d.leftFold,
                  },
                  {
                    start: _0x319e8b,
                    control: _0xed07c9,
                    paw: _0x46c79b,
                    grip: 0,
                    fold: _0x43071d.rightFold,
                  },
                ]
              : undefined,
          );
          _0x45dc61(_0x33ee1f, _0x569647, _0x8e9c61);
          _0x5ba957(_0x43071d);
          const _0x4d6c40 = (_0x40e8ce, _0x2426bd, _0x449305, _0x293251, _0x38814a) => {
            const _0x44cdd7 = _0x449305.x - _0x2426bd.x;
            const _0x3b4b2a = _0x449305.y - _0x2426bd.y;
            const _0x312bba = Math.hypot(_0x44cdd7, _0x3b4b2a) || 1;
            _0x33ee1f.save();
            _0x33ee1f.beginPath();
            const _0x577821 = _0x43071d.accessory === "hat" ? 18 : 13.5;
            const _0x14cceb = _0x43071d.accessory === "hat" ? 3 : 6;
            _0x33ee1f.arc(
              _0x449305.x + (_0x44cdd7 / _0x312bba) * _0x14cceb,
              _0x449305.y + (_0x3b4b2a / _0x312bba) * _0x14cceb,
              _0x577821,
              0,
              Math.PI * 2,
            );
            _0x33ee1f.clip();
            _0x46be30(_0x33ee1f, _0x40e8ce, _0x2426bd, _0x449305, 0, _0x8e9c61, 0, _0x293251, _0x38814a);
            _0x33ee1f.restore();
          };
          if (_0x43071d.frontGripLeft) {
            _0x4d6c40(_0x10ae52, _0x117357, _0x38a89a, false, _0x43071d.leftFold);
          }
          if (_0x43071d.frontGripRight) {
            _0x4d6c40(_0x319e8b, _0xed07c9, _0x46c79b, true, _0x43071d.rightFold);
          }
        }
      } else if ((_0x5cf4d1 && _0x3844da) || _0x390a5e || _0x28a5cc) {
        const _0x38de48 = _0x28a5cc
          ? 0
          : _0x5cf4d1 && _0x3844da
            ? _0x3844da.bow
            : _0x390a5e && _0x6bd3d3
              ? _0x6bd3d3.bow
              : 0;
        const _0x38b6f4 = _0x390a5e && !_0x28a5cc ? 16 : 14 + _0x38de48 * 10;
        const _0x24ac18 = _0x28a5cc ? _0x28a5cc.leftFold : _0x390a5e && _0x6bd3d3 ? _0x6bd3d3.leftFold : 0;
        const _0xa9d32d = _0x28a5cc ? _0x28a5cc.rightFold : _0x390a5e && _0x6bd3d3 ? _0x6bd3d3.rightFold : 0;
        const _0x495058 = _0x293dea(_0x569647, "left");
        const _0x596934 = _0x293dea(_0x569647, "right");
        const _0x21a07a =
          _0x24ac18 > 0
            ? {
                x: (_0x495058.x + _0x569647.left.x) / 2 - (_0x390a5e && !_0x28a5cc ? 18 : 4 + _0x24ac18 * 20),
                y: (_0x495058.y + _0x569647.left.y) / 2 + (_0x390a5e && !_0x28a5cc ? 16 : 9 + _0x24ac18 * 27),
              }
            : {
                x: (_0x495058.x + _0x569647.left.x) / 2 - _0x38b6f4,
                y: (_0x495058.y + _0x569647.left.y) / 2 + 10,
              };
        const _0x125064 =
          _0xa9d32d > 0
            ? {
                x: (_0x596934.x + _0x569647.right.x) / 2 + (_0x390a5e && !_0x28a5cc ? 18 : 4 + _0xa9d32d * 20),
                y: (_0x596934.y + _0x569647.right.y) / 2 + (_0x390a5e && !_0x28a5cc ? 16 : 9 + _0xa9d32d * 27),
              }
            : {
                x: (_0x596934.x + _0x569647.right.x) / 2 + _0x38b6f4,
                y: (_0x596934.y + _0x569647.right.y) / 2 + 10,
              };
        const _0x209374 = _0x390a5e || _0x24ac18 > 0 ? 0 : 0.35;
        const _0x283ed2 = _0x390a5e || _0xa9d32d > 0 ? 0 : 0.35;
        _0x46be30(_0x33ee1f, _0x495058, _0x21a07a, _0x569647.left, _0x209374, _0x8e9c61, 0, false, _0x24ac18);
        _0x46be30(_0x33ee1f, _0x596934, _0x125064, _0x569647.right, _0x283ed2, _0x8e9c61, 0, true, _0xa9d32d);
        if (!_0x1074d8 && !_0x28a5cc && _0x5cf4d1 && _0x3844da?.pawGlowL) {
          _0xb7f8f1(_0x33ee1f, _0x569647.left, _0x3844da.pawGlowL);
        }
        if (!_0x1074d8 && !_0x28a5cc && _0x5cf4d1 && _0x3844da?.pawGlowR) {
          _0xb7f8f1(_0x33ee1f, _0x569647.right, _0x3844da.pawGlowR);
        }
        _0x43638a(
          _0x33ee1f,
          _0x569647,
          _0x8e9c61,
          undefined,
          _0x8e9c61.tuxedo
            ? [
                {
                  start: _0x495058,
                  control: _0x21a07a,
                  paw: _0x569647.left,
                  grip: _0x209374,
                  fold: _0x24ac18,
                },
                {
                  start: _0x596934,
                  control: _0x125064,
                  paw: _0x569647.right,
                  grip: _0x283ed2,
                  fold: _0xa9d32d,
                },
              ]
            : undefined,
        );
        if (_0x38de48 > 0.05) {
          const _0x1877c3 = _0xc1eeb1(_0x569647);
          const _0x59ebbe = 231 + _0x1877c3.x;
          const _0x357b5a = 136 + _0x1877c3.y;
          const _0x3689bb = 1 + _0x38de48 * 0.04;
          _0x33ee1f.save();
          _0x33ee1f.translate(_0x59ebbe, _0x357b5a);
          _0x33ee1f.scale(_0x3689bb, _0x3689bb);
          _0x33ee1f.translate(-_0x59ebbe, -_0x357b5a);
          _0x45dc61(_0x33ee1f, _0x569647, _0x8e9c61);
          if (_0x43071d && (!_0x1074d8 || _0x43071d.stage === "fading_out")) {
            _0x5ba957(_0x43071d);
          }
          _0x33ee1f.restore();
        } else {
          _0x45dc61(_0x33ee1f, _0x569647, _0x8e9c61);
          if (_0x43071d && (!_0x1074d8 || _0x43071d.stage === "fading_out")) {
            _0x5ba957(_0x43071d);
          }
        }
      } else {
        this.drawArm(_0x569647, "left", _0x8e9c61);
        this.drawArm(_0x569647, "right", _0x8e9c61);
        _0x43638a(
          _0x33ee1f,
          _0x569647,
          _0x8e9c61,
          undefined,
          _0x8e9c61.tuxedo ? [Pi(_0x569647, "left"), Pi(_0x569647, "right")] : undefined,
        );
        _0x45dc61(_0x33ee1f, _0x569647, _0x8e9c61);
        if (_0x43071d && (!_0x1074d8 || _0x43071d.stage === "fading_out")) {
          _0x5ba957(_0x43071d);
        }
      }
    } else if (_0x1074d8 && _0x43071d && _0x43071d.stage === "fading_out" && _0x43071d.alpha > 0.01) {
      _0x5ba957(_0x43071d);
    }
    if (!_0x1074d8 && _0x5cf4d1 && _0x3844da && _0x3844da.notes.length > 0) {
      _0x62c06b(_0x33ee1f, _0x3844da.notes, !!_0x46e37e.mirrorMode);
    }
    if (!_0x1074d8 && !_0x5cf4d1 && !_0x390a5e && _0x21f29e.capsAlpha) {
      const _0x42c9da = _0xc1eeb1(_0x21f29e);
      _0x33ee1f.save();
      const _0x578036 = _0x9e5ace.anchorY - _0x9e5ace.anchorY / (_0x46e37e.scale * _0x50ede7) + 18;
      _0x33ee1f.translate(231 + _0x42c9da.x, Math.max(50 + _0x42c9da.y, _0x578036));
      _0x33ee1f.globalAlpha = _0x21f29e.capsAlpha;
      _0x33ee1f.fillStyle = "#edaf40";
      _0x33ee1f.shadowColor = "#ffc35c";
      _0x33ee1f.shadowBlur = 5;
      _0x33ee1f.beginPath();
      _0x33ee1f.moveTo(0, -13);
      _0x33ee1f.lineTo(14, 2);
      _0x33ee1f.lineTo(6, 2);
      _0x33ee1f.lineTo(6, 13);
      _0x33ee1f.lineTo(-6, 13);
      _0x33ee1f.lineTo(-6, 2);
      _0x33ee1f.lineTo(-14, 2);
      _0x33ee1f.closePath();
      _0x33ee1f.fill();
      _0x33ee1f.restore();
    }
    if (!_0x1074d8 && !_0x5cf4d1 && _0x46e37e.showKeyBubbles && !_0x21f29e.privacy && !_0x21f29e.paused) {
      this.drawBubbles(_0x21f29e, _0x8ad369, _0x46e37e);
    }
    if (!_0x1074d8 && !_0x5cf4d1 && !_0x390a5e && _0x21f29e.sleeping) {
      this.drawSleep(_0x46e37e.reducedMotion ? 0 : _0x21f29e.time, !!_0x46e37e.mirrorMode, _0x327c71);
    }
    _0x33ee1f.restore();
    if (_0x31b12c < 0.999 && !_0x327c71) {
      _0x33ee1f.save();
      _0x33ee1f.setTransform(1, 0, 0, 1, 0, 0);
      _0x33ee1f.globalCompositeOperation = "destination-in";
      _0x33ee1f.fillStyle = `rgba(0,0,0,${Math.max(0.01, Math.min(1, _0x31b12c))})`;
      _0x33ee1f.fillRect(0, 0, this.surfaceCanvas.width, this.surfaceCanvas.height);
      _0x33ee1f.restore();
    }
  }
  markFullDirty() {
    this.dirtyRect = {
      x: 0,
      y: 0,
      width: this.surfaceCanvas.width,
      height: this.surfaceCanvas.height,
    };
  }
  keyboard(_0x56d667, _0x3e8953, _0x745f0e, _0x2a7b27) {
    const _0x74b5c7 = this.ctx;
    if (
      !_0x56d667.privacy &&
      !_0x56d667.paused &&
      (_0x56d667.pressed.size ||
        Array.from(_0x56d667.flashes).some(
          ([_0x1b5a26, _0xc433b]) =>
            !_0x1b5a26.startsWith("Mouse") && !_0x1b5a26.startsWith("Wheel") && _0x745f0e - _0xc433b < 135,
        ))
    ) {
      Ue(_0x74b5c7, _0x56d667, _0x3e8953, _0x745f0e);
      return;
    }
    let _0xdb7b7d = this.keyboardLayer;
    const _0x14be71 = !!_0x3e8953.mirrorMode;
    const _0x2323d2 = _0x2eafc2(_0x3e8953.keyboardLayout, _0x56d667.layout);
    const _0x1e0501 = _0x56d667.platform ?? _0x10132b();
    const _0x3f34e5 = _0x599c66();
    const _0x1432a4 = !!_0x3e8953.showNumpad;
    if (
      !_0xdb7b7d ||
      _0xdb7b7d.dpr !== _0x2a7b27 ||
      _0xdb7b7d.scale !== _0x3e8953.scale ||
      _0xdb7b7d.layout !== _0x2323d2 ||
      _0xdb7b7d.platform !== _0x1e0501 ||
      _0xdb7b7d.lang !== _0x3f34e5 ||
      _0xdb7b7d.labels !== _0x3e8953.showKeyLabels ||
      _0xdb7b7d.numpad !== _0x1432a4 ||
      _0xdb7b7d.mirror !== _0x14be71 ||
      _0xdb7b7d.cpu !== this.cpuMode
    ) {
      const _0x247927 = _0x74b5c7.getTransform();
      const _0x2a6433 = _0x2e7599.y + _0x2e7599.height;
      const _0x14d912 = _0x1432a4 ? _0x2e7599.x + _0x43de5e - _0x503fc5 - _0x1ee48f : _0x2e7599.x;
      const _0x3167b3 = _0x1432a4 ? _0x2e7599.width + _0x503fc5 + _0x1ee48f : _0x2e7599.width;
      const _0x5e626c = _0x2acfc4(_0x14d912, _0x2a6433);
      const _0x4ba7d2 = _0x2acfc4(_0x14d912 + _0x3167b3, _0x2a6433);
      const _0x29c73f = _0x2acfc4(_0x14d912, _0x2e7599.y, _0x5ad7c4);
      const _0x4c1088 = _0x5e626c.x * _0x247927.a + _0x247927.e;
      const _0x24b579 = _0x4ba7d2.x * _0x247927.a + _0x247927.e;
      const _0x4f1ec2 = Math.floor(Math.min(_0x4c1088, _0x24b579)) - 1;
      const _0x5639b8 = Math.floor(_0x29c73f.y * _0x247927.d + _0x247927.f) - 1;
      const _0x51c966 = document.createElement("canvas");
      _0x51c966.width = Math.ceil(Math.max(_0x4c1088, _0x24b579)) - _0x4f1ec2 + 1;
      _0x51c966.height = Math.ceil(_0x4ba7d2.y * _0x247927.d + _0x247927.f) - _0x5639b8 + 1;
      const _0x5d63a3 = _0x51c966.getContext(
        "2d",
        this.cpuMode
          ? {
              willReadFrequently: true,
            }
          : undefined,
      );
      if (!_0x5d63a3) {
        Ue(_0x74b5c7, _0x56d667, _0x3e8953, _0x745f0e);
        return;
      }
      _0x5d63a3.setTransform(_0x247927.a, 0, 0, _0x247927.d, _0x247927.e - _0x4f1ec2, _0x247927.f - _0x5639b8);
      Ue(_0x5d63a3, _0x56d667, _0x3e8953, _0x745f0e);
      _0xdb7b7d = this.keyboardLayer = {
        image: _0x51c966,
        x: _0x4f1ec2,
        y: _0x5639b8,
        dpr: _0x2a7b27,
        scale: _0x3e8953.scale,
        labels: _0x3e8953.showKeyLabels,
        numpad: _0x1432a4,
        layout: _0x2323d2,
        platform: _0x1e0501,
        lang: _0x3f34e5,
        mirror: _0x14be71,
        cpu: this.cpuMode,
      };
    }
    _0x74b5c7.save();
    _0x74b5c7.resetTransform();
    _0x74b5c7.drawImage(_0xdb7b7d.image, _0xdb7b7d.x, _0xdb7b7d.y);
    _0x74b5c7.restore();
  }
  ellipse(_0x4d7c82, _0x412d66, _0x54d6ca, _0x24510f, _0x245c3c, _0x4e130f, _0x559015 = 0) {
    const _0x5b3298 = this.ctx;
    _0x5b3298.beginPath();
    _0x5b3298.ellipse(_0x4d7c82, _0x412d66, _0x54d6ca, _0x24510f, _0x559015, 0, Math.PI * 2);
    _0x5b3298.fillStyle = _0x245c3c;
    _0x5b3298.fill();
    if (_0x4e130f) {
      _0x5b3298.strokeStyle = _0x4e130f;
      _0x5b3298.lineWidth = 2;
      _0x5b3298.stroke();
    }
  }
  roundRect(_0x1add94, _0x531358, _0x1cfc84, _0x1388b5, _0x4665b8, _0x3b3c68, _0x3ea5f5) {
    const _0x15a5c8 = this.ctx;
    _0x15a5c8.beginPath();
    Le(_0x15a5c8, _0x1add94, _0x531358, _0x1cfc84, _0x1388b5, _0x4665b8);
    _0x15a5c8.fillStyle = _0x3b3c68;
    _0x15a5c8.fill();
    if (_0x3ea5f5) {
      _0x15a5c8.strokeStyle = _0x3ea5f5;
      _0x15a5c8.lineWidth = 1.5;
      _0x15a5c8.stroke();
    }
  }
  shadow(_0xb6d32a, _0x1408c9, _0x9bcda1, _0xc839ca, _0x53be85) {
    const _0x1bc3e3 = this.ctx;
    _0x1bc3e3.save();
    _0x1bc3e3.translate(_0xb6d32a, _0x1408c9);
    _0x1bc3e3.scale(_0x9bcda1, _0xc839ca);
    const _0x10502d = _0x1bc3e3.createRadialGradient(0, 0, 0, 0, 0, 1);
    _0x10502d.addColorStop(0, `rgba(25,23,27,${_0x53be85})`);
    _0x10502d.addColorStop(1, "rgba(25,23,27,0)");
    this.ellipse(0, 0, 1, 1, _0x10502d);
    _0x1bc3e3.restore();
  }
  drawArm(_0x4c19f5, _0x1d55da, _0x489d68) {
    const {
      start: _0x5670a4,
      control: _0x13bb52,
      paw: _0x1fa317,
      grip: _0x691a8a,
      fold: _0xe7d8ad,
    } = Pi(_0x4c19f5, _0x1d55da);
    _0x46be30(this.ctx, _0x5670a4, _0x13bb52, _0x1fa317, _0x691a8a, _0x489d68, 0, _0x1d55da === "right", _0xe7d8ad);
  }
  drawBubbles(_0x185f8a, _0x42c445, _0x5b1c0f) {
    const _0x24632d = this.ctx;
    const _0x3004e8 = _0x2eafc2(_0x5b1c0f.keyboardLayout, _0x185f8a.layout);
    const _0x5301a9 = _0x185f8a.platform ?? _0x10132b();
    _0x185f8a.bubbles.forEach((_0x12a55e) => {
      const _0x4c63cb = Math.max(0, (_0x42c445 - _0x12a55e.atMs) / 1000);
      const _0x1a6ac5 = Math.min(1, _0x4c63cb * 10) * Math.min(1, (_0x1ba894(_0x12a55e.code) / 1000 - _0x4c63cb) * 3);
      if (_0x1a6ac5 <= 0) {
        return;
      }
      const _0x5ebdd1 = _0x12a55e.code.startsWith("Gamepad:")
        ? _0x12a55e.code.slice(8)
        : _0x805041(_0x12a55e.code, _0x3004e8, _0x5301a9);
      _0x24632d.save();
      _0x24632d.globalAlpha = _0x1a6ac5;
      _0x24632d.font = "600 14px -apple-system, sans-serif";
      const _0x47efe9 = Math.max(28, _0x24632d.measureText(_0x5ebdd1).width + 18);
      const _0x55e8b9 = _0x12a55e.x + Math.sin(_0x12a55e.id * 2.4) * _0x4c63cb * 9;
      const _0x32decb = _0x12a55e.y - _0x4c63cb * 65;
      const { x: _0x2df595, y: _0x25918d } = on(
        _0x55e8b9,
        _0x32decb,
        _0x47efe9,
        28,
        _0x5b1c0f.scale,
        _0x5b1c0f.mirrorMode,
      );
      _0x24632d.translate(_0x2df595, _0x25918d);
      if (_0x5b1c0f.mirrorMode) {
        _0x24632d.scale(-1, 1);
      }
      this.roundRect(-_0x47efe9 / 2, 3, _0x47efe9, 25, 8, "#595459");
      this.roundRect(-_0x47efe9 / 2, 0, _0x47efe9, 25, 8, "#fffdf6", "#b0aaab");
      _0x24632d.fillStyle = "#302d32";
      _0x24632d.textAlign = "center";
      _0x24632d.textBaseline = "middle";
      _0x24632d.fillText(_0x5ebdd1, 0, 12);
      _0x24632d.restore();
    });
  }
  drawSleep(_0x3ddfb6, _0x2f74c7 = false, _0x46a3fe = false) {
    const _0x1b6522 = this.ctx;
    _0x1b6522.save();
    _0x1b6522.fillStyle = _0x46a3fe ? "#e0b56b" : "#6d9475";
    _0x1b6522.globalAlpha = 0.5 + Math.sin(_0x3ddfb6 * 1.5) * 0.2;
    for (const [_0x10a587, _0x108507, _0x13e772] of [
      ["600 15px Georgia, serif", 283, 134 + Math.sin(_0x3ddfb6) * 3],
      ["600 10px Georgia, serif", 295, 118 + Math.sin(_0x3ddfb6 + 1) * 3],
    ]) {
      _0x1b6522.save();
      _0x1b6522.translate(_0x108507, _0x13e772);
      if (_0x2f74c7) {
        _0x1b6522.scale(-1, 1);
      }
      _0x1b6522.font = _0x10a587;
      _0x1b6522.fillText("z", 0, 0);
      _0x1b6522.restore();
    }
    _0x1b6522.restore();
  }
}
function on(_0x1e3a81, _0xdd9a4d, _0x6ee677, _0x5b65b8, _0x318273, _0x260522 = false) {
  const _0x16ab8f = _0x318273 * _0x50ede7;
  const _0x28230b = 4 / _0x16ab8f;
  const _0x306ecc = _0x260522 ? _0x9e5ace.width - _0x9e5ace.anchorX : _0x9e5ace.anchorX;
  const _0x51d661 = _0x260522 ? _0x9e5ace.anchorX : _0x9e5ace.width - _0x9e5ace.anchorX;
  const _0x95f155 = _0x9e5ace.anchorX - _0x306ecc / _0x16ab8f + _0x6ee677 / 2 + _0x28230b;
  const _0x305d5a = _0x9e5ace.anchorX + _0x51d661 / _0x16ab8f - _0x6ee677 / 2 - _0x28230b;
  const _0x3febda = _0x9e5ace.anchorY - _0x9e5ace.anchorY / _0x16ab8f + _0x28230b;
  const _0xf2899c = _0x9e5ace.anchorY + (_0x9e5ace.height - _0x9e5ace.anchorY) / _0x16ab8f - _0x5b65b8 - _0x28230b;
  return {
    x: _0x95f155 <= _0x305d5a ? Math.min(_0x305d5a, Math.max(_0x95f155, _0x1e3a81)) : (_0x95f155 + _0x305d5a) / 2,
    y: _0x3febda <= _0xf2899c ? Math.min(_0xf2899c, Math.max(_0x3febda, _0xdd9a4d)) : (_0x3febda + _0xf2899c) / 2,
  };
}
const an = "/assets/r-X4pZSTD1.wav";
const bs = (Ye.duelEnd - Ye.braceEnd) / 1000;
class nn {
  constructor() {
    this.cue = null;
    this.revision = 0;
  }
  sync(_0x341b3f, _0x1eb1e0) {
    const _0xc31073 = _0x341b3f !== null && _0x1eb1e0 < _0x341b3f + bs * 1000 ? _0x341b3f : null;
    if (_0xc31073 === this.cue) {
      return;
    }
    this.cue = _0xc31073;
    const _0xacca = ++this.revision;
    if (this.source) {
      this.source.stop();
      this.source.disconnect();
      this.source = undefined;
    }
    if (_0xc31073 !== null) {
      this.play(_0xc31073, _0xacca).catch((_0x2f6722) => console.warn("对峙配音播放失败", _0x2f6722));
    }
  }
  async play(_0x3baced, _0x461701) {
    const _0x57c287 = (this.context ??= new AudioContext());
    this.recording ??= fetch(an)
      .then((_0x13fc7c) => {
        if (!_0x13fc7c.ok) {
          throw new Error("无法读取猫叫录音");
        }
        return _0x13fc7c.arrayBuffer();
      })
      .then((_0x4d5834) => _0x57c287.decodeAudioData(_0x4d5834))
      .catch((_0x5531fa) => {
        this.recording = undefined;
        throw _0x5531fa;
      });
    const [_0xb33203] = await Promise.all([
      this.recording,
      _0x57c287.state === "running" ? undefined : _0x57c287.resume(),
    ]);
    if (_0x461701 !== this.revision) {
      return;
    }
    const _0x160045 = (_0x3baced - performance.now()) / 1000;
    const _0x52b74e = Math.max(0, -_0x160045);
    const _0x37ef14 = Math.min(bs, _0xb33203.duration) - _0x52b74e;
    if (_0x37ef14 <= 0) {
      return;
    }
    const _0x3bc97d = _0x57c287.createBufferSource();
    _0x3bc97d.buffer = _0xb33203;
    _0x3bc97d.connect(_0x57c287.destination);
    _0x3bc97d.start(_0x57c287.currentTime + Math.max(0, _0x160045), _0x52b74e, _0x37ef14);
    this.source = _0x3bc97d;
  }
  dispose() {
    this.sync(null, performance.now());
    if (this.context) {
      this.context.close();
    }
  }
}
document.body.classList.toggle("preview", !_0x15f3ed);
const Os = document.querySelector("#app");
Os.style.setProperty("--stage-width", _0x9e5ace.width + "px");
const _t = _0x49a99d();
Os.innerHTML = `
  <div class="preview-heading"><span class="brand-mark">${_0x290497}</span><div><h1>${_0x4472d8}</h1><p>${_t.about.tagline}</p></div></div>
  <div class="stage-shell">
    <section class="pet-stage" aria-label="${_0x4472d8}">
      <canvas id="pet" role="img" aria-label="${_0x4472d8}"></canvas>
      <div class="preview-tag"><span></span>${_t.status.preview}</div>
      <div class="pet-controls">
        <span class="status-pill" id="status" hidden><span class="status-dot"></span><span id="status-text"></span><button id="dismiss-notice" type="button" class="icon-button" hidden>×</button></span>
      </div>
      <div class="toast" id="toast" role="status" hidden></div>
    </section>
  </div>
  <section class="preview-footer"><div class="demo-buttons"><button data-demo="typing">${_t.preview.typing}</button><button data-demo="hold">${_t.preview.hold}</button><button data-demo="mouse">${_t.preview.mouse}</button><button data-demo="petting">${_t.preview.petting}</button><button id="preview-prefs">${_t.preview.settings}</button></div><p>${_t.preview.note}</p></section>
`;
const Lt = (_0x424f2a) => document.querySelector(_0x424f2a);
const ai = Lt("#pet");
const ye = new sn(ai);
const _0x453771 = {
  ..._0x116107,
};
let W = _0x453771;
const gt = new _0x56aaea(W);
const Kt = new ra();
const ve = new Pa();
const kt = new Ca();
const De = new La();
let ni = false;
let Mi = 0;
let oe = false;
let $s = false;
const ae = new Ga();
const Xe = new _0x362e6a();
const qs = new nn();
const Ks = new ka();
let mt = null;
let ys = 0;
let Mt = null;
let ce;
let Ft;
let vs;
let xs = "";
let pe = performance.now();
let Gi = pe;
let Xi = "";
let Us = [];
let Se = null;
let mi = false;
let js = [];
const Ht = (_0x576f91) => Math.round(_0x576f91 / 3) * 3;
function Ns(_0x4137b0) {
  const _0x58cd20 = _0xc1eeb1(_0x4137b0);
  return [
    Math.round(_0x4137b0.mouse.x),
    Math.round(_0x4137b0.mouse.y),
    Ht(_0x4137b0.tail),
    Ht(_0x4137b0.tailTip),
    Ht(_0x58cd20.x),
    Ht(_0x58cd20.y),
    Ht(_0x4137b0.trunk.x),
    Ht(_0x4137b0.trunk.y),
    Math.round(_0x4137b0.headYaw * 16),
    Math.round(_0x4137b0.headPitch * 20),
    Math.round(_0x3ca729(_0x4137b0) * 45),
    Ht(_0x4137b0.earLeft),
    Ht(_0x4137b0.earRight),
    Math.round(_0x4137b0.breath),
  ];
}
let Be = false;
let Ze = false;
let Bi = "";
let Ie = true;
let zi = true;
let xe = false;
let Ci = false;
let Ne = null;
let Vs = false;
const Rt = () => (_0x15f3ed ? Ie && zi : !document.hidden);
let ws = 0;
function rn(_0x4873c6) {
  const _0x2911b7 = Lt("#toast");
  _0x2911b7.textContent = _0x4873c6;
  _0x2911b7.hidden = false;
  clearTimeout(vs);
  vs = setTimeout(() => {
    _0x2911b7.hidden = true;
  }, 4500);
}
function ze(_0x2dcc26) {
  console.error(_0x2dcc26);
  rn(typeof _0x2dcc26 == "string" ? _0x4751cb(_0x2dcc26) : _0x49a99d().toast.failed);
}
function Hi(_0x5b1a32) {
  mt = ae.frame(_0x5b1a32, W.scale);
  qs.sync(W.duelVoice ? ae.duelStart : null, _0x5b1a32);
}
function Oi(_0x4f3e23) {
  const _0x31ea78 = W.duelVoice && !W.paused && Rt();
  Ks.sync(_0x31ea78 ? kt.donningStart : null, _0x4f3e23);
}
function ri(_0x38fdcb) {
  const _0x151677 = W.workMode === "dj";
  const _0x2351d9 = _0x38fdcb.workMode === "dj";
  const _0x3dc82d = W.workMode === "game";
  const _0x2abd92 = _0x38fdcb.workMode === "game";
  if (_0x151677 !== _0x2351d9 || _0x3dc82d !== _0x2abd92) {
    gt.resetInput();
    if (!_0x2351d9) {
      Kt.reset();
    }
    if (!_0x2abd92) {
      ve.reset();
    }
    Xi = "";
  } else if (W.gamepadStyle !== _0x38fdcb.gamepadStyle) {
    ve.reset();
  }
  const _0x36f0fe = W.christmasTestMode;
  Xe.configure(W, _0x38fdcb);
  if (_0x38fdcb.clickThrough) {
    ci();
  }
  W = {
    ..._0x38fdcb,
  };
  gt.configure(W);
  _0x5bb6cf(_0x16e889(W.language, W.systemLanguage));
  const _0x44bedc = performance.now();
  const _0x418d26 = ae.playing;
  De.select(W.workMode, _0x44bedc, !W.reducedMotion && Rt() && !W.paused);
  ae.select(W.breed, _0x44bedc, W.handoverAnimation && Rt() && !W.paused);
  Hi(_0x44bedc);
  if (!_0x418d26 && mt !== null) {
    kt.onHandoverStart(_0x44bedc);
  }
  if (ni && _0x36f0fe !== W.christmasTestMode) {
    kt.checkClock(new Date(), oe && W.christmasTestMode, _0x44bedc, mt !== null);
  }
  Oi(_0x44bedc);
  Ki();
  ce?.setSettings(_0x38fdcb);
  document.body.classList.toggle("is-private", W.privacyMode);
  document.body.classList.toggle("is-paused", W.paused);
  document.documentElement.style.background =
    !xe && W.streamBackground === "green" ? _0x52d28d.green : _0x52d28d.transparent;
  qi();
  We();
  _e();
  Xt();
}
let Js = [];
let Yt = 1;
function ln(_0x33876f, _0x1bd230, _0x30a063) {
  for (const _0x39193c of _0x30a063) {
    if (_0x39193c.kind === "ellipse") {
      const _0x9d54d = _0x39193c.x + _0x39193c.width / 2;
      const _0x53eb68 = _0x39193c.y + _0x39193c.height / 2;
      const _0x281eae = _0x39193c.width / 2;
      const _0x2f2299 = _0x39193c.height / 2;
      if (_0x281eae > 0 && _0x2f2299 > 0) {
        const _0x11cc4a = (_0x33876f - _0x9d54d) / _0x281eae;
        const _0x24bb8b = (_0x1bd230 - _0x53eb68) / _0x2f2299;
        if (_0x11cc4a * _0x11cc4a + _0x24bb8b * _0x24bb8b <= 1) {
          return true;
        }
      }
    } else if (
      _0x33876f >= _0x39193c.x &&
      _0x33876f <= _0x39193c.x + _0x39193c.width &&
      _0x1bd230 >= _0x39193c.y &&
      _0x1bd230 <= _0x39193c.y + _0x39193c.height
    ) {
      return true;
    }
  }
  return false;
}
function $i() {
  if (!W.hoverFade) {
    return 1;
  }
  const _0x5ea104 = Mt?.cursor;
  if (!_0x5ea104 || !ln(_0x5ea104.x, _0x5ea104.y, Js)) {
    return 1;
  } else {
    return Math.min(0.9, Math.max(0.01, (W.hoverOpacity ?? 35) / 100));
  }
}
function qi() {
  if (Math.abs(Yt - $i()) > 0.005) {
    Xt();
  }
}
function Ki() {
  const _0x590739 = _0x5c4549(W, W.breed);
  const _0x313353 = _0x49a99d();
  const _0x24c297 = {
    breed: _0x590739,
  };
  const _0x676604 = {
    breed: _0x590739,
  };
  ai.setAttribute(
    "aria-label",
    mt ? _0x317bb2(_0x313353.status.switching, _0x24c297) : _0x317bb2(_0x313353.status.petHere, _0x676604),
  );
}
async function hn(_0x2dd6b4) {
  const _0x13ae03 = ++ws;
  try {
    const _0x9b5a00 = await _0x5c09e6.updateSettings(_0x2dd6b4);
    if (_0x13ae03 === ws) {
      ri(_0x9b5a00);
    }
  } catch (_0x5b9071) {
    ze(_0x5b9071);
    ri(W);
  }
}
let Ce = false;
let Ge = false;
const be = Lt("#dismiss-notice");
be.addEventListener("click", () => {
  Ce = true;
  Ge = false;
  We();
});
function We() {
  const _0x5a16b2 = Mt?.permissions;
  const _0x3eda4e = _0x49a99d().status;
  let _0x7f7a71 = _0x3eda4e.preview;
  if (_0x15f3ed) {
    _0x7f7a71 = "";
    if (Ge && !Ce) {
      _0x7f7a71 = _0x3eda4e.connectFailed;
    } else if (W.workMode === "dj") {
      if (!Ce && Kt.audioStatus() === "permission_required") {
        _0x7f7a71 = _0x3eda4e.djAudioPermission;
      } else if (!Ce && Kt.audioStatus() === "unsupported") {
        _0x7f7a71 = _0x3eda4e.djAudioUnsupported;
      }
    } else if (!Ce && _0x5a16b2 && !_0x5a16b2.listenerRunning) {
      let _0x47f6fb = _0x3eda4e.guideSettings;
      if (_0x5a16b2.supported) {
        if (_0x5a16b2.inputMonitoring) {
          _0x47f6fb = _0x3eda4e.guideReopen;
        }
      } else {
        _0x47f6fb = _0x3eda4e.guideUnsupported;
      }
      _0x7f7a71 = `${_0x3eda4e.disconnected}
${_0x47f6fb}`;
    }
  } else if (W.privacyMode) {
    _0x7f7a71 = Mt?.typingActive ? _0x3eda4e.privacyTyping : _0x3eda4e.privacyIdle;
  } else if (W.paused) {
    _0x7f7a71 = _0x3eda4e.paused;
  }
  be.hidden = !_0x15f3ed || !_0x7f7a71;
  be.setAttribute("aria-label", _0x3eda4e.dismissNotice);
  be.title = _0x3eda4e.dismissNotice;
  if (_0x7f7a71 !== xs) {
    xs = _0x7f7a71;
    Lt("#status-text").textContent = _0x7f7a71;
    Lt("#status").hidden = !_0x7f7a71;
    _e();
  }
  Lt("#status").classList.toggle("needs-permission", _0x15f3ed && !!_0x7f7a71);
  Lt("#status").classList.toggle("private-status", !_0x15f3ed && W.privacyMode);
}
async function _e() {
  const _0x31164a = [];
  const _0x3baca1 = Lt(".pet-stage").getBoundingClientRect();
  if (!be.hidden) {
    const _0x21fb81 = be.getBoundingClientRect();
    if (_0x21fb81.width >= 1 && _0x21fb81.height >= 1) {
      _0x31164a.push({
        kind: "control",
        x: _0x21fb81.left - _0x3baca1.left,
        y: _0x21fb81.top - _0x3baca1.top,
        width: _0x21fb81.width,
        height: _0x21fb81.height,
      });
    }
  }
  Us = _0x31164a;
  await Zs();
}
async function Zs(_0x4cb5a2 = Ns(gt.pose)) {
  js = _0x4cb5a2;
  const [_0x2f3b3a, _0x53fd7e, _0x333c72, _0x1965b4, _0x188fb9, _0x47968e, _0x1b9bf9, _0x428396] = _0x4cb5a2;
  const _0x5ce6db = _0x4376af(gt.pose);
  const _0x192e31 = mt ? tn(mt, gt.pose) : undefined;
  const _0x275a70 = {
    x: _0x2f3b3a,
    y: _0x53fd7e,
  };
  const _0x6c85f0 = {
    x: _0x188fb9,
    y: _0x47968e,
  };
  const _0x28c6c5 = {
    x: _0x1b9bf9,
    y: _0x428396,
  };
  Se = [
    ..._0xec7136(
      W.scale,
      _0x275a70,
      _0x333c72,
      _0x1965b4,
      _0x6c85f0,
      _0x28c6c5,
      _0x5ce6db,
      _0x192e31,
      W.mirrorMode,
      W.workMode,
    ),
    ...Us,
  ];
  Js = Se;
  qi();
  if (!mi) {
    mi = true;
    try {
      while (Se) {
        const _0x2c4864 = Se;
        Se = null;
        const _0x1ee529 = JSON.stringify(_0x2c4864);
        if (_0x1ee529 !== Xi) {
          await _0x5c09e6.hitRegions(_0x2c4864);
          Xi = _0x1ee529;
        }
      }
    } catch (_0x33018a) {
      ze(_0x33018a);
    } finally {
      mi = false;
    }
  }
}
function Qs() {
  if (!Ft) {
    Ft = document.createElement("div");
    Ft.className = "preview-settings";
    document.body.append(Ft);
    ce = _0x14a0ee(Ft, () => {
      Ft?.remove();
      Ft = undefined;
      ce = undefined;
    });
    ce.setSettings(W);
    if (Mt) {
      ce.setStatus(Mt);
    }
    Ft.querySelector("#close-settings")?.focus();
  }
}
function Ss(_0x20cd74) {
  const _0xa911c0 = Mt;
  const _0x5446d2 = Rt();
  Ge &&= false;
  Mt = _0x20cd74;
  if (W.workMode === "desk") {
    Xe.receive(_0x20cd74, W, _0x15f3ed ? Ie : _0x5446d2);
    if (_0x5446d2) {
      gt.receive(_0x20cd74);
    }
  } else if (W.workMode === "game" && oe && !$s && !W.paused) {
    ve.receive(Sa(_0x20cd74.keys), Date.now(), W.showKeyBubbles, W.gamepadStyle);
    Xt();
  }
  qi();
  We();
  ce?.setStatus(_0x20cd74);
  if (
    W.workMode === "desk" &&
    (!_0xa911c0 ||
      _0x20cd74.cursor.x !== _0xa911c0.cursor.x ||
      _0x20cd74.cursor.y !== _0xa911c0.cursor.y ||
      _0x20cd74.pulses[_0x20cd74.pulses.length - 1]?.id !== _0xa911c0.pulses[_0xa911c0.pulses.length - 1]?.id ||
      _0x20cd74.typingActive !== _0xa911c0.typingActive ||
      _0x20cd74.keys.length !== _0xa911c0.keys.length ||
      _0x20cd74.buttons.length !== _0xa911c0.buttons.length ||
      _0x20cd74.inputLayout !== _0xa911c0.inputLayout ||
      _0x20cd74.capsLock !== _0xa911c0.capsLock ||
      _0x20cd74.paused !== _0xa911c0.paused ||
      _0x20cd74.privacy !== _0xa911c0.privacy ||
      _0x20cd74.systemPrivacy !== _0xa911c0.systemPrivacy)
  ) {
    Xt();
  }
}
async function to() {
  const _0xfc4afc = () =>
    Math.abs(window.innerWidth - _0x9e5ace.width) <= 3 && Math.abs(window.innerHeight - _0x9e5ace.height) <= 3;
  if (_0xfc4afc()) {
    Ze = false;
    return;
  }
  for (let _0x583866 = 0; _0x583866 < 2 && !_0xfc4afc(); _0x583866++) {
    try {
      Bi = await _0x5c09e6.resetWindowBounds(
        Math.round(_0x9e5ace.width * devicePixelRatio),
        Math.round(_0x9e5ace.height * devicePixelRatio),
      );
      await new Promise((_0x1f40d5) => setTimeout(_0x1f40d5, 300));
    } catch (_0x4aa864) {
      console.warn("窗口尺寸校准失败", _0x4aa864);
    }
  }
  if (_0xfc4afc()) {
    Ze = false;
  } else {
    Ze = true;
    console.warn("视口与场景不一致", window.innerWidth, window.innerHeight, window.devicePixelRatio);
  }
}
function dn() {
  const _0x26d29d = ye.drawTargetContext();
  _0x26d29d.save();
  _0x26d29d.setTransform(1, 0, 0, 1, 0, 0);
  _0x26d29d.fillStyle = "#b3261e";
  _0x26d29d.font = `600 ${Math.round(devicePixelRatio * 13)}px sans-serif`;
  const _0x5727aa = `视口 ${window.innerWidth}×${window.innerHeight} @${devicePixelRatio.toFixed(2)}x${Bi ? ` · ${Bi}` : ""}`;
  _0x26d29d.fillText(_0x5727aa, devicePixelRatio * 8, devicePixelRatio * 18);
  _0x26d29d.restore();
  ye.markFullDirty();
}
let Ti = 0;
function fn(_0x2a8fd1) {
  const _0x21612c = (_0x2a8fd1 - Gi) / 1000;
  const _0x4a5914 = gt.update(_0x21612c, Date.now());
  const _0x3f83f3 = W.workMode === "dj";
  const _0x14e9f1 = W.workMode === "game";
  const _0x3a9dee = Date.now();
  if (ni && (Mi === 0 || _0x2a8fd1 - Mi >= 1000)) {
    Mi = _0x2a8fd1;
    kt.checkClock(new Date(_0x3a9dee), oe && W.christmasTestMode, _0x2a8fd1, mt !== null);
  }
  const _0x447a54 = De.frame(_0x2a8fd1, W.scale);
  const _0x4d181a =
    _0x3f83f3 || (_0x447a54 && (_0x447a54.from === "dj" || _0x447a54.to === "dj"))
      ? Kt.applyToPose(_0x4a5914, _0x21612c, W.paused || kt.isDonning(), W.reducedMotion)
      : null;
  const _0x94822b =
    _0x14e9f1 || (_0x447a54 && (_0x447a54.from === "game" || _0x447a54.to === "game"))
      ? ve.applyToPose(
          _0x4a5914,
          _0x21612c,
          _0x3a9dee,
          W.paused || kt.isDonning(),
          W.reducedMotion,
          W.showKeyBubbles,
          W.gamepadStyle,
        )
      : null;
  if (_0x447a54) {
    De.applyToPose(_0x4a5914, _0x447a54);
  }
  const _0x540061 = mt !== null;
  Hi(_0x2a8fd1);
  if (_0x540061 || mt) {
    _0x4a5914.bubbles.length = 0;
  }
  if (_0x540061 && !mt) {
    Ki();
    kt.onHandoverEnd(new Date(_0x3a9dee), oe && W.christmasTestMode, _0x2a8fd1);
  }
  const _0x1796d5 = kt.sample(_0x4a5914, _0x2a8fd1, W.reducedMotion);
  Oi(_0x2a8fd1);
  if (_0x1796d5?.ownsPaws) {
    _0x4a5914.bubbles.length = 0;
  }
  const _0x3ba45a = $i();
  if (Math.abs(Yt - _0x3ba45a) > 0.005) {
    const _0x38fa2f = W.reducedMotion ? 1 : Math.min(1, Math.max(0.05, _0x21612c * 12));
    Yt += (_0x3ba45a - Yt) * _0x38fa2f;
    if (Math.abs(Yt - _0x3ba45a) <= 0.005) {
      Yt = _0x3ba45a;
    }
  } else {
    Yt = _0x3ba45a;
  }
  ye.draw(_0x4a5914, W, _0x3a9dee, mt, _0x4d181a, _0x447a54, _0x94822b, _0x1796d5, Yt);
  Gi = _0x2a8fd1;
  pe = _0x2a8fd1;
  if (_0x15f3ed && (Ti === 0 || _0x2a8fd1 - Ti >= 5000)) {
    Ti = _0x2a8fd1;
    _0x5c09e6.rendererHeartbeat().catch(() => {});
  }
  if (Ze) {
    dn();
  }
  if (xe) {
    un();
  }
  const _0x52f555 = Ns(_0x4a5914);
  if (mt ? _0x2a8fd1 - ys >= 33 : _0x540061 || _0x52f555.some((_0xfd5d41, _0x44be6f) => _0xfd5d41 !== js[_0x44be6f])) {
    ys = _0x2a8fd1;
    Zs(_0x52f555);
  }
}
function un() {
  const _0xac56a0 = ye.readPixels();
  if (_0xac56a0) {
    Ne = _0xac56a0;
    if (!Ci) {
      Ci = true;
      (async () => {
        try {
          while (Ne && !Be && Rt()) {
            const _0x58c609 = Ne;
            Ne = null;
            await _0x5c09e6.presentWin7Frame(
              _0x58c609.data,
              _0x58c609.canvasWidth,
              _0x58c609.canvasHeight,
              _0x58c609.x,
              _0x58c609.y,
              _0x58c609.width,
              _0x58c609.height,
            );
          }
        } catch (_0x13bcf2) {
          console.warn("原生表面刷新失败", _0x13bcf2);
        } finally {
          Ci = false;
        }
      })();
    }
  }
}
const li = 1000 / 60;
let Ps = 0;
let Qt;
let hi;
let ie;
if (_0x15f3ed && typeof Worker !== "undefined") {
  try {
    ie = new Worker(new URL("/assets/frame-clock.worker-CY0b4jYD.js", import.meta.url), {
      type: "module",
    });
    ie.onmessage = () => Ae(performance.now());
  } catch {
    ie = undefined;
  }
}
function Ui() {
  if (Qt !== undefined) {
    cancelAnimationFrame(Qt);
  }
  window.clearTimeout(hi);
  ie?.postMessage(-1);
  Qt = hi = undefined;
}
function eo(_0x9867e1, _0x4f4333) {
  window.clearTimeout(hi);
  if (ie) {
    ie.postMessage(_0x9867e1);
    if (_0x4f4333 && !xe && Qt === undefined) {
      Qt = requestAnimationFrame(Ae);
    }
    return;
  }
  if (_0x4f4333 && !xe && Qt === undefined) {
    Qt = requestAnimationFrame(Ae);
  }
  hi = window.setTimeout(() => Ae(performance.now()), _0x9867e1);
}
function io(_0x5280fb) {
  eo(_0x5280fb, true);
}
function Xt() {
  if (!Vs || Be || !Rt()) {
    return;
  }
  const _0x464f8f = performance.now() - pe;
  if (_0x464f8f >= li - 1) {
    Ae(performance.now());
    return;
  }
  io(Math.max(4, Math.ceil(li - _0x464f8f)));
}
function Ae(_0x53c2c0) {
  Ui();
  if (!Be && !!Rt()) {
    if (_0x53c2c0 - pe >= li - 1) {
      try {
        fn(_0x53c2c0);
        Ps = 0;
      } catch (_0x1d672d) {
        if (++Ps === 1) {
          console.error("绘制失败", _0x1d672d);
          _0x5c09e6.diagNote(`render ${_0x1d672d?.message ?? _0x1d672d}`).catch(() => {});
        }
        pe = _0x53c2c0;
      }
    }
    if (
      ((gt.pose.active ||
        gt.pose.smoothFrame ||
        (W.workMode === "dj" && Kt.isPlaying()) ||
        (W.workMode === "game" && ve.isActive())) &&
        !W.paused) ||
      ae.playing ||
      De.playing ||
      kt.isAnimating() ||
      Math.abs(Yt - $i()) > 0.005 ||
      gt.pose.bubbles.length
    ) {
      const _0x1f06d7 = performance.now() - pe;
      io(Math.max(4, Math.ceil(li - _0x1f06d7)));
    } else {
      eo(33, false);
    }
  }
}
function so() {
  Ui();
  ci();
  gt.resetInput();
  Gi = performance.now();
  if (Rt()) {
    Xt();
  } else {
    if (Mt && (!_0x15f3ed || !Ie)) {
      Xe.receive(Mt, W, false);
    }
    De.finish();
    cn();
  }
}
Lt(".pet-stage").addEventListener("contextmenu", (_0xc853d6) => {
  _0xc853d6.preventDefault();
  if (_0x15f3ed) {
    _0x5c09e6.showPetMenu().catch(ze);
  }
});
let ci = () => {};
if (_0x15f3ed && !navigator.platform.startsWith("Mac")) {
  let t = null;
  ai.addEventListener("pointerdown", (_0x34a6c9) => {
    if (_0x34a6c9.button === 0 && !_0x34a6c9.ctrlKey) {
      t = {
        x: _0x34a6c9.clientX,
        y: _0x34a6c9.clientY,
      };
    }
  });
  ai.addEventListener("pointermove", (_0x38181a) => {
    if (t && Math.hypot(_0x38181a.clientX - t.x, _0x38181a.clientY - t.y) > 5) {
      t = null;
      _0x5c09e6.drag().catch(ze);
    }
  });
  window.addEventListener("pointerup", () => {
    t = null;
  });
  ci = () => {
    t = null;
  };
}
window.addEventListener("blur", () => {
  ci();
  gt.resetInput();
});
function cn() {
  if (!ae.playing) {
    return;
  }
  const _0xe68168 = performance.now();
  ae.select(W.breed, _0xe68168, false);
  Hi(_0xe68168);
  Ki();
  _e();
}
document.addEventListener("visibilitychange", () => {
  if (!_0x15f3ed) {
    so();
  }
});
function ji() {
  ye.resize();
  _e().catch(() => {});
  to().catch(() => {});
  Xt();
}
window.addEventListener("resize", ji);
let Te = null;
function oo() {
  Te?.();
  Te = null;
  if (typeof window.matchMedia != "function") {
    return;
  }
  const _0x252108 = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
  const _0x437e94 = () => {
    oo();
    ji();
  };
  if (typeof _0x252108.addEventListener == "function") {
    _0x252108.addEventListener("change", _0x437e94);
    Te = () => _0x252108.removeEventListener("change", _0x437e94);
  } else if (typeof _0x252108.addListener == "function") {
    _0x252108.addListener(_0x437e94);
    Te = () => _0x252108.removeListener(_0x437e94);
  }
}
oo();
let ao = null;
let no = null;
let ro = null;
if (_0x15f3ed) {
  _0x521cc7(async () => {
    const { listen: _0x32d82b } = await import("./c-DwdWpPjb.js").then((_0x7db367) => _0x7db367.n);
    const _0x31506d = {
      listen: _0x32d82b,
    };
    return _0x31506d;
  }, [])
    .then(({ listen: _0x5afdf3 }) =>
      Promise.all([
        _0x5afdf3("pet-dpi-changed", () => ji()),
        _0x5afdf3("dj-audio", (_0x5d7cd0) => {
          const _0x37b29d = Kt.audioStatus();
          Kt.receiveAudio(_0x5d7cd0.payload);
          if (Kt.audioStatus() !== _0x37b29d) {
            We();
          }
          if (W.workMode === "dj") {
            Xt();
          }
        }),
        _0x5afdf3("gamepad-frame", (_0x507ea8) => {
          $s = _0x507ea8.payload.connected;
          if (_0x507ea8.payload.connected || !oe) {
            ve.receive(_0x507ea8.payload, Date.now(), W.showKeyBubbles, W.gamepadStyle);
          }
          if (W.workMode === "game") {
            Xt();
          }
        }),
      ]),
    )
    .then(([_0x11bf8f, _0x29bf1c, _0x50168f]) => {
      if (Be) {
        _0x11bf8f();
        _0x29bf1c();
        _0x50168f();
      } else {
        ao = _0x11bf8f;
        no = _0x29bf1c;
        ro = _0x50168f;
      }
    })
    .catch(() => {});
}
for (const t of document.querySelectorAll("[data-demo]")) {
  t.addEventListener("click", () => {
    _0x5c09e6.demo(t.dataset.demo);
    t.classList.add("playing");
    setTimeout(() => t.classList.remove("playing"), 1400);
  });
}
if (!_0x15f3ed) {
  Lt("#preview-prefs").addEventListener("click", Qs);
}
async function gn() {
  try {
    let _0xb7ebe5 = false;
    let _0x2e18ea = false;
    let _0x29cd7b = false;
    const _0x243903 = await _0x5c09e6.start(
      Ss,
      (_0x64f7ef) => {
        _0xb7ebe5 = true;
        ri(_0x64f7ef);
      },
      (_0x1797bb) => {
        const _0x43ee4e = Rt();
        if (_0x1797bb === "hide" || _0x1797bb === "show") {
          _0x2e18ea = true;
          Ie = _0x1797bb === "show";
        }
        if (_0x1797bb === "exposed" || _0x1797bb === "occluded") {
          _0x29cd7b = true;
          zi = _0x1797bb === "exposed";
        }
        if (_0x43ee4e !== Rt()) {
          so();
        } else if (_0x1797bb === "hide" && Mt) {
          Xe.receive(Mt, W, false);
        }
      },
    );
    xe = !!_0x243903.win7Layered;
    oe = !!_0x243903.devGamepadSim;
    if (_0x243903.platform) {
      gt.setPlatform(_0x243903.platform);
    }
    ye.setCpuSurface(xe);
    if (!_0x2e18ea) {
      Ie = !_0x243903.hidden;
    }
    if (!_0x29cd7b) {
      zi = _0x243903.exposed ?? true;
    }
    if (!_0xb7ebe5) {
      ri(_0x243903.settings);
    }
    if (!ni) {
      ni = true;
      const _0x4809aa = performance.now();
      const _0x2fa237 = kt.onColdStart(W.christmasAccessory, new Date(), oe && W.christmasTestMode, _0x4809aa);
      Oi(_0x4809aa);
      if (_0x2fa237.rotatedTo && _0x2fa237.rotatedTo !== W.christmasAccessory) {
        W = {
          ...W,
          christmasAccessory: _0x2fa237.rotatedTo,
        };
        _0x5c09e6
          .updateSettings({
            christmasAccessory: _0x2fa237.rotatedTo,
          })
          .catch(() => {});
      }
    }
    Ss(_0x243903.input);
    _e().catch(() => {});
    to().catch(() => {});
    if (_0x1067c6 && "locks" in navigator && navigator.locks?.request) {
      try {
        navigator.locks.request("clack-clack-keepalive", () => new Promise(() => {})).catch(() => {});
      } catch {}
    }
    const _0x55e4f6 = new URLSearchParams(location.search).get("demo");
    if (!_0x15f3ed && _0x55e4f6) {
      setTimeout(() => _0x5c09e6.demo(_0x55e4f6), 600);
    }
    if (!_0x15f3ed) {
      Object.assign(window, {
        __mosslingDebug: {
          demo: (_0x163456) => _0x5c09e6.demo(_0x163456),
          openSettings: Qs,
          setSettings: (_0x3e488b) => hn(_0x3e488b),
          snapshot: () => ({
            settings: W,
            input: Mt,
            pose: {
              ...gt.pose,
              pressed: [...gt.pose.pressed],
              buttons: [...gt.pose.buttons],
              flashes: [...gt.pose.flashes],
            },
          }),
        },
      });
    }
  } catch (_0x1aa158) {
    ze(_0x1aa158);
    if (!Mt) {
      Ge = true;
      We();
    }
  }
  Vs = true;
  Xt();
}
window.addEventListener("beforeunload", () => {
  Be = true;
  Te?.();
  ao?.();
  no?.();
  ro?.();
  Ui();
  ie?.terminate();
  Xe.dispose();
  qs.dispose();
  Ks.dispose();
  _0x5c09e6.dispose();
});
gn();
