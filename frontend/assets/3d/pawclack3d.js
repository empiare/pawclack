// PawClack 3D renderer.
//
// Runs as a module script before the original frontend bundle, hooks the
// Tauri `present_win7_frame` IPC command and replaces the 2D canvas frames
// with a real-time three.js scene (all 15 cat breeds are procedural 3D
// models built from the original palette). The original 2D frontend keeps
// running underneath for settings, sounds, hit regions and menus; only the
// pixel frames sent to the native layered surface are replaced.
//
// The scene reacts to the same `pet-input` / `pet-settings` / `pet-action`
// events as the 2D renderer. When the mouse hovers over the cat the pet can
// be rotated left/right, and when it is not hovered the whole diorama turns
// to face the centre axis of the screen (using the window/monitor geometry
// reported by the Rust `get_display_pose` command).

import * as THREE from "./three.module.js";

const TAU = Math.PI * 2;
const LOGICAL_W = 564;
const LOGICAL_H = 480;

// Logical anchor of the pet inside the 564x480 window (matches the 2D pose).
const ANCHOR_X = 230;
const ANCHOR_Y = 397;

// Hover ellipse around the cat (logical window coordinates).
const HOVER_CX = 232;
const HOVER_CY = 258;
const HOVER_RX = 118;
const HOVER_RY = 138;

const BASE_YAW_MAX = 24 * (Math.PI / 180);
const HOVER_YAW_MAX = 52 * (Math.PI / 180);
const HOVER_PITCH_MAX = 9 * (Math.PI / 180);

const DEFAULT_NOSE = "#eba0a6";
const DEFAULT_WHISKER = "#b9b3ae";

const BREEDS = {
  black: {
    fur: "#19171b", edge: "#333036", iris: "#e5f672", whisker: "#b4aead",
    innerEar: "#3a3540", nose: "#3a3540", muzzle: "#25222a", muzzleEdge: "#68636f",
  },
  huangzongzi: {
    fur: "#d79754", edge: "#8c603d", iris: "#b7be73", whisker: "#fff5df",
    innerEar: "#e9ac83", nose: DEFAULT_NOSE, muzzle: "#fff4df", muzzleEdge: "#8c603d",
    pattern: "tabby",
  },
  siamese: {
    fur: "#eee2cf", edge: "#6c594a", iris: "#69d1ff", whisker: "#675044",
    innerEar: "#6a5143", nose: "#3d2c22", muzzle: "#523d30", muzzleEdge: "#8c7260",
    point: "#3d2c22", pattern: "point",
  },
  wangcai: {
    fur: "#faf8f4", edge: "#9e9890", iris: "#78c8ff", irisRight: "#f0b84a",
    whisker: "#9e9890", innerEar: "#f2c5c8", nose: "#e89aa2",
    muzzle: "#ffffff", muzzleEdge: "#9e9890",
  },
  tuxedo: {
    fur: "#19171b", edge: "#333036", iris: "#a8c973", whisker: "#c4c0ba",
    innerEar: "#383640", nose: "#eb98a2", muzzle: "#f8f6f0", muzzleEdge: "#88848c",
    pattern: "tuxedo",
  },
  ragdoll: {
    fur: "#faf8f4", edge: "#77685a", iris: "#4fa6f2", whisker: "#94897e",
    innerEar: "#ebd0cc", nose: "#eba2aa", muzzle: "#faf8f4", muzzleEdge: "#9e9185",
  },
  bengal: {
    fur: "#c5965e", edge: "#543620", iris: "#76a477", whisker: "#f5e6cc",
    innerEar: "#deb3a2", nose: "#c96b5e", muzzle: "#c5965e", muzzleEdge: "#543620",
    pattern: "spots",
  },
  lihua: {
    fur: "#989080", edge: "#565247", iris: "#b4c17d", whisker: "#dedbd0",
    innerEar: "#b49896", nose: "#986853", muzzle: "#989080", muzzleEdge: "#565247",
    pattern: "tabby",
  },
  calico: {
    fur: "#faf7f2", edge: "#968d84", iris: "#e8b243", whisker: "#8f867e",
    innerEar: "#f0c4c8", nose: "#eba0a6", muzzle: "#faf7f2", muzzleEdge: "#9f968d",
    pattern: "calico",
  },
  blue: {
    fur: "#545e6e", edge: "#323945", iris: "#ea952c", whisker: "#c5cdd8",
    innerEar: "#787784", nose: "#363d49", muzzle: "#626d7e", muzzleEdge: "#323945",
  },
  bluewhite: {
    fur: "#faf8f5", edge: "#858b94", iris: "#e59a2e", whisker: "#959ba5",
    innerEar: "#979aa3", nose: "#eba0a6", muzzle: "#faf8f5", muzzleEdge: "#858b94",
    pattern: "bluepatch",
  },
  golden: {
    fur: "#e9ab5f", edge: "#82532f", iris: "#85c7a0", whisker: "#92603f",
    innerEar: "#deb3a2", nose: "#df826c", muzzle: "#fff1d3", muzzleEdge: "#82532f",
    pattern: "shaded",
  },
  silver: {
    fur: "#dadddf", edge: "#535965", iris: "#79c4ab", whisker: "#555c69",
    innerEar: "#deb3a2", nose: "#e39394", muzzle: "#f9fcff", muzzleEdge: "#535965",
    pattern: "shaded",
  },
  amshort: {
    fur: "#dce1e7", edge: "#656c78", iris: "#b8c864", whisker: "#555c69",
    innerEar: "#e3b8bc", nose: "#de9696", muzzle: "#f6f8fa", muzzleEdge: "#656c78",
    pattern: "tabby",
  },
  lioncat: {
    fur: "#ffffff", edge: "#9aa3b0", iris: "#86c9f5", irisRight: "#e5c878",
    whisker: "#919aa6", innerEar: "#f5c4cc", nose: "#f2a6b2",
    muzzle: "#ffffff", muzzleEdge: "#b2bac6",
  },
};

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function mixHex(a, b, t) {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  return `#${ca.lerp(cb, t).getHexString()}`;
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

function labelForCode(code) {
  if (!code) return "";
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  if (code.startsWith("Numpad")) return "Num " + code.slice(6);
  const table = {
    Space: "Space", Enter: "Enter", Backspace: "Backspace", Tab: "Tab",
    Escape: "Esc", CapsLock: "Caps", ShiftLeft: "Shift", ShiftRight: "Shift",
    ControlLeft: "Ctrl", ControlRight: "Ctrl", AltLeft: "Alt", AltRight: "Alt",
    MetaLeft: "Win", MetaRight: "Win", ArrowUp: "↑", ArrowDown: "↓",
    ArrowLeft: "←", ArrowRight: "→", Semicolon: ";", Quote: "'",
    Comma: ",", Period: ".", Slash: "/", Backslash: "\\",
    BracketLeft: "[", BracketRight: "]", Minus: "-", Equal: "=",
    Backquote: "`", Delete: "Del", Insert: "Ins", Home: "Home", End: "End",
    PageUp: "PgUp", PageDown: "PgDn", MouseLeft: "左键", MouseRight: "右键",
    MouseMiddle: "中键", MouseBack: "后退", MouseForward: "前进",
    WheelUp: "滚轮", WheelDown: "滚轮", WheelLeft: "滚轮", WheelRight: "滚轮",
  };
  return table[code] || code.replace(/Left|Right/g, "");
}

const LEFT_CODES = new Set([
  "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyA", "KeyS", "KeyD", "KeyF",
  "KeyG", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "Digit1", "Digit2",
  "Digit3", "Digit4", "Digit5", "Backquote", "Tab", "CapsLock", "ShiftLeft",
  "ControlLeft", "AltLeft", "MetaLeft", "Escape", "F1", "F2", "F3", "F4",
  "Space",
]);

function isLeftCode(code) {
  if (LEFT_CODES.has(code)) return true;
  if (code.startsWith("Mouse") || code.startsWith("Wheel")) return true;
  return false;
}

// ---------------------------------------------------------------------------
// Procedural fur textures (per breed pattern)
// ---------------------------------------------------------------------------

function makeFurTexture(breedKey, p) {
  const pattern = p.pattern;
  if (!pattern || pattern === "tuxedo" || pattern === "point") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = p.fur;
  ctx.fillRect(0, 0, size, size);
  const rng = makeRng(hashString(breedKey) || 7);

  if (pattern === "tabby") {
    const stripe = mixHex(p.fur, p.edge, 0.62);
    ctx.strokeStyle = stripe;
    ctx.lineCap = "round";
    for (let row = 0; row < 7; row++) {
      const y0 = 22 + row * 34;
      ctx.lineWidth = 8 + (row % 2) * 4;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      for (let x = -10; x <= size + 10; x += 8) {
        const y = y0 + Math.sin((x + row * 23) / 26) * 7 + Math.sin(x / 9) * 3;
        if (x === -10) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === "spots") {
    const spot = mixHex(p.fur, p.edge, 0.75);
    for (let gy = 0; gy < 6; gy++) {
      for (let gx = 0; gx < 6; gx++) {
        const cx = gx * 44 + 18 + rng() * 14;
        const cy = gy * 44 + 18 + rng() * 14;
        ctx.fillStyle = spot;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 8 + rng() * 5, 6 + rng() * 4, rng() * Math.PI, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else if (pattern === "calico") {
    const orange = "#d79754";
    const dark = "#2e2932";
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = i % 2 ? orange : dark;
      ctx.globalAlpha = 0.92;
      const cx = rng() * size;
      const cy = rng() * size;
      const r = 26 + rng() * 30;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * (0.7 + rng() * 0.5), r * (0.6 + rng() * 0.5), rng() * Math.PI, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === "bluepatch") {
    const blue = "#8791a3";
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = blue;
      ctx.globalAlpha = 0.85;
      const cx = rng() * size;
      const cy = rng() * size;
      const r = 34 + rng() * 30;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * (0.6 + rng() * 0.4), rng() * Math.PI, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === "shaded") {
    const shade = mixHex(p.fur, p.edge, 0.25);
    for (let x = 0; x < size; x += 16) {
      ctx.fillStyle = shade;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(x, 0, 7, size);
    }
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// ---------------------------------------------------------------------------
// Pet3D scene
// ---------------------------------------------------------------------------

class Pet3D {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.frame = null;
    this.lastRenderAt = 0;
    this.time = 0;

    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.gl = this.renderer.getContext();
    this.rawBuf = new Uint8Array(width * height * 4);

    this.scene = new THREE.Scene();

    // Camera: horizontal view; 6.4 world units span the 480 logical px height.
    this.camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 60);
    this.camera.position.set(0, 1.4, 11.94);
    this.camera.lookAt(0, 1.4, 0);

    // World/logical mapping helpers (for placing things in logical px).
    this.worldPerLogical = 6.4 / LOGICAL_H;
    this.logicalPerWorld = LOGICAL_H / 6.4;

    const hemi = new THREE.HemisphereLight(0xffffff, 0x8d93a2, 0.95);
    this.scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xffffff, 1.25);
    dir.position.set(2.2, 5.5, 7.0);
    this.scene.add(dir);
    const fill = new THREE.DirectionalLight(0xcfd9ff, 0.35);
    fill.position.set(-4, 1.5, 4);
    this.scene.add(fill);
    const amb = new THREE.AmbientLight(0xffffff, 0.28);
    this.scene.add(amb);

    this.petRoot = new THREE.Group();
    this.petRoot.position.set(
      (ANCHOR_X - LOGICAL_W / 2) * this.worldPerLogical,
      1.4 - (ANCHOR_Y - LOGICAL_H / 2) * this.worldPerLogical,
      0
    );
    this.scene.add(this.petRoot);

    this.sceneRoot = new THREE.Group();
    this.petRoot.add(this.sceneRoot);

    this.baseScale = 1.12;
    this.petRoot.scale.setScalar(this.baseScale);

    this.yaw = 0;
    this.pitch = 0;
    this.grip = 0;
    this.pressL = 0;
    this.pressR = 0;
    this.blinkAt = 0;
    this.blinkLeft = 0;
    this.nextBlink = 3;
    this.breedKey = null;
    this._builtAccessory = null;
    this.settings = null;
    this._lastPulseId = 0;
    this._pulsesInit = false;

    this.catRoot = null;
    this.headGroup = null;
    this.bodyGroup = null;
    this.eyeL = null;
    this.eyeR = null;
    this.pupilL = null;
    this.pupilR = null;
    this.armL = null;
    this.armR = null;
    this.tailGroup = null;
    this.accessory = null;
    this.keycaps = [];
    this.keyboard = null;
    this.mouse = null;
    this.djDeck = null;
    this.gamepadGroup = null;
    this._djSpinL = null;
    this._djSpinR = null;
    this._djKnobL = null;
    this._djKnobR = null;
    this._djBeat = -1;
    this._gpPrev = null;
    this.bubbles = [];
    this.bubbleTextures = new Map();
    this.hitInfo = null;
    this.hitRegionsRaw = null;
    this.regionsDirty = false;
    this._regionKey = "";

    this.buildKeyboard();
    this.buildMouse();
    this.buildDjDeck();
    this.buildGamepad();
  }

  // ---- world building -----------------------------------------------------

  buildKeyboard() {
    const kb = new THREE.Group();
    // The keyboard faces the cat: key surface normal points up and away from
    // the viewer (toward the cat), so the viewer sees the back/underside.
    kb.position.set(0, 0.46, 1.0);
    kb.rotation.x = -2.3;
    this.sceneRoot.add(kb);
    this.keyboard = kb;

    const width = 2.72;
    const height = 1.02;
    const slabMat = new THREE.MeshLambertMaterial({ color: 0x24272e });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.11), slabMat);
    slab.position.z = -0.02;
    kb.add(slab);

    // Back/underside details (this is the side the viewer sees, since the
    // keyboard faces the cat): inset back panel, rubber feet and a label.
    const backMat = new THREE.MeshLambertMaterial({ color: 0x30343e });
    const backPanel = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.18, height - 0.18, 0.035),
      backMat
    );
    backPanel.position.set(0, 0, -0.085);
    kb.add(backPanel);
    const footMat = new THREE.MeshLambertMaterial({ color: 0x121418 });
    const footGeo = new THREE.BoxGeometry(0.18, 0.09, 0.05);
    for (const fx of [-1, 1]) {
      for (const fy of [-1, 1]) {
        const foot = new THREE.Mesh(footGeo, footMat);
        foot.position.set(fx * (width / 2 - 0.22), fy * (height / 2 - 0.2), -0.115);
        kb.add(foot);
      }
    }
    const label = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.23, 0.012),
      new THREE.MeshLambertMaterial({ color: 0xd9d3c4 })
    );
    label.position.set(0, 0.12, -0.108);
    kb.add(label);
    const labelLineMat = new THREE.MeshLambertMaterial({ color: 0x55525a });
    for (let li = 0; li < 2; li++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.028, 0.004), labelLineMat);
      line.position.set(li === 0 ? -0.04 : 0.0, 0.16 - li * 0.07, -0.115);
      kb.add(line);
    }

    const rows = [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
      [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
      [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
      [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
      [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25],
    ];
    const keyMat = new THREE.MeshLambertMaterial({ color: 0xf2eee1 });
    const accentMat = new THREE.MeshLambertMaterial({ color: 0xe8a23c });
    const unit = (width - 0.12) / 15;
    const rowH = (height - 0.08) / 5;
    const keyGeo = new THREE.BoxGeometry(1, 1, 1);
    rows.forEach((row, r) => {
      let total = 0;
      for (const w of row) total += w;
      let x = -(total * unit) / 2;
      const y = height / 2 - 0.06 - rowH * (r + 0.5);
      row.forEach((units, c) => {
        const kw = units * unit - 0.028;
        const kh = rowH - 0.045;
        let mat = keyMat;
        const accent =
          (r === 0 && c === 0) ||
          (r === 1 && c === row.length - 1) ||
          (r === 2 && c === row.length - 1) ||
          (r === 4 && (c === 0 || c === row.length - 1));
        if (accent) mat = accentMat;
        const key = new THREE.Mesh(keyGeo, mat);
        key.scale.set(kw, kh, 0.075);
        const centerX = x + (units * unit) / 2;
        key.position.set(centerX, y, 0.055);
        kb.add(key);
        // The keyboard faces the cat (flipped 180° in-plane), so the screen
        // side of a key is the opposite of its layout x coordinate.
        const side = -centerX < 0 ? "L" : "R";
        this.keycaps.push({ mesh: key, side, baseZ: 0.055, press: 0 });
        x += units * unit;
      });
    });

    // Face the cat: rotate the whole key layout 180° in-plane.
    const flip = new THREE.Group();
    flip.rotation.z = Math.PI;
    while (kb.children.length) flip.add(kb.children[0]);
    kb.add(flip);
  }

  buildMouse() {
    const g = new THREE.Group();
    g.position.set(-1.55, 0.12, 0.86);
    g.rotation.x = 0.7;
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 24, 16),
      new THREE.MeshLambertMaterial({ color: 0xf2eee3 })
    );
    body.scale.set(0.78, 0.42, 1.05);
    g.add(body);
    const wheel = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.05, 0.12),
      new THREE.MeshLambertMaterial({ color: 0x3a3d45 })
    );
    wheel.position.set(0, 0.11, 0.08);
    g.add(wheel);
    const seam = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.02, 0.26),
      new THREE.MeshLambertMaterial({ color: 0xb9b4a8 })
    );
    seam.position.set(0, 0.125, 0.02);
    g.add(seam);
    this.sceneRoot.add(g);
    this.mouse = g;
  }

  buildDjDeck() {
    const deck = new THREE.Group();
    deck.position.set(0, 0.46, 1.0);
    deck.rotation.x = -2.3;
    deck.visible = false;
    this.sceneRoot.add(deck);
    this.djDeck = deck;

    const slabMat = new THREE.MeshLambertMaterial({ color: 0x2a2e37 });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 0.13), slabMat);
    slab.position.z = -0.02;
    deck.add(slab);
    // back panel + feet for the viewer-facing underside
    const deckBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.42, 0.82, 0.04),
      new THREE.MeshLambertMaterial({ color: 0x363b47 })
    );
    deckBack.position.set(0, 0, -0.1);
    deck.add(deckBack);
    const deckFootMat = new THREE.MeshLambertMaterial({ color: 0x121418 });
    const deckFootGeo = new THREE.BoxGeometry(0.2, 0.1, 0.05);
    for (const fx of [-1, 1]) {
      for (const fy of [-1, 1]) {
        const foot = new THREE.Mesh(deckFootGeo, deckFootMat);
        foot.position.set(fx * 1.08, fy * 0.3, -0.135);
        deck.add(foot);
      }
    }

    const makeDisc = (x, accent) => {
      const holder = new THREE.Group();
      holder.position.set(x, 0, 0.1);
      holder.rotation.x = Math.PI / 2;
      const spin = new THREE.Group();
      holder.add(spin);
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.37, 0.37, 0.035, 32),
        new THREE.MeshLambertMaterial({ color: 0x1e2128 })
      );
      spin.add(disc);
      const groove = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.27, 0.04, 32),
        new THREE.MeshLambertMaterial({ color: 0x2b2f39 })
      );
      spin.add(groove);
      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.045, 24),
        new THREE.MeshLambertMaterial({ color: accent })
      );
      spin.add(label);
      const dot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.05, 12),
        new THREE.MeshLambertMaterial({ color: 0x1a1c22 })
      );
      spin.add(dot);
      deck.add(holder);
      return spin;
    };
    this._djSpinL = makeDisc(-0.66, 0xe8a23c);
    this._djSpinR = makeDisc(0.66, 0x6fc3ff);

    const mixer = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.84, 0.09),
      new THREE.MeshLambertMaterial({ color: 0x3a3f4b })
    );
    mixer.position.set(0, 0, 0.075);
    deck.add(mixer);
    // tone arm
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.44, 0.03),
      new THREE.MeshLambertMaterial({ color: 0xc9cdd6 })
    );
    arm.position.set(-0.9, 0.24, 0.09);
    arm.rotation.z = -0.85;
    deck.add(arm);
    // faders
    const slotMat = new THREE.MeshLambertMaterial({ color: 0x1d2027 });
    for (const sx of [-0.1, 0.1]) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.34, 0.03), slotMat);
      slot.position.set(sx, -0.2, 0.115);
      deck.add(slot);
    }
    const knobMat = new THREE.MeshLambertMaterial({ color: 0xe8a23c });
    const knobL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.05), knobMat);
    knobL.position.set(-0.1, -0.1, 0.14);
    deck.add(knobL);
    const knobR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.05), knobMat);
    knobR.position.set(0.1, -0.1, 0.14);
    deck.add(knobR);
    this._djKnobL = knobL;
    this._djKnobR = knobR;
    for (let i = 0; i < 3; i++) {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 12, 10),
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0x6fc3ff : 0xe8a23c })
      );
      led.position.set(0, 0.2 + i * 0.1, 0.13);
      deck.add(led);
    }

    // Face the cat: rotate the whole deck layout 180° in-plane.
    const flip = new THREE.Group();
    flip.rotation.z = Math.PI;
    while (deck.children.length) flip.add(deck.children[0]);
    deck.add(flip);
  }

  buildGamepad() {
    const g = new THREE.Group();
    g.position.set(0, 0.5, 1.0);
    g.rotation.x = -2.3;
    g.visible = false;
    this.sceneRoot.add(g);
    this.gamepadGroup = g;

    const shell = new THREE.MeshLambertMaterial({ color: 0x2f333d });
    const dark = new THREE.MeshLambertMaterial({ color: 0x1c1f26 });
    const face = new THREE.MeshLambertMaterial({ color: 0x3b404c });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.66, 0.16), shell);
    g.add(body);
    // back panel (viewer-facing underside): battery cover + screws
    const gpBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.34, 0.04),
      new THREE.MeshLambertMaterial({ color: 0x24272e })
    );
    gpBack.position.set(0, 0, -0.1);
    g.add(gpBack);
    const screwMat = new THREE.MeshLambertMaterial({ color: 0x566070 });
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 10), screwMat);
        screw.rotation.x = Math.PI / 2;
        screw.position.set(sx * 0.42, sy * 0.2, -0.09);
        g.add(screw);
      }
    }
    for (const side of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.SphereGeometry(0.23, 18, 14), shell);
      grip.scale.set(0.9, 1.35, 0.8);
      grip.position.set(side * 0.62, -0.18, -0.01);
      g.add(grip);
    }
    const makeStick = (x, y) => {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20), face);
      base.rotation.x = Math.PI / 2;
      base.position.set(x, y, 0.1);
      g.add(base);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.09, 20), dark);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(x, y, 0.16);
      g.add(cap);
      return cap;
    };
    this._gpStickL = makeStick(-0.36, 0.13);
    this._gpStickR = makeStick(0.26, -0.14);
    // d-pad
    const dpadH = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.085, 0.06), face);
    dpadH.position.set(-0.36, -0.17, 0.115);
    g.add(dpadH);
    const dpadV = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.26, 0.06), face);
    dpadV.position.set(-0.36, -0.17, 0.115);
    g.add(dpadV);
    // ABXY
    const buttons = [
      [0.36, 0.03, 0xe6c35a],
      [0.47, -0.08, 0xe06a5a],
      [0.36, -0.19, 0x6fcf6c],
      [0.25, -0.08, 0x5aa9e6],
    ];
    for (const [bx, by, color] of buttons) {
      const btn = new THREE.Mesh(
        new THREE.SphereGeometry(0.058, 14, 12),
        new THREE.MeshLambertMaterial({ color })
      );
      btn.scale.z = 0.7;
      btn.position.set(bx, by, 0.115);
      g.add(btn);
    }
    // center guide + view/share
    const guide = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), dark);
    guide.scale.z = 0.6;
    guide.position.set(0, 0.2, 0.1);
    g.add(guide);
    for (const sx of [-0.13, 0.13]) {
      const small = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), face);
      small.position.set(sx, 0.04, 0.1);
      g.add(small);
    }

    // Face the cat: rotate the whole controller 180° in-plane.
    const flip = new THREE.Group();
    flip.rotation.z = Math.PI;
    while (g.children.length) flip.add(g.children[0]);
    g.add(flip);
  }

  dispose() {
    try {
      this.renderer.dispose();
      if (this.renderer.domElement && this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
    } catch {}
  }

  // ---- cat model ----------------------------------------------------------

  clearCat() {
    if (this.catRoot) {
      this.sceneRoot.remove(this.catRoot);
      this.catRoot.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m.map && m.map._pawclackDisposable) m.map.dispose();
            m.dispose();
          }
        }
      });
      this.catRoot = null;
    }
  }

  setBreed(breedKey, settings, force = false) {
    if (settings !== undefined) this.settings = settings;
    if (!BREEDS[breedKey]) breedKey = "black";
    if (!force && this.breedKey === breedKey && this.catRoot) return;
    this.breedKey = breedKey;
    this._builtAccessory = (settings && settings.christmasAccessory) || null;
    this.clearCat();

    const p = BREEDS[breedKey];
    const point = p.point || null;
    const whiteParts =
      p.pattern === "tuxedo" || p.pattern === "calico" ? p.muzzle : null;
    const furTex = makeFurTexture(breedKey, p);
    if (furTex) furTex._pawclackDisposable = true;
    const furMat = new THREE.MeshLambertMaterial({
      color: furTex ? 0xffffff : p.fur,
      map: furTex || null,
    });
    const headFurMat = furMat;
    const pointMat = point ? new THREE.MeshLambertMaterial({ color: point }) : furMat;
    const pawMat = whiteParts ? new THREE.MeshLambertMaterial({ color: whiteParts }) : pointMat;
    const muzzleMat = new THREE.MeshLambertMaterial({ color: p.muzzle });
    const innerEarMat = new THREE.MeshLambertMaterial({ color: p.innerEar });
    const noseMat = new THREE.MeshLambertMaterial({ color: p.nose || DEFAULT_NOSE });
    const irisL = new THREE.MeshLambertMaterial({ color: p.iris, emissive: p.iris, emissiveIntensity: 0.28 });
    const irisR = new THREE.MeshLambertMaterial({
      color: p.irisRight || p.iris,
      emissive: p.irisRight || p.iris,
      emissiveIntensity: 0.28,
    });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x121116 });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const cat = new THREE.Group();
    this.sceneRoot.add(cat);
    this.catRoot = cat;

    // --- body group ---
    const bodyGroup = new THREE.Group();
    cat.add(bodyGroup);
    this.bodyGroup = bodyGroup;

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), furMat);
    body.scale.set(1.06, 1.27, 0.9);
    body.position.set(0, 1.18, 0);
    bodyGroup.add(body);

    const chestDist =
      Math.abs(new THREE.Color(p.muzzle).r - new THREE.Color(p.fur).r) +
      Math.abs(new THREE.Color(p.muzzle).g - new THREE.Color(p.fur).g) +
      Math.abs(new THREE.Color(p.muzzle).b - new THREE.Color(p.fur).b);
    if (chestDist > 0.25 && p.pattern !== "point") {
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 18), muzzleMat);
      chest.scale.set(0.72, 0.98, 0.5);
      chest.position.set(0, 1.02, 0.34);
      bodyGroup.add(chest);
    }

    // feet
    for (const side of [-1, 1]) {
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), pawMat);
      foot.scale.set(0.95, 0.62, 1.25);
      foot.position.set(side * 0.43, 0.12, 0.3);
      bodyGroup.add(foot);
    }

    // --- tail ---
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0.12, 0.72, -0.42);
    bodyGroup.add(tailGroup);
    this.tailGroup = tailGroup;
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.34, 0.06, -0.16),
      new THREE.Vector3(0.7, 0.26, -0.14),
      new THREE.Vector3(0.86, 0.62, -0.02),
      new THREE.Vector3(0.76, 0.95, 0.08),
    ]);
    const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 24, 0.105, 10, false), pointMat);
    tailGroup.add(tail);
    const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), pointMat);
    tailTip.position.copy(tailCurve.getPointAt(1));
    tailGroup.add(tailTip);

    // --- arms ---
    // Shoulder at (±0.42, 1.44, 0.22); paws rest on the cat-facing key surface
    // around (±0.42, 0.51, 0.69) in body-local coordinates.
    const makeArm = (side) => {
      const g = new THREE.Group();
      g.position.set(side * 0.42, 1.44, 0.22);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.75, 8, 16), furMat);
      arm.position.set(0, -0.466, 0.2345);
      arm.rotation.x = 2.675;
      g.add(arm);
      const paw = new THREE.Mesh(new THREE.SphereGeometry(0.185, 20, 14), pawMat);
      paw.scale.set(1.0, 0.85, 1.15);
      paw.position.set(0, -0.932, 0.469);
      g.add(paw);
      bodyGroup.add(g);
      return g;
    };
    this.armL = makeArm(-1);
    this.armR = makeArm(1);

    // --- head ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.08, 0.12);
    bodyGroup.add(headGroup);
    this.headGroup = headGroup;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), headFurMat);
    head.scale.set(1.03, 0.95, 0.96);
    headGroup.add(head);

    // long-hair cheek fluff
    if (breedKey === "ragdoll" || breedKey === "lioncat") {
      for (const side of [-1, 1]) {
        const fluff = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), furMat);
        fluff.scale.set(0.8, 0.9, 0.75);
        fluff.position.set(side * 0.47, -0.2, 0.16);
        headGroup.add(fluff);
      }
    }

    // ears
    for (const side of [-1, 1]) {
      const earMat = point ? pointMat : furMat;
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 20), earMat);
      ear.scale.set(1, 1, 0.55);
      ear.position.set(side * 0.37, 0.54, 0.02);
      ear.rotation.z = -side * 0.26;
      ear.rotation.x = -0.08;
      headGroup.add(ear);
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.25, 16), innerEarMat);
      inner.scale.set(1, 1, 0.42);
      inner.position.set(side * 0.365, 0.5, 0.092);
      inner.rotation.z = -side * 0.26;
      inner.rotation.x = -0.08;
      headGroup.add(inner);
    }

    // eyes
    const makeEye = (side, irisMat) => {
      const eye = new THREE.Group();
      eye.position.set(side * 0.245, 0.1, 0.5);
      eye.rotation.y = side * 0.1;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.175, 20, 16), irisMat);
      ball.scale.set(0.92, 1.12, 0.5);
      eye.add(ball);
      const pupilGroup = new THREE.Group();
      pupilGroup.position.set(0, 0, 0.06);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.088, 16, 12), pupilMat);
      pupil.scale.set(0.72, 1.05, 0.42);
      pupilGroup.add(pupil);
      const gleam = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), whiteMat);
      gleam.position.set(0.05, 0.072, 0.035);
      pupilGroup.add(gleam);
      eye.add(pupilGroup);
      headGroup.add(eye);
      return { eye, pupilGroup };
    };
    const eL = makeEye(-1, irisL);
    const eR = makeEye(1, irisR);
    this.eyeL = eL.eye;
    this.eyeR = eR.eye;
    this.pupilL = eL.pupilGroup;
    this.pupilR = eR.pupilGroup;

    // muzzle + nose
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 16), muzzleMat);
    muzzle.scale.set(1.28, 0.82, 0.6);
    muzzle.position.set(0, -0.16, 0.53);
    headGroup.add(muzzle);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), noseMat);
    nose.scale.set(1.25, 0.82, 0.62);
    nose.position.set(0, -0.045, 0.66);
    headGroup.add(nose);

    // whiskers
    const whiskerMat = new THREE.LineBasicMaterial({
      color: p.whisker || DEFAULT_WHISKER,
      transparent: true,
      opacity: 0.85,
    });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const y0 = -0.14 + i * 0.055;
        const pts = [
          new THREE.Vector3(side * 0.27, y0, 0.6),
          new THREE.Vector3(side * 0.64, y0 + (i - 1) * 0.07 + 0.02, 0.5),
        ];
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        headGroup.add(new THREE.Line(geo, whiskerMat));
      }
    }

    // Christmas accessory
    if (settings && (settings.christmasAccessory === "hat" || settings.christmasAccessory === "antlers")) {
      this.accessory = this.buildAccessory(settings.christmasAccessory);
      if (this.accessory) headGroup.add(this.accessory);
    }

    this.headGroup.rotation.set(0, 0, 0);
  }

  buildAccessory(kind) {
    const g = new THREE.Group();
    if (kind === "hat") {
      const red = new THREE.MeshLambertMaterial({ color: 0xd83a3a });
      const white = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.5, 24), red);
      cone.position.set(0, 0.5, 0);
      g.add(cone);
      const brim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 12, 32), white);
      brim.rotation.x = Math.PI / 2;
      brim.position.set(0, 0.27, 0);
      g.add(brim);
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), white);
      pom.position.set(0, 0.78, 0);
      g.add(pom);
      g.position.set(0.1, 0.5, 0.02);
      g.rotation.z = -0.18;
    } else {
      const brown = new THREE.MeshLambertMaterial({ color: 0x8a5a2b });
      for (const side of [-1, 1]) {
        const antler = new THREE.Group();
        const main = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.038, 0.36, 8), brown);
        main.position.set(0, 0.18, 0);
        main.rotation.z = -side * 0.34;
        antler.add(main);
        const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.22, 8), brown);
        b1.position.set(side * 0.1, 0.27, 0.02);
        b1.rotation.z = side * 0.72;
        antler.add(b1);
        const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.18, 8), brown);
        b2.position.set(-side * 0.03, 0.42, 0.01);
        b2.rotation.z = -side * 0.4;
        antler.add(b2);
        antler.position.set(side * 0.24, 0.56, 0);
        g.add(antler);
      }
    }
    return g;
  }

  // ---- input reactions ----------------------------------------------------

  triggerPulse(pulse, settings) {
    const code = pulse.code || "";
    const isMouse = code.startsWith("Mouse") || code.startsWith("Wheel");
    if (isMouse) {
      this._mouseActiveAt = this.time;
      this.grip = 1;
    } else if (isLeftCode(code)) {
      this.pressL = 1;
    } else {
      this.pressR = 1;
    }
    const side = isLeftCode(code) ? "L" : "R";
    const candidates = this.keycaps.filter((k) => k.side === side);
    if (candidates.length) {
      const idx = hashString(code) % candidates.length;
      candidates[idx].press = 1;
    }
    if (settings && settings.showKeyBubbles !== false && !settings.privacyMode) {
      const label = labelForCode(code);
      if (label) this.spawnBubble(label, side);
    }
  }

  spawnBubble(label, side) {
    let tex = this.bubbleTextures.get(label);
    if (!tex) {
      const canvas = document.createElement("canvas");
      const measureCtx = canvas.getContext("2d");
      const fontPx = 52;
      const font = `700 ${fontPx}px "Segoe UI", "Microsoft YaHei", sans-serif`;
      measureCtx.font = font;
      const tw = Math.ceil(measureCtx.measureText(label).width);
      const w = Math.max(96, tw + 56);
      const h = 96;
      canvas.width = w;
      canvas.height = h;
      const c = canvas.getContext("2d");
      c.font = font;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const r = 34;
      c.beginPath();
      c.moveTo(r, 6);
      c.lineTo(w - r, 6);
      c.quadraticCurveTo(w - 6, 6, w - 6, 6 + r);
      c.lineTo(w - 6, h - 6 - r);
      c.quadraticCurveTo(w - 6, h - 6, w - r, h - 6);
      c.lineTo(r, h - 6);
      c.quadraticCurveTo(6, h - 6, 6, h - 6 - r);
      c.lineTo(6, 6 + r);
      c.quadraticCurveTo(6, 6, r, 6);
      c.closePath();
      c.fillStyle = "rgba(255, 253, 246, 0.96)";
      c.fill();
      c.lineWidth = 5;
      c.strokeStyle = "rgba(60, 55, 48, 0.35)";
      c.stroke();
      c.fillStyle = "#342f2a";
      c.fillText(label, w / 2, h / 2 + 3);
      tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      this.bubbleTextures.set(label, tex);
    }
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    const aspect = tex.image.width / tex.image.height;
    const scale = 0.34;
    sprite.scale.set(scale * aspect, scale, 1);
    const x = side === "L" ? -0.62 : 0.62;
    sprite.position.set(x + (Math.random() - 0.5) * 0.35, 2.35 + Math.random() * 0.15, 0.5);
    sprite.renderOrder = 20;
    this.sceneRoot.add(sprite);
    this.bubbles.push({ sprite, age: 0, baseY: sprite.position.y, vy: 0.55 + Math.random() * 0.2 });
    if (this.bubbles.length > 10) {
      const old = this.bubbles.shift();
      this.sceneRoot.remove(old.sprite);
      old.sprite.material.dispose();
    }
  }

  // ---- hit regions (projected from the actual 3D footprint) ---------------

  projBox(box) {
    const v = new THREE.Vector3();
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (let i = 0; i < 8; i++) {
      v.set(
        i & 1 ? box.max.x : box.min.x,
        i & 2 ? box.max.y : box.min.y,
        i & 4 ? box.max.z : box.min.z
      );
      v.project(this.camera);
      const lx = (v.x * 0.5 + 0.5) * LOGICAL_W;
      const ly = (0.5 - v.y * 0.5) * LOGICAL_H;
      if (lx < x0) x0 = lx;
      if (lx > x1) x1 = lx;
      if (ly < y0) y0 = ly;
      if (ly > y1) y1 = ly;
    }
    return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
  }

  computeHitRegions(mode) {
    if (!this.catRoot) return;
    this.camera.updateMatrixWorld(true);
    const savedX = this.sceneRoot.rotation.x;
    const savedY = this.sceneRoot.rotation.y;
    // Project from a canonical neutral pose so the regions do not depend on
    // transient animation state (breathing, blinking, head look, arm swing).
    const saved = [];
    const saveObj = (obj) => {
      if (!obj) return null;
      const rec = {
        obj,
        p: obj.position.clone(),
        r: obj.rotation.clone(),
        s: obj.scale.clone(),
      };
      saved.push(rec);
      return rec;
    };
    const spread = mode === "game" ? 0.62 : mode === "dj" ? 0.58 : 0.42;
    const head = saveObj(this.headGroup);
    const body = saveObj(this.bodyGroup);
    const armL = saveObj(this.armL);
    const armR = saveObj(this.armR);
    const tail = saveObj(this.tailGroup);
    if (head) head.obj.rotation.set(0, 0, 0);
    if (body) {
      body.obj.rotation.set(0, 0, 0);
      body.obj.position.set(0, 0, 0);
      body.obj.scale.set(1, 1, 1);
    }
    if (armL) {
      armL.obj.rotation.set(0, 0, 0);
      armL.obj.position.set(-spread, 1.44, 0.22);
      armL.obj.scale.setScalar(1);
    }
    if (armR) {
      armR.obj.rotation.set(0, 0, 0);
      armR.obj.position.set(spread, 1.44, 0.22);
      armR.obj.scale.setScalar(1);
    }
    if (tail) tail.obj.rotation.set(0, 0, 0);
    this.sceneRoot.rotation.set(0, 0, 0);
    this.sceneRoot.updateMatrixWorld(true);
    const box3 = (obj) => new THREE.Box3().setFromObject(obj);
    const cat = this.projBox(box3(this.catRoot));
    let device = null;
    if (mode === "dj" && this.djDeck) device = this.projBox(box3(this.djDeck));
    else if (mode === "game" && this.gamepadGroup) device = this.projBox(box3(this.gamepadGroup));
    else if (this.keyboard) device = this.projBox(box3(this.keyboard));
    let mouse = null;
    if (mode === "desk" && this.mouse) mouse = this.projBox(box3(this.mouse));
    for (const rec of saved) {
      rec.obj.position.copy(rec.p);
      rec.obj.rotation.copy(rec.r);
      rec.obj.scale.copy(rec.s);
    }
    this.sceneRoot.rotation.set(savedX, savedY, 0);
    this.sceneRoot.updateMatrixWorld(true);

    const pad = 5;
    const catPad = 6;
    const catRegion = {
      x: cat.x - catPad,
      y: cat.y - catPad,
      width: cat.width + catPad * 2,
      height: cat.height + catPad * 2,
      kind: "ellipse",
    };
    const raw = [catRegion];
    const deviceRegion = device
      ? {
          x: device.x - pad,
          y: device.y - pad,
          width: device.width + pad * 2,
          height: device.height + pad * 2,
          kind: "rect",
        }
      : null;
    if (deviceRegion) raw.push(deviceRegion);
    const mouseRegion = mouse
      ? {
          x: mouse.x - pad,
          y: mouse.y - pad,
          width: mouse.width + pad * 2,
          height: mouse.height + pad * 2,
          kind: "ellipse",
        }
      : null;
    if (mouseRegion) raw.push(mouseRegion);
    this.hitInfo = {
      cat: {
        cx: catRegion.x + catRegion.width / 2,
        cy: catRegion.y + catRegion.height / 2,
        rx: catRegion.width / 2,
        ry: catRegion.height / 2,
      },
      device: deviceRegion,
      mouse: mouseRegion,
      raw,
    };
    this.hitRegionsRaw = raw;
    this.regionsDirty = true;
  }

  // ---- per-frame update ----------------------------------------------------

  update(nowMs, state) {
    const t = nowMs / 1000;
    let dt = t - this.time;
    if (!(dt > 0) || dt > 0.5) dt = 1 / 60;
    this.time = t;

    const settings = state.settings || {};
    const input = state.input || {};
    const mode =
      settings.workMode === "dj" ? "dj" : settings.workMode === "game" ? "game" : "desk";

    const wantedBreed = settings.breed || "black";
    const wantedAccessory = settings.christmasAccessory || null;
    if (wantedBreed !== this.breedKey || wantedAccessory !== this._builtAccessory) {
      this.setBreed(wantedBreed, settings);
    }
    if (this.settings !== settings) this.settings = settings;

    // scale / mirror
    const scale = clamp(Number(settings.scale) || 1, 0.4, 1.4);
    this.petRoot.scale.setScalar(this.baseScale * scale);
    this.sceneRoot.scale.x = settings.mirrorMode ? -1 : 1;

    // new pulses
    if (Array.isArray(input.pulses)) {
      let maxId = 0;
      for (const p of input.pulses) if (p && p.id > maxId) maxId = p.id;
      if (!this._pulsesInit) {
        this._pulsesInit = true;
        this._lastPulseId = maxId;
      } else {
        if (maxId < this._lastPulseId) this._lastPulseId = 0; // seq reset
        const paused = !!(input.paused || settings.paused);
        for (const p of input.pulses) {
          if (p && p.id > this._lastPulseId) {
            if (!paused) {
              const privacy = !!(input.privacy || settings.privacyMode);
              if (!privacy || !(p.code.startsWith("Key") || p.code.startsWith("Digit") || p.code.startsWith("Numpad"))) {
                this.triggerPulse(p, settings);
              } else if (isLeftCode(p.code)) {
                this.pressL = 1;
              } else {
                this.pressR = 1;
              }
            }
          }
        }
        this._lastPulseId = maxId;
      }
    }

    // mouse activity
    if (input.mouseDelta) {
      const md = Math.abs(input.mouseDelta.x || 0) + Math.abs(input.mouseDelta.y || 0);
      if (md > 0.4) this._mouseActiveAt = t;
    }
    if (Array.isArray(input.buttons)) {
      for (const b of input.buttons) {
        if (b && b.startsWith("Mouse")) {
          this._mouseActiveAt = t;
          break;
        }
      }
    }
    const gripTarget = t - (this._mouseActiveAt || -10) < 1.2 ? 1 : 0;
    const kFast = 1 - Math.exp(-dt * 7);
    this.grip += (gripTarget - this.grip) * kFast;

    // hover + yaw targets: hit-test against the projected 3D footprint so the
    // hover / rotation / native-drag area always matches what is visible.
    const scl = clamp(Number(settings.scale) || 1, 0.4, 1.4);
    const regionKey = `${scl}|${mode}|${settings.mirrorMode ? 1 : 0}|${settings.breed || "black"}|${
      settings.christmasAccessory || ""
    }`;
    if (this._regionKey !== regionKey || !this.hitInfo) {
      this._regionKey = regionKey;
      this.computeHitRegions(mode);
    }
    const cursor = input.cursor || { x: -9999, y: -9999 };
    const cx = cursor.x;
    const cy = cursor.y;
    let hover = false;
    let hoverT = 0;
    let lookX = 0;
    let lookY = 0;
    if (cx > -1000 && cy > -1000) {
      const info = this.hitInfo;
      if (info && info.cat) {
        const c = info.cat;
        const dx = (cx - c.cx) / c.rx;
        const dy = (cy - c.cy) / c.ry;
        const inCat = dx * dx + dy * dy <= 1;
        const inRect = (r) =>
          !!r && cx >= r.x && cx <= r.x + r.width && cy >= r.y && cy <= r.y + r.height;
        hover = inCat || inRect(info.device) || inRect(info.mouse);
        hoverT = clamp((cx - c.cx) / (c.rx * 0.8), -1, 1);
        lookX = clamp((cx - c.cx) / (c.rx * 1.4), -1, 1);
        lookY = clamp((cy - c.cy) / (c.ry * 1.3), -1, 1);
      } else {
        const ux = 230 + (cx - 230) / scl;
        const uy = 405 + (cy - 405) / scl;
        const dx = (ux - HOVER_CX) / HOVER_RX;
        const dy = (uy - HOVER_CY) / HOVER_RY;
        const inCat = dx * dx + dy * dy <= 1;
        const inKeyboard =
          ux >= HOVER_CX - 125 && ux <= HOVER_CX + 125 && uy >= HOVER_CY + 85 && uy <= HOVER_CY + 165;
        hover = inCat || inKeyboard;
        hoverT = clamp((ux - HOVER_CX) / 115, -1, 1);
        lookX = clamp((ux - HOVER_CX) / 170, -1, 1);
        lookY = clamp((uy - HOVER_CY) / 170, -1, 1);
      }
    }
    this.hover = hover;

    // base yaw from screen centre axis
    let baseYaw = 0;
    const pose = state.displayPose;
    if (pose && pose.monitorWidth > 0 && pose.windowWidth > 0) {
      const windowCenter = pose.windowX + pose.windowWidth / 2;
      const monitorCenter = pose.monitorLeft + pose.monitorWidth / 2;
      const half = pose.monitorWidth / 2;
      const f = clamp((windowCenter - monitorCenter) / half, -1, 1);
      baseYaw = -f * BASE_YAW_MAX;
    }
    const hoverYaw = hover ? hoverT * HOVER_YAW_MAX : 0;
    const targetYaw = clamp(baseYaw + hoverYaw, -1.15, 1.15);
    const targetPitch = hover ? clamp(lookY, -1, 1) * HOVER_PITCH_MAX : 0;
    const kSlow = 1 - Math.exp(-dt * 6.5);
    this.yaw += (targetYaw - this.yaw) * kSlow;
    this.pitch += (targetPitch - this.pitch) * kSlow;
    this.sceneRoot.rotation.y = this.yaw;
    this.sceneRoot.rotation.x = this.pitch;

    // head look-at + eye tracking
    if (this.headGroup) {
      this.headGroup.rotation.y += (lookX * 0.3 - this.headGroup.rotation.y) * kFast;
      this.headGroup.rotation.x += (lookY * 0.16 - this.headGroup.rotation.x) * kFast;
    }
    const pupilX = lookX * 0.045;
    const pupilY = -lookY * 0.032;
    if (this.pupilL) {
      this.pupilL.position.x += (pupilX - this.pupilL.position.x) * kFast;
      this.pupilL.position.y += (pupilY - this.pupilL.position.y) * kFast;
      this.pupilR.position.x = this.pupilL.position.x;
      this.pupilR.position.y = this.pupilL.position.y;
    }

    // blink
    if (t > this.nextBlink) {
      this.blinkLeft = 0.13;
      this.nextBlink = t + 2.4 + Math.random() * 3.6;
    }
    if (this.blinkLeft > 0) this.blinkLeft = Math.max(0, this.blinkLeft - dt);
    const blinkScale = this.blinkLeft > 0 ? 0.14 : 1;
    if (this.eyeL && this.eyeR) {
      this.eyeL.scale.y += (blinkScale - this.eyeL.scale.y) * (1 - Math.exp(-dt * 26));
      this.eyeR.scale.y = this.eyeL.scale.y;
    }

    // work-mode props: desk keyboard, Party Time deck, Game Time gamepad
    if (this.keyboard) this.keyboard.visible = mode === "desk";
    if (this.mouse) this.mouse.visible = mode === "desk";
    if (this.djDeck) this.djDeck.visible = mode === "dj";
    if (this.gamepadGroup) this.gamepadGroup.visible = mode === "game";
    // paws rest on the keyboard keys / turntables / gamepad grips respectively
    const armSpread = mode === "game" ? 0.62 : mode === "dj" ? 0.58 : 0.42;
    if (this.armL) this.armL.position.x = -armSpread;
    if (this.armR) this.armR.position.x = armSpread;

    // breathing / tail / arms
    const paused = !!(settings.paused || input.paused);
    const motion = settings.reducedMotion ? 0.35 : 1;
    let breathe = paused ? 0 : Math.sin(t * 2.1) * 0.014 * motion;

    if (mode === "dj") {
      const audio = state.audio || {};
      const playing = !!audio.playing && !paused;
      const bass = clamp(Number(audio.bass) || 0, 0, 1);
      const spin = playing ? 1.6 + bass * 3.2 : 0.2;
      if (this._djSpinL) this._djSpinL.rotation.y -= dt * spin * 2.2;
      if (this._djSpinR) this._djSpinR.rotation.y -= dt * spin * 2.7;
      if (this._djKnobL) {
        this._djKnobL.position.x = -0.1 - clamp(Number(audio.vuLeft) || 0, 0, 1) * 0.14;
      }
      if (this._djKnobR) {
        this._djKnobR.position.x = 0.1 + clamp(Number(audio.vuRight) || 0, 0, 1) * 0.14;
      }
      if (playing) {
        const bpm = Number(audio.bpm) || 110;
        breathe += Math.sin(t * (bpm / 60) * TAU * 0.5) * 0.03;
        const beatIdx = Math.floor((t * bpm) / 60);
        if (beatIdx !== this._djBeat) {
          this._djBeat = beatIdx;
          if ((Number(audio.energy) || 0) > 0.015) {
            if (beatIdx % 2 === 0) this.pressL = 1;
            else this.pressR = 1;
          }
        }
      }
    } else if (mode === "game") {
      const gp = state.gamepad;
      if (gp && gp.connected && !paused) {
        const prev = this._gpPrev || {};
        const right = ["a", "b", "x", "y", "rb"];
        const left = ["up", "down", "left", "right", "lb"];
        for (const k of right) if (gp[k] && !prev[k]) this.pressR = 1;
        for (const k of left) if (gp[k] && !prev[k]) this.pressL = 1;
        if ((Number(gp.rt) || 0) > 0.5 && (Number(prev.rt) || 0) <= 0.5) this.pressR = 1;
        if ((Number(gp.lt) || 0) > 0.5 && (Number(prev.lt) || 0) <= 0.5) this.pressL = 1;
        this._gpPrev = { ...gp };
        if (this._gpStickL) {
          this._gpStickL.position.x = -0.36 + clamp(Number(gp.lx) || 0, -1, 1) * 0.03;
          this._gpStickL.position.y = 0.13 + clamp(Number(gp.ly) || 0, -1, 1) * 0.03;
        }
        if (this._gpStickR) {
          this._gpStickR.position.x = 0.26 + clamp(Number(gp.rx) || 0, -1, 1) * 0.03;
          this._gpStickR.position.y = -0.14 + clamp(Number(gp.ry) || 0, -1, 1) * 0.03;
        }
      } else {
        this._gpPrev = null;
      }
    }
    if (this.bodyGroup) {
      this.bodyGroup.position.y = breathe;
      this.bodyGroup.scale.y = 1 + breathe * 0.9;
    }
    if (this.tailGroup) {
      this.tailGroup.rotation.y = paused ? 0 : Math.sin(t * 1.5) * 0.22 * motion;
      this.tailGroup.rotation.z = paused ? 0 : Math.sin(t * 1.05 + 1.2) * 0.07 * motion;
    }

    const kPress = 1 - Math.exp(-dt * 11);
    this.pressL += (0 - this.pressL) * kPress;
    this.pressR += (0 - this.pressR) * kPress;
    if (this.armL) {
      this.armL.rotation.x = -this.grip * 0.25;
      this.armL.rotation.z = -this.grip * 0.8;
      this.armL.scale.setScalar(1 + this.grip * 0.22);
      this.armL.position.y = 1.44 - this.pressL * 0.055;
      this.armL.position.z = 0.22 + this.pressL * 0.045;
    }
    if (this.armR) {
      this.armR.rotation.x = 0;
      this.armR.position.y = 1.44 - this.pressR * 0.055;
      this.armR.position.z = 0.22 + this.pressR * 0.045;
    }
    if (this.bodyGroup) {
      this.bodyGroup.rotation.z = -this.grip * 0.12;
    }
    for (const k of this.keycaps) {
      if (k.press > 0) {
        k.press = Math.max(0, k.press - dt * 7);
        k.mesh.position.z = k.baseZ - k.press * 0.05;
      }
    }
    if (this.mouse) {
      this.mouse.rotation.z = Math.sin(t * 9) * 0.02 * this.grip;
    }
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.age += dt;
      b.sprite.position.y = b.baseY + b.vy * b.age;
      b.sprite.material.opacity = clamp((1 - b.age / 0.9) * 1.4, 0, 1);
      if (b.age > 0.9) {
        this.sceneRoot.remove(b.sprite);
        b.sprite.material.dispose();
        this.bubbles.splice(i, 1);
      }
    }
  }

  // ---- render + readback ---------------------------------------------------

  // Returns the requested sub-rectangle of the latest 3D frame as ImageData
  // (straight RGBA), matching what the original 2D canvas would have returned.
  readImageData(x, y, w, h) {
    const W = this.width;
    const H = this.height;
    const cw = Math.max(1, Math.min(W - x, w));
    const ch = Math.max(1, Math.min(H - y, h));
    const out = new Uint8ClampedArray(cw * ch * 4);
    if (this.frame) {
      for (let row = 0; row < ch; row++) {
        const src = ((y + row) * W + x) * 4;
        out.set(this.frame.subarray(src, src + cw * 4), row * cw * 4);
      }
    }
    return new ImageData(out, cw, ch);
  }

  render() {
    const now = performance.now();
    if (this.frame && now - this.lastRenderAt < 12) return;
    this.lastRenderAt = now;
    this.renderer.render(this.scene, this.camera);

    const w = this.width;
    const h = this.height;
    const gl = this.gl;
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, this.rawBuf);
    if (!this.frame) this.frame = new Uint8Array(w * h * 4);
    const out = this.frame;
    const raw = this.rawBuf;
    const rowBytes = w * 4;
    for (let y = 0; y < h; y++) {
      out.set(raw.subarray((h - 1 - y) * rowBytes, (h - y) * rowBytes), y * rowBytes);
    }
    // WebGL resolves MSAA on a transparent background as premultiplied alpha;
    // the layered surface expects straight (non-premultiplied) RGBA.
    for (let i = 0; i < out.length; i += 4) {
      const a = out[i + 3];
      if (a === 0) {
        out[i] = 0;
        out[i + 1] = 0;
        out[i + 2] = 0;
      } else if (a < 255) {
        const s = 255 / a;
        out[i] = Math.min(255, (out[i] * s + 0.5) | 0);
        out[i + 1] = Math.min(255, (out[i + 1] * s + 0.5) | 0);
        out[i + 2] = Math.min(255, (out[i + 2] * s + 0.5) | 0);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Tauri hook
// ---------------------------------------------------------------------------

function bootstrap() {
  const origInvoke = INTERNALS.invoke.bind(INTERNALS);

  const state = {
    settings: null,
    input: null,
    hidden: false,
    actionHidden: false,
    displayPose: null,
    audio: null,
    gamepad: null,
    fallback2d: false,
    lastOrigPresent: 0,
    lastPresentAny: 0,
  };

  let pet = null;
  let dims = null;

  function listen(event, cb, targetLabel) {
    try {
      const handler = INTERNALS.transformCallback((ev) => {
        try {
          cb(ev && ev.payload !== undefined ? ev.payload : ev);
        } catch (err) {
          console.warn("[pawclack3d] event error", err);
        }
      });
      const target = targetLabel
        ? { kind: "AnyLabel", label: targetLabel }
        : { kind: "Any" };
      return origInvoke("plugin:event|listen", { event, target, handler }).catch(() => {});
    } catch {
      return Promise.resolve();
    }
  }

  function sendFrame(frame, width, height) {
    return origInvoke("present_win7_frame", frame, {
      headers: {
        "x-width": String(width),
        "x-height": String(height),
        "x-rx": "0",
        "x-ry": "0",
        "x-rw": String(width),
        "x-rh": String(height),
      },
    });
  }

  function ensurePet(width, height) {
    if (pet && dims && dims.width === width && dims.height === height) return pet;
    if (pet) {
      try {
        pet.dispose();
      } catch {}
      pet = null;
    }
    const next = new Pet3D(width, height);
    const breed = (state.settings && state.settings.breed) || "black";
    next.setBreed(breed, state.settings);
    pet = next;
    dims = { width, height };
    return pet;
  }

  // Send the 3D renderer's projected hit regions to Rust when they change
  // (they take precedence over the 2D frontend's regions).
  function flushHitRegions() {
    if (!pet || !pet.regionsDirty) return;
    pet.regionsDirty = false;
    const regions = pet.hitRegionsRaw || [];
    const log = (window.__flushLog = window.__flushLog || []);
    origInvoke("set_hit_regions_3d", { regions })
      .then((r) => log.push(["ok", regions.length, r === undefined ? null : r]))
      .catch((err) => log.push(["ERR", String(err), regions.length]));
  }

  // The Tauri IPC bridge (__TAURI_INTERNALS__) is frozen/non-writable, so we
  // intercept the pixel readback of the original CPU-surface renderer instead:
  // its offscreen 2D canvas is hooked at getImageData() and served our 3D
  // frame (the original code still computes the dirty rect and calls
  // present_win7_frame itself).
  const origGetImageData = CanvasRenderingContext2D.prototype.getImageData;
  const surfaceContexts = new WeakSet();
  function isSurfaceContext(ctx) {
    if (surfaceContexts.has(ctx)) return true;
    const canvas = ctx.canvas;
    if (!canvas || canvas.isConnected) return false;
    if (canvas.width < 480 || canvas.height < 380) return false;
    const ratio = canvas.width / canvas.height;
    if (Math.abs(ratio - LOGICAL_W / LOGICAL_H) > 0.03) return false;
    surfaceContexts.add(ctx);
    return true;
  }
  CanvasRenderingContext2D.prototype.getImageData = function (x, y, w, h) {
    if (!state.fallback2d) {
      try {
        if (isSurfaceContext(this)) {
          const p = ensurePet(this.canvas.width, this.canvas.height);
          p.update(performance.now(), state);
          p.render();
          flushHitRegions();
          state.lastOrigPresent = performance.now();
          state.lastPresentAny = state.lastOrigPresent;
          return p.readImageData(x, y, w, h);
        }
      } catch (err) {
        console.warn("[pawclack3d] 3D render failed, falling back to 2D:", err);
        state.fallback2d = true;
        origInvoke("set_hit_regions_3d", { regions: [] }).catch(() => {});
        try {
          pet && pet.dispose();
        } catch {}
        pet = null;
      }
    }
    return origGetImageData.call(this, x, y, w, h);
  };

  listen("pet-input", (payload) => {
    state.input = payload;
  }, "main");
  listen("pet-settings", (payload) => {
    if (payload) state.settings = payload;
  });
  listen("pet-action", (payload) => {
    if (payload === "hide") state.actionHidden = true;
    else if (payload === "show") state.actionHidden = false;
  });
  listen("dj-audio", (payload) => {
    state.audio = payload;
  });
  listen("gamepad-frame", (payload) => {
    state.gamepad = payload;
  });

  const syncState = () => {
    origInvoke("get_state")
      .then((s) => {
        if (!s) return;
        if (s.settings) state.settings = s.settings;
        if (s.input) state.input = s.input;
        if (typeof s.hidden === "boolean") state.hidden = s.hidden;
      })
      .catch(() => {});
  };
  syncState();
  setInterval(syncState, 1200);

  const syncPose = () => {
    origInvoke("get_display_pose")
      .then((p) => {
        if (p) state.displayPose = p;
      })
      .catch(() => {});
  };
  syncPose();
  setInterval(syncPose, 250);

  function tick(now) {
    requestAnimationFrame(tick);
    if (!pet || state.fallback2d) return;
    try {
      pet.update(now, state);
      flushHitRegions();
      pet.render();
      // Top up the frame rate while the original 2D loop is idle (30 fps) or
      // during hover rotation, but only while the original loop is alive and
      // the pet is not hidden.
      if (
        now - state.lastPresentAny > 22 &&
        now - state.lastOrigPresent < 700 &&
        !state.hidden &&
        !state.actionHidden &&
        pet.frame
      ) {
        state.lastPresentAny = now;
        sendFrame(pet.frame, dims.width, dims.height).catch(() => {});
      }
    } catch (err) {
      console.warn("[pawclack3d] tick failed, falling back to 2D:", err);
      state.fallback2d = true;
      origInvoke("set_hit_regions_3d", { regions: [] }).catch(() => {});
      try {
        pet && pet.dispose();
      } catch {}
      pet = null;
    }
  }
  requestAnimationFrame(tick);

  // Debug / test handle (used by the CDP test scripts, harmless in production).
  window.__pawclack3d = {
    get ready() {
      return !!pet && !state.fallback2d;
    },
    get state() {
      return state;
    },
    get pet() {
      return pet;
    },
  };
}

const INTERNALS = window.__TAURI_INTERNALS__;
if (INTERNALS && typeof INTERNALS.invoke === "function") {
  bootstrap();
}
