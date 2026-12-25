import {
  B as _0x31f39a,
  g as _0x5a9fab,
  t as _0x114142,
  l as _0x3ddd06,
  C as _0x586bd0,
  c as _0xf0c38d,
  i as _0x37b9fc,
  D as _0x2182f5,
  K as _0x3d846f,
  L as _0x40de9f,
  k as _0xca2a1a,
  m as _0xe8358c,
  S as _0x85b4eb,
  h as _0x3192fc,
  p as _0x15f4f0,
  j as _0x46b9c0,
  f as _0x4aadc9,
} from "./c-DwdWpPjb.js";
const ko = Object.keys(_0x31f39a);
function ao(_0xfd7e08, _0x55b4c8, _0x3d25c5 = _0x3ddd06()) {
  return _0xfd7e08.breedNames?.[_0x55b4c8] || _0x114142(_0x3d25c5).general.breeds[_0x55b4c8];
}
function Ha(_0x1081f9, _0x36f346, _0x125e42) {
  if (!ko.includes(_0x36f346)) {
    return "unknown";
  }
  if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(_0x1081f9)) {
    return "invalid";
  }
  const _0x3d4e9f = _0x1081f9.trim();
  if (!_0x3d4e9f) {
    return "empty";
  }
  if ([..._0x3d4e9f].length > 16) {
    return "long";
  }
  const _0xa33bcd = _0x3d4e9f.toLowerCase();
  for (const _0x4e47d9 of ko) {
    if (
      _0x4e47d9 !== _0x36f346 &&
      (_0x125e42[_0x4e47d9]?.trim().toLowerCase() === _0xa33bcd ||
        Object.values(_0x5a9fab).some((_0x387af3) => _0x387af3.general.breeds[_0x4e47d9].toLowerCase() === _0xa33bcd))
    ) {
      return "duplicate";
    }
  }
  return null;
}
function Ho(_0x141fdc, _0x226bb8) {
  const _0x239da6 = {
    ..._0x141fdc,
  };
  const _0x59c81d = _0x239da6;
  for (const [_0x583f5f, _0x51f36e] of Object.entries(_0x226bb8)) {
    if (!ko.includes(_0x583f5f)) {
      throw "cat-name-unknown";
    }
    if (typeof _0x51f36e != "string") {
      throw "cat-name-invalid";
    }
    if (_0x51f36e === "") {
      delete _0x59c81d[_0x583f5f];
    } else {
      _0x59c81d[_0x583f5f] = _0x51f36e;
    }
  }
  for (const [_0x16f4c4, _0x126e8a] of Object.entries(_0x59c81d)) {
    const _0x1f1818 = Ha(_0x126e8a, _0x16f4c4, _0x59c81d);
    if (_0x1f1818) {
      throw `cat-name-${_0x1f1818}`;
    }
    _0x59c81d[_0x16f4c4] = _0x126e8a.trim();
  }
  return _0x59c81d;
}
const ne = {
  x: 118,
  y: 331,
  width: 276,
  height: 76,
};
const wo = 66;
const Ds = 0;
const Ws = 52;
const vr = 8;
const Ya = 11.8;
const Ft = ne.x + ne.width / 2;
const Va = ne.y + ne.height;
const ut = 520;
const Xa = 0.68;
const Ja = 340;
function $t(_0x4a1e72, _0xd5a76d, _0x28ed83 = 0) {
  const _0x14b1db = ut / (ut + Va - _0xd5a76d);
  const _0x5bcf7f = (_0x4a1e72 - Ft) * _0x14b1db;
  const _0xe0a9ab = {
    x: Ft + _0x5bcf7f,
    y: Ja + (_0xd5a76d - ne.y) * Xa * _0x14b1db - _0x28ed83 * _0x14b1db,
  };
  return _0xe0a9ab;
}
function mr(_0x375321) {
  const _0x4b3acb = _0x375321.y - Ja;
  const _0x50981a = ne.y + (_0x4b3acb * (ut + ne.height)) / (ut * Xa + _0x4b3acb);
  const _0x1606a2 = {
    x: Ft + ((_0x375321.x - Ft) * (ut + Va - _0x50981a)) / ut,
    y: _0x50981a,
  };
  return _0x1606a2;
}
function Is(_0x4b3c9a, _0x30b7e8, _0x5ab2dd, _0x3e24d5, _0x6de683) {
  return [
    $t(_0x4b3c9a, _0x30b7e8, _0x6de683),
    $t(_0x4b3c9a + _0x5ab2dd, _0x30b7e8, _0x6de683),
    $t(_0x4b3c9a + _0x5ab2dd, _0x30b7e8 + _0x3e24d5, _0x6de683),
    $t(_0x4b3c9a, _0x30b7e8 + _0x3e24d5, _0x6de683),
  ];
}
const so = [
  ["Escape", "esc"],
  ...Array.from(
    {
      length: 12,
    },
    (_0xdbc6f3, _0xb1c0b3) => [`F${_0xb1c0b3 + 1}`, `F${_0xb1c0b3 + 1}`],
  ),
  ["Delete", "del"],
];
const no = "1234567890".split("").map((_0x3360ca) => [`Digit${_0x3360ca}`, _0x3360ca]);
const io = "QWERTYUIOP".split("").map((_0x1145ca) => [`Key${_0x1145ca}`, _0x1145ca]);
const ro = "ASDFGHJKL".split("").map((_0x279712) => [`Key${_0x279712}`, _0x279712]);
const lo = "ZXCVBNM".split("").map((_0x6421f0) => [`Key${_0x6421f0}`, _0x6421f0]);
const zs = new Set(["gb", "fr", "de", "es"]);
const Gs = {
  us: "ansi",
  gb: "iso",
  fr: "iso",
  de: "iso",
  ja: "jis",
  ko: "ansi",
  ru: "ansi",
  es: "iso",
  uk: "ansi",
};
const ja = {
  us: {
    Backquote: "`",
    Minus: "−",
    Equal: "=",
  },
  gb: {
    Backquote: "`",
    Minus: "−",
    Equal: "=",
    Backslash: "#",
    IntlBackslash: "\\",
  },
  fr: {
    Backquote: "²",
    Digit1: "&",
    Digit2: "é",
    Digit3: '"',
    Digit4: "'",
    Digit5: "(",
    Digit6: "-",
    Digit7: "è",
    Digit8: "_",
    Digit9: "ç",
    Digit0: "à",
    Minus: ")",
    Equal: "=",
    KeyQ: "A",
    KeyW: "Z",
    BracketLeft: "^",
    BracketRight: "$",
    KeyA: "Q",
    Semicolon: "M",
    Quote: "ù",
    Backslash: "*",
    IntlBackslash: "<",
    KeyZ: "W",
    KeyM: ",",
    Comma: ";",
    Period: ":",
    Slash: "!",
  },
  de: {
    Backquote: "^",
    KeyY: "Z",
    KeyZ: "Y",
    Minus: "ß",
    Equal: "´",
    BracketLeft: "Ü",
    BracketRight: "+",
    Semicolon: "Ö",
    Quote: "Ä",
    Backslash: "#",
    IntlBackslash: "<",
    Slash: "−",
  },
  ja: {
    Backquote: "半/全",
    Minus: "−",
    Equal: "^",
    IntlYen: "¥",
    BracketLeft: "@",
    BracketRight: "[",
    Semicolon: ";",
    Quote: ":",
    Backslash: "]",
    IntlRo: "_",
    Lang1: "かな",
    Lang2: "英数",
    Convert: "変換",
    NonConvert: "無変換",
    KanaMode: "かな",
  },
  ko: {
    Backquote: "`",
    Minus: "−",
    Equal: "=",
    Backslash: "₩",
    KeyQ: "ㅂ",
    KeyW: "ㅈ",
    KeyE: "ㄷ",
    KeyR: "ㄱ",
    KeyT: "ㅅ",
    KeyY: "ㅛ",
    KeyU: "ㅕ",
    KeyI: "ㅑ",
    KeyO: "ㅐ",
    KeyP: "ㅔ",
    KeyA: "ㅁ",
    KeyS: "ㄴ",
    KeyD: "ㅇ",
    KeyF: "ㄹ",
    KeyG: "ㅎ",
    KeyH: "ㅗ",
    KeyJ: "ㅓ",
    KeyK: "ㅏ",
    KeyL: "ㅣ",
    KeyZ: "ㅋ",
    KeyX: "ㅌ",
    KeyC: "ㅊ",
    KeyV: "ㅍ",
    KeyB: "ㅠ",
    KeyN: "ㅜ",
    KeyM: "ㅡ",
    Lang1: "한/영",
    Lang2: "한자",
  },
  ru: {
    Backquote: "Ё",
    IntlBackslash: "Ё",
    Minus: "−",
    Equal: "=",
    Backslash: "\\",
    KeyQ: "Й",
    KeyW: "Ц",
    KeyE: "У",
    KeyR: "К",
    KeyT: "Е",
    KeyY: "Н",
    KeyU: "Г",
    KeyI: "Ш",
    KeyO: "Щ",
    KeyP: "З",
    BracketLeft: "Х",
    BracketRight: "Ъ",
    KeyA: "Ф",
    KeyS: "Ы",
    KeyD: "В",
    KeyF: "А",
    KeyG: "П",
    KeyH: "Р",
    KeyJ: "О",
    KeyK: "Л",
    KeyL: "Д",
    Semicolon: "Ж",
    Quote: "Э",
    KeyZ: "Я",
    KeyX: "Ч",
    KeyC: "С",
    KeyV: "М",
    KeyB: "И",
    KeyN: "Т",
    KeyM: "Ь",
    Comma: "Б",
    Period: "Ю",
    Slash: ".",
  },
  es: {
    Backquote: "º",
    Minus: "'",
    Equal: "¡",
    BracketLeft: "`",
    BracketRight: "+",
    Semicolon: "Ñ",
    Quote: "´",
    Backslash: "Ç",
    IntlBackslash: "<",
    Slash: "−",
  },
  uk: {
    Backquote: "ʼ",
    IntlBackslash: "Ґ",
    Minus: "−",
    Equal: "=",
    Backslash: "Ґ",
    KeyQ: "Й",
    KeyW: "Ц",
    KeyE: "У",
    KeyR: "К",
    KeyT: "Е",
    KeyY: "Н",
    KeyU: "Г",
    KeyI: "Ш",
    KeyO: "Щ",
    KeyP: "З",
    BracketLeft: "Х",
    BracketRight: "Ї",
    KeyA: "Ф",
    KeyS: "І",
    KeyD: "В",
    KeyF: "А",
    KeyG: "П",
    KeyH: "Р",
    KeyJ: "О",
    KeyK: "Л",
    KeyL: "Д",
    Semicolon: "Ж",
    Quote: "Є",
    KeyZ: "Я",
    KeyX: "Ч",
    KeyC: "С",
    KeyV: "М",
    KeyB: "И",
    KeyN: "Т",
    KeyM: "Ь",
    Comma: "Б",
    Period: "Ю",
    Slash: ".",
  },
};
const Yo = {
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
  Insert: "Ins",
  Delete: "Del",
  Home: "Home",
  End: "End",
  PageUp: "PgUp",
  PageDown: "PgDn",
  PrintScreen: "PrtSc",
  ScrollLock: "ScrLk",
  Pause: "Pause",
  NumLock: "NumLk",
  ContextMenu: "Menu",
  Fn: "Fn",
  NumpadAdd: "Num +",
  NumpadSubtract: "Num −",
  NumpadMultiply: "Num ×",
  NumpadDivide: "Num ÷",
  NumpadDecimal: "Num .",
  NumpadEqual: "Num =",
  NumpadComma: "Num ,",
};
const Vo = {
  IntlBackslash: "ShiftLeft",
  IntlYen: "Backslash",
  IntlRo: "Slash",
  Lang1: "AltRight",
  Lang2: "AltLeft",
  Convert: "Space",
  NonConvert: "Space",
  KanaMode: "AltRight",
  ContextMenu: "ControlRight",
  NumpadEnter: "Enter",
};
function ot() {
  if (typeof navigator !== "undefined" && /^Win/i.test(navigator.platform)) {
    return "windows";
  } else {
    return "macos";
  }
}
function mt(_0xc7ed65, _0x5bf046) {
  if (_0xc7ed65 && _0xc7ed65 !== "auto") {
    return _0xc7ed65;
  } else {
    return _0x5bf046 ?? "us";
  }
}
function Ks(_0x4b731a) {
  if (_0x4b731a === "windows") {
    return [
      ["ControlLeft", "Ctrl", 1.35],
      ["MetaLeft", "Win", 1.25],
      ["AltLeft", "Alt", 1.3],
      ["Space", "", 5.5],
      ["AltRight", "Alt", 1.25],
      ["MetaRight", "Win", 1.25],
      ["ControlRight", "Ctrl", 1],
      ["ArrowLeft", "←"],
      ["ArrowDown", "↓"],
      ["ArrowRight", "→"],
    ];
  } else {
    return [
      ["ControlLeft", "⌃", 1.35],
      ["AltLeft", "⌥", 1.2],
      ["MetaLeft", "⌘", 1.35],
      ["Space", "", 5.5],
      ["MetaRight", "⌘", 1.3],
      ["AltRight", "⌥", 1.2],
      ["ControlRight", "⌃", 1],
      ["ArrowLeft", "←"],
      ["ArrowDown", "↓"],
      ["ArrowRight", "→"],
    ];
  }
}
function Os(_0x27ba56, _0x4a37db) {
  const _0x4e286e = Ks(_0x4a37db);
  if (_0x27ba56 === "iso") {
    return [
      so,
      [["Backquote", "`"], ...no, ["Minus", "−"], ["Equal", "="], ["Backspace", "⌫", 2]],
      [["Tab", "⇥", 1.35], ...io, ["BracketLeft", "["], ["BracketRight", "]"], ["EnterUpper", "", 1.45]],
      [["CapsLock", "⇪", 1.7], ...ro, ["Semicolon", ";"], ["Quote", "'"], ["Backslash", "#"], ["Enter", "↵", 1.1]],
      [
        ["ShiftLeft", "⇧", 1.15],
        ["IntlBackslash", "<"],
        ...lo,
        ["Comma", ","],
        ["Period", "."],
        ["Slash", "/"],
        ["ShiftRight", "⇧", 2.65],
      ],
      _0x4e286e,
    ];
  } else if (_0x27ba56 === "jis") {
    return [
      so,
      [["Backquote", "半/全"], ...no, ["Minus", "−"], ["Equal", "^"], ["IntlYen", "¥"], ["Backspace", "⌫", 1.5]],
      [["Tab", "⇥", 1.35], ...io, ["BracketLeft", "@"], ["BracketRight", "["], ["EnterUpper", "", 1.45]],
      [["CapsLock", "英数", 1.7], ...ro, ["Semicolon", ";"], ["Quote", ":"], ["Backslash", "]"], ["Enter", "↵", 1.1]],
      [
        ["ShiftLeft", "⇧", 2],
        ...lo,
        ["Comma", ","],
        ["Period", "."],
        ["Slash", "/"],
        ["IntlRo", "_"],
        ["ShiftRight", "⇧", 1.8],
      ],
      _0x4e286e,
    ];
  } else {
    return [
      so,
      [["Backquote", "`"], ...no, ["Minus", "−"], ["Equal", "="], ["Backspace", "⌫", 2]],
      [["Tab", "⇥", 1.35], ...io, ["BracketLeft", "["], ["BracketRight", "]"], ["Backslash", "\\", 1.45]],
      [["CapsLock", "⇪", 1.7], ...ro, ["Semicolon", ";"], ["Quote", "'"], ["Enter", "↵", 2.1]],
      [["ShiftLeft", "⇧", 2.15], ...lo, ["Comma", ","], ["Period", "."], ["Slash", "/"], ["ShiftRight", "⇧", 2.65]],
      _0x4e286e,
    ];
  }
}
const Co = 11;
const ct = 9.2;
const es = 5.5;
function qs(_0x33a81b) {
  const _0x323052 = (wo - 4) / 4;
  const _0x6d380c = (_0x59ab34) => ne.y + ne.height - es - _0x59ab34 * Co - ct;
  const _0xc36d7a = (_0x225928, _0x5f0617, _0x5a6678, _0xf82e8e, _0x2b89f0 = 1, _0x594931 = 1) => {
    const _0x314624 = _0x2b89f0 * _0x323052 - 1.8;
    const _0x2c986a = _0x594931 === 1 ? ct : ct + (_0x594931 - 1) * Co;
    const _0x5c0ffe = _0x6d380c(_0xf82e8e + _0x594931 - 1);
    const _0x22be52 = _0x33a81b + wo - 2 - (_0x5a6678 + _0x2b89f0) * _0x323052 + 0.9;
    const _0x10e458 = {
      code: _0x225928,
      label: _0x5f0617,
      x: _0x22be52,
      y: _0x5c0ffe,
      width: _0x314624,
      height: _0x2c986a,
      side: "left",
    };
    return _0x10e458;
  };
  return [
    _0xc36d7a("Home", "Hm", 0, 0),
    _0xc36d7a("End", "End", 1, 0),
    _0xc36d7a("PageUp", "PU", 2, 0),
    _0xc36d7a("PageDown", "PD", 3, 0),
    _0xc36d7a("NumLock", "Num", 0, 1),
    _0xc36d7a("NumpadDivide", "/", 1, 1),
    _0xc36d7a("NumpadMultiply", "×", 2, 1),
    _0xc36d7a("NumpadSubtract", "−", 3, 1),
    _0xc36d7a("Numpad7", "7", 0, 2),
    _0xc36d7a("Numpad8", "8", 1, 2),
    _0xc36d7a("Numpad9", "9", 2, 2),
    _0xc36d7a("NumpadAdd", "+", 3, 2, 1, 2),
    _0xc36d7a("Numpad4", "4", 0, 3),
    _0xc36d7a("Numpad5", "5", 1, 3),
    _0xc36d7a("Numpad6", "6", 2, 3),
    _0xc36d7a("Numpad1", "1", 0, 4),
    _0xc36d7a("Numpad2", "2", 1, 4),
    _0xc36d7a("Numpad3", "3", 2, 4),
    _0xc36d7a("NumpadEnter", "↵", 3, 4, 1, 2),
    _0xc36d7a("Numpad0", "0", 0, 5, 2, 1),
    _0xc36d7a("NumpadDecimal", ".", 2, 5),
  ];
}
function Fs(_0x19fb90, _0x1948e4 = false) {
  const _0x31bcba = _0x1948e4 ? Ws : 0;
  const _0x35fdc6 = _0x19fb90.flatMap((_0x5a82f6, _0x2b14b8) => {
    const _0x92d242 = _0x5a82f6.reduce((_0x5c31db, _0x4c3706) => _0x5c31db + (_0x4c3706[2] ?? 1), 0);
    const _0x271d70 = (ne.width - 12) / _0x92d242;
    let _0x46626f = 0;
    return _0x5a82f6.flatMap(([_0x52ad86, _0x28001f, _0x304ca5 = 1]) => {
      const _0x28162b = _0x304ca5 * _0x271d70 - 2;
      const _0x1524b7 = {
        code: _0x52ad86,
        label: _0x28001f,
        x: ne.x + _0x31bcba + ne.width - 6 - _0x46626f * _0x271d70 - _0x28162b,
        y: ne.y + ne.height - es - _0x2b14b8 * Co - ct,
        width: _0x28162b,
        height: ct,
        side: _0x46626f + _0x304ca5 / 2 < _0x92d242 / 2 ? "right" : "left",
      };
      _0x46626f += _0x304ca5;
      if (_0x52ad86 === "ArrowDown") {
        const _0x5056a4 = (ct - 1) / 2;
        const _0x3bb8ea = {
          ..._0x1524b7,
        };
        _0x3bb8ea.height = _0x5056a4;
        const _0x18d203 = {
          ..._0x1524b7,
        };
        _0x18d203.code = "ArrowUp";
        _0x18d203.label = "↑";
        _0x18d203.y = _0x1524b7.y + _0x5056a4 + 1;
        _0x18d203.height = _0x5056a4;
        return [_0x3bb8ea, _0x18d203];
      }
      return [_0x1524b7];
    });
  });
  const _0x37088c = _0x35fdc6.find((_0x2fbcce) => _0x2fbcce.code === "EnterUpper");
  const _0x233e81 = _0x37088c
    ? (() => {
        const _0x10928b = _0x35fdc6.find((_0x1890a1) => _0x1890a1.code === "Enter");
        _0x10928b.extension = {
          width: _0x37088c.width,
          height: _0x37088c.y + _0x37088c.height - _0x10928b.y - _0x10928b.height,
        };
        return _0x35fdc6.filter((_0x28e31e) => _0x28e31e !== _0x37088c);
      })()
    : _0x35fdc6;
  if (!_0x1948e4) {
    return _0x233e81;
  }
  const _0x3ad23d = ne.x + _0x31bcba - Ds - wo;
  return [..._0x233e81, ...qs(_0x3ad23d)];
}
const Xo = new Map();
function Xt(_0x2a11b1, _0x47f33a, _0x8d3714 = false) {
  const _0x1399ab = Gs[_0x2a11b1];
  const _0x4e56d1 = `${_0x1399ab}:${_0x47f33a}:${_0x8d3714 ? 1 : 0}`;
  let _0x5c8414 = Xo.get(_0x4e56d1);
  if (!_0x5c8414) {
    const _0x39b30b = Fs(Os(_0x1399ab, _0x47f33a), _0x8d3714);
    _0x5c8414 = {
      keys: _0x39b30b,
      index: new Map(_0x39b30b.map((_0x3ff418) => [_0x3ff418.code, _0x3ff418])),
    };
    Xo.set(_0x4e56d1, _0x5c8414);
  }
  return _0x5c8414;
}
for (const e of ["macos", "windows"]) {
  for (const a of _0x586bd0) {
    Xt(a, e);
  }
}
Xt("us", "macos").keys;
function Sr(_0x3c6896 = "us", _0x2dd0ec = ot(), _0x1783ee = false) {
  return Xt(mt(_0x3c6896), _0x2dd0ec, _0x1783ee).keys;
}
function Mo(_0x173bef, _0x4ec910 = "us", _0x1111ca = ot(), _0x4edfec = false) {
  return Xt(mt(_0x4ec910), _0x1111ca, _0x4edfec).index.get(_0x173bef);
}
function ts(_0x1d45cf, _0x17c4bb, _0x422b6f, _0x452fa5, _0x3182b1) {
  const _0x51ae8b = _0x114142().keys;
  if (_0x422b6f === "windows") {
    switch (_0x1d45cf) {
      case "MetaLeft":
      case "MetaRight":
        return "Win";
      case "AltLeft":
        return "Alt";
      case "AltRight":
        if (zs.has(_0x17c4bb)) {
          return "AltGr";
        } else if (_0x17c4bb === "ko") {
          return "한/영";
        } else {
          return "Alt";
        }
      case "ControlLeft":
      case "ControlRight":
        return "Ctrl";
      case "ShiftLeft":
      case "ShiftRight":
        if (_0x452fa5 && _0x3182b1) {
          return "⇧";
        } else {
          return "Shift";
        }
      case "CapsLock":
        if (_0x17c4bb === "ja") {
          return "英数";
        } else {
          return "Caps";
        }
      case "Tab":
        return "Tab";
      case "Escape":
        return "Esc";
      case "Backspace":
        if (_0x452fa5) {
          return _0x51ae8b.caps.Backspace ?? "⌫";
        } else {
          return _0x51ae8b.words.Backspace ?? "Backspace";
        }
      case "Enter":
      case "NumpadEnter":
        if (_0x452fa5) {
          if (_0x3182b1) {
            return "↵";
          } else {
            return _0x51ae8b.caps.Enter ?? "↵";
          }
        } else {
          return _0x51ae8b.words.Enter ?? "Enter";
        }
    }
    return;
  }
  switch (_0x1d45cf) {
    case "MetaLeft":
    case "MetaRight":
      return "⌘";
    case "AltLeft":
    case "AltRight":
      return "⌥";
    case "ControlLeft":
    case "ControlRight":
      return "⌃";
    case "ShiftLeft":
    case "ShiftRight":
      return "⇧";
    case "CapsLock":
      if (_0x17c4bb === "ja") {
        return "英数";
      } else {
        return _0x51ae8b.caps.CapsLock ?? "⇪";
      }
    case "Tab":
      return _0x51ae8b.caps.Tab ?? "⇥";
    case "Escape":
      return "Esc";
    case "Backspace":
      if (_0x452fa5) {
        return _0x51ae8b.caps.Backspace ?? "⌫";
      } else {
        return _0x51ae8b.words.Backspace ?? _0x51ae8b.caps.Backspace ?? "⌫";
      }
    case "Enter":
    case "NumpadEnter":
      if (_0x452fa5) {
        if (_0x3182b1) {
          return "↵";
        } else {
          return _0x51ae8b.caps.Enter ?? "↵";
        }
      } else {
        return _0x51ae8b.words.Enter ?? _0x51ae8b.caps.Enter ?? "↵";
      }
  }
}
function kr(_0x76e5f9, _0x3619e7 = "us", _0x296ec0 = ot()) {
  const _0x1dbd03 = mt(_0x3619e7);
  const _0x40717c = ja[_0x1dbd03][_0x76e5f9];
  if (_0x40717c !== undefined) {
    return _0x40717c;
  }
  const _0x3758df = _0x114142().keys.words[_0x76e5f9];
  if (_0x3758df !== undefined) {
    return _0x3758df;
  }
  const _0x4adbe7 = ts(_0x76e5f9, _0x1dbd03, _0x296ec0, false, false);
  if (_0x4adbe7 !== undefined) {
    return _0x4adbe7;
  } else if (Yo[_0x76e5f9]) {
    return Yo[_0x76e5f9];
  } else if (/^Numpad\d$/.test(_0x76e5f9)) {
    return `Num ${_0x76e5f9.slice(6)}`;
  } else {
    return Zs(_0x76e5f9, _0x1dbd03, _0x296ec0);
  }
}
function Zs(_0x1ad4fe, _0x4ee275 = "us", _0x77bf1c = ot(), _0xe28640 = false) {
  const _0x146999 = mt(_0x4ee275);
  const _0x2bfc8e = ja[_0x146999][_0x1ad4fe];
  if (_0x2bfc8e !== undefined) {
    return _0x2bfc8e;
  }
  const _0x352d12 = Mo(_0x1ad4fe, _0x146999, _0x77bf1c, _0xe28640);
  const _0x3f8dd9 = !!_0x352d12 && !!(_0x352d12.width < 16);
  const _0xdaf417 = ts(_0x1ad4fe, _0x146999, _0x77bf1c, true, _0x3f8dd9);
  if (_0xdaf417 !== undefined) {
    return _0xdaf417;
  } else {
    return (
      _0x114142().keys.caps[_0x1ad4fe] ??
      _0x114142().keys.words[_0x1ad4fe] ??
      _0x352d12?.label ??
      _0x1ad4fe.replace(/^(Key|Digit)/, "").replace(/Left|Right/g, "")
    );
  }
}
function uo(_0x4012eb, _0xc6cec = "us", _0xa349d4 = ot(), _0x37f404 = false) {
  const _0xae01ed = mt(_0xc6cec);
  const _0x477cb0 =
    Mo(_0x4012eb, _0xae01ed, _0xa349d4, _0x37f404) ??
    (Vo[_0x4012eb] ? Mo(Vo[_0x4012eb], _0xae01ed, _0xa349d4, _0x37f404) : undefined);
  if (_0x477cb0) {
    return {
      ...$t(_0x477cb0.x + _0x477cb0.width / 2, _0x477cb0.y + _0x477cb0.height / 2, Ya),
      side: _0x477cb0.side,
    };
  } else {
    return undefined;
  }
}
const Lt = "0.2.45";
const ho = "clack-clack.preview.breed";
const Jo = ["MouseLeft", "MouseMiddle", "MouseRight", "MouseBack", "MouseForward"];
const jo = ["handoverAnimation", "duelVoice", "autoSwap", "mirrorMode", "keyboardSound", "mouseSound"];
const fo = [
  "black",
  "siamese",
  "huangzongzi",
  "wangcai",
  "tuxedo",
  "ragdoll",
  "bengal",
  "lihua",
  "calico",
  "blue",
  "bluewhite",
  "golden",
  "silver",
  "amshort",
  "lioncat",
];
const te = "__TAURI_INTERNALS__" in window;
const Je = te && navigator.platform.startsWith("Win");
class Us {
  constructor() {
    this.cleanups = [];
  }
  async start(_0x1d65df, _0x5a6f5c, _0x352d44) {
    this.cleanups.push(
      await _0xf0c38d("pet-input", (_0x13a97e) => _0x1d65df(_0x13a97e.payload), {
        target: "main",
      }),
    );
    this.cleanups.push(await _0xf0c38d("pet-settings", (_0xb054f6) => _0x5a6f5c(_0xb054f6.payload)));
    this.cleanups.push(await _0xf0c38d("pet-action", (_0x4518e1) => _0x352d44(_0x4518e1.payload)));
    return _0x37b9fc("get_state");
  }
  updateSettings(_0x3e5e5a) {
    const _0x12d02a = {
      patch: _0x3e5e5a,
    };
    return _0x37b9fc("update_settings", _0x12d02a);
  }
  hitRegions(_0x406d38) {
    const _0x392ae2 = {
      regions: _0x406d38,
    };
    return _0x37b9fc("set_hit_regions", _0x392ae2);
  }
  async permission(_0x3b2802, _0x354e84 = false) {
    const _0xd69d80 = {
      kind: _0x3b2802,
    };
    return _0x37b9fc(_0x354e84 ? "open_privacy_settings" : "request_permission", _0xd69d80);
  }
  drag() {
    return _0x37b9fc("begin_drag");
  }
  checkUpdate() {
    return _0x37b9fc("check_update");
  }
  async downloadUpdate(_0x3eae55) {
    const _0x56e8d9 = {
      file: _0x3eae55,
    };
    return (await _0x37b9fc("download_update", _0x56e8d9)).path;
  }
  cancelUpdate() {
    return _0x37b9fc("cancel_update");
  }
  revealDownload(_0x400286) {
    const _0x32bddd = {
      path: _0x400286,
    };
    return _0x37b9fc("reveal_download", _0x32bddd);
  }
  openLink(_0xaabca8) {
    const _0x1c1573 = {
      url: _0xaabca8,
    };
    return _0x37b9fc("open_link", _0x1c1573);
  }
  autostartEnabled() {
    return _0x37b9fc("autostart_enabled");
  }
  diagNote(_0x545e76) {
    const _0x3f2bcf = {
      note: _0x545e76,
    };
    return _0x37b9fc("diag_note", _0x3f2bcf);
  }
  rendererHeartbeat() {
    return _0x37b9fc("renderer_heartbeat");
  }
  showPetMenu() {
    return _0x37b9fc("show_pet_menu");
  }
  presentWin7Frame(_0x2a32bf, _0x3c06c0, _0x282499, _0x2350da, _0x4ae8ed, _0x599f60, _0x2137ab) {
    const _0x1ead82 = new Uint8Array(_0x2a32bf.buffer, _0x2a32bf.byteOffset, _0x2a32bf.byteLength);
    return _0x37b9fc("present_win7_frame", _0x1ead82, {
      headers: {
        "x-width": String(_0x3c06c0),
        "x-height": String(_0x282499),
        "x-rx": String(_0x2350da),
        "x-ry": String(_0x4ae8ed),
        "x-rw": String(_0x599f60),
        "x-rh": String(_0x2137ab),
      },
    });
  }
  petHidden() {
    return _0x37b9fc("pet_hidden");
  }
  setPetHidden(_0x119485) {
    const _0x14fea3 = {
      hidden: _0x119485,
    };
    return _0x37b9fc("set_pet_hidden", _0x14fea3);
  }
  pickFullscreenApp() {
    return _0x37b9fc("pick_fullscreen_app");
  }
  listRunningApps() {
    return _0x37b9fc("list_running_apps");
  }
  setAutostart(_0x1e4562) {
    const _0x6d8e22 = {
      enabled: _0x1e4562,
    };
    return _0x37b9fc("set_autostart", _0x6d8e22);
  }
  async onUpdateProgress(_0x2a42cd) {
    return _0xf0c38d("update-progress", (_0x202aec) => _0x2a42cd(_0x202aec.payload));
  }
  reset() {
    return _0x37b9fc("reset_position");
  }
  resetWindowBounds(_0x12a7af, _0x173666) {
    const _0x479da9 = {
      width: _0x12a7af,
      height: _0x173666,
    };
    return _0x37b9fc("reset_window_bounds", _0x479da9);
  }
  quit() {
    return _0x37b9fc("quit_app");
  }
  demo() {}
  dispose() {
    this.cleanups.forEach((_0x235eb4) => _0x235eb4());
    this.cleanups = [];
  }
}
const ea = () => ({
  inputMonitoring: false,
  accessibility: false,
  supported: false,
  listenerRunning: false,
  message: _0x114142().toast.previewOnlyGlobal,
});
function Hs() {
  const _0xd9e036 = (typeof navigator !== "undefined" ? navigator.language : "").toLowerCase();
  if (_0xd9e036.startsWith("en-gb")) {
    return "gb";
  } else if (_0xd9e036.startsWith("fr")) {
    return "fr";
  } else if (_0xd9e036.startsWith("de")) {
    return "de";
  } else if (_0xd9e036.startsWith("ja")) {
    return "ja";
  } else if (_0xd9e036.startsWith("ko")) {
    return "ko";
  } else if (_0xd9e036.startsWith("ru")) {
    return "ru";
  } else if (_0xd9e036.startsWith("es")) {
    return "es";
  } else if (_0xd9e036.startsWith("uk")) {
    return "uk";
  } else {
    return "us";
  }
}
class Ys {
  constructor() {
    const _0x3a937e = {
      ..._0x2182f5,
    };
    this.settings = _0x3a937e;
    this.keys = new Set();
    this.buttons = new Set();
    this.pulses = [];
    this.cursor = {
      x: 345,
      y: 135,
    };
    this.seq = 0;
    this.pulseId = 0;
    this.onInput = null;
    this.onSettings = null;
    this.cleanups = [];
    this.timers = [];
    this.interval = null;
    this.autoSwapTimer = null;
    this.anonymousUntil = 0;
    this.capsLock = false;
  }
  syncAutoSwap() {
    if (this.autoSwapTimer) {
      clearInterval(this.autoSwapTimer);
      this.autoSwapTimer = null;
    }
    if (!this.settings.autoSwap) {
      return;
    }
    const _0x556293 = Math.min(1440, Math.max(1, Math.trunc(this.settings.autoSwapMinutes || 30))) * 60000;
    this.autoSwapTimer = setInterval(() => {
      const _0x5e8632 = fo[(fo.indexOf(this.settings.breed) + 1) % fo.length];
      this.settings = {
        ...this.settings,
        breed: _0x5e8632,
      };
      try {
        localStorage.setItem(ho, _0x5e8632);
      } catch {}
      this.onSettings?.(this.settings);
    }, _0x556293);
  }
  frame() {
    this.pulses = this.pulses.filter((_0x13e94c) => Date.now() - _0x13e94c.atMs < 1500).slice(-48);
    const _0xd0cd93 = this.settings.paused || this.settings.privacyMode;
    return {
      capsLock: !_0xd0cd93 && this.capsLock,
      inputLayout: Hs(),
      seq: ++this.seq,
      keys: _0xd0cd93 ? [] : [...this.keys],
      buttons: _0xd0cd93 ? [] : [...this.buttons],
      cursor: {
        ...this.cursor,
      },
      pulses: _0xd0cd93 ? [] : [...this.pulses],
      privacy: this.settings.privacyMode,
      typingActive: this.settings.privacyMode && !this.settings.paused && Date.now() < this.anonymousUntil,
      systemPrivacy: false,
      paused: this.settings.paused,
      permissions: ea(),
    };
  }
  pulse(_0x2e756b) {
    if (!this.settings.paused && !this.settings.privacyMode) {
      this.pulses.push({
        id: ++this.pulseId,
        code: _0x2e756b,
        atMs: Date.now(),
      });
    }
  }
  async start(_0x17cb49, _0x162eb7) {
    this.onInput = _0x17cb49;
    this.onSettings = _0x162eb7;
    try {
      const _0x1e9479 = localStorage.getItem(ho);
      if (_0x1e9479 && Object.prototype.hasOwnProperty.call(_0x31f39a, _0x1e9479)) {
        this.settings.breed = _0x1e9479;
      }
      const _0x1d1466 = (_0x174f69) => localStorage.getItem("clack-clack.preview." + _0x174f69);
      try {
        this.settings.breedNames = Ho({}, JSON.parse(_0x1d1466("breedNames") || "{}"));
      } catch {}
      const _0x4de3b7 = _0x1d1466("keyboardLayout");
      if (_0x4de3b7 && _0x3d846f.includes(_0x4de3b7)) {
        this.settings.keyboardLayout = _0x4de3b7;
      }
      const _0x10b45e = _0x1d1466("language");
      if (_0x10b45e && (_0x10b45e === "auto" || _0x40de9f.includes(_0x10b45e))) {
        this.settings.language = _0x10b45e;
      }
      const _0x1eb89c = _0x1d1466("keyboardTone");
      const _0x7f3980 = _0x1d1466("mouseTone");
      if (_0x1eb89c && Object.prototype.hasOwnProperty.call(_0xca2a1a, _0x1eb89c)) {
        this.settings.keyboardTone = _0x1eb89c;
      }
      if (_0x7f3980 && Object.prototype.hasOwnProperty.call(_0xe8358c, _0x7f3980)) {
        this.settings.mouseTone = _0x7f3980;
      }
      for (const _0x547aa1 of ["keyboardVolume", "mouseVolume"]) {
        const _0xfd9725 = _0x1d1466(_0x547aa1);
        const _0x1ea8e5 = Number(_0xfd9725);
        if (_0xfd9725 && Number.isInteger(_0x1ea8e5) && _0x1ea8e5 >= 0 && _0x1ea8e5 <= 100) {
          this.settings[_0x547aa1] = _0x1ea8e5;
        }
      }
      for (const _0x18c6fb of jo) {
        const _0x4ffd0b = localStorage.getItem("clack-clack.preview." + _0x18c6fb);
        if (_0x4ffd0b !== null) {
          this.settings[_0x18c6fb] = _0x4ffd0b !== "false";
        }
      }
      const _0x374efb = Number(_0x1d1466("autoSwapMinutes"));
      if (Number.isInteger(_0x374efb) && _0x374efb >= 1 && _0x374efb <= 1440) {
        this.settings.autoSwapMinutes = _0x374efb;
      }
    } catch {}
    this.syncAutoSwap();
    const _0x1f5627 = (_0xa518ae, _0x16ec74) => {
      window.addEventListener(_0xa518ae, _0x16ec74);
      this.cleanups.push(() => window.removeEventListener(_0xa518ae, _0x16ec74));
    };
    _0x1f5627("keydown", (_0x393f1b) => {
      this.capsLock = _0x393f1b.getModifierState("CapsLock");
      if (!_0x393f1b.target?.closest('input,button,[role="dialog"]') && !this.settings.paused) {
        if (this.settings.privacyMode) {
          this.anonymousUntil = Date.now() + 400;
          return;
        }
        if (!this.keys.has(_0x393f1b.code)) {
          this.pulse(_0x393f1b.code);
        }
        this.keys.add(_0x393f1b.code);
        if (["Space", "ArrowDown", "ArrowUp"].includes(_0x393f1b.code)) {
          _0x393f1b.preventDefault();
        }
      }
    });
    _0x1f5627("keyup", (_0x7adbc5) => {
      this.capsLock = _0x7adbc5.getModifierState("CapsLock");
      this.keys.delete(_0x7adbc5.code);
    });
    _0x1f5627("blur", () => {
      this.keys.clear();
      this.buttons.clear();
      this.pulses = [];
    });
    _0x1f5627("pointermove", (_0x573ecd) => {
      const _0x363760 = document.querySelector("canvas");
      if (!_0x363760) {
        return;
      }
      const _0xd8b1f7 = _0x363760.getBoundingClientRect();
      const _0x31d8ec = {
        x: ((_0x573ecd.clientX - _0xd8b1f7.left) * _0x85b4eb.width) / _0xd8b1f7.width,
        y: ((_0x573ecd.clientY - _0xd8b1f7.top) * _0x85b4eb.height) / _0xd8b1f7.height,
      };
      this.cursor = _0x31d8ec;
    });
    _0x1f5627("pointerdown", (_0x1df10d) => {
      if (
        _0x1df10d.target?.closest('button,input,[role="dialog"]') ||
        this.settings.paused ||
        this.settings.privacyMode
      ) {
        return;
      }
      const _0x375470 = Jo[_0x1df10d.button];
      if (_0x375470) {
        if (!this.buttons.has(_0x375470)) {
          this.pulse(_0x375470);
        }
        this.buttons.add(_0x375470);
      }
    });
    _0x1f5627("pointerup", (_0x2fd234) => {
      const _0x52c332 = Jo[_0x2fd234.button];
      if (_0x52c332) {
        this.buttons.delete(_0x52c332);
      }
    });
    _0x1f5627("wheel", (_0x388953) => {
      if (!_0x388953.target?.closest('[role="dialog"]')) {
        this.pulse(_0x388953.deltaY < 0 ? "WheelUp" : "WheelDown");
      }
    });
    this.interval = setInterval(() => this.onInput?.(this.frame()), 33);
    return {
      platform: ot(),
      settings: this.settings,
      input: this.frame(),
      version: Lt,
    };
  }
  async updateSettings(_0x3e1114) {
    const _0x8fa5a6 =
      _0x3e1114.autoSwap !== undefined || _0x3e1114.autoSwapMinutes !== undefined || _0x3e1114.breed !== undefined;
    const _0x541d5b = _0x3e1114.breedNames
      ? Ho(this.settings.breedNames, _0x3e1114.breedNames)
      : this.settings.breedNames;
    this.settings = {
      ...this.settings,
      ..._0x3e1114,
      breedNames: _0x541d5b,
    };
    if (this.settings.autoSwapMinutes !== undefined) {
      this.settings.autoSwapMinutes = Math.min(1440, Math.max(1, Math.trunc(this.settings.autoSwapMinutes || 30)));
    }
    try {
      if (_0x3e1114.breedNames) {
        localStorage.setItem("clack-clack.preview.breedNames", JSON.stringify(_0x541d5b));
      }
      if (_0x3e1114.breed) {
        localStorage.setItem(ho, _0x3e1114.breed);
      }
      for (const _0x3fcbf6 of [
        ...jo,
        "autoSwapMinutes",
        "language",
        "keyboardLayout",
        "keyboardTone",
        "mouseTone",
        "keyboardVolume",
        "mouseVolume",
      ]) {
        if (_0x3e1114[_0x3fcbf6] !== undefined) {
          localStorage.setItem("clack-clack.preview." + _0x3fcbf6, String(this.settings[_0x3fcbf6]));
        }
      }
    } catch {}
    if (_0x8fa5a6) {
      this.syncAutoSwap();
    }
    this.anonymousUntil = 0;
    if (this.settings.paused || this.settings.privacyMode) {
      this.keys.clear();
      this.buttons.clear();
      this.pulses = [];
    }
    this.onSettings?.(this.settings);
    return this.settings;
  }
  async hitRegions() {}
  async permission() {
    return ea();
  }
  async drag() {}
  async reset() {
    this.cursor = {
      x: 345,
      y: 135,
    };
  }
  async resetWindowBounds() {
    return "";
  }
  async quit() {}
  demo(_0x94c040) {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.keys.clear();
    this.buttons.clear();
    if (_0x94c040 === "typing") {
      ["KeyM", "KeyO", "KeyS", "KeyS", "KeyL", "KeyI", "KeyN", "KeyG", "Space", "KeyA", "KeyS", "KeyD"].forEach(
        (_0xc1f7e2, _0x3df6ac) => {
          this.timers.push(
            setTimeout(() => {
              if (!this.settings.paused) {
                if (this.settings.privacyMode) {
                  this.anonymousUntil = Date.now() + 400;
                  return;
                }
                this.keys.add(_0xc1f7e2);
                this.pulse(_0xc1f7e2);
              }
            }, _0x3df6ac * 165),
          );
          this.timers.push(setTimeout(() => this.keys.delete(_0xc1f7e2), _0x3df6ac * 165 + 120));
        },
      );
    } else if (_0x94c040 === "hold") {
      this.keys = new Set(["ShiftLeft", "KeyA", "KeyL"]);
      this.keys.forEach((_0x30a117) => this.pulse(_0x30a117));
      this.timers.push(setTimeout(() => this.keys.clear(), 4000));
    } else if (_0x94c040 === "mouse") {
      for (let _0x334bf4 = 0; _0x334bf4 < 70; _0x334bf4++) {
        this.timers.push(
          setTimeout(() => {
            this.cursor = {
              x: 230 + Math.cos(_0x334bf4 / 12) * 170,
              y: 185 + Math.sin(_0x334bf4 / 10) * 120,
            };
            if (_0x334bf4 % 14 === 0) {
              this.buttons.add("MouseLeft");
              this.pulse("MouseLeft");
            }
            if (_0x334bf4 % 14 === 7) {
              this.buttons.delete("MouseLeft");
            }
          }, _0x334bf4 * 35),
        );
      }
    } else if (_0x94c040 === "petting") {
      for (let _0x64792a = 0; _0x64792a < 90; _0x64792a++) {
        this.timers.push(
          setTimeout(() => {
            this.cursor = {
              x: 230 + Math.sin(_0x64792a * 0.4) * 48,
              y: 153 + Math.cos(_0x64792a * 0.3) * 10,
            };
          }, _0x64792a * 33),
        );
      }
    }
  }
  async checkUpdate() {
    const _0x1ff272 = {
      current: Lt,
      available: false,
      version: null,
      notes: null,
      size: null,
      file: null,
    };
    return _0x1ff272;
  }
  async downloadUpdate() {
    throw new Error(_0x114142().toast.previewOnlyUpdate);
  }
  async cancelUpdate() {}
  async revealDownload() {}
  async openLink(_0x4eb6d1) {
    window.open(_0x4eb6d1, "_blank", "noopener");
  }
  async autostartEnabled() {
    return {
      enabled: false,
      requiresApproval: false,
    };
  }
  async diagNote() {}
  async rendererHeartbeat() {}
  async showPetMenu() {}
  async presentWin7Frame() {}
  async petHidden() {
    return false;
  }
  async setPetHidden() {}
  async pickFullscreenApp() {
    return null;
  }
  async listRunningApps() {
    return [];
  }
  async setAutostart() {
    throw new Error(_0x114142().toast.previewOnlyAutostart);
  }
  async onUpdateProgress() {
    return () => {};
  }
  dispose() {
    this.cleanups.forEach((_0x1acea3) => _0x1acea3());
    this.timers.forEach(clearTimeout);
    if (this.interval) {
      clearInterval(this.interval);
    }
    if (this.autoSwapTimer) {
      clearInterval(this.autoSwapTimer);
    }
  }
}
const ee = te ? new Us() : new Ys();
const ce = {
  cx: 231,
  y0: 334,
  y1: 444,
  halfW0: 170,
  halfW1: 202,
  h: 13,
};
function se(_0x411da2, _0x4ba943, _0x378925 = 0) {
  const _0x2017b4 = _0x4ba943 * (0.93 + _0x4ba943 * 0.07);
  const _0x1a26b6 = ce.halfW0 + (ce.halfW1 - ce.halfW0) * _0x2017b4;
  const _0x166969 = {
    x: ce.cx + _0x411da2 * _0x1a26b6,
    y: ce.y0 + (ce.y1 - ce.y0) * _0x2017b4 - _0x378925,
  };
  return _0x166969;
}
function Se(_0x338037, _0x3e5a60, _0x343a50, _0x448842, _0x271d3a = 0) {
  return [
    se(_0x338037, _0x3e5a60, _0x271d3a),
    se(_0x343a50, _0x3e5a60, _0x271d3a),
    se(_0x343a50, _0x448842, _0x271d3a),
    se(_0x338037, _0x448842, _0x271d3a),
  ];
}
function Te(_0x2bb0ad, _0x50a798, _0xae0eb1) {
  _0x2bb0ad.beginPath();
  for (let _0x26cd36 = 0; _0x26cd36 < _0x50a798.length; _0x26cd36++) {
    const _0x3fa6c3 = _0x50a798[(_0x26cd36 - 1 + _0x50a798.length) % _0x50a798.length];
    const _0x4eacda = _0x50a798[_0x26cd36];
    const _0x250000 = _0x50a798[(_0x26cd36 + 1) % _0x50a798.length];
    const _0x5127e0 = _0x3fa6c3.x - _0x4eacda.x;
    const _0x1554f3 = _0x3fa6c3.y - _0x4eacda.y;
    const _0x207f93 = _0x250000.x - _0x4eacda.x;
    const _0x1615c6 = _0x250000.y - _0x4eacda.y;
    const _0x34ab69 = Math.hypot(_0x5127e0, _0x1554f3) || 1;
    const _0x19a52c = Math.hypot(_0x207f93, _0x1615c6) || 1;
    const _0x4f355b = Math.min(_0xae0eb1, _0x34ab69 * 0.45, _0x19a52c * 0.45);
    const _0x3eb43b = _0x4eacda.x + (_0x5127e0 / _0x34ab69) * _0x4f355b;
    const _0x3a2fb9 = _0x4eacda.y + (_0x1554f3 / _0x34ab69) * _0x4f355b;
    const _0x2b44d5 = _0x4eacda.x + (_0x207f93 / _0x19a52c) * _0x4f355b;
    const _0x5848c8 = _0x4eacda.y + (_0x1615c6 / _0x19a52c) * _0x4f355b;
    if (_0x26cd36 === 0) {
      _0x2bb0ad.moveTo(_0x3eb43b, _0x3a2fb9);
    } else {
      _0x2bb0ad.lineTo(_0x3eb43b, _0x3a2fb9);
    }
    _0x2bb0ad.quadraticCurveTo(_0x4eacda.x, _0x4eacda.y, _0x2b44d5, _0x5848c8);
  }
  _0x2bb0ad.closePath();
}
function co(_0x4e0a2f, _0x2b76c4) {
  const _0x37ab74 = parseInt(_0x4e0a2f.slice(1), 16);
  const _0x4632b6 = Math.min(255, Math.max(0, Math.round(((_0x37ab74 >> 16) & 255) * _0x2b76c4)));
  const _0x315c50 = Math.min(255, Math.max(0, Math.round(((_0x37ab74 >> 8) & 255) * _0x2b76c4)));
  const _0x583d4b = Math.min(255, Math.max(0, Math.round((_0x37ab74 & 255) * _0x2b76c4)));
  return `rgb(${_0x4632b6},${_0x315c50},${_0x583d4b})`;
}
const Vs = Array.from(
  {
    length: 6,
  },
  (_0x2a687c, _0x543c1c) => {
    const _0x265152 = _0x543c1c / 6;
    const _0x1baae6 = (_0x543c1c + 1) / 6;
    const _0x44688a = [0, ce.h].flatMap((_0xddf43d) => Se(-1, _0x265152, 1, _0x1baae6, _0xddf43d));
    const _0x1c8100 = Math.min(..._0x44688a.map((_0x283657) => _0x283657.x));
    const _0x57395d = Math.min(..._0x44688a.map((_0x3124f5) => _0x3124f5.y));
    return {
      x: _0x1c8100,
      y: _0x57395d,
      width: Math.max(..._0x44688a.map((_0x2a829c) => _0x2a829c.x)) - _0x1c8100,
      height: Math.max(..._0x44688a.map((_0x12f965) => _0x12f965.y)) - _0x57395d,
      kind: "rect",
    };
  },
);
function le(
  _0x5e8be4,
  _0x21e363,
  _0x56b340,
  _0x4d1d5f,
  _0x4ee806,
  _0x264d24,
  _0x18b607,
  _0x2affc8,
  _0x3bd0ac,
  _0x5e3ae5 = false,
) {
  const _0x58f181 = Se(_0x21e363, _0x56b340, _0x4d1d5f, _0x4ee806, _0x264d24 + _0x18b607);
  const _0x4cc7a4 = co(_0x2affc8, 0.58);
  _0x5e8be4.save();
  const _0x12a72f = Se(_0x21e363 - 0.003, _0x56b340 - 0.003, _0x4d1d5f + 0.003, _0x4ee806 + 0.005, _0x264d24 - 0.3);
  Te(_0x5e8be4, _0x12a72f, _0x3bd0ac + 0.4);
  _0x5e8be4.fillStyle = "rgba(10, 12, 18, 0.40)";
  _0x5e8be4.fill();
  for (let _0x4e7497 = 0; _0x4e7497 < 3; _0x4e7497++) {
    const _0x3764a8 = _0x264d24 + (_0x4e7497 / 3) * _0x18b607;
    const _0x5cbb41 = Se(_0x21e363, _0x56b340, _0x4d1d5f, _0x4ee806, _0x3764a8);
    Te(_0x5e8be4, _0x5cbb41, _0x3bd0ac);
    _0x5e8be4.fillStyle = _0x4cc7a4;
    _0x5e8be4.fill();
    if (_0x4e7497 === 0) {
      _0x5e8be4.strokeStyle = "rgba(16, 20, 28, 0.52)";
      _0x5e8be4.lineWidth = 0.7;
      _0x5e8be4.stroke();
    }
  }
  Te(_0x5e8be4, _0x58f181, _0x3bd0ac);
  const _0x59cbb7 = _0x5e8be4.createLinearGradient(_0x58f181[0].x, _0x58f181[0].y, _0x58f181[3].x, _0x58f181[3].y);
  _0x59cbb7.addColorStop(0, co(_0x2affc8, 1.11));
  _0x59cbb7.addColorStop(0.65, _0x2affc8);
  _0x59cbb7.addColorStop(1, co(_0x2affc8, 0.9));
  _0x5e8be4.fillStyle = _0x59cbb7;
  if (_0x5e3ae5) {
    _0x5e8be4.shadowColor = _0x2affc8;
    _0x5e8be4.shadowBlur = 7;
  }
  _0x5e8be4.fill();
  _0x5e8be4.shadowBlur = 0;
  _0x5e8be4.strokeStyle = _0x5e3ae5 ? "rgba(20, 24, 34, 0.32)" : "rgba(18, 22, 30, 0.48)";
  _0x5e8be4.lineWidth = 0.65;
  _0x5e8be4.stroke();
  _0x5e8be4.strokeStyle = _0x5e3ae5 ? "rgba(255, 255, 255, 0.52)" : "rgba(255, 255, 255, 0.22)";
  _0x5e8be4.lineWidth = 0.85;
  _0x5e8be4.beginPath();
  _0x5e8be4.moveTo(_0x58f181[0].x + _0x3bd0ac * 0.7, _0x58f181[0].y + 1);
  _0x5e8be4.lineTo(_0x58f181[1].x - _0x3bd0ac * 0.7, _0x58f181[1].y + 1);
  _0x5e8be4.stroke();
  _0x5e8be4.restore();
}
function Gt(_0x5aadfb, _0x24716f, _0x44f5bf, _0x51bab1, _0x35a6fe, _0x3716b2) {
  const _0x18fedc = se(_0x24716f, _0x44f5bf, ce.h);
  const _0x1b8a69 = se(_0x24716f, _0x44f5bf, ce.h + 3.4);
  const _0x1239a6 = _0x51bab1 * 0.62;
  _0x5aadfb.save();
  _0x5aadfb.fillStyle = "rgba(10, 12, 18, 0.45)";
  _0x5aadfb.beginPath();
  _0x5aadfb.ellipse(_0x18fedc.x, _0x18fedc.y + 1.1, _0x51bab1 * 1.12, _0x1239a6 * 1.12, 0, 0, Math.PI * 2);
  _0x5aadfb.fill();
  const _0x34ef5b = _0x5aadfb.createLinearGradient(
    _0x18fedc.x - _0x51bab1,
    _0x18fedc.y,
    _0x18fedc.x + _0x51bab1,
    _0x18fedc.y,
  );
  _0x34ef5b.addColorStop(0, "#242934");
  _0x34ef5b.addColorStop(0.5, "#3e4657");
  _0x34ef5b.addColorStop(1, "#1e222c");
  _0x5aadfb.fillStyle = _0x34ef5b;
  _0x5aadfb.beginPath();
  _0x5aadfb.ellipse(_0x18fedc.x, _0x18fedc.y, _0x51bab1, _0x1239a6, 0, 0, Math.PI);
  _0x5aadfb.lineTo(_0x1b8a69.x - _0x51bab1, _0x1b8a69.y);
  _0x5aadfb.ellipse(_0x1b8a69.x, _0x1b8a69.y, _0x51bab1, _0x1239a6, 0, Math.PI, 0, true);
  _0x5aadfb.closePath();
  _0x5aadfb.fill();
  _0x5aadfb.strokeStyle = "rgba(16, 20, 28, 0.55)";
  _0x5aadfb.lineWidth = 0.75;
  _0x5aadfb.stroke();
  const _0x137aad = _0x5aadfb.createLinearGradient(
    _0x1b8a69.x,
    _0x1b8a69.y - _0x1239a6,
    _0x1b8a69.x,
    _0x1b8a69.y + _0x1239a6,
  );
  _0x137aad.addColorStop(0, "#5a6378");
  _0x137aad.addColorStop(1, "#3e4556");
  _0x5aadfb.fillStyle = _0x137aad;
  _0x5aadfb.beginPath();
  _0x5aadfb.ellipse(_0x1b8a69.x, _0x1b8a69.y, _0x51bab1 * 0.96, _0x1239a6 * 0.96, 0, 0, Math.PI * 2);
  _0x5aadfb.fill();
  _0x5aadfb.strokeStyle = _0x3716b2 ? _0x35a6fe : "rgba(20, 24, 32, 0.55)";
  _0x5aadfb.lineWidth = _0x3716b2 ? 1.45 : 0.75;
  if (_0x3716b2) {
    _0x5aadfb.shadowColor = _0x35a6fe;
    _0x5aadfb.shadowBlur = 5;
  }
  _0x5aadfb.stroke();
  _0x5aadfb.shadowBlur = 0;
  _0x5aadfb.strokeStyle = "rgba(255, 255, 255, 0.28)";
  _0x5aadfb.lineWidth = 0.8;
  _0x5aadfb.beginPath();
  _0x5aadfb.ellipse(_0x1b8a69.x, _0x1b8a69.y, _0x51bab1 * 0.68, _0x1239a6 * 0.68, 0, Math.PI * 1.15, Math.PI * 1.85);
  _0x5aadfb.stroke();
  _0x5aadfb.restore();
}
function it(_0x5a1d4e, _0x299d05, _0x4ed5a3, _0xb6c6f6, _0x3a70c8 = 5) {
  const _0x3d4d2b = se(_0x299d05, _0x4ed5a3, ce.h);
  const _0x468655 = se(_0x299d05, _0x4ed5a3, ce.h + 5.6);
  const _0x29d7f6 = _0x3a70c8 * 0.62;
  _0x5a1d4e.save();
  _0x5a1d4e.fillStyle = "rgba(10, 12, 18, 0.38)";
  _0x5a1d4e.beginPath();
  _0x5a1d4e.ellipse(_0x3d4d2b.x, _0x3d4d2b.y + 1.1, _0x3a70c8 * 1.14, _0x29d7f6 * 1.14, 0, 0, Math.PI * 2);
  _0x5a1d4e.fill();
  const _0x4cbae8 = _0x5a1d4e.createLinearGradient(
    _0x3d4d2b.x - _0x3a70c8,
    _0x3d4d2b.y,
    _0x3d4d2b.x + _0x3a70c8,
    _0x3d4d2b.y,
  );
  _0x4cbae8.addColorStop(0, "#20252f");
  _0x4cbae8.addColorStop(0.45, "#485163");
  _0x4cbae8.addColorStop(1, "#1c2029");
  _0x5a1d4e.fillStyle = _0x4cbae8;
  _0x5a1d4e.beginPath();
  _0x5a1d4e.moveTo(_0x3d4d2b.x - _0x3a70c8, _0x3d4d2b.y);
  _0x5a1d4e.lineTo(_0x468655.x - _0x3a70c8 * 0.84, _0x468655.y);
  _0x5a1d4e.lineTo(_0x468655.x + _0x3a70c8 * 0.84, _0x468655.y);
  _0x5a1d4e.lineTo(_0x3d4d2b.x + _0x3a70c8, _0x3d4d2b.y);
  _0x5a1d4e.closePath();
  _0x5a1d4e.fill();
  _0x5a1d4e.strokeStyle = "rgba(16, 20, 28, 0.65)";
  _0x5a1d4e.lineWidth = 0.75;
  _0x5a1d4e.stroke();
  _0x5a1d4e.fillStyle = "#3b4252";
  _0x5a1d4e.beginPath();
  _0x5a1d4e.ellipse(_0x468655.x, _0x468655.y, _0x3a70c8 * 0.84, _0x29d7f6 * 0.84, 0, 0, Math.PI * 2);
  _0x5a1d4e.fill();
  _0x5a1d4e.strokeStyle = "rgba(18, 22, 30, 0.6)";
  _0x5a1d4e.lineWidth = 0.7;
  _0x5a1d4e.stroke();
  _0x5a1d4e.strokeStyle = "#eef3fc";
  _0x5a1d4e.lineWidth = 1.4;
  _0x5a1d4e.lineCap = "round";
  _0x5a1d4e.beginPath();
  _0x5a1d4e.moveTo(_0x468655.x, _0x468655.y);
  _0x5a1d4e.lineTo(
    _0x468655.x + Math.cos(_0xb6c6f6) * _0x3a70c8 * 0.66,
    _0x468655.y + Math.sin(_0xb6c6f6) * _0x29d7f6 * 0.66,
  );
  _0x5a1d4e.stroke();
  _0x5a1d4e.restore();
}
function ta(_0x30e539, _0x429478, _0x14fa09, _0x175cce, _0xa04a98, _0x38914e, _0x42b2b2, _0x537113) {
  const _0x1a40db = se(_0x429478, _0x14fa09, ce.h);
  const _0x50968a = se(_0x429478, _0x14fa09, ce.h + 5);
  const _0x4f9ea6 = 46;
  const _0x13ae89 = 28;
  _0x30e539.save();
  _0x30e539.fillStyle = "#1f242e";
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x1a40db.x, _0x1a40db.y + 1, _0x4f9ea6 * 1.1, _0x13ae89 * 1.1, 0, 0, Math.PI * 2);
  _0x30e539.fill();
  _0x30e539.strokeStyle = "rgba(16, 20, 28, 0.75)";
  _0x30e539.lineWidth = 1.4;
  _0x30e539.stroke();
  const _0x41a2e3 = _0x30e539.createLinearGradient(
    _0x1a40db.x - _0x4f9ea6,
    _0x1a40db.y,
    _0x1a40db.x + _0x4f9ea6,
    _0x1a40db.y,
  );
  _0x41a2e3.addColorStop(0, "#2a303c");
  _0x41a2e3.addColorStop(0.3, "#525b6d");
  _0x41a2e3.addColorStop(0.6, "#39404f");
  _0x41a2e3.addColorStop(0.85, "#596378");
  _0x41a2e3.addColorStop(1, "#252a35");
  _0x30e539.fillStyle = _0x41a2e3;
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x1a40db.x, _0x1a40db.y, _0x4f9ea6, _0x13ae89, 0, 0, Math.PI * 2);
  _0x30e539.fill();
  _0x30e539.strokeStyle = "rgba(18, 22, 30, 0.7)";
  _0x30e539.lineWidth = 1.25;
  _0x30e539.stroke();
  _0x30e539.strokeStyle = "rgba(20, 24, 32, 0.38)";
  _0x30e539.lineWidth = 1.1;
  for (let _0x4326de = 0; _0x4326de < 24; _0x4326de++) {
    const _0x4d7ce7 = (_0x4326de / 24) * Math.PI * 2 + _0x175cce * 0.35;
    if (Math.sin(_0x4d7ce7) > -0.15) {
      const _0x2f88f6 = _0x1a40db.x + Math.cos(_0x4d7ce7) * _0x4f9ea6 * 0.96;
      const _0x563e38 = _0x1a40db.y + Math.sin(_0x4d7ce7) * _0x13ae89 * 0.96;
      _0x30e539.beginPath();
      _0x30e539.moveTo(_0x2f88f6, _0x563e38 - 4);
      _0x30e539.lineTo(_0x2f88f6, _0x563e38);
      _0x30e539.stroke();
    }
  }
  const _0x1f0bc3 = _0x30e539.createRadialGradient(
    _0x50968a.x - _0x4f9ea6 * 0.18,
    _0x50968a.y - _0x13ae89 * 0.18,
    3,
    _0x50968a.x,
    _0x50968a.y,
    _0x4f9ea6 * 0.9,
  );
  _0x1f0bc3.addColorStop(0, "#444c5c");
  _0x1f0bc3.addColorStop(0.55, "#2b303c");
  _0x1f0bc3.addColorStop(1, "#1d212a");
  _0x30e539.fillStyle = _0x1f0bc3;
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x50968a.x, _0x50968a.y, _0x4f9ea6 * 0.88, _0x13ae89 * 0.88, 0, 0, Math.PI * 2);
  _0x30e539.fill();
  _0x30e539.strokeStyle = "rgba(18, 22, 30, 0.65)";
  _0x30e539.lineWidth = 1;
  _0x30e539.stroke();
  const _0x19607d = _0x50968a.x + Math.cos(_0x175cce) * _0x4f9ea6 * 0.54;
  const _0x5ac90f = _0x50968a.y + Math.sin(_0x175cce) * _0x13ae89 * 0.54;
  _0x30e539.strokeStyle = "rgba(225, 212, 245, 0.48)";
  _0x30e539.lineWidth = 1.1;
  _0x30e539.beginPath();
  _0x30e539.moveTo(
    _0x50968a.x + Math.cos(_0x175cce) * _0x4f9ea6 * 0.28,
    _0x50968a.y + Math.sin(_0x175cce) * _0x13ae89 * 0.28,
  );
  _0x30e539.lineTo(_0x19607d, _0x5ac90f);
  _0x30e539.stroke();
  _0x30e539.fillStyle = "rgba(245, 235, 255, 0.85)";
  _0x30e539.beginPath();
  _0x30e539.arc(_0x19607d, _0x5ac90f, 1.55, 0, Math.PI * 2);
  _0x30e539.fill();
  _0x30e539.fillStyle = "#252a35";
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x50968a.x, _0x50968a.y, _0x4f9ea6 * 0.27, _0x13ae89 * 0.27, 0, 0, Math.PI * 2);
  _0x30e539.fill();
  _0x30e539.strokeStyle = "rgba(208, 158, 255, 0.82)";
  _0x30e539.lineWidth = 2;
  _0x30e539.shadowColor = "#c486ff";
  _0x30e539.shadowBlur = 5 + _0xa04a98 * 4;
  _0x30e539.stroke();
  _0x30e539.shadowBlur = 0;
  _0x30e539.strokeStyle = "rgba(255, 248, 255, 0.72)";
  _0x30e539.lineWidth = 0.85;
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x50968a.x, _0x50968a.y, _0x4f9ea6 * 0.24, _0x13ae89 * 0.24, 0, 0, Math.PI * 2);
  _0x30e539.stroke();
  const _0x59d6b8 = _0x4f9ea6 * 0.78;
  const _0x214456 = _0x13ae89 * 0.78;
  const _0x14246a = Math.min(1, _0xa04a98 * 0.45 + _0x38914e * 0.45 + _0x42b2b2 * 0.65);
  if (_0xa04a98 > 0.08 || _0x42b2b2 > 0.05) {
    const _0x155738 = 3 + _0x14246a * 12.5;
    _0x30e539.save();
    for (let _0x57eb54 = 0; _0x57eb54 < 2; _0x57eb54++) {
      const _0x4e7267 = _0x57eb54 === 0 ? Math.PI : 0;
      const _0x436fd8 = _0x57eb54 === 0 ? Math.PI * 2 : Math.PI;
      const _0x9d16ab = _0x57eb54 === 0 ? 1 : 0.62;
      const _0x5b57ef = 24;
      _0x30e539.beginPath();
      for (let _0x3cc75d = 0; _0x3cc75d <= _0x5b57ef; _0x3cc75d++) {
        const _0x845298 = _0x4e7267 + (_0x436fd8 - _0x4e7267) * (_0x3cc75d / _0x5b57ef);
        const _0x1d7f40 = _0x50968a.x + Math.cos(_0x845298) * _0x59d6b8;
        const _0x414446 = _0x50968a.y + Math.sin(_0x845298) * _0x214456;
        if (_0x3cc75d === 0) {
          _0x30e539.moveTo(_0x1d7f40, _0x414446);
        } else {
          _0x30e539.lineTo(_0x1d7f40, _0x414446);
        }
      }
      for (let _0xb432bb = _0x5b57ef; _0xb432bb >= 0; _0xb432bb--) {
        const _0x1fd3a5 = _0x4e7267 + (_0x436fd8 - _0x4e7267) * (_0xb432bb / _0x5b57ef);
        const _0x5cc7f6 = _0x50968a.x + Math.cos(_0x1fd3a5) * (_0x59d6b8 + _0x155738 * _0x9d16ab * 0.42);
        const _0x5d42d7 =
          _0x50968a.y + Math.sin(_0x1fd3a5) * (_0x214456 + _0x155738 * _0x9d16ab * 0.08) - _0x155738 * _0x9d16ab;
        _0x30e539.lineTo(_0x5cc7f6, _0x5d42d7);
      }
      _0x30e539.closePath();
      const _0x2a7f09 = _0x30e539.createLinearGradient(
        0,
        _0x50968a.y + _0x214456,
        0,
        _0x50968a.y - _0x214456 - _0x155738,
      );
      _0x2a7f09.addColorStop(0, `rgba(196, 138, 255, ${0.14 + _0x14246a * 0.22})`);
      _0x2a7f09.addColorStop(0.55, `rgba(218, 178, 255, ${0.06 + _0x14246a * 0.12})`);
      _0x2a7f09.addColorStop(1, "rgba(196, 138, 255, 0)");
      _0x30e539.fillStyle = _0x2a7f09;
      _0x30e539.fill();
    }
    _0x30e539.restore();
  }
  _0x30e539.save();
  _0x30e539.strokeStyle = `rgba(186, 130, 255, ${0.32 + _0x14246a * 0.36})`;
  _0x30e539.lineWidth = 3.8 + _0x14246a * 4.2;
  _0x30e539.shadowColor = "#b97aff";
  _0x30e539.shadowBlur = 8 + _0x14246a * 12;
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x50968a.x, _0x50968a.y, _0x59d6b8, _0x214456, 0, 0, Math.PI * 2);
  _0x30e539.stroke();
  _0x30e539.restore();
  if (_0xa04a98 > 0.08 || _0x42b2b2 > 0.05) {
    _0x30e539.save();
    const _0x32ad1e = 32;
    for (let _0x481c2d = 0; _0x481c2d < _0x32ad1e; _0x481c2d++) {
      const _0xb20352 = (_0x481c2d / _0x32ad1e) * Math.PI * 2 + 0.07;
      const _0x7b7e41 = Math.cos(_0xb20352);
      const _0x4f82e2 = Math.sin(_0xb20352);
      const _0x90cdf = Math.abs(Math.sin(_0xb20352 * 4 + _0x537113 * 2.6));
      const _0x15da50 = Math.abs(Math.cos(_0xb20352 * 9 - _0x537113 * 3.8));
      const _0x339325 =
        (0.22 + (_0x90cdf * 0.55 + _0x15da50 * 0.45) * 0.78) * (_0xa04a98 * 0.28 + _0x38914e * 0.52 + _0x42b2b2 * 0.78);
      const _0x1097af = _0x4f82e2 > 0 ? 1 - _0x4f82e2 * 0.34 : 1.05;
      const _0x24fcdd = (3.5 + _0x339325 * 17) * _0x1097af;
      const _0x4c5b0c = _0x50968a.x + _0x7b7e41 * _0x59d6b8;
      const _0x2a1549 = _0x50968a.y + _0x4f82e2 * _0x214456;
      const _0x33369e = _0x4c5b0c + _0x7b7e41 * (_0x24fcdd * 0.44);
      const _0xedf7bf = _0x2a1549 - _0x24fcdd + _0x4f82e2 * (_0x24fcdd * 0.1);
      const _0x426568 = Math.min(0.76, 0.32 + _0x14246a * 0.42);
      const _0x7a004a = _0x30e539.createLinearGradient(_0x4c5b0c, _0x2a1549, _0x33369e, _0xedf7bf);
      _0x7a004a.addColorStop(0, `rgba(248, 236, 255, ${_0x426568})`);
      _0x7a004a.addColorStop(0.45, `rgba(210, 160, 255, ${_0x426568 * 0.55})`);
      _0x7a004a.addColorStop(1, "rgba(182, 120, 255, 0)");
      const _0xef6f9a = 0.95 + Math.min(1, _0x339325) * 0.85;
      _0x30e539.fillStyle = _0x7a004a;
      _0x30e539.beginPath();
      _0x30e539.moveTo(_0x4c5b0c - _0xef6f9a, _0x2a1549);
      _0x30e539.lineTo(_0x33369e, _0xedf7bf);
      _0x30e539.lineTo(_0x4c5b0c + _0xef6f9a, _0x2a1549);
      _0x30e539.closePath();
      _0x30e539.fill();
    }
    _0x30e539.restore();
  }
  _0x30e539.save();
  _0x30e539.strokeStyle = `rgba(255, 248, 255, ${0.78 + _0x42b2b2 * 0.2})`;
  _0x30e539.lineWidth = 1.7 + _0x42b2b2 * 0.8;
  _0x30e539.shadowColor = "#d296ff";
  _0x30e539.shadowBlur = 6 + _0x14246a * 8;
  _0x30e539.beginPath();
  _0x30e539.ellipse(_0x50968a.x, _0x50968a.y, _0x59d6b8, _0x214456, 0, 0, Math.PI * 2);
  _0x30e539.stroke();
  _0x30e539.restore();
  _0x30e539.restore();
}
function wr(_0x3d2fa2, _0x3a42d1, _0x1ad12e = false) {
  const _0xebe095 = ce.h;
  if (!_0x1ad12e) {
    _0x3d2fa2.save();
    const _0x508516 = Se(-1.02, -0.02, 1.02, 1.05, 0);
    _0x3d2fa2.filter = "blur(8px)";
    _0x3d2fa2.fillStyle = "rgba(20, 18, 24, 0.24)";
    Te(_0x3d2fa2, _0x508516, 17);
    _0x3d2fa2.fill();
    _0x3d2fa2.filter = "none";
    _0x3d2fa2.restore();
  }
  _0x3d2fa2.save();
  const _0x18ba97 = 8;
  for (let _0x355fbb = 0; _0x355fbb < _0x18ba97; _0x355fbb++) {
    const _0x141727 = _0x355fbb / (_0x18ba97 - 1);
    const _0x21d024 = _0x141727 * (_0xebe095 - 1);
    const _0x2de645 = Se(-1, 0, 1, 1, _0x21d024);
    Te(_0x3d2fa2, _0x2de645, 16);
    const _0x289d7e = Math.round(24 + _0x141727 * 14);
    _0x3d2fa2.fillStyle = `rgb(${_0x289d7e}, ${_0x289d7e + 4}, ${_0x289d7e + 12})`;
    _0x3d2fa2.fill();
    if (_0x355fbb === 0) {
      _0x3d2fa2.strokeStyle = "#14171e";
      _0x3d2fa2.lineWidth = 2.4;
      _0x3d2fa2.stroke();
    }
  }
  const _0x48fb6a = Se(-1, 0, 1, 1, _0xebe095);
  Te(_0x3d2fa2, _0x48fb6a, 16);
  const _0x3e1c87 = _0x3d2fa2.createLinearGradient(_0x48fb6a[0].x, _0x48fb6a[0].y, _0x48fb6a[3].x, _0x48fb6a[3].y);
  _0x3e1c87.addColorStop(0, "#3a414f");
  _0x3e1c87.addColorStop(0.5, "#313744");
  _0x3e1c87.addColorStop(1, "#292e39");
  _0x3d2fa2.fillStyle = _0x3e1c87;
  _0x3d2fa2.fill();
  _0x3d2fa2.strokeStyle = "#161a22";
  _0x3d2fa2.lineWidth = 2;
  _0x3d2fa2.stroke();
  const _0x516462 = Se(-0.975, 0.03, 0.975, 0.97, _0xebe095);
  Te(_0x3d2fa2, _0x516462, 12.5);
  _0x3d2fa2.strokeStyle = "rgba(210, 224, 245, 0.22)";
  _0x3d2fa2.lineWidth = 1.05;
  _0x3d2fa2.stroke();
  _0x3d2fa2.strokeStyle = "rgba(18, 21, 28, 0.50)";
  _0x3d2fa2.lineWidth = 1.15;
  for (const _0x280a2d of [-0.25, 0.25]) {
    const _0x6c312a = se(_0x280a2d, 0.05, _0xebe095);
    const _0x2dcfaa = se(_0x280a2d, 0.95, _0xebe095);
    _0x3d2fa2.beginPath();
    _0x3d2fa2.moveTo(_0x6c312a.x, _0x6c312a.y);
    _0x3d2fa2.lineTo(_0x2dcfaa.x, _0x2dcfaa.y);
    _0x3d2fa2.stroke();
    _0x3d2fa2.strokeStyle = "rgba(200, 215, 240, 0.13)";
    _0x3d2fa2.beginPath();
    _0x3d2fa2.moveTo(_0x6c312a.x + 1, _0x6c312a.y);
    _0x3d2fa2.lineTo(_0x2dcfaa.x + 1, _0x2dcfaa.y);
    _0x3d2fa2.stroke();
    _0x3d2fa2.strokeStyle = "rgba(18, 21, 28, 0.50)";
  }
  _0x3d2fa2.restore();
  _0x3d2fa2.save();
  _0x3d2fa2.strokeStyle = "rgba(200, 215, 240, 0.28)";
  _0x3d2fa2.lineWidth = 0.9;
  for (let _0x97d3a = -3; _0x97d3a <= 3; _0x97d3a++) {
    const _0x293fb4 = _0x97d3a * 0.042;
    const _0xcf35fa = se(_0x293fb4, 0.085, _0xebe095);
    const _0x1f573a = se(_0x293fb4, 0.155, _0xebe095);
    _0x3d2fa2.beginPath();
    _0x3d2fa2.moveTo(_0xcf35fa.x, _0xcf35fa.y);
    _0x3d2fa2.lineTo(_0x1f573a.x, _0x1f573a.y);
    _0x3d2fa2.stroke();
  }
  const _0x612fe8 = Se(-0.14, 0.112, 0.14, 0.128, _0xebe095);
  Te(_0x3d2fa2, _0x612fe8, 1);
  _0x3d2fa2.fillStyle = "#14171f";
  _0x3d2fa2.fill();
  const _0x287543 = _0x3a42d1.crossfader * 0.105;
  le(_0x3d2fa2, _0x287543 - 0.025, 0.085, _0x287543 + 0.025, 0.155, _0xebe095, 4.6, "#5a6478", 2.2, false);
  const _0x2d8cd3 = se(_0x287543, 0.095, _0xebe095 + 4.9);
  const _0x22c5fd = se(_0x287543, 0.145, _0xebe095 + 4.9);
  _0x3d2fa2.strokeStyle = "#eef4ff";
  _0x3d2fa2.lineWidth = 1.4;
  _0x3d2fa2.beginPath();
  _0x3d2fa2.moveTo(_0x2d8cd3.x, _0x2d8cd3.y);
  _0x3d2fa2.lineTo(_0x22c5fd.x, _0x22c5fd.y);
  _0x3d2fa2.stroke();
  _0x3d2fa2.restore();
  Gt(_0x3d2fa2, -0.87, 0.12, 8.2, "#78f0b8", _0x3a42d1.energy > 0.08);
  Gt(_0x3d2fa2, -0.87, 0.24, 5.6, "#ffae66", _0x3a42d1.energy > 0.18);
  Gt(_0x3d2fa2, 0.87, 0.12, 8.2, "#78f0b8", _0x3a42d1.energy > 0.08);
  Gt(_0x3d2fa2, 0.87, 0.24, 5.6, "#ffae66", _0x3a42d1.energy > 0.18);
  const _0x3f587c = ["#8cd4ff", "#b7a0ff", "#f7c2d0", "#f7ceb2", "#78c8ff", "#a892ff", "#f08ec0", "#ffad73"];
  const _0x971dfb = ["#f5c7b8", "#f7dcd4", "#edf0f7", "#ffba80", "#88a6ff", "#c68eff", "#e68fd8", "#ffb078"];
  for (let _0x812567 = 0; _0x812567 < 2; _0x812567++) {
    const _0x356b22 = _0x812567 === 0 ? 0.08 : 0.18;
    const _0x47b4a0 = _0x812567 === 0 ? 0.155 : 0.255;
    for (let _0xa5a5f3 = 0; _0xa5a5f3 < 4; _0xa5a5f3++) {
      const _0x1c1e55 = -0.76 + _0xa5a5f3 * 0.104;
      const _0x40e578 = _0x1c1e55 + 0.088;
      const _0x378a1c = _0x812567 * 4 + _0xa5a5f3;
      const _0x56848b = _0x3a42d1.litPads.has(_0x378a1c);
      le(
        _0x3d2fa2,
        _0x1c1e55,
        _0x356b22,
        _0x40e578,
        _0x47b4a0,
        _0xebe095,
        3,
        _0x56848b ? _0x3f587c[_0x378a1c] : "#464e5f",
        2.8,
        _0x56848b,
      );
      const _0x3e3fc7 = 0.35 + _0xa5a5f3 * 0.104;
      const _0x4b4c3a = _0x3e3fc7 + 0.088;
      const _0x3eae64 = 8 + _0x812567 * 4 + _0xa5a5f3;
      const _0x14e74b = _0x3a42d1.litPads.has(_0x3eae64);
      le(
        _0x3d2fa2,
        _0x3e3fc7,
        _0x356b22,
        _0x4b4c3a,
        _0x47b4a0,
        _0xebe095,
        3,
        _0x14e74b ? _0x971dfb[_0x812567 * 4 + _0xa5a5f3] : "#464e5f",
        2.8,
        _0x14e74b,
      );
    }
  }
  for (let _0x4c1b06 = 0; _0x4c1b06 < 3; _0x4c1b06++) {
    const _0x4188a3 = 0.08 + _0x4c1b06 * 0.058;
    le(_0x3d2fa2, -0.33, _0x4188a3, -0.28, _0x4188a3 + 0.036, _0xebe095, 2, "#485062", 1.8, false);
    le(_0x3d2fa2, 0.28, _0x4188a3, 0.33, _0x4188a3 + 0.036, _0xebe095, 2, "#485062", 1.8, false);
  }
  const _0x30ddb5 = (_0x10d13f, _0x13a1ec) => {
    _0x3d2fa2.save();
    _0x3d2fa2.strokeStyle = "rgba(200, 215, 240, 0.26)";
    _0x3d2fa2.lineWidth = 0.9;
    for (let _0x1e9842 = 0; _0x1e9842 <= 4; _0x1e9842++) {
      const _0x555fb0 = 0.23 + (_0x1e9842 / 4) * 0.2;
      const _0x2216c1 = se(_0x10d13f - 0.055, _0x555fb0, _0xebe095);
      const _0x37a217 = se(_0x10d13f + 0.055, _0x555fb0, _0xebe095);
      _0x3d2fa2.beginPath();
      _0x3d2fa2.moveTo(_0x2216c1.x, _0x2216c1.y);
      _0x3d2fa2.lineTo(_0x37a217.x, _0x37a217.y);
      _0x3d2fa2.stroke();
    }
    const _0xfade24 = Se(_0x10d13f - 0.01, 0.22, _0x10d13f + 0.01, 0.44, _0xebe095);
    Te(_0x3d2fa2, _0xfade24, 1);
    _0x3d2fa2.fillStyle = "#14171f";
    _0x3d2fa2.fill();
    const _0x10dd20 = 0.24 + _0x13a1ec * 0.18;
    le(
      _0x3d2fa2,
      _0x10d13f - 0.046,
      _0x10dd20 - 0.025,
      _0x10d13f + 0.046,
      _0x10dd20 + 0.025,
      _0xebe095,
      4.3,
      "#586276",
      2.2,
      false,
    );
    const _0x2036a0 = se(_0x10d13f - 0.036, _0x10dd20, _0xebe095 + 4.6);
    const _0x1ee622 = se(_0x10d13f + 0.036, _0x10dd20, _0xebe095 + 4.6);
    _0x3d2fa2.strokeStyle = "#eef4ff";
    _0x3d2fa2.lineWidth = 1.4;
    _0x3d2fa2.beginPath();
    _0x3d2fa2.moveTo(_0x2036a0.x, _0x2036a0.y);
    _0x3d2fa2.lineTo(_0x1ee622.x, _0x1ee622.y);
    _0x3d2fa2.stroke();
    _0x3d2fa2.restore();
  };
  _0x30ddb5(-0.15, _0x3a42d1.ch1Fader);
  _0x30ddb5(0.15, _0x3a42d1.ch2Fader);
  const _0x19ad4 = 7;
  for (let _0x1f25eb = 0; _0x1f25eb < 2; _0x1f25eb++) {
    const _0x1ace74 = _0x1f25eb === 0 ? -0.04 : 0.04;
    const _0x36b122 = _0x1f25eb === 0 ? _0x3a42d1.vuLeft : _0x3a42d1.vuRight;
    for (let _0x721e39 = 0; _0x721e39 < _0x19ad4; _0x721e39++) {
      const _0x42c5b5 = _0x721e39 / (_0x19ad4 - 1);
      const _0x4de359 = 0.24 + _0x42c5b5 * 0.2;
      const _0xf29192 = _0x36b122 > _0x42c5b5 * 0.88;
      const _0x6b4781 = Se(_0x1ace74 - 0.025, _0x4de359 - 0.012, _0x1ace74 + 0.025, _0x4de359 + 0.012, _0xebe095 + 0.8);
      _0x3d2fa2.save();
      Te(_0x3d2fa2, _0x6b4781, 1.4);
      if (_0xf29192) {
        const _0x112eef = _0x721e39 >= 5 ? "#ffbe6b" : _0x721e39 >= 3 ? "#f082c8" : "#9b82ff";
        _0x3d2fa2.fillStyle = _0x112eef;
        _0x3d2fa2.shadowColor = _0x112eef;
        _0x3d2fa2.shadowBlur = 5;
      } else {
        _0x3d2fa2.fillStyle = "#212631";
      }
      _0x3d2fa2.fill();
      _0x3d2fa2.restore();
    }
  }
  ta(
    _0x3d2fa2,
    -0.6,
    0.54,
    _0x3a42d1.leftAngle,
    _0x3a42d1.energy,
    _0x3a42d1.bass,
    _0x3a42d1.beatPulse,
    _0x3a42d1.phase,
  );
  ta(
    _0x3d2fa2,
    0.6,
    0.54,
    _0x3a42d1.rightAngle,
    _0x3a42d1.energy,
    _0x3a42d1.bass,
    _0x3a42d1.beatPulse,
    _0x3a42d1.phase + 1.1,
  );
  le(
    _0x3d2fa2,
    -0.075,
    0.49,
    0.075,
    0.56,
    _0xebe095,
    2.8,
    _0x3a42d1.energy > 0.16 ? "#6df0c2" : "#434b5c",
    2.6,
    _0x3a42d1.energy > 0.16,
  );
  le(
    _0x3d2fa2,
    -0.075,
    0.59,
    0.075,
    0.66,
    _0xebe095,
    2.8,
    _0x3a42d1.energy > 0.24 ? "#ff9d78" : "#434b5c",
    2.6,
    _0x3a42d1.energy > 0.24,
  );
  le(
    _0x3d2fa2,
    -0.075,
    0.69,
    0.075,
    0.76,
    _0xebe095,
    2.8,
    _0x3a42d1.energy > 0.34 ? "#7f98ff" : "#434b5c",
    2.6,
    _0x3a42d1.energy > 0.34,
  );
  const _0x3ff144 = [0.51, 0.63, 0.75, 0.88];
  for (let _0x55e10a = 0; _0x55e10a < _0x3ff144.length; _0x55e10a++) {
    it(_0x3d2fa2, -0.17, _0x3ff144[_0x55e10a], -0.9 + _0x55e10a * 0.65 + _0x3a42d1.energy * 0.35, 4.4);
    it(_0x3d2fa2, 0.17, _0x3ff144[_0x55e10a], -0.3 - _0x55e10a * 0.55 - _0x3a42d1.energy * 0.35, 4.4);
  }
  _0x3d2fa2.save();
  const _0x40f4dc = Se(-0.1, 0.815, 0.1, 0.94, _0xebe095 + 0.5);
  Te(_0x3d2fa2, _0x40f4dc, 3.5);
  _0x3d2fa2.fillStyle = "#0e1420";
  _0x3d2fa2.fill();
  _0x3d2fa2.strokeStyle = "rgba(20, 25, 35, 0.65)";
  _0x3d2fa2.lineWidth = 0.9;
  _0x3d2fa2.stroke();
  const _0x826da0 = se(0, 0.875, _0xebe095 + 1);
  _0x3d2fa2.save();
  _0x3d2fa2.translate(_0x826da0.x, _0x826da0.y);
  _0x3d2fa2.rotate(Math.PI);
  _0x3d2fa2.fillStyle = _0x3a42d1.energy > 0.08 ? "#7ae4ff" : "#4a7085";
  _0x3d2fa2.font = "700 10px -apple-system, ui-monospace, SFMono-Regular, monospace";
  _0x3d2fa2.textAlign = "center";
  _0x3d2fa2.textBaseline = "middle";
  _0x3d2fa2.fillText(_0x3a42d1.bpm > 0 ? String(_0x3a42d1.bpm) : "---", 0, 1.5);
  for (let _0xe04e09 = 0; _0xe04e09 < 4; _0xe04e09++) {
    _0x3d2fa2.fillStyle =
      _0xe04e09 === Math.floor(_0x3a42d1.phase) % 4 && _0x3a42d1.energy > 0.08 ? "#ff9de2" : "#2a3c52";
    _0x3d2fa2.beginPath();
    _0x3d2fa2.arc(-9 + _0xe04e09 * 6, -4.2, 1.2, 0, Math.PI * 2);
    _0x3d2fa2.fill();
  }
  _0x3d2fa2.restore();
  _0x3d2fa2.restore();
  it(_0x3d2fa2, -0.86, 0.9, -0.8, 4.8);
  it(_0x3d2fa2, -0.35, 0.9, 0.6, 4.6);
  it(_0x3d2fa2, 0.35, 0.9, -0.4, 4.6);
  it(_0x3d2fa2, 0.86, 0.9, 0.9, 4.8);
  le(_0x3d2fa2, -0.74, 0.835, -0.62, 0.88, _0xebe095, 2.2, "#4b5466", 2.2, false);
  le(
    _0x3d2fa2,
    -0.59,
    0.835,
    -0.47,
    0.88,
    _0xebe095,
    2.2,
    _0x3a42d1.energy > 0.25 ? "#f0a65c" : "#4b5466",
    2.2,
    _0x3a42d1.energy > 0.25,
  );
  le(
    _0x3d2fa2,
    -0.74,
    0.9,
    -0.62,
    0.945,
    _0xebe095,
    2.2,
    _0x3a42d1.energy > 0.16 ? "#7098ff" : "#464f61",
    2.2,
    _0x3a42d1.energy > 0.16,
  );
  le(
    _0x3d2fa2,
    -0.59,
    0.9,
    -0.47,
    0.945,
    _0xebe095,
    2.2,
    _0x3a42d1.energy > 0.16 ? "#e37ab8" : "#464f61",
    2.2,
    _0x3a42d1.energy > 0.16,
  );
  le(_0x3d2fa2, 0.47, 0.835, 0.59, 0.88, _0xebe095, 2.2, "#4b5466", 2.2, false);
  le(_0x3d2fa2, 0.62, 0.835, 0.74, 0.88, _0xebe095, 2.2, "#4b5466", 2.2, false);
  le(_0x3d2fa2, 0.47, 0.9, 0.59, 0.945, _0xebe095, 2.2, "#4b5466", 2.2, false);
  le(
    _0x3d2fa2,
    0.62,
    0.9,
    0.74,
    0.945,
    _0xebe095,
    2.2,
    _0x3a42d1.energy > 0.25 ? "#e89b68" : "#4b5466",
    2.2,
    _0x3a42d1.energy > 0.25,
  );
}
function Cr(_0x498832, _0x4fac42, _0x50b322) {
  _0x498832.save();
  const _0x36c0f8 = _0x498832.createRadialGradient(_0x4fac42.x, _0x4fac42.y, 2, _0x4fac42.x, _0x4fac42.y, 24);
  _0x36c0f8.addColorStop(0, _0x50b322);
  _0x36c0f8.addColorStop(1, "rgba(0,0,0,0)");
  _0x498832.globalAlpha = 0.36;
  _0x498832.fillStyle = _0x36c0f8;
  _0x498832.beginPath();
  _0x498832.arc(_0x4fac42.x, _0x4fac42.y, 24, 0, Math.PI * 2);
  _0x498832.fill();
  _0x498832.restore();
}
function Mr(_0x5c7b25, _0xffc69a, _0x4c4197 = false) {
  for (const _0x5830c6 of _0xffc69a) {
    if (!(_0x5830c6.alpha <= 0.01)) {
      _0x5c7b25.save();
      _0x5c7b25.translate(_0x5830c6.x, _0x5830c6.y);
      if (_0x4c4197) {
        _0x5c7b25.scale(-1, 1);
      }
      _0x5c7b25.globalAlpha = _0x5830c6.alpha;
      _0x5c7b25.font = "700 20px -apple-system, PingFang SC, sans-serif";
      _0x5c7b25.fillStyle = _0x5830c6.color;
      _0x5c7b25.fillText(_0x5830c6.text, 0, 0);
      _0x5c7b25.restore();
    }
  }
}
function Do(_0x4c077d, _0x3beceb) {
  const _0x5ac6d3 = Math.cos(_0x4c077d);
  const _0xc89531 = Math.sin(_0x4c077d);
  const _0x306694 = Math.cos(_0x3beceb);
  const _0x27d635 = Math.sin(_0x3beceb);
  const _0x21094a = Math.hypot(_0x5ac6d3, _0xc89531 * 0.76);
  const _0x524218 = (_0x41112a, _0x49f702, _0x463da5) => [
    _0x41112a * _0x5ac6d3 + _0x463da5 * _0xc89531,
    _0x49f702 * _0x306694 + (_0x463da5 * _0x5ac6d3 - _0x41112a * _0xc89531) * _0x27d635,
  ];
  const _0x32dd32 = (_0x347fef, _0x55177b, _0xd45463) => [
    _0x347fef * _0x21094a + _0xd45463 * _0xc89531,
    _0x55177b * _0x306694 + (_0xd45463 * _0x5ac6d3 - _0x347fef * _0xc89531) * _0x27d635,
  ];
  return {
    project: _0x524218,
    contour: _0x32dd32,
    crownControl: _0x32dd32(0, -38, -9),
    cy: _0x5ac6d3,
    cp: _0x306694,
  };
}
function os(_0x58445e) {
  return _0x58445e.turn * 0.008 + _0x58445e.headLean.x * 0.00035;
}
function To(_0x30034c, _0x124101, _0x609329) {
  const _0x3a08ed = (_0x5dfab3, _0x15b29e, _0x187975 = 0) => {
    const _0x2abb4f = Math.max(0, (-36 - _0x15b29e) / 23) * _0x609329;
    const _0x4c6deb = -5 - (_0x5dfab3 - 34) * 0.5 + (_0x15b29e + 28) * 0.22 + _0x187975;
    return _0x30034c(_0x124101 * _0x5dfab3 + _0x2abb4f * 0.38, _0x15b29e, _0x4c6deb - _0x124101 * 0.4 * _0x2abb4f);
  };
  const _0x434d46 = _0x3a08ed(50, -14);
  const _0x23bb13 = _0x30034c(_0x124101 * 57, 2, -3);
  const _0x249420 = [
    _0x434d46[0] + (_0x434d46[0] - _0x23bb13[0]) * 0.75,
    _0x434d46[1] + (_0x434d46[1] - _0x23bb13[1]) * 0.75,
  ];
  return {
    side: _0x124101,
    point: _0x3a08ed,
    outer: _0x434d46,
    outerBase: _0x249420,
    outerTip: _0x3a08ed(47, -57),
    temple: _0x23bb13,
    inner: _0x3a08ed(16, -34),
    innerBase: _0x3a08ed(20, -36),
    innerTip: _0x3a08ed(36, -61),
    tip: _0x3a08ed(41, -59),
  };
}
function as(_0x14f817) {
  const { project: _0x27321f } = Do(_0x14f817.headYaw, _0x14f817.headPitch);
  const _0xe37ab4 = os(_0x14f817);
  const _0x561c2e = Math.cos(_0xe37ab4);
  const _0x3f01f9 = Math.sin(_0xe37ab4);
  const _0x320750 = ([_0x361586, _0x3e3422]) => [
    231 + _0x361586 * _0x561c2e - _0x3e3422 * _0x3f01f9,
    126 + _0x14f817.breath + _0x361586 * _0x3f01f9 + _0x3e3422 * _0x561c2e,
  ];
  return [-1, 1].map((_0x4a817b) => {
    const _0x4de4a3 = To(_0x27321f, _0x4a817b, _0x4a817b < 0 ? _0x14f817.earLeft : _0x14f817.earRight);
    const [_0x47b56e, _0x18cf6a] = _0x320750(_0x4de4a3.tip);
    const [_0x211731, _0x2e867f] = _0x320750(_0x4de4a3.outer);
    const [_0xc5978d] = _0x320750(_0x4de4a3.inner);
    const _0x38854b = Math.abs(_0x211731 - _0xc5978d) + 2;
    const _0x559394 = _0x2e867f - _0x18cf6a + 5;
    const _0x55bdfa = {
      x: (_0x47b56e + (_0x211731 + _0xc5978d) / 2) / 2 - _0x38854b / 2,
      y: _0x18cf6a - 1,
      width: _0x38854b,
      height: _0x559394,
      kind: "ellipse",
    };
    return _0x55bdfa;
  });
}
const Zt = 0.84;
const xo = {
  x: 96,
  y: 344,
};
const Ee = {
  left: 73,
  right: 106,
  top: 329,
  bottom: 361,
};
const Xs = 700;
const oa = 0.12;
const Js = 440;
const js = 800;
const ss = 1000;
function en(_0x2a0b58) {
  if (_0x2a0b58.startsWith("Wheel") || _0x2a0b58.startsWith("Gamepad:")) {
    return ss;
  } else {
    return 1150;
  }
}
const lt = {
  left: {
    x: 209,
    y: 322,
  },
  right: {
    x: 250,
    y: 323,
  },
};
function aa(_0x320996, _0x6ec3fd, _0x16d976) {
  const _0xc1c2e6 = _0x16d976 ? 0 : Math.max(0, Math.min(1, 1 - (_0x6ec3fd - _0x320996.at) / 55)) * 16;
  const _0x449169 = {
    x: _0x320996.x,
    y: _0x320996.y - _0xc1c2e6,
  };
  return _0x449169;
}
function vt(_0x3b2733) {
  const _0x10d520 = Math.max(0, Math.min(1, (312 - _0x3b2733) / 186));
  return _0x10d520 * (0.8 + _0x10d520 * 0.2);
}
function Jt(_0x3a695d) {
  const _0x121c56 = {
    x: _0x3a695d.headLean.x + _0x3a695d.turn * 1.35,
    y: _0x3a695d.headLean.y + _0x3a695d.gaze.y * 0.65,
  };
  return _0x121c56;
}
function Tr(_0x5dbe3b, _0x480e65) {
  const _0x134d10 = vt(211);
  const _0x40bdb4 = {
    x: (_0x480e65 === "left" ? 200 : 265) + _0x5dbe3b.trunk.x * _0x134d10,
    y: 211 + (_0x5dbe3b.trunk.y + _0x5dbe3b.breath) * _0x134d10,
  };
  return _0x40bdb4;
}
function sa(_0x715c45, _0x470e61) {
  const _0x5ebf6e = lt[_0x470e61];
  const _0x38e436 = _0x715c45.keyboardReady;
  return {
    x: _0x5ebf6e.x + _0x38e436 * ((_0x470e61 === "left" ? 5 : 1) + _0x715c45.trunk.x * vt(257)),
    y: _0x5ebf6e.y + _0x38e436 * (258 + _0x715c45.trunk.y * vt(257) - _0x5ebf6e.y),
  };
}
function tn(_0x8a3ae5, _0x4ae77c) {
  const _0x21b8d4 = _0x4ae77c * Zt;
  const _0x3a2856 = {
    x: (_0x8a3ae5.x - _0x85b4eb.anchorX) / _0x21b8d4 + _0x85b4eb.anchorX,
    y: (_0x8a3ae5.y - _0x85b4eb.anchorY) / _0x21b8d4 + _0x85b4eb.anchorY,
  };
  return _0x3a2856;
}
function na(_0x2b2495, _0x2b7857, _0x4afa07 = false) {
  const _0x3da923 = tn(_0x2b2495, _0x2b7857);
  const _0x1473a0 = {
    x: _0x85b4eb.anchorX * 2 - _0x3da923.x,
    y: _0x3da923.y,
  };
  if (_0x4afa07) {
    return _0x1473a0;
  } else {
    return _0x3da923;
  }
}
function on(_0x9ed6d4, _0x3ee96f) {
  const _0x3d16ae = _0x3ee96f * Zt;
  const _0x29905c = {
    x: (_0x9ed6d4.x - _0x85b4eb.anchorX) * _0x3d16ae + _0x85b4eb.anchorX,
    y: (_0x9ed6d4.y - _0x85b4eb.anchorY) * _0x3d16ae + _0x85b4eb.anchorY,
  };
  return _0x29905c;
}
function ia(_0x5791f9, _0x976321, _0x252da2, _0x2a2b88, _0x3aad19 = false) {
  if (_0x2a2b88) {
    _0x5791f9.x = _0x976321.x;
    _0x5791f9.y = _0x976321.y;
    _0x5791f9.vx = _0x5791f9.vy = 0;
    return;
  }
  const _0x406b1d = Math.max(1, Math.ceil(_0x252da2 / (1 / 120)));
  const _0x473ef2 = Math.min(_0x252da2 / _0x406b1d, 1 / 120);
  const _0x5e0ad3 = _0x3aad19 ? 3600 : 330;
  const _0x3c2e86 = _0x3aad19 ? 112 : 29;
  for (let _0x1e814b = 0; _0x1e814b < _0x406b1d; _0x1e814b++) {
    _0x5791f9.vx += ((_0x976321.x - _0x5791f9.x) * _0x5e0ad3 - _0x5791f9.vx * _0x3c2e86) * _0x473ef2;
    _0x5791f9.vy += ((_0x976321.y - _0x5791f9.y) * _0x5e0ad3 - _0x5791f9.vy * _0x3c2e86) * _0x473ef2;
    _0x5791f9.x += _0x5791f9.vx * _0x473ef2;
    _0x5791f9.y += _0x5791f9.vy * _0x473ef2;
  }
}
const po = {
  x: 173,
  y: 84,
  width: 116,
  height: 100,
  kind: "ellipse",
};
const an = [
  {
    x: 175,
    y: 154,
    width: 111,
    height: 100,
    kind: "ellipse",
  },
  {
    x: 163,
    y: 193,
    width: 135,
    height: 108,
    kind: "ellipse",
  },
  {
    x: 162,
    y: 239,
    width: 138,
    height: 93,
    kind: "ellipse",
  },
];
function sn(_0x1b6cb5, _0x33f20b) {
  const _0x4917fb = vt(_0x1b6cb5.y + _0x1b6cb5.height / 2);
  const _0x417121 = {
    ..._0x1b6cb5,
  };
  _0x417121.x = _0x1b6cb5.x + _0x33f20b.x * _0x4917fb;
  _0x417121.y = _0x1b6cb5.y + _0x33f20b.y * _0x4917fb;
  return _0x417121;
}
function nn(_0x2b0972, _0x1cf132) {
  return (
    (((_0x2b0972.x - _0x1cf132.x) / _0x1cf132.width) * 2 - 1) ** 2 +
      (((_0x2b0972.y - _0x1cf132.y) / _0x1cf132.height) * 2 - 1) ** 2 <=
    1
  );
}
function ra(_0x134f66, _0x3b0759) {
  return ns(Jt(_0x3b0759), _0x3b0759.trunk, _0x3b0759.tail, _0x3b0759.tailTip, as(_0x3b0759)).some((_0x47dab3) =>
    nn(_0x134f66, _0x47dab3),
  );
}
const rn = Array.from(
  {
    length: 6,
  },
  (_0x16f641, _0x56b197) => {
    const _0x3b47d3 = ne.height / 6;
    const _0x3a8e17 = ne.y + _0x56b197 * _0x3b47d3;
    const _0x5cfb1e = [0, Ya].flatMap((_0x1281f7) => Is(ne.x, _0x3a8e17, ne.width, _0x3b47d3, _0x1281f7));
    const _0x344b4a = Math.min(..._0x5cfb1e.map((_0x3c6fbb) => _0x3c6fbb.x));
    const _0x31991a = Math.min(..._0x5cfb1e.map((_0x3a744a) => _0x3a744a.y));
    return {
      x: _0x344b4a,
      y: _0x31991a,
      width: Math.max(..._0x5cfb1e.map((_0x484a73) => _0x484a73.x)) - _0x344b4a,
      height: Math.max(..._0x5cfb1e.map((_0x374e16) => _0x374e16.y)) - _0x31991a,
      kind: "rect",
    };
  },
);
const ln = as({
  headYaw: 0,
  headPitch: 0,
  turn: 0,
  headLean: {
    x: 0,
  },
  breath: 0,
  earLeft: 0,
  earRight: 0,
});
function ns(_0x306445, _0x50e58d, _0x58990c, _0x3c6130, _0x4e7f90) {
  const _0x2449e7 = {
    ...po,
  };
  _0x2449e7.x = po.x + _0x306445.x;
  _0x2449e7.y = po.y + _0x306445.y;
  const _0x32d5f3 = {
    x: 311,
    y: 260 + _0x58990c * 0.28,
    width: 30,
    height: 31,
    kind: "ellipse",
  };
  const _0x1c0834 = {
    x: 330,
    y: 243 + _0x3c6130 * 0.38,
    width: 43,
    height: 26,
    kind: "ellipse",
  };
  return [
    _0x2449e7,
    ...an.map((_0x2db7b5) => sn(_0x2db7b5, _0x50e58d)),
    ..._0x4e7f90.map((_0x256a95) => ({
      ..._0x256a95,
      x: _0x256a95.x + _0x306445.x,
      y: _0x256a95.y + _0x306445.y,
    })),
    {
      x: 277,
      y: 279,
      width: 46,
      height: 18,
      kind: "ellipse",
    },
    _0x32d5f3,
    _0x1c0834,
  ];
}
function xr(
  _0x207546,
  _0x7ea1ee = xo,
  _0x15318a = 0,
  _0x4bc6da = 0,
  _0x583716 = {
    x: 0,
    y: 0,
  },
  _0x554445 = {
    x: 0,
    y: 0,
  },
  _0x2c35ab = ln,
  _0x101da4 = ns(_0x583716, _0x554445, _0x15318a, _0x4bc6da, _0x2c35ab),
  _0x41bc1c = false,
  _0x3acdc2 = "desk",
) {
  const _0x1b9305 = {
    x: _0x7ea1ee.x - 20,
    y: _0x7ea1ee.y - 16,
    width: 40,
    height: 41,
    kind: "ellipse",
  };
  return (
    _0x3acdc2 === "dj"
      ? [..._0x101da4, ...Vs]
      : _0x3acdc2 === "game"
        ? [
            ..._0x101da4,
            {
              x: 88,
              y: 312,
              width: 286,
              height: 142,
              kind: "ellipse",
            },
          ]
        : [..._0x101da4, ...rn, _0x1b9305]
  ).map((_0x576f62) => {
    const _0x55425b = on(_0x576f62, _0x207546);
    const _0x5eeb60 = _0x576f62.width * _0x207546 * Zt;
    const _0xd3fb15 = _0x576f62.height * _0x207546 * Zt;
    const _0x226ce3 = {
      ..._0x576f62,
    };
    _0x226ce3.x = _0x41bc1c ? _0x85b4eb.anchorX * 2 - _0x55425b.x - _0x5eeb60 : _0x55425b.x;
    _0x226ce3.y = _0x55425b.y;
    _0x226ce3.width = _0x5eeb60;
    _0x226ce3.height = _0xd3fb15;
    return _0x226ce3;
  });
}
class dn {
  constructor(_0x47935c, _0x5d43d3 = ot()) {
    const _0x2a37c5 = {
      ...xo,
    };
    const _0x4d64d8 = {
      ...lt.left,
    };
    _0x4d64d8.vx = 0;
    _0x4d64d8.vy = 0;
    const _0x562707 = {
      ...lt.right,
    };
    _0x562707.vx = 0;
    _0x562707.vy = 0;
    this.pose = {
      mouse: _0x2a37c5,
      mouseReach: 0,
      headYaw: 0,
      headPitch: 0,
      left: _0x4d64d8,
      right: _0x562707,
      trunk: {
        x: 0,
        y: 0,
      },
      headLean: {
        x: 0,
        y: 0,
      },
      keyboardReady: 0,
      gaze: {
        x: 0,
        y: 0,
      },
      turn: 0,
      breath: 0,
      closed: 0,
      petting: 0,
      tail: 0,
      tailTip: 0,
      earLeft: 0,
      earRight: 0,
      time: 0,
      active: false,
      sleeping: false,
      privacy: false,
      paused: false,
      anonymousTyping: false,
      pressed: new Set(),
      buttons: new Set(),
      flashes: new Map(),
      bubbles: [],
    };
    this.frame = null;
    this.seenPulse = 0;
    this.scrollBubble = null;
    this.latestPress = new Map();
    this.lastAction = Date.now();
    this.previousCursor = null;
    this.mouseSample = null;
    this.mouseTarget = {
      ...xo,
    };
    this.capsOn = false;
    this.lookUpUntil = 0;
    this.gripUntil = 0;
    this.graspStart = null;
    this.graspTime = 0;
    this.readyUntil = 0;
    this.keyDirection = 0;
    this.lastSeq = -1;
    this.breathPhase = 0;
    this.tailPhase = 0;
    this.nextBlink = 2.4;
    this.blinkIndex = 0;
    this.settings = {
      ..._0x47935c,
    };
    this.platform = _0x5d43d3;
    this.pose.platform = _0x5d43d3;
    this.pose.layout = this.activeLayout();
  }
  setPlatform(_0x3c0ac5) {
    this.platform = _0x3c0ac5;
    this.pose.platform = _0x3c0ac5;
  }
  activeLayout() {
    return mt(this.settings.keyboardLayout, this.frame?.inputLayout);
  }
  configure(_0x27f240) {
    const _0x35543a = !!_0x27f240.mirrorMode != !!this.settings.mirrorMode;
    const _0x28dd70 = {
      ..._0x27f240,
    };
    this.settings = _0x28dd70;
    this.pose.layout = this.activeLayout();
    if (_0x35543a) {
      this.previousCursor = null;
    }
    if (_0x27f240.paused || _0x27f240.privacyMode) {
      this.resetInput(true);
    } else if (!_0x27f240.showKeyBubbles) {
      this.pose.bubbles = [];
      this.scrollBubble = null;
    }
  }
  receive(_0x577512, _0x4a7777 = Date.now()) {
    if (_0x577512.seq <= this.lastSeq) {
      return;
    }
    this.lastSeq = _0x577512.seq;
    this.frame = _0x577512;
    this.pose.layout = this.activeLayout();
    this.sampleMouse(_0x577512, _0x4a7777);
    const _0x1c896f =
      _0x577512.privacy ||
      _0x577512.systemPrivacy ||
      _0x577512.paused ||
      this.settings.privacyMode ||
      this.settings.paused;
    this.pose.privacy = !!_0x577512.privacy || !!_0x577512.systemPrivacy || !!this.settings.privacyMode;
    this.pose.paused = _0x577512.paused || this.settings.paused;
    if (_0x1c896f) {
      this.resetInput(true);
      return;
    }
    const _0x43831a =
      !!_0x577512.capsLock && (!_0x577512.permissions.supported || !!_0x577512.permissions.listenerRunning);
    if (_0x577512.permissions.supported && !_0x577512.permissions.listenerRunning) {
      this.lookUpUntil = 0;
      this.pose.capsAlpha = 0;
    } else if (_0x43831a !== this.capsOn) {
      this.lookUpUntil = _0x4a7777 + 400;
      this.lastAction = _0x4a7777;
    }
    this.capsOn = _0x43831a;
    this.pose.pressed = new Set(_0x577512.keys);
    this.pose.buttons = new Set(_0x577512.buttons);
    const _0xde957a = _0x577512.pulses[_0x577512.pulses.length - 1];
    if (
      this.scrollBubble &&
      (!_0xde957a || !(_0xde957a.id > this.seenPulse) || !_0xde957a.code.startsWith("Wheel")) &&
      Math.hypot(_0x577512.cursor.x - this.scrollBubble.cursor.x, _0x577512.cursor.y - this.scrollBubble.cursor.y) > 6
    ) {
      this.scrollBubble = null;
    }
    for (const _0x2ad5b3 of _0x577512.pulses) {
      if (_0x2ad5b3.id <= this.seenPulse) {
        continue;
      }
      this.seenPulse = _0x2ad5b3.id;
      this.latestPress.set(_0x2ad5b3.code, _0x2ad5b3.atMs);
      this.pose.flashes.set(_0x2ad5b3.code, _0x2ad5b3.atMs);
      this.lastAction = _0x4a7777;
      const _0x123ef8 = _0x2ad5b3.code.startsWith("Wheel");
      if (!_0x123ef8) {
        this.scrollBubble = null;
      }
      if (this.settings.showKeyBubbles && _0x4a7777 - _0x2ad5b3.atMs < 1000) {
        if (_0x123ef8) {
          if (this.scrollBubble && _0x2ad5b3.atMs - this.scrollBubble.atMs < ss) {
            this.scrollBubble.cursor = _0x577512.cursor;
            continue;
          }
          const _0x403728 = {
            atMs: _0x2ad5b3.atMs,
            cursor: _0x577512.cursor,
          };
          this.scrollBubble = _0x403728;
        }
        const _0x4351da = {
          x: 248,
          y: ne.y,
        };
        const _0x572c00 =
          _0x2ad5b3.code.startsWith("Mouse") || _0x123ef8
            ? this.pose.mouse
            : (uo(_0x2ad5b3.code, this.activeLayout(), this.platform, this.settings.showNumpad) ?? _0x4351da);
        this.pose.bubbles.push({
          ..._0x2ad5b3,
          x: _0x572c00.x,
          y: Math.min(_0x572c00.y - 35, ne.y - 26),
        });
        this.pose.bubbles = this.pose.bubbles.slice(-7);
      }
    }
    if (_0x577512.keys.length || _0x577512.buttons.length) {
      this.lastAction = _0x4a7777;
    }
  }
  sampleMouse(_0xe6aa6c, _0x49a8d7) {
    const { cursor: _0x3fc0a2 } = _0xe6aa6c;
    if (
      _0xe6aa6c.paused ||
      this.settings.paused ||
      _0xe6aa6c.systemPrivacy ||
      !Number.isFinite(_0x3fc0a2.x) ||
      !Number.isFinite(_0x3fc0a2.y) ||
      (_0x3fc0a2.x === -10000 && _0x3fc0a2.y === -10000)
    ) {
      this.mouseSample = null;
      this.gripUntil = 0;
      this.mouseTarget = {
        ...this.pose.mouse,
      };
      return;
    }
    const _0x385d8d = this.mouseSample;
    this.mouseSample = _0x3fc0a2;
    if (!_0x385d8d) {
      return;
    }
    const _0x48d66a = _0x3fc0a2.x - _0x385d8d.x;
    const _0x5f2bb6 = _0x3fc0a2.y - _0x385d8d.y;
    const _0x1efb84 = !!_0x48d66a || !!_0x5f2bb6;
    const _0x36f87e = _0xe6aa6c.mouseDelta;
    const _0x3c08d7 =
      !!_0x36f87e &&
      !!Number.isFinite(_0x36f87e.x) &&
      !!Number.isFinite(_0x36f87e.y) &&
      (!!_0x36f87e.x || !!_0x36f87e.y);
    const _0xf0effd = _0x1efb84 ? _0x48d66a : _0x3c08d7 ? _0x36f87e.x : 0;
    const _0x47b2fd = _0x1efb84 ? _0x5f2bb6 : _0x3c08d7 ? _0x36f87e.y : 0;
    if (!_0xf0effd && !_0x47b2fd) {
      return;
    }
    const _0x4af33a = na(_0x3fc0a2, this.settings.scale, this.settings.mirrorMode);
    if (!ra(_0x4af33a, this.pose) || _0xe6aa6c.buttons.length !== 0) {
      this.mouseTarget.x = Math.max(Ee.left, Math.min(Ee.right, this.mouseTarget.x - _0xf0effd * 0.16));
      this.mouseTarget.y = Math.max(Ee.top, Math.min(Ee.bottom, this.mouseTarget.y - _0x47b2fd * 0.16));
      this.gripUntil = _0x49a8d7 + Xs;
      if (!_0x1efb84 && _0x3c08d7) {
        this.lastAction = _0x49a8d7;
      }
    }
  }
  resetInput(_0x2fedb4 = false) {
    this.capsOn = false;
    this.lookUpUntil = 0;
    this.pose.capsAlpha = 0;
    this.scrollBubble = null;
    this.pose.pressed.clear();
    this.pose.buttons.clear();
    this.pose.flashes.clear();
    this.pose.bubbles = [];
    this.latestPress.clear();
    if (this.readyUntil || !_0x2fedb4) {
      this.pose.keyboardReady = 0;
      this.pose.trunk = {
        x: 0,
        y: 0,
      };
      this.pose.headLean = {
        x: 0,
        y: 0,
      };
      this.pose.gaze = {
        x: 0,
        y: 0,
      };
      this.pose.turn = 0;
      this.pose.headYaw = this.pose.headPitch = 0;
      this.graspStart = null;
      for (const _0x2daeee of ["left", "right"]) {
        Object.assign(this.pose[_0x2daeee], lt[_0x2daeee], {
          vx: 0,
          vy: 0,
        });
      }
    }
    this.readyUntil = 0;
    this.keyDirection = 0;
    if (!_0x2fedb4) {
      this.previousCursor = this.mouseSample = null;
      this.gripUntil = 0;
      this.mouseTarget = {
        ...this.pose.mouse,
      };
    }
    if (this.frame) {
      this.seenPulse = Math.max(this.seenPulse, ...this.frame.pulses.map((_0x2e5e87) => _0x2e5e87.id));
    }
  }
  update(_0x10f3d8, _0x4cf613) {
    _0x10f3d8 = Math.min(Math.max(_0x10f3d8, 0), 0.15);
    const _0x2aa5ac = this.pose;
    _0x2aa5ac.time += _0x10f3d8;
    _0x2aa5ac.privacy = !!this.frame?.privacy || !!this.frame?.systemPrivacy || !!this.settings.privacyMode;
    _0x2aa5ac.paused = !!this.frame?.paused || !!this.settings.paused;
    if (_0x2aa5ac.privacy || _0x2aa5ac.paused) {
      this.resetInput(true);
    }
    _0x2aa5ac.anonymousTyping =
      !!this.settings.privacyMode && !!this.frame?.typingActive && !this.frame?.systemPrivacy && !_0x2aa5ac.paused;
    const _0x5dd5ef = this.mouseSample
      ? na(this.mouseSample, this.settings.scale, this.settings.mirrorMode)
      : {
          x: 230,
          y: 172,
        };
    const _0x2d4dc1 = this.previousCursor
      ? Math.hypot(_0x5dd5ef.x - this.previousCursor.x, _0x5dd5ef.y - this.previousCursor.y)
      : 0;
    const _0x454e72 = this.mouseSample !== null && ra(_0x5dd5ef, _0x2aa5ac);
    if (_0x454e72 && _0x2d4dc1 > 0.15 && _0x2d4dc1 < 110 && !_0x2aa5ac.paused) {
      _0x2aa5ac.petting = Math.min(1, _0x2aa5ac.petting + _0x2d4dc1 * 0.014);
      this.lastAction = _0x4cf613;
    }
    this.previousCursor = _0x5dd5ef;
    _0x2aa5ac.petting = Math.max(0, _0x2aa5ac.petting - _0x10f3d8 * 0.6);
    if (
      (_0x2d4dc1 > 0.2 || _0x2aa5ac.anonymousTyping || _0x454e72) &&
      !_0x2aa5ac.paused &&
      !this.frame?.systemPrivacy
    ) {
      this.lastAction = _0x4cf613;
    }
    _0x2aa5ac.sleeping = _0x4cf613 - this.lastAction > 25000 && !_0x2aa5ac.paused;
    const _0x177090 = _0x2aa5ac.time - this.nextBlink;
    const _0x3733d7 = Math.max(0, Math.min(1, _0x177090 / 0.09, (0.29 - _0x177090) / 0.16));
    if (_0x177090 >= 0.29) {
      this.nextBlink += [4.1, 5.7, 3.3][this.blinkIndex++ % 3];
    }
    const _0x4a8c11 = _0x2aa5ac.privacy || _0x2aa5ac.sleeping ? 1 : this.settings.reducedMotion ? 0 : _0x3733d7;
    const _0x1746d0 = _0x454e72 ? 0 : _0x4a8c11;
    _0x2aa5ac.closed += (_0x1746d0 - _0x2aa5ac.closed) * (1 - Math.exp(_0x10f3d8 * -32));
    const _0x4329ed = this.activeLayout();
    _0x2aa5ac.layout = _0x4329ed;
    _0x2aa5ac.platform = this.platform;
    const _0x225aa7 = {
      left: null,
      right: null,
    };
    for (const _0x96de0c of _0x2aa5ac.pressed) {
      const _0x23354e = uo(_0x96de0c, _0x4329ed, this.platform, this.settings.showNumpad);
      if (!_0x23354e) {
        continue;
      }
      const _0x4c1680 = this.latestPress.get(_0x96de0c) ?? 0;
      if (!_0x225aa7[_0x23354e.side] || _0x4c1680 >= _0x225aa7[_0x23354e.side].at) {
        _0x225aa7[_0x23354e.side] = {
          x: _0x23354e.x,
          y: _0x23354e.y - 2,
          at: _0x4c1680,
        };
      }
    }
    const _0x4c7734 = {
      left: !!_0x225aa7.left,
      right: !!_0x225aa7.right,
    };
    const _0x452a45 = _0x4c7734;
    for (const [_0x3d857c, _0x61db76] of _0x2aa5ac.flashes) {
      if (_0x4cf613 - _0x61db76 > 120) {
        if (_0x4cf613 - _0x61db76 > 500) {
          _0x2aa5ac.flashes.delete(_0x3d857c);
        }
        continue;
      }
      const _0x51c717 = uo(_0x3d857c, _0x4329ed, this.platform, this.settings.showNumpad);
      if (_0x51c717 && !_0x452a45[_0x51c717.side] && _0x61db76 >= (_0x225aa7[_0x51c717.side]?.at ?? 0)) {
        _0x225aa7[_0x51c717.side] = {
          x: _0x51c717.x,
          y: _0x51c717.y - 2,
          at: _0x61db76,
        };
      }
    }
    const _0x45551b = [
      "MouseLeft",
      "MouseRight",
      "MouseMiddle",
      "MouseBack",
      "MouseForward",
      "WheelUp",
      "WheelDown",
    ].some((_0x37a5c2) => _0x4cf613 - (_0x2aa5ac.flashes.get(_0x37a5c2) ?? 0) < 180);
    const _0x1de8a7 = _0x2aa5ac.buttons.size > 0 || _0x45551b || _0x4cf613 < this.gripUntil;
    const _0x41c275 = this.settings.reducedMotion ? 1 : 1 - Math.exp(_0x10f3d8 * -24);
    _0x2aa5ac.mouse.x += (this.mouseTarget.x - _0x2aa5ac.mouse.x) * _0x41c275;
    _0x2aa5ac.mouse.y += (this.mouseTarget.y - _0x2aa5ac.mouse.y) * _0x41c275;
    const _0x20d5c8 = _0x2aa5ac.paused || !!this.frame?.systemPrivacy;
    const _0x2e39a6 = _0x1de8a7 && !_0x20d5c8 && !_0x2aa5ac.anonymousTyping;
    const _0x5f4720 = this.settings.reducedMotion ? 1 : 1 - Math.exp(_0x10f3d8 * -18);
    _0x2aa5ac.mouseReach += (Number(_0x2e39a6) - _0x2aa5ac.mouseReach) * _0x5f4720;
    if (_0x225aa7.left || _0x225aa7.right) {
      this.readyUntil = _0x4cf613 + Js;
      const _0x22995c =
        _0x225aa7.left && _0x225aa7.right
          ? (_0x225aa7.left.x + _0x225aa7.right.x) / 2
          : (_0x225aa7.left ?? _0x225aa7.right).x;
      this.keyDirection = Math.max(-1, Math.min(1, (_0x22995c - 235) / 115));
    }
    const _0x381ee8 = _0x4cf613 < this.readyUntil || _0x2aa5ac.anonymousTyping;
    const _0x3ce474 = _0x4cf613 < this.lookUpUntil;
    const _0x738e7e = _0x2aa5ac.capsAlpha ?? 0;
    _0x2aa5ac.capsAlpha = this.capsOn
      ? Math.min(1, _0x738e7e + _0x10f3d8 / 0.12)
      : Math.max(0, _0x738e7e - _0x10f3d8 / 0.12);
    this.updatePosture(_0x10f3d8, _0x381ee8, _0x5dd5ef, _0x20d5c8, _0x3ce474);
    const _0xd5e179 = _0x4cf613 < this.lookUpUntil + js || (_0x738e7e > 0 && _0x738e7e < 1);
    _0x2aa5ac.active =
      _0x3ce474 ||
      _0xd5e179 ||
      _0x381ee8 ||
      _0x2e39a6 ||
      _0x2aa5ac.pressed.size > 0 ||
      _0x2aa5ac.keyboardReady > 0.02 ||
      Math.abs(_0x2aa5ac.headLean.x) > 0.5 ||
      _0x2aa5ac.petting > 0.03 ||
      _0x2d4dc1 > 0.2;
    this.updateIdleMotion(_0x10f3d8);
    const _0x19cdc8 =
      _0x3733d7 > 0 ||
      Math.abs(_0x1746d0 - _0x2aa5ac.closed) > 0.008 ||
      (!_0x2aa5ac.sleeping &&
        !_0x2aa5ac.privacy &&
        !this.settings.reducedMotion &&
        this.nextBlink - _0x2aa5ac.time < 0.08);
    const _0x23fc0e = Math.abs(_0x2aa5ac.earLeft) > 0.015 || Math.abs(_0x2aa5ac.earRight) > 0.015;
    const _0x3ce483 = _0x2aa5ac.mouseReach > 0.01 && _0x2aa5ac.mouseReach < 0.99;
    _0x2aa5ac.smoothFrame = _0x2aa5ac.active || _0x19cdc8 || _0x23fc0e || _0x3ce483;
    const _0x3d55d9 =
      _0x2e39a6 && _0x225aa7.left && (!_0x225aa7.right || _0x225aa7.left.at > _0x225aa7.right.at)
        ? _0x225aa7.left
        : _0x225aa7.right;
    let _0x22e3c0 = _0x225aa7.left ? aa(_0x225aa7.left, _0x4cf613, this.settings.reducedMotion) : sa(_0x2aa5ac, "left");
    let _0x2af4ec = _0x3d55d9 ? aa(_0x3d55d9, _0x4cf613, this.settings.reducedMotion) : sa(_0x2aa5ac, "right");
    if (_0x2aa5ac.anonymousTyping) {
      const _0x3e038f = this.settings.reducedMotion ? 0 : Math.sin(_0x2aa5ac.time * 14) * 3;
      const _0x266294 = {
        x: 201,
        y: 348 + _0x3e038f,
      };
      const _0x3141ce = {
        x: 272,
        y: 350 + _0x3e038f,
      };
      _0x22e3c0 = _0x266294;
      _0x2af4ec = _0x3141ce;
    } else if (_0x20d5c8) {
      _0x22e3c0 = lt.left;
      _0x2af4ec = lt.right;
    }
    if (_0x2e39a6) {
      this.moveToGrip(_0x10f3d8);
    } else {
      this.graspStart = null;
      ia(_0x2aa5ac.left, _0x22e3c0, _0x10f3d8, this.settings.reducedMotion || _0x20d5c8, !!_0x225aa7.left);
    }
    ia(_0x2aa5ac.right, _0x2af4ec, _0x10f3d8, this.settings.reducedMotion || _0x20d5c8, !!_0x3d55d9);
    _0x2aa5ac.bubbles = _0x2aa5ac.bubbles.filter((_0x435ebb) => _0x4cf613 - _0x435ebb.atMs < en(_0x435ebb.code));
    return _0x2aa5ac;
  }
  moveToGrip(_0x468559) {
    const { left: _0x4f2de8, mouse: _0x5211ca } = this.pose;
    const _0x5733d7 = {
      x: _0x4f2de8.x,
      y: _0x4f2de8.y,
    };
    if (!this.graspStart) {
      this.graspStart = _0x5733d7;
      this.graspTime = 0;
    }
    this.graspTime += _0x468559;
    _0x4f2de8.vx = _0x4f2de8.vy = 0;
    if (this.settings.reducedMotion || this.graspTime >= oa) {
      _0x4f2de8.x = _0x5211ca.x;
      _0x4f2de8.y = _0x5211ca.y - 5;
      return;
    }
    const _0x1f98fa = this.graspTime / oa;
    const _0x438c35 = _0x1f98fa * _0x1f98fa * (3 - _0x1f98fa * 2);
    _0x4f2de8.x = this.graspStart.x + (_0x5211ca.x - this.graspStart.x) * _0x438c35;
    _0x4f2de8.y =
      this.graspStart.y + (_0x5211ca.y - 5 - this.graspStart.y) * _0x438c35 - Math.sin(Math.PI * _0x1f98fa) ** 2 * 5;
  }
  updatePosture(_0x2eccc5, _0xd159af, _0x51bd33, _0x277c5d, _0x4c8d31) {
    const _0x581bfa = this.pose;
    if (this.settings.reducedMotion || _0x277c5d) {
      _0x581bfa.keyboardReady = 0;
      _0x581bfa.trunk.x = _0x581bfa.trunk.y = _0x581bfa.headLean.x = _0x581bfa.headLean.y = 0;
      _0x581bfa.headYaw = _0x581bfa.headPitch = 0;
    } else {
      const _0x28bc49 = 1 - Math.exp(-(_0xd159af ? 14 : 5) * _0x2eccc5);
      _0x581bfa.keyboardReady += (Number(_0xd159af) - _0x581bfa.keyboardReady) * _0x28bc49;
      const _0x3eb0ff = _0x581bfa.keyboardReady;
      const _0x38f579 = _0x581bfa.mouseReach;
      const _0x638530 =
        (_0x581bfa.mouse.x - 230) * 0.53 * _0x38f579 * (1 - _0x3eb0ff * 0.48) +
        this.keyDirection * 23 * _0x3eb0ff * (1 - _0x38f579 * 0.65);
      const _0x549b84 = _0x38f579 * 13 + _0x3eb0ff * 24 - _0x38f579 * 10 * _0x3eb0ff;
      const _0x158062 = 1 - Math.exp(_0x2eccc5 * -7.4);
      const _0x25ee7b = 1 - Math.exp(_0x2eccc5 * -14);
      _0x581bfa.trunk.x += (_0x638530 - _0x581bfa.trunk.x) * _0x158062;
      _0x581bfa.trunk.y += (_0x549b84 - _0x581bfa.trunk.y) * _0x158062;
      _0x581bfa.headLean.x += (_0x581bfa.trunk.x - _0x581bfa.headLean.x) * _0x25ee7b;
      _0x581bfa.headLean.y += (_0x581bfa.trunk.y - _0x581bfa.headLean.y) * _0x25ee7b;
      const _0x512321 = _0x38f579 * 0.32;
      const _0x343458 = ((_0x581bfa.mouse.x - Ee.left) * 2) / (Ee.right - Ee.left) - 1;
      const _0x53a911 = ((_0x581bfa.mouse.y - Ee.top) * 2) / (Ee.bottom - Ee.top) - 1;
      const _0x34d13c = Math.tanh((_0x51bd33.x - 231 - _0x581bfa.headLean.x) / 165);
      const _0x4263e3 = Math.tanh((_0x51bd33.y - 126 - _0x581bfa.headLean.y) / 165);
      const _0xb16119 = this.mouseSample && !_0x581bfa.sleeping ? 1 - _0x3eb0ff * 0.82 * (1 - _0x38f579) : 0;
      const _0x23e058 = _0xb16119 * 0.44 * (_0x34d13c * (1 - _0x512321) - _0x343458 * _0x512321);
      const _0x773dd8 = _0xb16119 * 0.23 * (_0x4263e3 * (1 - _0x512321) - _0x53a911 * _0x512321);
      const _0x5b640b = 1 - Math.exp(_0x2eccc5 * -8);
      _0x581bfa.headYaw += (_0x23e058 - _0x581bfa.headYaw) * _0x5b640b;
      _0x581bfa.headPitch += (_0x773dd8 - _0x581bfa.headPitch) * _0x5b640b;
    }
    const _0x5cec43 = _0x581bfa.keyboardReady * (1 - _0x581bfa.mouseReach) * 0.85;
    const _0x164e47 = _0x4c8d31
      ? 0
      : Math.tanh((_0x51bd33.x - 230) / 170) * 7 * (1 - _0x5cec43) + this.keyDirection * 6 * _0x5cec43;
    const _0x20b143 = _0x4c8d31 ? -7 : Math.tanh((_0x51bd33.y - 172) / 170) * 5 * (1 - _0x5cec43) + _0x5cec43 * 5;
    const _0x350f4f = 1 - Math.exp(_0x2eccc5 * -13);
    _0x581bfa.gaze.x += (_0x164e47 - _0x581bfa.gaze.x) * _0x350f4f;
    _0x581bfa.gaze.y += (_0x20b143 - _0x581bfa.gaze.y) * _0x350f4f;
    _0x581bfa.turn += (_0x581bfa.gaze.x * 0.7 - _0x581bfa.turn) * (1 - Math.exp(_0x2eccc5 * -6));
    if (!_0xd159af && _0x581bfa.keyboardReady < 0.002) {
      this.keyDirection = 0;
      this.readyUntil = 0;
    }
  }
  updateIdleMotion(_0x4e11bf) {
    const _0x4ebd61 = this.pose;
    if (this.settings.reducedMotion) {
      _0x4ebd61.breath = _0x4ebd61.tail = _0x4ebd61.tailTip = _0x4ebd61.earLeft = _0x4ebd61.earRight = 0;
      return;
    }
    this.breathPhase += _0x4e11bf * (_0x4ebd61.sleeping ? 1.25 : 2);
    this.tailPhase += _0x4e11bf * (_0x4ebd61.sleeping ? 0.72 : _0x4ebd61.active ? 2.35 : 1.45);
    _0x4ebd61.breath = Math.sin(this.breathPhase) * 1.35;
    const _0x20ce54 = _0x4ebd61.sleeping ? 2 : _0x4ebd61.active ? 7 : 5;
    _0x4ebd61.tail += (_0x20ce54 * Math.sin(this.tailPhase) - _0x4ebd61.tail) * (1 - Math.exp(_0x4e11bf * -5));
    _0x4ebd61.tailTip += (_0x4ebd61.tail * 1.85 - _0x4ebd61.tailTip) * (1 - Math.exp(_0x4e11bf * -3));
    const _0x9938cf = (_0x4ebd61.time + 4.3) % 7.6;
    const _0x30b0ee = !_0x4ebd61.sleeping && _0x9938cf < 0.42 ? Math.sin((Math.PI * _0x9938cf) / 0.42) ** 2 * 9 : 0;
    const _0x3633b8 = _0x4ebd61.sleeping ? 5 : _0x4ebd61.petting * 3;
    const _0x21804b = _0x4ebd61.sleeping ? 0 : _0x4ebd61.gaze.x * 0.65;
    const _0x377c4f = 1 - Math.exp(_0x4e11bf * -12);
    _0x4ebd61.earLeft += (_0x21804b - _0x3633b8 - _0x30b0ee - _0x4ebd61.earLeft) * _0x377c4f;
    _0x4ebd61.earRight += (_0x21804b + _0x3633b8 - _0x4ebd61.earRight) * _0x377c4f;
  }
}
const pt = "#c5965e";
const un = "#dbb57b";
const hn = "#c5965e";
const ht = "#805333";
const ie = "#38261e";
const is = "#f5e6cc";
const Wo = "#e2c390";
const rs = "#76a477";
const fn = "#a4c88d";
const cn = "#c96b5e";
const pn = "#382017";
const la = "#543620";
function dt(_0x981fd0, _0x6837, _0x478feb = 2) {
  _0x981fd0.fillStyle = _0x6837;
  if (_0x478feb > 0) {
    _0x981fd0.save();
    _0x981fd0.shadowColor = _0x6837;
    _0x981fd0.shadowBlur = _0x478feb;
    _0x981fd0.fill();
    _0x981fd0.restore();
  }
  _0x981fd0.fill();
}
function Ze(_0x4c46d9, _0xc2d1a, _0x2a7c13, _0x44a941, _0xdfee4, _0x10a12e, _0x554672 = "none") {
  _0x4c46d9.save();
  _0x4c46d9.translate(_0xc2d1a, _0x2a7c13);
  _0x4c46d9.rotate(_0x10a12e);
  _0x4c46d9.beginPath();
  _0x4c46d9.moveTo(-_0x44a941 * 0.88, -_0xdfee4 * 0.22);
  _0x4c46d9.bezierCurveTo(
    -_0x44a941 * 0.75,
    -_0xdfee4 * 0.95,
    _0x44a941 * 0.25,
    -_0xdfee4 * 1.02,
    _0x44a941 * 0.85,
    -_0xdfee4 * 0.42,
  );
  _0x4c46d9.bezierCurveTo(
    _0x44a941 * 1.06,
    _0xdfee4 * 0.12,
    _0x44a941 * 0.72,
    _0xdfee4 * 0.92,
    -_0x44a941 * 0.08,
    _0xdfee4 * 0.94,
  );
  _0x4c46d9.bezierCurveTo(
    -_0x44a941 * 0.78,
    _0xdfee4 * 0.92,
    -_0x44a941 * 1.04,
    _0xdfee4 * 0.34,
    -_0x44a941 * 0.88,
    -_0xdfee4 * 0.22,
  );
  _0x4c46d9.closePath();
  dt(_0x4c46d9, ht, 2);
  _0x4c46d9.beginPath();
  _0x4c46d9.moveTo(-_0x44a941 * 1.02, -_0xdfee4 * 0.1);
  _0x4c46d9.bezierCurveTo(
    -_0x44a941 * 0.92,
    -_0xdfee4 * 1.12,
    _0x44a941 * 0.32,
    -_0xdfee4 * 1.18,
    _0x44a941 * 0.98,
    -_0xdfee4 * 0.44,
  );
  _0x4c46d9.bezierCurveTo(
    _0x44a941 * 0.72,
    -_0xdfee4 * 0.68,
    -_0x44a941 * 0.48,
    -_0xdfee4 * 0.74,
    -_0x44a941 * 0.74,
    -_0xdfee4 * 0.04,
  );
  _0x4c46d9.closePath();
  dt(_0x4c46d9, ie, 2);
  if (_0x554672 !== "left") {
    _0x4c46d9.beginPath();
    _0x4c46d9.moveTo(-_0x44a941 * 0.96, -_0xdfee4 * 0.28);
    _0x4c46d9.bezierCurveTo(
      -_0x44a941 * 1.18,
      _0xdfee4 * 0.28,
      -_0x44a941 * 0.86,
      _0xdfee4 * 0.98,
      -_0x44a941 * 0.18,
      _0xdfee4 * 1.02,
    );
    _0x4c46d9.bezierCurveTo(
      -_0x44a941 * 0.56,
      _0xdfee4 * 0.74,
      -_0x44a941 * 0.78,
      _0xdfee4 * 0.22,
      -_0x44a941 * 0.68,
      -_0xdfee4 * 0.2,
    );
    _0x4c46d9.closePath();
    dt(_0x4c46d9, ie, 2);
  }
  if (_0x554672 !== "right") {
    _0x4c46d9.beginPath();
    _0x4c46d9.moveTo(_0x44a941 * 0.88, -_0xdfee4 * 0.48);
    _0x4c46d9.bezierCurveTo(
      _0x44a941 * 1.16,
      _0xdfee4 * 0.08,
      _0x44a941 * 0.88,
      _0xdfee4 * 0.94,
      _0x44a941 * 0.12,
      _0xdfee4 * 1.02,
    );
    _0x4c46d9.bezierCurveTo(
      _0x44a941 * 0.58,
      _0xdfee4 * 0.72,
      _0x44a941 * 0.78,
      _0xdfee4 * 0.08,
      _0x44a941 * 0.64,
      -_0xdfee4 * 0.34,
    );
    _0x4c46d9.closePath();
    dt(_0x4c46d9, ie, 2);
  }
  if (_0x554672 === "none") {
    _0x4c46d9.beginPath();
    _0x4c46d9.ellipse(-_0x44a941 * 0.04, _0xdfee4 * 0.88, _0x44a941 * 0.36, _0xdfee4 * 0.18, 0.08, 0, Math.PI * 2);
    dt(_0x4c46d9, ie, 2);
  }
  _0x4c46d9.restore();
}
function da(_0x4089a4, _0x3e1a7f, _0x281801, _0xa4df25, _0x3cedd1, _0x11c9e0 = 0, _0x18a759 = ie) {
  _0x4089a4.save();
  _0x4089a4.translate(_0x3e1a7f, _0x281801);
  _0x4089a4.rotate(_0x11c9e0);
  _0x4089a4.beginPath();
  _0x4089a4.ellipse(0, 0, _0xa4df25, _0x3cedd1, 0, 0, Math.PI * 2);
  dt(_0x4089a4, _0x18a759, 2);
  _0x4089a4.restore();
}
const ua = new Map();
function H(_0x11557b, _0x5a5cbe, _0x11f706 = ie, _0x57b938 = 2) {
  let _0x28f4ad = ua.get(_0x5a5cbe);
  if (!_0x28f4ad) {
    _0x28f4ad = new Path2D(_0x5a5cbe);
    ua.set(_0x5a5cbe, _0x28f4ad);
  }
  _0x11557b.fillStyle = _0x11f706;
  if (_0x57b938 > 0) {
    _0x11557b.save();
    _0x11557b.shadowColor = _0x11f706;
    _0x11557b.shadowBlur = _0x57b938;
    _0x11557b.fill(_0x28f4ad);
    _0x11557b.restore();
  }
  _0x11557b.fill(_0x28f4ad);
}
function bn(_0x2475d3, _0x267e80, _0x234b52, _0x2b0645 = true) {
  const _0x1735a5 = _0x234b52(0, 0);
  const _0xc281e1 = _0x234b52(60, 0);
  const _0x58c631 = _0x234b52(0, -150);
  _0x2475d3.save();
  _0x2475d3.transform(
    (_0xc281e1[0] - _0x1735a5[0]) / 60,
    (_0xc281e1[1] - _0x1735a5[1]) / 60,
    (_0x1735a5[0] - _0x58c631[0]) / 150,
    (_0x1735a5[1] - _0x58c631[1]) / 150,
    ..._0x1735a5,
  );
  const _0xf863e9 = Math.max(0, Math.min(1, _0x267e80 / 0.48));
  const _0xad9b0f = 1 - _0xf863e9 * _0xf863e9 * (3 - _0xf863e9 * 2);
  if (_0xad9b0f > 0.005) {
    _0x2475d3.save();
    _0x2475d3.globalAlpha *= _0xad9b0f;
    _0x2475d3.translate(_0xf863e9 * 18, 0);
    if (!_0x2b0645) {
      _0x2475d3.scale(-1, 1);
    }
    _0x2475d3.translate(-231, -330);
    gn(_0x2475d3, _0x267e80);
    _0x2475d3.restore();
  }
  const _0x3a5d13 = Math.max(0, Math.min(1, (_0x267e80 - 0.22) / 0.56));
  const _0x4e98b0 = _0x3a5d13 * _0x3a5d13 * (3 - _0x3a5d13 * 2);
  if (_0x4e98b0 > 0.005) {
    _0x2475d3.save();
    _0x2475d3.globalAlpha *= _0x4e98b0;
    _0x2475d3.translate((1 - _0x4e98b0) * -28, 0);
    _0x2475d3.scale(0.58 + _0x4e98b0 * 0.42, 1);
    yn(_0x2475d3);
    _0x2475d3.restore();
  }
  _0x2475d3.restore();
}
function gn(_0x2443cc, _0xec37fa) {
  _0x2443cc.save();
  _0x2443cc.globalAlpha *= Math.max(0, 1 - _0xec37fa / 0.24);
  const _0x55007e = new Path2D();
  _0x55007e.moveTo(212, 236);
  _0x55007e.bezierCurveTo(206, 272, 198, 304, 192, 330);
  _0x55007e.lineTo(270, 330);
  _0x55007e.bezierCurveTo(264, 304, 256, 272, 250, 236);
  _0x55007e.quadraticCurveTo(231, 224, 212, 236);
  _0x55007e.closePath();
  _0x2443cc.strokeStyle = "rgba(251, 243, 228, 0.55)";
  _0x2443cc.lineWidth = 7;
  _0x2443cc.stroke(_0x55007e);
  _0x2443cc.fillStyle = is;
  _0x2443cc.fill(_0x55007e);
  H(_0x2443cc, "M214 260 Q227 261 232 268 Q222 268 217 265Z", "#c9ad82");
  H(_0x2443cc, "M246 276 Q237 273 230 279 Q238 281 244 279Z", "#d3bb95");
  H(_0x2443cc, "M211 292 Q223 288 230 294 Q219 297 213 295Z", "#d3bb95");
  _0x2443cc.restore();
  Ze(_0x2443cc, 169, 205, 16, 13, -0.25, "right");
  Ze(_0x2443cc, 163, 244, 19, 15, -0.15, "right");
  Ze(_0x2443cc, 166, 282, 16, 12, 0.1, "bottom");
  Ze(_0x2443cc, 293, 205, 16, 13, 0.25, "left");
  Ze(_0x2443cc, 299, 244, 19, 15, 0.15, "left");
  Ze(_0x2443cc, 296, 282, 16, 12, -0.1, "bottom");
  for (const _0x2b9228 of [-1, 1]) {
    const _0x106e4e = 231 + _0x2b9228 * 55;
    da(_0x2443cc, _0x106e4e + _0x2b9228 * 5, 303, 5, 3, _0x2b9228 * -0.5, ie);
    da(_0x2443cc, _0x106e4e - _0x2b9228 * 3, 313, 3, 2, _0x2b9228 * 0.4, ht);
  }
  for (const _0x412981 of [-1, 1]) {
    _0x2443cc.save();
    _0x2443cc.translate(231, 0);
    _0x2443cc.scale(_0x412981, 1);
    H(_0x2443cc, "M55 163 Q35 181 5 187 Q23 189 40 180 Q52 174 55 167Z");
    H(
      _0x2443cc,
      _0x412981 < 0
        ? "M47 183 Q32 198 10 202 Q2 204 -1 204 Q8 207 22 203 Q40 199 47 183Z"
        : "M46 185 Q31 197 7 203 Q20 204 35 198 Q44 193 46 185Z",
    );
    _0x2443cc.restore();
  }
}
function yn(_0x25c2cf) {
  _0x25c2cf.save();
  _0x25c2cf.translate(-5, -77);
  _0x25c2cf.scale(2.9, 1);
  const _0x42ba53 = _0x25c2cf.createRadialGradient(0, 0, 0, 0, 0, 13);
  _0x42ba53.addColorStop(0, "#f6e6cc");
  _0x42ba53.addColorStop(0.52, "#e8cfaa");
  _0x42ba53.addColorStop(1, "rgba(216,183,136,0)");
  _0x25c2cf.fillStyle = _0x42ba53;
  _0x25c2cf.fillRect(-13, -13, 26, 26);
  _0x25c2cf.restore();
  H(_0x25c2cf, "M-23 -84 Q-16 -85 -9 -80 Q-17 -80 -23 -82Z", "#c9ad82");
  H(_0x25c2cf, "M-3 -81 Q3 -83 8 -78 Q2 -78 -3 -80Z", "#d3bb95");
  const _0x114667 = new Path2D();
  _0x114667.moveTo(46, -158);
  _0x114667.bezierCurveTo(18, -148, -4, -172, -40, -163);
  _0x114667.bezierCurveTo(-60, -160, -76, -144, -82, -124);
  _0x114667.bezierCurveTo(-68, -138, -54, -149, -36, -152);
  _0x114667.bezierCurveTo(-2, -158, 20, -138, 46, -150);
  _0x114667.closePath();
  _0x25c2cf.fillStyle = ie;
  _0x25c2cf.save();
  _0x25c2cf.shadowColor = ie;
  _0x25c2cf.shadowBlur = 2;
  _0x25c2cf.fill(_0x114667);
  _0x25c2cf.restore();
  _0x25c2cf.fill(_0x114667);
  H(_0x25c2cf, "M29 -146 Q17 -146 16 -136 Q17 -127 10 -118 Q17 -118 23 -128 Q29 -137 29 -146Z");
  H(_0x25c2cf, "M11 -151 C0 -151 -12 -150 -21 -144 Q-29 -136 -16 -133 C-5 -131 3 -139 11 -143Z", ht);
  H(_0x25c2cf, "M12 -151 C-3 -153 -18 -150 -25 -142 Q-31 -133 -17 -132 Q-23 -137 -16 -142 Q-6 -146 6 -145Z");
  H(_0x25c2cf, "M4 -141 Q-3 -133 -15 -131 Q-1 -127 8 -138Z");
  H(
    _0x25c2cf,
    "M6 -120 C-2 -123 -9 -117 -17 -116 C-27 -115 -40 -120 -45 -112 Q-50 -103 -38 -98 C-26 -97 -18 -104 -10 -102 Q3 -101 6 -111Z",
    ht,
  );
  H(
    _0x25c2cf,
    "M6 -121 C-4 -127 -13 -117 -21 -118 C-32 -118 -44 -121 -49 -111 Q-54 -100 -41 -96 Q-47 -103 -42 -109 C-36 -116 -28 -109 -18 -112 C-9 -113 -4 -120 4 -116Z",
  );
  H(
    _0x25c2cf,
    "M6 -115 Q8 -101 -7 -98 Q-19 -98 -28 -94 Q-35 -92 -39 -96 Q-30 -96 -20 -102 Q-9 -106 -4 -104 Q2 -105 6 -115Z",
  );
  Ze(_0x25c2cf, -48, -137, 15, 8.6, -0.29, "left");
  Ze(_0x25c2cf, -65, -120, 8.2, 6, -0.68, "bottom");
  H(_0x25c2cf, "M-58 -147 Q-50 -154 -42 -152 Q-50 -150 -54 -147Z", ht);
  H(_0x25c2cf, "M-79 -99 Q-71 -109 -62 -106 Q-58 -101 -65 -97 Q-61 -103 -67 -102 Q-76 -99 -79 -93Z");
  H(_0x25c2cf, "M-72 -88 Q-63 -94 -58 -91 Q-60 -86 -68 -84Z", ht);
  H(_0x25c2cf, "M16 -108 Q24 -114 33 -112 Q29 -106 19 -104Z");
  _0x25c2cf.strokeStyle = ie;
  _0x25c2cf.lineCap = "round";
  _0x25c2cf.lineWidth = 4.6;
  _0x25c2cf.beginPath();
  _0x25c2cf.moveTo(48, -140);
  _0x25c2cf.quadraticCurveTo(64, -126, 86, -120);
  _0x25c2cf.save();
  _0x25c2cf.shadowColor = ie;
  _0x25c2cf.shadowBlur = 2;
  _0x25c2cf.stroke();
  _0x25c2cf.restore();
  _0x25c2cf.stroke();
  _0x25c2cf.lineWidth = 4.2;
  _0x25c2cf.beginPath();
  _0x25c2cf.moveTo(46, -118);
  _0x25c2cf.quadraticCurveTo(62, -104, 80, -100);
  _0x25c2cf.save();
  _0x25c2cf.shadowColor = ie;
  _0x25c2cf.shadowBlur = 2;
  _0x25c2cf.stroke();
  _0x25c2cf.restore();
  _0x25c2cf.stroke();
}
const ha = new Map();
function vn(_0x2646a1, _0x9a0bbf, _0x2ce4a2, _0x4e2b3b = 0, _0x1983b4 = 0) {
  const _0x255be0 = _0x4e2b3b > 0.75;
  let _0x87f8d3 = ha.get(_0x255be0);
  if (!_0x87f8d3) {
    _0x87f8d3 = document.createElement("canvas");
    _0x87f8d3.width = 96;
    _0x87f8d3.height = 512;
    const _0x56414c = _0x87f8d3.getContext("2d");
    _0x56414c.fillStyle = pt;
    _0x56414c.fillRect(0, 0, 96, 512);
    _0x56414c.translate(0, 200);
    const _0x16dabf = _0x56414c.createLinearGradient(0, 0, 0, 160);
    _0x16dabf.addColorStop(0, pt);
    _0x16dabf.addColorStop(0.42, pt);
    _0x16dabf.addColorStop(0.8, _0x255be0 ? "#bd9461" : "#d6b17b");
    _0x16dabf.addColorStop(1, Wo);
    _0x56414c.fillStyle = _0x16dabf;
    _0x56414c.fillRect(0, 0, 96, 312);
    _0x56414c.translate(48, 0);
    H(_0x56414c, "M-19 62 Q-11 66 1 64 Q8 62 13 60 Q9 70 -1 71 Q-12 72 -19 66Z", "#64432d");
    H(_0x56414c, "M18 87 Q9 92 -2 89 Q-8 86 -13 86 Q-5 97 5 97 Q15 97 18 91Z", "#805333");
    H(_0x56414c, "M-18 115 Q-7 119 1 114 Q6 110 10 110 Q5 122 -4 124 Q-13 125 -18 120Z", "#755035");
    ha.set(_0x255be0, _0x87f8d3);
  }
  const _0x1ead36 = _0x2646a1.createPattern(_0x87f8d3, "repeat");
  const _0x4b7e6b = _0x2ce4a2[0] - _0x9a0bbf[0];
  const _0x3bd6b5 = _0x2ce4a2[1] - _0x9a0bbf[1];
  const _0x55f77a = Math.max(1, Math.hypot(_0x4b7e6b, _0x3bd6b5));
  const _0x52ab10 = _0x3bd6b5 / _0x55f77a;
  const _0x1b1b5b = -_0x4b7e6b / _0x55f77a;
  _0x1ead36.setTransform(
    new DOMMatrix([
      _0x52ab10,
      _0x1b1b5b,
      _0x4b7e6b / 160,
      _0x3bd6b5 / 160,
      _0x9a0bbf[0] - _0x52ab10 * 48 - (_0x4b7e6b * 200) / 160,
      _0x9a0bbf[1] - _0x1b1b5b * 48 - (_0x3bd6b5 * 200) / 160,
    ]),
  );
  return _0x1ead36;
}
function fa(_0x1617d2) {
  const _0x3d6567 = _0x1617d2.createRadialGradient(0, 6, 8, 0, 2, 68);
  _0x3d6567.addColorStop(0, un);
  _0x3d6567.addColorStop(0.65, hn);
  _0x3d6567.addColorStop(1, pt);
  return _0x3d6567;
}
function mn(_0x4f9d6e, _0x5e3c9d, _0xe0c182, _0x367d05) {
  if (_0x5e3c9d < 1) {
    _0x4f9d6e.save();
    _0x4f9d6e.globalAlpha *= 1 - _0x5e3c9d;
    _0x4f9d6e.save();
    const _0x36812b = _0xe0c182(0, 0, 7);
    const _0x5f52da = _0xe0c182(1, 0, 7);
    const _0x43c624 = _0xe0c182(0, 1, 7);
    _0x4f9d6e.transform(
      _0x5f52da[0] - _0x36812b[0],
      _0x5f52da[1] - _0x36812b[1],
      _0x43c624[0] - _0x36812b[0],
      _0x43c624[1] - _0x36812b[1],
      ..._0x36812b,
    );
    for (const _0x13c2e8 of [-1, 1]) {
      _0x4f9d6e.save();
      _0x4f9d6e.scale(_0x13c2e8, 1);
      H(_0x4f9d6e, "M18 -40 C18 -34 15 -26 11 -18 Q7 -23 3 -29 Q7 -28 11 -24 Q14 -33 13 -40Z");
      H(_0x4f9d6e, "M36 -31 Q35 -22 28 -17 Q31 -24 31 -30Z", "#795132");
      _0x4f9d6e.restore();
    }
    _0x4f9d6e.restore();
    const _0x17a075 = _0x367d05 * 0.35;
    const _0x3e4863 = _0xe0c182(0, _0x17a075, 13);
    const _0x3e0513 = _0xe0c182(1, _0x17a075, 13);
    const _0x236938 = _0xe0c182(0, _0x17a075 + 1, 13);
    _0x4f9d6e.transform(
      _0x3e0513[0] - _0x3e4863[0],
      _0x3e0513[1] - _0x3e4863[1],
      _0x236938[0] - _0x3e4863[0],
      _0x236938[1] - _0x3e4863[1],
      ..._0x3e4863,
    );
    _0x4f9d6e.save();
    _0x4f9d6e.translate(0, -1);
    _0x4f9d6e.scale(0.66, 1.05);
    const _0x386837 = _0x4f9d6e.createRadialGradient(0, 0, 0, 0, 0, 14);
    _0x386837.addColorStop(0, "rgba(108,66,36,0.44)");
    _0x386837.addColorStop(0.6, "rgba(141,90,53,0.26)");
    _0x386837.addColorStop(1, "rgba(152,101,61,0)");
    _0x4f9d6e.fillStyle = _0x386837;
    _0x4f9d6e.fillRect(-14, -14, 28, 28);
    _0x4f9d6e.restore();
    for (const _0x14f7f4 of [-1, 1]) {
      _0x4f9d6e.save();
      _0x4f9d6e.scale(_0x14f7f4, 1);
      H(_0x4f9d6e, "M36 4 Q48 1 58 -6 Q55 2 47 5 Q41 8 36 7Z");
      H(_0x4f9d6e, "M30 15 Q41 18 53 11 Q47 20 36 21 Q32 20 30 15Z", "#65422c");
      _0x4f9d6e.restore();
    }
    _0x4f9d6e.restore();
  }
  if (_0x5e3c9d > 0) {
    _0x4f9d6e.save();
    _0x4f9d6e.globalAlpha *= _0x5e3c9d;
    _0x4f9d6e.strokeStyle = ie;
    _0x4f9d6e.lineCap = "round";
    H(_0x4f9d6e, "M3 5 Q-15 5 -38 -5 Q-28 6 -8 9 Q0 9 3 5Z");
    H(_0x4f9d6e, "M5 16 Q-9 21 -29 13 Q-19 24 -6 23 Q1 22 5 16Z", "#65422c");
    _0x4f9d6e.lineWidth = 2.9;
    _0x4f9d6e.beginPath();
    _0x4f9d6e.moveTo(18, -14);
    _0x4f9d6e.quadraticCurveTo(2, -26, -18, -32);
    _0x4f9d6e.save();
    _0x4f9d6e.shadowColor = ie;
    _0x4f9d6e.shadowBlur = 2;
    _0x4f9d6e.stroke();
    _0x4f9d6e.restore();
    _0x4f9d6e.stroke();
    _0x4f9d6e.restore();
  }
}
const Sn = [
  [0.02, 0.16, ie],
  [0.32, 0.47, ie],
  [0.62, 0.76, ie],
  [0.84, 1, ie],
];
const Qt = "#e9ab5f";
const ca = "#82532f";
const kn = "#fff1d3";
const Io = "#ffdfaa";
const ls = "#85c7a0";
const wn = "#c0da90";
const Cn = "#df826c";
const Mn = "#623829";
const Tn = "#412b21";
const pa = "#68432c";
function Bt(_0x2f147c, _0x4f6f84) {
  for (const [_0x16c9d5, _0x4e6ad5] of _0x4f6f84) {
    _0x2f147c.addColorStop(_0x16c9d5, _0x4e6ad5);
  }
  return _0x2f147c;
}
function bt(_0x57852d, _0x18273d, _0x5c8dd0, _0x3b07d6, _0x58b0c8, _0x68863d) {
  _0x57852d.save();
  _0x57852d.translate(_0x18273d, _0x5c8dd0);
  _0x57852d.scale(_0x3b07d6, _0x58b0c8);
  _0x57852d.fillStyle = Bt(
    _0x57852d.createRadialGradient(0, 0, 0, 0, 0, 1),
    Array.from(
      {
        length: 33,
      },
      (_0x50ae9d, _0x396250) => {
        const _0x350c85 = _0x396250 / 32;
        return [
          _0x350c85,
          _0x68863d +
            Math.round((1 - _0x350c85 * _0x350c85) ** 2 * 255)
              .toString(16)
              .padStart(2, "0"),
        ];
      },
    ),
  );
  _0x57852d.fillRect(-1, -1, 2, 2);
  _0x57852d.restore();
}
function ba(_0x1fb8c7) {
  return Bt(_0x1fb8c7.createLinearGradient(0, -57, 0, 48), [
    [0, "#9e6238"],
    [0.25, "#c78242"],
    [0.49, "#eaa351"],
    [0.73, "#f3b965"],
    [1, "#ffe2a9"],
  ]);
}
function xn(_0x24d9c0, _0x20b9aa, _0x421bf2, _0xbfa39f) {
  const [_0x5241a4, _0x2a13f8] = _0x421bf2(0, _0xbfa39f + 15, 21);
  const _0x583ca7 = _0x5241a4 * (1 - _0x20b9aa) + _0x20b9aa * 33;
  const _0x5e5a75 = _0x2a13f8 * (1 - _0x20b9aa) + _0x20b9aa * 23;
  bt(_0x24d9c0, _0x583ca7, _0x5e5a75 + 17, 54 - _0x20b9aa * 11, 26, "#fff0cc");
  for (const _0x58dc80 of [-1, 1]) {
    bt(_0x24d9c0, _0x583ca7 + _0x58dc80 * (12 - _0x20b9aa * 3), _0x5e5a75 + 9, 22, 15, "#fff3da");
    _0x24d9c0.save();
    _0x24d9c0.globalAlpha *= 0.68;
    bt(_0x24d9c0, _0x583ca7 + _0x58dc80 * (22 - _0x20b9aa * 6), _0x5e5a75 - 13, 28, 23, "#ffdf9e");
    _0x24d9c0.restore();
  }
}
function $n(_0x30bdb9, _0x2c652b, _0x5211bc, _0x2e672f = 0, _0x2713c8 = 0) {
  return Bt(
    _0x30bdb9.createLinearGradient(..._0x2c652b, ..._0x5211bc),
    _0x2e672f > 0.5
      ? [
          [0, "#b2773f"],
          [1, "#e6bc82"],
        ]
      : [
          [0, Qt],
          [0.34, Qt],
          [0.68, "#f5c47b"],
          [1, Io],
        ],
  );
}
function ds(_0x556c4c, _0x28bf08, _0x369fa2) {
  const _0x5ccbb8 = _0x369fa2(0, 0);
  const _0xf7c845 = _0x369fa2(60, 0);
  const _0xafa8ea = _0x369fa2(0, -150);
  _0x556c4c.save();
  _0x556c4c.transform(
    (_0xf7c845[0] - _0x5ccbb8[0]) / 60,
    (_0xf7c845[1] - _0x5ccbb8[1]) / 60,
    (_0x5ccbb8[0] - _0xafa8ea[0]) / 150,
    (_0x5ccbb8[1] - _0xafa8ea[1]) / 150,
    ..._0x5ccbb8,
  );
  _0x556c4c.fillStyle = Bt(_0x556c4c.createLinearGradient(0, -190, 0, 0), [
    [0, "#915935"],
    [0.15, "#b2713a"],
    [0.44, Qt],
    [0.75, Qt],
    [1, "#ffdfaa"],
  ]);
  _0x556c4c.fillRect(-180, -250, 360, 270);
  if (_0x28bf08 < 0.99) {
    _0x556c4c.save();
    _0x556c4c.globalAlpha *= 1 - _0x28bf08;
    bt(_0x556c4c, 0, -75, 35, 127, "#fff0cd");
    bt(_0x556c4c, 0, -138, 42, 43, "#ffebc1");
    _0x556c4c.restore();
  }
  _0x556c4c.restore();
}
function Ln(_0x24088a, _0x581394, _0x103049) {
  if (_0x581394 <= 0.01) {
    return;
  }
  const _0x2ac017 = _0x103049(0, 0);
  const _0x19e4cf = _0x103049(60, 0);
  const _0x19f418 = _0x103049(0, -150);
  _0x24088a.save();
  _0x24088a.transform(
    (_0x19e4cf[0] - _0x2ac017[0]) / 60,
    (_0x19e4cf[1] - _0x2ac017[1]) / 60,
    (_0x2ac017[0] - _0x19f418[0]) / 150,
    (_0x2ac017[1] - _0x19f418[1]) / 150,
    ..._0x2ac017,
  );
  _0x24088a.globalAlpha *= _0x581394;
  bt(_0x24088a, -5, -62, 42, 31, "#f8cb89");
  _0x24088a.restore();
}
function $r(_0x2dc982) {
  return Bt(_0x2dc982.createLinearGradient(0, -4, 0, 7), [
    [0, "#8f5936"],
    [0.45, "#a3683b"],
    [1, "#b67842"],
  ]);
}
function Pn(_0x9be692, _0x499140, _0x4b11b1, _0x36bb01, _0x52a4f3, _0x21bc1f) {
  _0x9be692.save();
  const _0x383cf1 = _0x9be692.createRadialGradient(
    ..._0x52a4f3,
    2,
    ..._0x52a4f3,
    Math.hypot(_0x52a4f3[0] - _0x499140[0], _0x52a4f3[1] - _0x499140[1]) * 0.98,
  );
  _0x383cf1.addColorStop(0, "#694127");
  _0x383cf1.addColorStop(0.36, "#9b6336");
  _0x383cf1.addColorStop(1, "#e9ab5f00");
  _0x9be692.lineWidth = _0x21bc1f;
  _0x9be692.lineCap = "round";
  _0x9be692.strokeStyle = _0x383cf1;
  _0x9be692.beginPath();
  _0x9be692.moveTo(..._0x499140);
  _0x9be692.bezierCurveTo(..._0x4b11b1, ..._0x36bb01, ..._0x52a4f3);
  _0x9be692.stroke();
  _0x9be692.restore();
}
const gt = "#989080";
const En = "#bcb39e";
const Qn = "#989080";
const Be = "#25241f";
const Rn = "#dedbd0";
const zo = "#b0a895";
const us = "#b4c17d";
const Bn = "#d8d9a0";
const An = "#986853";
const Nn = "#4b4140";
const ga = "#565247";
const ya = new Map();
function V(_0x4965d6, _0x14f8e0, _0x54a35a = Be, _0x536261 = 1.8) {
  let _0x3de680 = ya.get(_0x14f8e0);
  if (!_0x3de680) {
    _0x3de680 = new Path2D(_0x14f8e0);
    ya.set(_0x14f8e0, _0x3de680);
  }
  _0x4965d6.fillStyle = _0x54a35a;
  if (_0x536261 > 0) {
    _0x4965d6.save();
    _0x4965d6.shadowColor = _0x54a35a;
    _0x4965d6.shadowBlur = _0x536261;
    _0x4965d6.fill(_0x3de680);
    _0x4965d6.restore();
  }
  _0x4965d6.fill(_0x3de680);
}
function _n(_0x5d1b6d, _0x177f6a, _0x54ebac, _0x20b3b8 = true) {
  const _0x7ae60b = _0x54ebac(0, 0);
  const _0x442952 = _0x54ebac(60, 0);
  const _0x32ed0d = _0x54ebac(0, -150);
  _0x5d1b6d.save();
  _0x5d1b6d.transform(
    (_0x442952[0] - _0x7ae60b[0]) / 60,
    (_0x442952[1] - _0x7ae60b[1]) / 60,
    (_0x7ae60b[0] - _0x32ed0d[0]) / 150,
    (_0x7ae60b[1] - _0x32ed0d[1]) / 150,
    ..._0x7ae60b,
  );
  const _0x66b02a = Math.max(0, Math.min(1, _0x177f6a / 0.48));
  const _0x9f627b = 1 - _0x66b02a * _0x66b02a * (3 - _0x66b02a * 2);
  if (_0x9f627b > 0.005) {
    _0x5d1b6d.save();
    _0x5d1b6d.globalAlpha *= _0x9f627b;
    _0x5d1b6d.translate(_0x66b02a * 18, 0);
    if (!_0x20b3b8) {
      _0x5d1b6d.scale(-1, 1);
    }
    _0x5d1b6d.translate(-231, -330);
    Dn(_0x5d1b6d, _0x177f6a);
    _0x5d1b6d.restore();
  }
  const _0x4c90d6 = Math.max(0, Math.min(1, (_0x177f6a - 0.22) / 0.56));
  const _0xefcdc1 = _0x4c90d6 * _0x4c90d6 * (3 - _0x4c90d6 * 2);
  if (_0xefcdc1 > 0.005) {
    _0x5d1b6d.save();
    _0x5d1b6d.globalAlpha *= _0xefcdc1;
    _0x5d1b6d.translate((1 - _0xefcdc1) * -28, 0);
    _0x5d1b6d.scale(0.58 + _0xefcdc1 * 0.42, 1);
    Wn(_0x5d1b6d);
    _0x5d1b6d.restore();
  }
  _0x5d1b6d.restore();
}
function Dn(_0xcef978, _0x560ef1) {
  _0xcef978.save();
  _0xcef978.globalAlpha *= Math.max(0, 1 - _0x560ef1 / 0.24);
  _0xcef978.save();
  _0xcef978.translate(231, 281);
  _0xcef978.scale(0.65, 1);
  const _0x209aec = _0xcef978.createRadialGradient(0, 0, 5, 0, 0, 64);
  _0x209aec.addColorStop(0, "#c4bdac");
  _0x209aec.addColorStop(0.55, "#b6ae9b99");
  _0x209aec.addColorStop(1, "#98908000");
  _0xcef978.fillStyle = _0x209aec;
  _0xcef978.fillRect(-66, -66, 132, 132);
  _0xcef978.restore();
  _0xcef978.restore();
  for (const _0x42f2c5 of [-1, 1]) {
    _0xcef978.save();
    _0xcef978.translate(231, 0);
    _0xcef978.scale(_0x42f2c5, 1);
    V(_0xcef978, "M77 201 Q65 206 45 203 Q56 214 77 209Z");
    V(_0xcef978, "M80 222 Q66 235 47 229 Q58 240 70 237 L82 229Z");
    V(_0xcef978, "M75 278 Q62 287 48 281 Q58 293 74 285Z");
    V(_0xcef978, "M65 303 Q58 309 47 307 Q56 314 66 309Z");
    _0xcef978.restore();
  }
  V(_0xcef978, "M178 170 Q231 204 284 170 Q273 193 232 196 Q191 190 178 170Z");
}
function Wn(_0x41cf48) {
  const _0x380d39 = _0x41cf48.createLinearGradient(0, -175, 0, -80);
  _0x380d39.addColorStop(0, "#514c3c66");
  _0x380d39.addColorStop(0.5, "#6d655018");
  _0x380d39.addColorStop(1, "#a49a8100");
  _0x41cf48.fillStyle = _0x380d39;
  _0x41cf48.fillRect(-100, -195, 210, 125);
  V(_0x41cf48, "M-87 -133 Q-63 -173 -27 -171 Q10 -168 49 -151 L48 -147 Q9 -161 -27 -165 Q-64 -166 -87 -128Z");
  V(_0x41cf48, "M-65 -163 Q-58 -146 -65 -126 Q-67 -118 -66 -114 Q-55 -122 -55 -140 Q-54 -152 -60 -165Z");
  V(_0x41cf48, "M-43 -170 Q-33 -149 -41 -128 Q-45 -118 -42 -104 Q-32 -115 -33 -132 Q-27 -151 -37 -170Z");
  V(_0x41cf48, "M-19 -168 Q-10 -149 -17 -130 Q-21 -118 -18 -100 Q-9 -109 -10 -128 Q-4 -149 -13 -167Z");
  V(_0x41cf48, "M5 -161 Q13 -145 7 -126 Q4 -115 6 -107 Q15 -113 16 -129 Q21 -145 11 -160Z");
  V(_0x41cf48, "M29 -154 Q36 -141 30 -127 Q27 -117 30 -112 Q39 -119 39 -134 Q41 -145 35 -153Z");
  V(_0x41cf48, "M47 -137 Q62 -125 81 -123 Q72 -117 58 -125 Q50 -128 47 -137Z");
}
const va = new Map();
function In(_0x4c23f4, _0x6546d1, _0x234137, _0x1360ef = 0, _0x4ad626 = 0, _0x2fe2ee = false) {
  const _0x5c2d17 = _0x1360ef > 0.75;
  const _0x23fcc4 = `${_0x5c2d17}:${_0x2fe2ee}`;
  let _0x36e35a = va.get(_0x23fcc4);
  if (!_0x36e35a) {
    _0x36e35a = document.createElement("canvas");
    _0x36e35a.width = 96;
    _0x36e35a.height = 512;
    const _0x176e82 = _0x36e35a.getContext("2d");
    _0x176e82.fillStyle = gt;
    _0x176e82.fillRect(0, 0, 96, 512);
    _0x176e82.translate(0, 200);
    const _0x459483 = _0x176e82.createLinearGradient(0, 0, 0, 160);
    _0x459483.addColorStop(0, gt);
    _0x459483.addColorStop(0.42, gt);
    _0x459483.addColorStop(0.8, _0x5c2d17 ? "#948c7c" : "#ada38e");
    _0x459483.addColorStop(1, zo);
    _0x176e82.fillStyle = _0x459483;
    _0x176e82.fillRect(0, 0, 96, 312);
    _0x176e82.translate(48, 0);
    if (_0x2fe2ee) {
      V(_0x176e82, "M-24 57 Q-5 65 24 57 L24 63 Q3 72 -24 64Z", "#2c2a24");
      V(_0x176e82, "M-24 85 Q-5 91 10 87 L24 82 L24 90 Q0 100 -24 92Z", "#302d27");
      V(_0x176e82, "M-24 112 Q0 121 24 109 L24 116 Q2 129 -24 120Z", "#39362e");
    } else {
      V(_0x176e82, "M-24 55 Q-8 58 3 67 Q-7 66 -24 62Z", "#2c2a24");
      V(_0x176e82, "M24 73 Q8 78 -3 89 Q10 86 24 81Z", "#302d27");
      V(_0x176e82, "M-24 104 Q-7 104 4 114 Q-8 113 -24 111Z", "#39362e");
    }
    va.set(_0x23fcc4, _0x36e35a);
  }
  const _0x5b16f5 = _0x4c23f4.createPattern(_0x36e35a, "repeat");
  const _0x447283 = _0x234137[0] - _0x6546d1[0];
  const _0x248097 = _0x234137[1] - _0x6546d1[1];
  const _0xa3c036 = Math.max(1, Math.hypot(_0x447283, _0x248097));
  const _0x1d72ab = _0x248097 / _0xa3c036;
  const _0xa27802 = -_0x447283 / _0xa3c036;
  _0x5b16f5.setTransform(
    new DOMMatrix([
      _0x1d72ab,
      _0xa27802,
      _0x447283 / 160,
      _0x248097 / 160,
      _0x6546d1[0] - _0x1d72ab * 48 - (_0x447283 * 200) / 160,
      _0x6546d1[1] - _0xa27802 * 48 - (_0x248097 * 200) / 160,
    ]),
  );
  return _0x5b16f5;
}
function ma(_0x5aeb70) {
  const _0x58d84c = _0x5aeb70.createRadialGradient(0, 6, 8, 0, 2, 68);
  _0x58d84c.addColorStop(0, En);
  _0x58d84c.addColorStop(0.65, Qn);
  _0x58d84c.addColorStop(1, gt);
  return _0x58d84c;
}
function zn(_0x2e25f2, _0x2f6984, _0x45fbaf, _0x463dbf) {
  if (_0x2f6984 < 1) {
    _0x2e25f2.save();
    _0x2e25f2.globalAlpha *= 1 - _0x2f6984;
    _0x2e25f2.save();
    const _0x2a68f2 = _0x45fbaf(0, 0, 7);
    const _0x461ca3 = _0x45fbaf(1, 0, 7);
    const _0x463ebc = _0x45fbaf(0, 1, 7);
    _0x2e25f2.transform(
      _0x461ca3[0] - _0x2a68f2[0],
      _0x461ca3[1] - _0x2a68f2[1],
      _0x463ebc[0] - _0x2a68f2[0],
      _0x463ebc[1] - _0x2a68f2[1],
      ..._0x2a68f2,
    );
    V(_0x2e25f2, "M-3 -44 Q-5 -32 0 -24 Q4 -31 3 -44Z");
    for (const _0x3d0f72 of [-1, 1]) {
      _0x2e25f2.save();
      _0x2e25f2.scale(_0x3d0f72, 1);
      V(_0x2e25f2, "M21 -44 Q23 -34 18 -27 L12 -17 Q7 -22 4 -29 L11 -24 Q17 -33 15 -44Z");
      _0x2e25f2.restore();
    }
    _0x2e25f2.restore();
    const _0x311c9f = _0x463dbf * 0.35;
    const _0x388485 = _0x45fbaf(0, _0x311c9f, 13);
    const _0x45d71d = _0x45fbaf(1, _0x311c9f, 13);
    const _0xaf61af = _0x45fbaf(0, _0x311c9f + 1, 13);
    _0x2e25f2.transform(
      _0x45d71d[0] - _0x388485[0],
      _0x45d71d[1] - _0x388485[1],
      _0xaf61af[0] - _0x388485[0],
      _0xaf61af[1] - _0x388485[1],
      ..._0x388485,
    );
    _0x2e25f2.save();
    _0x2e25f2.translate(0, -1);
    _0x2e25f2.scale(0.66, 1.05);
    const _0x4aef7d = _0x2e25f2.createRadialGradient(0, 0, 0, 0, 0, 14);
    _0x4aef7d.addColorStop(0, "rgba(77,80,76,0.32)");
    _0x4aef7d.addColorStop(0.6, "rgba(106,110,103,0.2)");
    _0x4aef7d.addColorStop(1, "rgba(135,139,130,0)");
    _0x2e25f2.fillStyle = _0x4aef7d;
    _0x2e25f2.fillRect(-14, -14, 28, 28);
    _0x2e25f2.restore();
    for (const _0x5e16fd of [-1, 1]) {
      _0x2e25f2.save();
      _0x2e25f2.scale(_0x5e16fd, 1);
      V(_0x2e25f2, "M34 1 Q45 0 59 -9 Q55 -1 48 3 Q43 8 35 8Z");
      V(_0x2e25f2, "M28 14 Q40 21 53 12 L49 20 Q37 26 28 18Z", "#302d27");
      _0x2e25f2.restore();
    }
    _0x2e25f2.restore();
  }
  if (_0x2f6984 > 0) {
    _0x2e25f2.save();
    _0x2e25f2.globalAlpha *= _0x2f6984;
    _0x2e25f2.strokeStyle = Be;
    _0x2e25f2.lineCap = "round";
    V(_0x2e25f2, "M3 5 Q-15 5 -38 -5 Q-28 6 -8 9 Q0 9 3 5Z");
    V(_0x2e25f2, "M5 16 Q-9 21 -29 13 Q-19 24 -6 23 Q1 22 5 16Z", "#302d27");
    _0x2e25f2.lineWidth = 2.9;
    _0x2e25f2.beginPath();
    _0x2e25f2.moveTo(18, -14);
    _0x2e25f2.quadraticCurveTo(2, -26, -18, -32);
    _0x2e25f2.save();
    _0x2e25f2.shadowColor = Be;
    _0x2e25f2.shadowBlur = 1.8;
    _0x2e25f2.stroke();
    _0x2e25f2.restore();
    _0x2e25f2.stroke();
    _0x2e25f2.restore();
  }
}
const Gn = [
  [0.02, 0.16, Be],
  [0.32, 0.47, Be],
  [0.62, 0.76, Be],
  [0.84, 1, Be],
];
const hs = "#dadddf";
const Sa = "#535965";
const Kn = "#f9fcff";
const Go = "#f9fbfc";
const fs = "#79c4ab";
const On = "#b8e6bf";
const qn = "#e39394";
const Fn = "#56393d";
const Zn = "#272732";
const ka = "#454550";
function At(_0x26d72c, _0x1e2c73) {
  for (const [_0x54e6f8, _0x19ba94] of _0x1e2c73) {
    _0x26d72c.addColorStop(_0x54e6f8, _0x19ba94);
  }
  return _0x26d72c;
}
function tt(_0x56deed, _0x49fa03, _0x3bb8e4, _0x2c7e13, _0x613328, _0x97febb) {
  _0x56deed.save();
  _0x56deed.translate(_0x49fa03, _0x3bb8e4);
  _0x56deed.scale(_0x2c7e13, _0x613328);
  _0x56deed.fillStyle = At(
    _0x56deed.createRadialGradient(0, 0, 0, 0, 0, 1),
    Array.from(
      {
        length: 33,
      },
      (_0x5eaf46, _0x1cad66) => {
        const _0x22ef0e = _0x1cad66 / 32;
        return [
          _0x22ef0e,
          _0x97febb +
            Math.round((1 - _0x22ef0e * _0x22ef0e) ** 2 * 255)
              .toString(16)
              .padStart(2, "0"),
        ];
      },
    ),
  );
  _0x56deed.fillRect(-1, -1, 2, 2);
  _0x56deed.restore();
}
function wa(_0x2f39e9) {
  return At(_0x2f39e9.createLinearGradient(0, -57, 0, 48), [
    [0, "#545865"],
    [0.25, "#888e9a"],
    [0.49, "#bfc4cb"],
    [0.73, "#e5e8ec"],
    [1, "#fafcff"],
  ]);
}
function Un(_0x96c13, _0x2409e6, _0x41f402, _0xa9ed33) {
  const [_0x4f1cbf, _0x3d93b3] = _0x41f402(0, _0xa9ed33 + 15, 21);
  const _0x39d9b9 = _0x4f1cbf * (1 - _0x2409e6) + _0x2409e6 * 33;
  const _0x161e6d = _0x3d93b3 * (1 - _0x2409e6) + _0x2409e6 * 23;
  tt(_0x96c13, _0x39d9b9, _0x161e6d + 17, 58 - _0x2409e6 * 11, 29, "#ffffff");
  _0x96c13.save();
  _0x96c13.globalAlpha *= _0x2409e6 * 0.81;
  tt(_0x96c13, 26, 27, 48, 33, "#f8fbff");
  _0x96c13.restore();
  for (const _0x55506e of [-1, 1]) {
    tt(_0x96c13, _0x39d9b9 + _0x55506e * (12 - _0x2409e6 * 3), _0x161e6d + 9, 21, 14, "#ffffff");
    _0x96c13.save();
    _0x96c13.globalAlpha *= 1 - _0x2409e6;
    tt(_0x96c13, _0x39d9b9 + _0x55506e * 22, _0x161e6d - 13, 28, 23, "#f8fbff");
    _0x96c13.restore();
  }
  if (_0x2409e6 < 0.98) {
    _0x96c13.save();
    _0x96c13.globalAlpha *= 1 - _0x2409e6;
    const _0x521a50 = _0x41f402(0, 0, 7);
    const _0x23b476 = _0x41f402(1, 0, 7);
    const _0x575e51 = _0x41f402(0, 1, 7);
    _0x96c13.transform(
      _0x23b476[0] - _0x521a50[0],
      _0x23b476[1] - _0x521a50[1],
      _0x575e51[0] - _0x521a50[0],
      _0x575e51[1] - _0x521a50[1],
      ..._0x521a50,
    );
    const _0x297760 = _0x96c13.createLinearGradient(0, -44, 0, -21);
    _0x297760.addColorStop(0, "rgba(72, 78, 92, 0.05)");
    _0x297760.addColorStop(0.32, "rgba(72, 78, 92, 0.34)");
    _0x297760.addColorStop(0.74, "rgba(72, 78, 92, 0.28)");
    _0x297760.addColorStop(1, "rgba(72, 78, 92, 0)");
    _0x96c13.fillStyle = _0x297760;
    _0x96c13.beginPath();
    _0x96c13.moveTo(-1.8, -42);
    _0x96c13.quadraticCurveTo(-2.3, -32, 0, -22);
    _0x96c13.quadraticCurveTo(2.3, -32, 1.8, -42);
    _0x96c13.closePath();
    _0x96c13.fill();
    for (const _0x4bbf86 of [-1, 1]) {
      _0x96c13.beginPath();
      _0x96c13.moveTo(_0x4bbf86 * 9.2, -41);
      _0x96c13.quadraticCurveTo(_0x4bbf86 * 11.4, -32, _0x4bbf86 * 8.2, -23.5);
      _0x96c13.quadraticCurveTo(_0x4bbf86 * 7.8, -32, _0x4bbf86 * 6, -40.5);
      _0x96c13.closePath();
      _0x96c13.fill();
    }
    _0x96c13.restore();
  }
}
function Hn(_0x116c0c, _0x4712cf, _0x2b2220, _0x1737a3 = 0, _0x231434 = 0) {
  return At(
    _0x116c0c.createLinearGradient(..._0x4712cf, ..._0x2b2220),
    _0x1737a3 > 0.5
      ? [
          [0, "#959ca7"],
          [1, "#d6dce1"],
        ]
      : [
          [0, hs],
          [0.34, "#dadddf"],
          [0.7, "#eef1f4"],
          [1, Go],
        ],
  );
}
function cs(_0x5969b3, _0x199332, _0x259221) {
  const _0x16a03b = _0x259221(0, 0);
  const _0x8428c4 = _0x259221(60, 0);
  const _0x41b715 = _0x259221(0, -150);
  _0x5969b3.save();
  _0x5969b3.transform(
    (_0x8428c4[0] - _0x16a03b[0]) / 60,
    (_0x8428c4[1] - _0x16a03b[1]) / 60,
    (_0x16a03b[0] - _0x41b715[0]) / 150,
    (_0x16a03b[1] - _0x41b715[1]) / 150,
    ..._0x16a03b,
  );
  _0x5969b3.save();
  _0x5969b3.translate(_0x199332 * -18, -224);
  _0x5969b3.scale(1.15 + (1 - _0x199332) * 0.47, 1);
  _0x5969b3.fillStyle = At(_0x5969b3.createRadialGradient(0, 0, 0, 0, 0, 230), [
    [0, "#303442"],
    [0.26, "#666b78"],
    [0.37, "#969ba6"],
    [0.47, "#b7bcc4"],
    [0.56, "#ccd0d5"],
    [0.66, "#d8dbdf"],
    [0.79, "#e5e8ec"],
    [1, "#f9fbfc"],
  ]);
  _0x5969b3.fillRect(-200, -50, 400, 350);
  _0x5969b3.restore();
  if (_0x199332 < 0.99) {
    _0x5969b3.save();
    _0x5969b3.globalAlpha *= 1 - _0x199332;
    tt(_0x5969b3, 0, -75, 43, 153, "#ffffff");
    tt(_0x5969b3, 0, -138, 52, 63, "#ffffff");
    _0x5969b3.restore();
  }
  _0x5969b3.restore();
}
function Yn(_0x451ae1, _0x93c179, _0x2d2e37) {
  if (_0x93c179 <= 0.01) {
    return;
  }
  const _0x568865 = _0x2d2e37(0, 0);
  const _0x275f99 = _0x2d2e37(60, 0);
  const _0x30183f = _0x2d2e37(0, -150);
  _0x451ae1.save();
  _0x451ae1.transform(
    (_0x275f99[0] - _0x568865[0]) / 60,
    (_0x275f99[1] - _0x568865[1]) / 60,
    (_0x568865[0] - _0x30183f[0]) / 150,
    (_0x568865[1] - _0x30183f[1]) / 150,
    ..._0x568865,
  );
  _0x451ae1.globalAlpha *= _0x93c179;
  tt(_0x451ae1, -5, -62, 54, 39, "#ffffff");
  _0x451ae1.restore();
}
function Lr(_0x5cda92) {
  return At(_0x5cda92.createLinearGradient(0, -4, 0, 7), [
    [0, "#505662"],
    [0.24, "#696f7b"],
    [0.52, "#767b86"],
    [1, "#80859000"],
  ]);
}
function Vn(_0x1dfc06, _0x9d2e2, _0x2da0c8, _0x36c4a3, _0x3878cb, _0x32d99d) {
  _0x1dfc06.save();
  const _0x1be163 = _0x1dfc06.createRadialGradient(
    _0x3878cb[0],
    _0x3878cb[1],
    2,
    _0x3878cb[0],
    _0x3878cb[1],
    Math.hypot(_0x3878cb[0] - _0x9d2e2[0], _0x3878cb[1] - _0x9d2e2[1]) * 0.98,
  );
  _0x1be163.addColorStop(0, "#454550");
  _0x1be163.addColorStop(0.36, "#686e79");
  _0x1be163.addColorStop(1, "#dadddf00");
  _0x1dfc06.lineWidth = _0x32d99d;
  _0x1dfc06.lineCap = "round";
  _0x1dfc06.strokeStyle = _0x1be163;
  _0x1dfc06.beginPath();
  _0x1dfc06.moveTo(..._0x9d2e2);
  _0x1dfc06.bezierCurveTo(..._0x2da0c8, ..._0x36c4a3, ..._0x3878cb);
  _0x1dfc06.stroke();
  _0x1dfc06.restore();
}
const Ot = "#dce1e7";
const Xn = "#f2f5f8";
const ae = "#3a404a";
const we = "#4d5460";
const ps = "#f6f8fa";
const Ut = "#f3f5f8";
const bs = "#b8c864";
const Jn = "#e3eba0";
const jn = "#de9696";
const ei = "#5c626e";
const $o = "#656c78";
const Ca = new Map();
function F(_0x34b00b, _0x4a1e25, _0x348a99 = ae) {
  let _0x1b92cb = Ca.get(_0x4a1e25);
  if (!_0x1b92cb) {
    _0x1b92cb = new Path2D(_0x4a1e25);
    Ca.set(_0x4a1e25, _0x1b92cb);
  }
  _0x34b00b.fillStyle = _0x348a99;
  _0x34b00b.fill(_0x1b92cb);
}
function ti(_0x4664b4, _0x3e256e, _0x209f0a) {
  const _0x1ffbab = _0x209f0a(0, 0);
  const _0x5f4316 = _0x209f0a(60, 0);
  const _0x4aea52 = _0x209f0a(0, -150);
  _0x4664b4.save();
  _0x4664b4.transform(
    (_0x5f4316[0] - _0x1ffbab[0]) / 60,
    (_0x5f4316[1] - _0x1ffbab[1]) / 60,
    (_0x1ffbab[0] - _0x4aea52[0]) / 150,
    (_0x1ffbab[1] - _0x4aea52[1]) / 150,
    ..._0x1ffbab,
  );
  const _0x30ae3c = Math.max(0, Math.min(1, _0x3e256e / 0.48));
  const _0x129f33 = 1 - _0x30ae3c * _0x30ae3c * (3 - _0x30ae3c * 2);
  if (_0x129f33 > 0.005) {
    _0x4664b4.save();
    _0x4664b4.globalAlpha *= _0x129f33;
    _0x4664b4.translate(_0x30ae3c * 18, 0);
    _0x4664b4.translate(-231, -330);
    gs(_0x4664b4, _0x3e256e);
    _0x4664b4.restore();
  }
  const _0x231563 = Math.max(0, Math.min(1, (_0x3e256e - 0.22) / 0.56));
  const _0x5db7ce = _0x231563 * _0x231563 * (3 - _0x231563 * 2);
  if (_0x5db7ce > 0.005) {
    _0x4664b4.save();
    _0x4664b4.globalAlpha *= _0x5db7ce;
    _0x4664b4.translate((1 - _0x5db7ce) * -28, 0);
    _0x4664b4.scale(0.58 + _0x5db7ce * 0.42, 1);
    ys(_0x4664b4);
    _0x4664b4.restore();
  }
  _0x4664b4.restore();
}
function oi(_0x330297, _0x6c8367, _0x282174, _0x182dc1 = true) {
  const _0x3d9678 = _0x282174(0, 0);
  const _0x96fd93 = _0x282174(60, 0);
  const _0x8ae4c6 = _0x282174(0, -150);
  _0x330297.save();
  _0x330297.transform(
    (_0x96fd93[0] - _0x3d9678[0]) / 60,
    (_0x96fd93[1] - _0x3d9678[1]) / 60,
    (_0x3d9678[0] - _0x8ae4c6[0]) / 150,
    (_0x3d9678[1] - _0x8ae4c6[1]) / 150,
    ..._0x3d9678,
  );
  const _0x555d9f = Math.max(0, Math.min(1, _0x6c8367 / 0.48));
  const _0x45d74b = 1 - _0x555d9f * _0x555d9f * (3 - _0x555d9f * 2);
  if (_0x45d74b > 0.005) {
    _0x330297.save();
    _0x330297.globalAlpha *= _0x45d74b;
    _0x330297.translate(_0x555d9f * 18, 0);
    if (!_0x182dc1) {
      _0x330297.scale(-1, 1);
    }
    _0x330297.translate(-231, -330);
    gs(_0x330297, _0x6c8367);
    ai(_0x330297);
    _0x330297.restore();
  }
  const _0x668a89 = Math.max(0, Math.min(1, (_0x6c8367 - 0.22) / 0.56));
  const _0x5c83e5 = _0x668a89 * _0x668a89 * (3 - _0x668a89 * 2);
  if (_0x5c83e5 > 0.005) {
    _0x330297.save();
    _0x330297.globalAlpha *= _0x5c83e5;
    _0x330297.translate((1 - _0x5c83e5) * -28, 0);
    _0x330297.scale(0.58 + _0x5c83e5 * 0.42, 1);
    ys(_0x330297);
    si(_0x330297);
    _0x330297.restore();
  }
  _0x330297.restore();
}
function gs(_0x5e1dd7, _0x348e1b) {
  _0x5e1dd7.save();
  _0x5e1dd7.globalAlpha *= Math.max(0, 1 - _0x348e1b / 0.26);
  _0x5e1dd7.save();
  _0x5e1dd7.translate(231, 208);
  _0x5e1dd7.scale(0.56, 0.95);
  const _0x5f4ac9 = _0x5e1dd7.createRadialGradient(0, -2, 8, 0, 4, 54);
  _0x5f4ac9.addColorStop(0, "#f8f9fb");
  _0x5f4ac9.addColorStop(0.55, "#eef1f6cc");
  _0x5f4ac9.addColorStop(1, "#dce1e700");
  _0x5e1dd7.fillStyle = _0x5f4ac9;
  _0x5e1dd7.fillRect(-58, -58, 116, 116);
  _0x5e1dd7.restore();
  _0x5e1dd7.save();
  _0x5e1dd7.translate(231, 286);
  _0x5e1dd7.scale(0.52, 1);
  const _0x363a9f = _0x5e1dd7.createRadialGradient(0, 0, 8, 0, 0, 62);
  _0x363a9f.addColorStop(0, "#f6f8fa");
  _0x363a9f.addColorStop(0.58, "#ebf0f5bb");
  _0x363a9f.addColorStop(1, "#dce1e700");
  _0x5e1dd7.fillStyle = _0x363a9f;
  _0x5e1dd7.fillRect(-66, -66, 132, 132);
  _0x5e1dd7.restore();
  _0x5e1dd7.restore();
}
function ai(_0x29141b) {
  F(_0x29141b, "M172 165 Q188 184 214 190 Q202 196 184 189 Q170 181 165 170Z", ae);
  F(_0x29141b, "M154 192 Q173 207 198 213 Q186 221 166 215 Q153 210 148 199Z", ae);
  F(_0x29141b, "M144 223 Q164 230 181 242 Q170 253 154 245 Q146 239 142 230Z", ae);
  F(_0x29141b, "M145 257 Q165 265 182 260 Q175 276 158 276 Q148 272 144 264Z", we);
  F(_0x29141b, "M153 289 Q168 295 180 291 Q173 305 157 302Z", we);
  F(_0x29141b, "M290 166 Q273 185 246 192 Q258 198 277 190 Q291 182 295 171Z", ae);
  F(_0x29141b, "M309 194 Q288 210 263 216 Q275 224 295 217 Q308 212 313 202Z", ae);
  F(_0x29141b, "M317 226 Q297 234 280 246 Q291 257 307 248 Q315 242 318 233Z", ae);
  F(_0x29141b, "M315 260 Q295 268 279 264 Q286 279 303 278 Q312 274 316 267Z", we);
  F(_0x29141b, "M307 291 Q292 297 280 293 Q287 307 303 304Z", we);
}
function ys(_0x5da659) {
  const _0x67def4 = _0x5da659.createLinearGradient(0, -108, 0, -40);
  _0x67def4.addColorStop(0, "#dce1e700");
  _0x67def4.addColorStop(0.45, "#f4f6f9dd");
  _0x67def4.addColorStop(0.68, "#f6f8facc");
  _0x67def4.addColorStop(1, "#dce1e700");
  _0x5da659.fillStyle = _0x67def4;
  _0x5da659.fillRect(-95, -110, 195, 74);
  const _0x5b8c27 = _0x5da659.createLinearGradient(0, -176, 0, -88);
  _0x5b8c27.addColorStop(0, "#444b5755");
  _0x5b8c27.addColorStop(0.55, "#727b8918");
  _0x5b8c27.addColorStop(1, "#dce1e700");
  _0x5da659.fillStyle = _0x5b8c27;
  _0x5da659.fillRect(-100, -195, 210, 120);
}
function si(_0x45b041) {
  F(_0x45b041, "M-87 -132 Q-60 -174 -20 -172 Q18 -169 54 -149 L50 -140 Q15 -157 -20 -160 Q-58 -161 -84 -123Z", ae);
  F(_0x45b041, "M18 -158 Q36 -144 37 -122 Q37 -109 24 -101 Q13 -98 16 -109 Q26 -116 26 -131 Q25 -145 10 -155Z", ae);
  F(_0x45b041, "M39 -148 Q56 -137 74 -124 Q64 -114 48 -123 Q41 -132 35 -143Z", we);
  F(
    _0x45b041,
    "M-62 -152 Q-35 -168 -4 -156 Q19 -146 14 -122 Q9 -101 -18 -96 Q-45 -92 -66 -108 Q-50 -104 -25 -106 Q-2 -108 3 -125 Q7 -141 -14 -148 Q-37 -155 -56 -138Z",
    ae,
  );
  F(_0x45b041, "M-45 -134 Q-27 -146 -11 -137 Q0 -131 -6 -119 Q-13 -110 -31 -112 Q-46 -115 -48 -126Z", ae);
  F(_0x45b041, "M-82 -141 Q-67 -129 -70 -109 Q-72 -101 -65 -95 Q-56 -104 -59 -122 Q-59 -136 -72 -147Z", we);
}
const Ma = new Map();
function ni(_0x1c5b15, _0x79fbe2, _0x590f8a, _0x363ff9 = 0, _0x5e8fd5 = 0, _0x46c707 = false) {
  const _0x5d0b3c = _0x363ff9 > 0.75;
  const _0x121555 = `${_0x5d0b3c}:${_0x46c707}`;
  let _0x498816 = Ma.get(_0x121555);
  if (!_0x498816) {
    _0x498816 = document.createElement("canvas");
    _0x498816.width = 96;
    _0x498816.height = 512;
    const _0xcb35d5 = _0x498816.getContext("2d");
    _0xcb35d5.fillStyle = Ot;
    _0xcb35d5.fillRect(0, 0, 96, 512);
    _0xcb35d5.translate(0, 200);
    const _0x3cfb1e = _0xcb35d5.createLinearGradient(0, 0, 0, 160);
    _0x3cfb1e.addColorStop(0, Ot);
    _0x3cfb1e.addColorStop(0.48, Ot);
    _0x3cfb1e.addColorStop(0.76, _0x5d0b3c ? "#d8dee6" : "#eff2f6");
    _0x3cfb1e.addColorStop(0.92, Ut);
    _0x3cfb1e.addColorStop(1, Ut);
    _0xcb35d5.fillStyle = _0x3cfb1e;
    _0xcb35d5.fillRect(0, 0, 96, 312);
    _0xcb35d5.translate(48, 0);
    if (_0x46c707) {
      F(_0xcb35d5, "M-24 46 Q-2 56 24 45 L24 54 Q0 64 -24 54Z", ae);
      F(_0xcb35d5, "M-24 76 Q0 84 24 75 L24 83 Q0 91 -24 83Z", we);
      F(_0xcb35d5, "M-24 103 Q-4 108 13 103 Q-2 112 -24 109Z", "#626a77");
    } else {
      F(_0xcb35d5, "M-24 52 Q-2 59 24 53 L24 61 Q0 68 -24 60Z", ae);
      F(_0xcb35d5, "M-24 78 Q2 86 24 79 L24 87 Q0 94 -24 86Z", we);
      F(_0xcb35d5, "M-24 102 Q-4 108 14 103 Q-2 112 -24 108Z", "#626a77");
    }
    Ma.set(_0x121555, _0x498816);
  }
  const _0x10adf8 = _0x1c5b15.createPattern(_0x498816, "repeat");
  const _0x55ed9b = _0x590f8a[0] - _0x79fbe2[0];
  const _0x3f129c = _0x590f8a[1] - _0x79fbe2[1];
  const _0x3cdf68 = Math.max(1, Math.hypot(_0x55ed9b, _0x3f129c));
  const _0x2bd2e7 = _0x3f129c / _0x3cdf68;
  const _0x27afd5 = -_0x55ed9b / _0x3cdf68;
  _0x10adf8.setTransform(
    new DOMMatrix([
      _0x2bd2e7,
      _0x27afd5,
      _0x55ed9b / 160,
      _0x3f129c / 160,
      _0x79fbe2[0] - _0x2bd2e7 * 48 - (_0x55ed9b * 200) / 160,
      _0x79fbe2[1] - _0x27afd5 * 48 - (_0x3f129c * 200) / 160,
    ]),
  );
  return _0x10adf8;
}
function Ta(_0x36003c) {
  const _0x27df13 = _0x36003c.createRadialGradient(0, 10, 14, 0, 2, 68);
  _0x27df13.addColorStop(0, Xn);
  _0x27df13.addColorStop(0.62, "#e6ebf0");
  _0x27df13.addColorStop(1, "#cfd6df");
  return _0x27df13;
}
function ii(_0x564c1f, _0x453dbe, _0x38ebd8, _0x467a1d) {
  if (_0x453dbe < 1) {
    _0x564c1f.save();
    _0x564c1f.globalAlpha *= 1 - _0x453dbe;
    _0x564c1f.save();
    const _0x3fb72d = _0x38ebd8(0, 0, 7);
    const _0x27c72d = _0x38ebd8(1, 0, 7);
    const _0x4d9a4b = _0x38ebd8(0, 1, 7);
    _0x564c1f.transform(
      _0x27c72d[0] - _0x3fb72d[0],
      _0x27c72d[1] - _0x3fb72d[1],
      _0x4d9a4b[0] - _0x3fb72d[0],
      _0x4d9a4b[1] - _0x3fb72d[1],
      ..._0x3fb72d,
    );
    F(_0x564c1f, "M-2.2 -46 Q-2.8 -35 0 -24 Q2.8 -35 2.2 -46Z", ae);
    for (const _0x7788f5 of [-1, 1]) {
      _0x564c1f.save();
      _0x564c1f.scale(_0x7788f5, 1);
      F(_0x564c1f, "M13.5 -46 Q15 -35 11 -26 L6.5 -19 Q4.5 -23 7.5 -29 Q11 -36 10 -46Z", ae);
      F(_0x564c1f, "M25 -43 Q25 -33 20 -24 L17.5 -27 Q21.5 -34 21.5 -44Z", we);
      _0x564c1f.restore();
    }
    _0x564c1f.restore();
    const _0x4ee946 = _0x467a1d * 0.35;
    const _0x272065 = _0x38ebd8(0, _0x4ee946, 13);
    const _0x1b91a5 = _0x38ebd8(1, _0x4ee946, 13);
    const _0x78acc4 = _0x38ebd8(0, _0x4ee946 + 1, 13);
    _0x564c1f.transform(
      _0x1b91a5[0] - _0x272065[0],
      _0x1b91a5[1] - _0x272065[1],
      _0x78acc4[0] - _0x272065[0],
      _0x78acc4[1] - _0x272065[1],
      ..._0x272065,
    );
    for (const _0x2ed2e5 of [-1, 1]) {
      _0x564c1f.save();
      _0x564c1f.translate(_0x2ed2e5 * 21, -2);
      const _0x1c4558 = _0x564c1f.createRadialGradient(0, 0, 6, 0, 0, 23);
      _0x1c4558.addColorStop(0, "rgba(249,250,253,0.72)");
      _0x1c4558.addColorStop(1, "rgba(249,250,253,0)");
      _0x564c1f.fillStyle = _0x1c4558;
      _0x564c1f.fillRect(-23, -23, 46, 46);
      _0x564c1f.restore();
    }
    for (const _0x5f2bfb of [-1, 1]) {
      _0x564c1f.save();
      _0x564c1f.scale(_0x5f2bfb, 1);
      F(_0x564c1f, "M33 0 Q44 -1 58 -8 Q54 0 47 4 Q41 7 34 6Z", ae);
      F(_0x564c1f, "M29 12 Q41 18 53 11 L49 17 Q39 22 29 16Z", we);
      _0x564c1f.restore();
    }
    _0x564c1f.restore();
  }
  if (_0x453dbe > 0) {
    _0x564c1f.save();
    _0x564c1f.globalAlpha *= _0x453dbe;
    F(_0x564c1f, "M4 4 Q-14 5 -38 -5 Q-26 7 -8 9 Q1 9 4 4Z", ae);
    F(_0x564c1f, "M5 15 Q-10 20 -30 12 Q-19 23 -6 22 Q2 21 5 15Z", we);
    F(_0x564c1f, "M18 -16 Q1 -27 -21 -32 L-20 -28 Q1 -24 16 -13Z", ae);
    _0x564c1f.restore();
  }
}
const ri = [
  [0.06, 0.19, ae],
  [0.32, 0.46, ae],
  [0.59, 0.72, we],
  [0.82, 1, ae],
];
const xa = "#faf7f2";
const li = "#968d84";
const Qe = "#e38c3e";
const Re = "#292528";
const di = "#e8b243";
const ui = "#eba0a6";
const hi = "#f0c4c8";
const $a = new Map();
function qt(_0x4e0738, _0x25e31f, _0x2324d1, _0x56ffca = 2) {
  _0x4e0738.fillStyle = _0x2324d1;
  if (_0x56ffca > 0) {
    _0x4e0738.save();
    _0x4e0738.shadowColor = _0x2324d1;
    _0x4e0738.shadowBlur = _0x56ffca;
    _0x4e0738.fill(_0x25e31f);
    _0x4e0738.restore();
  }
  _0x4e0738.fill(_0x25e31f);
}
function je(_0xfc4f1b, _0x5ab3e1, _0x35f54c) {
  let _0x5296cf = $a.get(_0x5ab3e1);
  if (!_0x5296cf) {
    _0x5296cf = new Path2D(_0x5ab3e1);
    $a.set(_0x5ab3e1, _0x5296cf);
  }
  qt(_0xfc4f1b, _0x5296cf, _0x35f54c, 2);
}
function Pt(_0x32aec6) {
  const _0x1936d8 = Math.max(0, Math.min(1, _0x32aec6));
  return _0x1936d8 * _0x1936d8 * (3 - _0x1936d8 * 2);
}
function fi(_0x8b4e29, _0x1c88ef, _0x9062b5) {
  return [
    _0x8b4e29[0] + (_0x1c88ef[0] - _0x8b4e29[0]) * _0x9062b5,
    _0x8b4e29[1] + (_0x1c88ef[1] - _0x8b4e29[1]) * _0x9062b5,
  ];
}
function vs(_0x19a33e) {
  const _0x31be74 = {
    near: Re,
    far: Qe,
  };
  const _0x54b01e = {
    near: Qe,
    far: Re,
  };
  if (_0x19a33e) {
    return _0x31be74;
  } else {
    return _0x54b01e;
  }
}
function Pr(_0x207c9b) {
  if (_0x207c9b) {
    return Qe;
  } else {
    return Re;
  }
}
function ci(_0x5366e3, _0x31f9ef, _0x22e6d6, _0x53f24b = true) {
  const _0x385c4f = Math.max(0, Math.min(1, _0x31f9ef));
  const _0x53affd = _0x22e6d6(0, 0);
  const _0x59b48a = _0x22e6d6(60, 0);
  const _0x516bfb = _0x22e6d6(0, -150);
  _0x5366e3.save();
  _0x5366e3.transform(
    (_0x59b48a[0] - _0x53affd[0]) / 60,
    (_0x59b48a[1] - _0x53affd[1]) / 60,
    (_0x53affd[0] - _0x516bfb[0]) / 150,
    (_0x53affd[1] - _0x516bfb[1]) / 150,
    ..._0x53affd,
  );
  const _0xa94cad = Pt(_0x385c4f / 0.52);
  if (_0xa94cad < 1) {
    _0x5366e3.save();
    if (!_0x53f24b) {
      _0x5366e3.scale(-1, 1);
    }
    const _0xb163c7 = 1 - _0xa94cad;
    _0x5366e3.save();
    _0x5366e3.translate(-86, 0);
    _0x5366e3.scale(_0xb163c7, 1);
    _0x5366e3.translate(86, 0);
    je(_0x5366e3, "M-86 -122 Q-70 -126 -62 -112 Q-55 -98 -60 -84 Q-52 -68 -59 -52 Q-68 -38 -86 -42 Z", Re);
    je(_0x5366e3, "M-86 -46 Q-71 -48 -63 -36 Q-57 -24 -65 -12 Q-74 -4 -86 -6 Z", Qe);
    _0x5366e3.restore();
    _0x5366e3.save();
    _0x5366e3.translate(86, 0);
    _0x5366e3.scale(_0xb163c7, 1);
    _0x5366e3.translate(-86, 0);
    je(_0x5366e3, "M86 -130 Q68 -128 60 -114 Q54 -100 61 -86 Q55 -70 64 -58 Q74 -50 86 -54 Z", Qe);
    je(_0x5366e3, "M86 -58 Q74 -58 68 -48 Q64 -38 72 -28 Q79 -24 86 -26 Z", Re);
    _0x5366e3.restore();
    _0x5366e3.restore();
  }
  const _0x30dc0a = Pt((_0x385c4f - 0.14) / 0.54);
  if (_0x30dc0a > 0.005) {
    const _0x329fc1 = _0x53f24b ? Re : Qe;
    const _0x3e245b = _0x53f24b ? Qe : Re;
    const _0x1603f9 = _0x53f24b ? Re : Qe;
    _0x5366e3.save();
    _0x5366e3.translate(0, -196);
    _0x5366e3.scale(1, _0x30dc0a);
    _0x5366e3.translate(0, 196);
    je(
      _0x5366e3,
      "M-12 -204 Q32 -206 86 -184 Q108 -162 104 -102 Q84 -92 66 -108 Q52 -124 38 -134 Q24 -118 10 -128 Q-4 -116 -16 -130 Q-22 -148 -16 -174 Z",
      _0x329fc1,
    );
    je(
      _0x5366e3,
      "M-94 -192 Q-58 -204 -18 -196 Q-4 -176 -12 -150 Q-2 -128 -16 -108 Q-30 -94 -44 -104 Q-58 -86 -76 -96 Q-92 -106 -98 -134 Z",
      _0x3e245b,
    );
    je(_0x5366e3, "M-98 -132 Q-78 -136 -68 -118 Q-60 -100 -70 -84 Q-82 -74 -96 -82 Z", _0x1603f9);
    _0x5366e3.restore();
  }
  _0x5366e3.restore();
}
function pi(_0x3742d8, _0x46ac76, _0x2b374a, _0x451b84 = true) {
  const _0x54f7d1 = Pt(_0x46ac76);
  const { near: _0xb4dce6, far: _0x2397c6 } = vs(_0x451b84);
  const _0x1982b8 = [
    _0x2b374a(76, 16, 0),
    _0x2b374a(76, -92, 0),
    _0x2b374a(-2, -92, 0),
    _0x2b374a(6, -60, 14),
    _0x2b374a(10, -40, 20),
    _0x2b374a(16, -24, 22),
    _0x2b374a(24, -18, 22),
    _0x2b374a(28, -4, 20),
    _0x2b374a(40, 2, 14),
    _0x2b374a(52, 8, 8),
    _0x2b374a(64, 6, 4),
    _0x2b374a(76, 16, 0),
  ];
  const _0x51cf45 = [
    [-58, 14],
    [-58, -96],
    [14, -96],
    [10, -64],
    [12, -44],
    [6, -28],
    [-2, -18],
    [0, -4],
    [-12, 4],
    [-22, 10],
    [-28, 0],
    [-58, 14],
  ];
  const _0x2fddcb = new Path2D();
  const _0x507527 = (_0x4b3ed9) => fi(_0x1982b8[_0x4b3ed9], _0x51cf45[_0x4b3ed9], _0x54f7d1);
  _0x2fddcb.moveTo(..._0x507527(0));
  _0x2fddcb.lineTo(..._0x507527(1));
  _0x2fddcb.lineTo(..._0x507527(2));
  _0x2fddcb.bezierCurveTo(..._0x507527(3), ..._0x507527(4), ..._0x507527(5));
  _0x2fddcb.bezierCurveTo(..._0x507527(6), ..._0x507527(7), ..._0x507527(8));
  _0x2fddcb.bezierCurveTo(..._0x507527(9), ..._0x507527(10), ..._0x507527(11));
  _0x2fddcb.closePath();
  qt(_0x3742d8, _0x2fddcb, _0xb4dce6, 2);
  const _0x2ce125 = Pt(_0x54f7d1 / 0.58);
  if (_0x2ce125 < 1) {
    _0x3742d8.save();
    _0x3742d8.translate(_0x2ce125 * -52, _0x2ce125 * -10);
    const _0x28b122 = new Path2D();
    _0x28b122.moveTo(..._0x2b374a(-76, 10, 0));
    _0x28b122.lineTo(..._0x2b374a(-76, -92, 0));
    _0x28b122.lineTo(..._0x2b374a(6, -92, 0));
    _0x28b122.bezierCurveTo(..._0x2b374a(0, -64, 14), ..._0x2b374a(-8, -42, 20), ..._0x2b374a(-10, -28, 22));
    _0x28b122.bezierCurveTo(..._0x2b374a(-20, -22, 22), ..._0x2b374a(-22, -10, 20), ..._0x2b374a(-34, -4, 16));
    _0x28b122.bezierCurveTo(..._0x2b374a(-44, 4, 12), ..._0x2b374a(-58, 2, 6), ..._0x2b374a(-76, 10, 0));
    _0x28b122.closePath();
    qt(_0x3742d8, _0x28b122, _0x2397c6, 2);
    _0x3742d8.restore();
  }
  const _0x63ce14 = Pt((_0x54f7d1 - 0.32) / 0.68);
  if (_0x63ce14 > 0.005) {
    _0x3742d8.save();
    _0x3742d8.translate((1 - _0x63ce14) * 36, 0);
    const _0x4d5cdb = new Path2D();
    _0x4d5cdb.moveTo(12, -96);
    _0x4d5cdb.lineTo(54, -96);
    _0x4d5cdb.lineTo(54, -2);
    _0x4d5cdb.bezierCurveTo(44, -6, 36, -2, 28, -10);
    _0x4d5cdb.bezierCurveTo(22, -18, 24, -28, 16, -36);
    _0x4d5cdb.bezierCurveTo(10, -48, 14, -68, 12, -96);
    _0x4d5cdb.closePath();
    qt(_0x3742d8, _0x4d5cdb, _0x2397c6, 2);
    _0x3742d8.restore();
  }
}
function bi(_0x3903e7, _0x347d5e, _0x3973ae, _0x2c29bf, _0x2821ee, _0x202566) {
  const _0x3f9de9 = (_0x215bd8) => {
    const _0x41256a = 1 - _0x215bd8;
    return [
      _0x41256a * _0x41256a * _0x41256a * _0x347d5e[0] +
        _0x41256a * 3 * _0x41256a * _0x215bd8 * _0x3973ae[0] +
        _0x41256a * 3 * _0x215bd8 * _0x215bd8 * _0x2c29bf[0] +
        _0x215bd8 * _0x215bd8 * _0x215bd8 * _0x2821ee[0],
      _0x41256a * _0x41256a * _0x41256a * _0x347d5e[1] +
        _0x41256a * 3 * _0x41256a * _0x215bd8 * _0x3973ae[1] +
        _0x41256a * 3 * _0x215bd8 * _0x215bd8 * _0x2c29bf[1] +
        _0x215bd8 * _0x215bd8 * _0x215bd8 * _0x2821ee[1],
    ];
  };
  const _0xdae1e3 = [
    [0, 0.26, Qe],
    [0.26, 0.52, Re],
    [0.52, 0.74, Qe],
    [0.74, 0.86, Re],
  ];
  _0x3903e7.save();
  _0x3903e7.lineWidth = Math.max(1, _0x202566 - 0.4);
  _0x3903e7.lineCap = "butt";
  for (const [_0x23d307, _0x1d884a, _0x16ce24] of _0xdae1e3) {
    _0x3903e7.beginPath();
    _0x3903e7.moveTo(..._0x3f9de9(_0x23d307));
    for (let _0x22d6db = 1; _0x22d6db <= 10; _0x22d6db++) {
      _0x3903e7.lineTo(..._0x3f9de9(_0x23d307 + ((_0x1d884a - _0x23d307) * _0x22d6db) / 10));
    }
    _0x3903e7.strokeStyle = _0x16ce24;
    _0x3903e7.stroke();
  }
  _0x3903e7.restore();
}
const Ht = "#faf8f5";
const yt = "#717986";
const gi = "#4a505c";
const La = "#858b94";
const yi = "#e59a2e";
const vi = "#eba0a6";
const mi = "#979aa3";
const Si = "#959ba5";
const Pa = new Map();
function bo(_0x3f7e75, _0x505122, _0x151476, _0x4f0efe = 3) {
  let _0x49e05b = Pa.get(_0x505122);
  if (!_0x49e05b) {
    _0x49e05b = new Path2D(_0x505122);
    Pa.set(_0x505122, _0x49e05b);
  }
  _0x3f7e75.fillStyle = _0x151476;
  if (_0x4f0efe > 0) {
    _0x3f7e75.save();
    _0x3f7e75.shadowColor = _0x151476;
    _0x3f7e75.shadowBlur = _0x4f0efe;
    _0x3f7e75.fill(_0x49e05b);
    _0x3f7e75.restore();
  }
  _0x3f7e75.fill(_0x49e05b);
}
function Lo(_0x233278) {
  const _0x348e79 = Math.max(0, Math.min(1, _0x233278));
  return _0x348e79 * _0x348e79 * (3 - _0x348e79 * 2);
}
function ki(_0x1beb02, _0x28b099, _0x2187e4) {
  return [
    _0x1beb02[0] + (_0x28b099[0] - _0x1beb02[0]) * _0x2187e4,
    _0x1beb02[1] + (_0x28b099[1] - _0x1beb02[1]) * _0x2187e4,
  ];
}
function wi(_0x569a01, _0x8296ef, _0x431793, _0x20a760 = true) {
  const _0x5d8c39 = Math.max(0, Math.min(1, _0x8296ef));
  const _0x2d3697 = _0x431793(0, 0);
  const _0x4c84ea = _0x431793(60, 0);
  const _0x935452 = _0x431793(0, -150);
  _0x569a01.save();
  _0x569a01.transform(
    (_0x4c84ea[0] - _0x2d3697[0]) / 60,
    (_0x4c84ea[1] - _0x2d3697[1]) / 60,
    (_0x2d3697[0] - _0x935452[0]) / 150,
    (_0x2d3697[1] - _0x935452[1]) / 150,
    ..._0x2d3697,
  );
  const _0x1cbeed = Lo(_0x5d8c39 / 0.52);
  if (_0x1cbeed < 1) {
    _0x569a01.save();
    if (!_0x20a760) {
      _0x569a01.scale(-1, 1);
    }
    const _0x547437 = 1 - _0x1cbeed;
    _0x569a01.save();
    _0x569a01.translate(-92, 0);
    _0x569a01.scale(_0x547437, 1);
    _0x569a01.translate(92, 0);
    bo(_0x569a01, "M-92 -162 Q-66 -156 -56 -138 Q-48 -120 -58 -104 Q-50 -86 -58 -68 Q-68 -52 -78 -44 L-92 -40 Z", yt);
    _0x569a01.restore();
    _0x569a01.save();
    _0x569a01.translate(92, 0);
    _0x569a01.scale(_0x547437, 1);
    _0x569a01.translate(-92, 0);
    bo(_0x569a01, "M92 -156 Q70 -152 60 -132 Q54 -114 62 -98 Q50 -78 58 -60 Q68 -44 76 -36 L92 -34 Z", yt);
    _0x569a01.restore();
    _0x569a01.restore();
  }
  const _0x3ea691 = Lo((_0x5d8c39 - 0.14) / 0.54);
  if (_0x3ea691 > 0.005) {
    _0x569a01.save();
    _0x569a01.translate(0, -198);
    _0x569a01.scale(1, _0x3ea691);
    _0x569a01.translate(0, 198);
    bo(
      _0x569a01,
      "M-108 -204 L108 -204 L108 -116 Q86 -114 70 -124 Q54 -132 42 -112 Q30 -92 14 -100 Q-2 -108 -14 -86 Q-26 -66 -46 -78 Q-62 -86 -74 -64 Q-86 -48 -108 -56 Z",
      yt,
    );
    _0x569a01.restore();
  }
  _0x569a01.restore();
}
function ms(_0x1c834a, _0x5f3112, _0x53aa19, _0x452ea2 = 0, _0x46dc10 = Ht, _0x6ba3ed = 3, _0x5541a0 = 0) {
  const _0x2a5a4d = Lo(_0x5f3112);
  const _0x11d118 = Math.max(0, Math.min(1, _0x452ea2));
  const _0x2275fe = _0x5541a0;
  const _0x43bf4b = _0x5541a0 * 0.88;
  const _0x1cc4bd = _0x5541a0 * 0.55;
  const _0x526469 = _0x5541a0 * 0.55;
  const _0x276291 = _0x5541a0 * 0.35;
  const _0x2779fd = [
    _0x53aa19(-76, 36, 0),
    _0x53aa19(-56, 38, 6),
    _0x53aa19(-36, 26, 14),
    _0x53aa19(-14, 21, 21),
    _0x53aa19(-6, 10, 23),
    _0x53aa19(-5, -8 + _0x1cc4bd, 24),
    _0x53aa19(-2, -26 + _0x43bf4b, 24),
    _0x53aa19(0, -30 + _0x2275fe, 24),
    _0x53aa19(2, -26 + _0x43bf4b, 24),
    _0x53aa19(5, -8 + _0x1cc4bd, 24),
    _0x53aa19(6, 10, 23),
    _0x53aa19(14, 21, 21),
    _0x53aa19(36, 26, 14),
    _0x53aa19(56, 38, 6),
    _0x53aa19(76, 36, 0),
  ];
  const _0x1bf083 = [
    [-64, 40],
    [-40, 42],
    [-14, 33 + _0x11d118 * 3],
    [8 + _0x11d118 * 10, 29 + _0x11d118 * 7],
    [18.5 + _0x11d118 * 11, 24 + _0x11d118 * 9],
    [21.5 + _0x11d118 * 10.5, 12 + _0x11d118 * 12],
    [22.8 + _0x11d118 * 9.8, -6 + _0x276291 + _0x11d118 * 11],
    [24.4 + _0x11d118 * 8.7, -17 + _0x526469 + _0x11d118 * 12],
    [25.8 + _0x11d118 * 8, -6 + _0x276291 + _0x11d118 * 11],
    [26.4 + _0x11d118 * 7.6, 10 + _0x11d118 * 13],
    [27.5 + _0x11d118 * 7.5, 19 + _0x11d118 * 11],
    [33 + _0x11d118 * 6.5, 20.5 + _0x11d118 * 11],
    [42 + _0x11d118 * 5, 21.5 + _0x11d118 * 11],
    [54 + _0x11d118 * 4, 23 + _0x11d118 * 10],
    [66 + _0x11d118 * 3, 25 + _0x11d118 * 9],
  ];
  const _0xf6d1ed = (_0xe6f5f4) => ki(_0x2779fd[_0xe6f5f4], _0x1bf083[_0xe6f5f4], _0x2a5a4d);
  const _0x1ea165 = new Path2D();
  _0x1ea165.moveTo(-88, 76);
  _0x1ea165.lineTo(-88, _0xf6d1ed(0)[1]);
  _0x1ea165.lineTo(..._0xf6d1ed(0));
  _0x1ea165.quadraticCurveTo(..._0xf6d1ed(1), ..._0xf6d1ed(2));
  _0x1ea165.bezierCurveTo(..._0xf6d1ed(3), ..._0xf6d1ed(4), ..._0xf6d1ed(5));
  _0x1ea165.quadraticCurveTo(..._0xf6d1ed(6), ..._0xf6d1ed(7));
  _0x1ea165.quadraticCurveTo(..._0xf6d1ed(8), ..._0xf6d1ed(9));
  _0x1ea165.bezierCurveTo(..._0xf6d1ed(10), ..._0xf6d1ed(11), ..._0xf6d1ed(12));
  _0x1ea165.quadraticCurveTo(..._0xf6d1ed(13), ..._0xf6d1ed(14));
  _0x1ea165.lineTo(88, _0xf6d1ed(14)[1]);
  _0x1ea165.lineTo(88, 76);
  _0x1ea165.closePath();
  _0x1c834a.fillStyle = _0x46dc10;
  if (_0x6ba3ed > 0) {
    _0x1c834a.save();
    _0x1c834a.shadowColor = _0x46dc10;
    _0x1c834a.shadowBlur = _0x6ba3ed;
    _0x1c834a.fill(_0x1ea165);
    _0x1c834a.restore();
  }
  _0x1c834a.fill(_0x1ea165);
}
function Ci(_0x2b7f72, _0x5a492f, _0x3d77d7, _0x21c311 = 0) {
  _0x2b7f72.fillStyle = yt;
  _0x2b7f72.fillRect(-100, -110, 200, 200);
  ms(_0x2b7f72, _0x5a492f, _0x3d77d7, _0x21c311, Ht);
}
const St = "#fff4df";
const Ne = "#f8f6f0";
const Et = "#aa632f";
const Po = "#d79754";
function oe(_0x45ff9e, _0x3f1310, _0x35f558) {
  if (_0x35f558 === 0 || _0x45ff9e === _0x3f1310) {
    return _0x45ff9e;
  }
  if (_0x35f558 === 1) {
    return _0x3f1310;
  }
  const _0x3d3388 = parseInt(_0x45ff9e.slice(1), 16);
  const _0x5bd8aa = parseInt(_0x3f1310.slice(1), 16);
  const _0xa415b6 = (_0x393b68) => {
    const _0x5817c0 = (_0x3d3388 >> _0x393b68) & 255;
    const _0x3bfae9 = (_0x5bd8aa >> _0x393b68) & 255;
    return Math.round(_0x5817c0 + (_0x3bfae9 - _0x5817c0) * _0x35f558);
  };
  return `rgb(${_0xa415b6(16)},${_0xa415b6(8)},${_0xa415b6(0)})`;
}
function Mi(_0xf5aaf8, _0x3ff4aa, _0x18fa3f, _0x25656c, _0x3179c1 = 0, _0x320d84 = false) {
  const _0x2195cf = _0x18fa3f[0] - _0x3ff4aa[0];
  const _0x4d82c6 = _0x18fa3f[1] - _0x3ff4aa[1];
  const _0x1dd6fd = Math.hypot(_0x2195cf, _0x4d82c6);
  const _0x42dceb = _0xf5aaf8.createLinearGradient(..._0x3ff4aa, ..._0x18fa3f);
  const _0x3ad63d = oe(Po, "#be8046", _0x3179c1);
  const _0x28470f = _0x320d84 ? oe(Po, "#be8046", _0x3179c1 * _0x3179c1 * _0x3179c1) : _0x3ad63d;
  const _0x5600ac = oe("#bf7c40", "#a66d39", _0x3179c1);
  const _0x47b753 = Math.max(_0x1dd6fd, 1);
  const _0x127580 = _0x1dd6fd > 136 ? 136 / _0x47b753 : 1;
  const _0x3c54d8 = _0x1dd6fd > 136 ? 1 - (1 - (_0x25656c ? 0.71 : 0.8)) * (136 / _0x47b753) : _0x25656c ? 0.71 : 0.8;
  const _0x43f376 = (_0x3025db) => Math.min(_0x3c54d8 - 0.04, _0x3025db * _0x127580);
  for (const [_0x1a8139, _0x2d758d] of [
    [0, _0x28470f],
    [_0x43f376(0.24), _0x3ad63d],
    [_0x43f376(0.31), _0x3ad63d],
    [_0x43f376(0.33), _0x5600ac],
    [_0x43f376(0.38), _0x5600ac],
    [_0x43f376(0.4), _0x3ad63d],
    [_0x43f376(0.52), _0x3ad63d],
    [_0x43f376(0.54), _0x5600ac],
    [_0x43f376(0.58), _0x5600ac],
    [_0x43f376(0.6), _0x3ad63d],
    [_0x3c54d8, _0x3ad63d],
    [Math.min(1, _0x3c54d8 + 0.038), oe(St, "#eddec6", _0x3179c1)],
  ]) {
    _0x42dceb.addColorStop(_0x1a8139, _0x2d758d);
  }
  return _0x42dceb;
}
function Ea(
  _0x2ef82d,
  _0x13d963,
  _0x242753,
  _0x3e653a,
  _0x36a819,
  _0x22b349,
  _0x4c8ad4 = [
    [0.08, 0.24, Et],
    [0.46, 0.64, Et],
    [0.82, 1, "#efc394"],
  ],
) {
  const _0x48c282 = (_0x1a52f4) => {
    const _0x35e4de = 1 - _0x1a52f4;
    return [0, 1].map(
      (_0x1d94ef) =>
        _0x35e4de * _0x35e4de * _0x35e4de * _0x13d963[_0x1d94ef] +
        _0x35e4de * 3 * _0x35e4de * _0x1a52f4 * _0x242753[_0x1d94ef] +
        _0x35e4de * 3 * _0x1a52f4 * _0x1a52f4 * _0x3e653a[_0x1d94ef] +
        _0x1a52f4 * _0x1a52f4 * _0x1a52f4 * _0x36a819[_0x1d94ef],
    );
  };
  _0x2ef82d.save();
  _0x2ef82d.lineWidth = _0x22b349;
  _0x2ef82d.lineCap = "butt";
  for (const [_0x5b3f73, _0x5c1b03, _0x3d5dd8] of _0x4c8ad4) {
    _0x2ef82d.beginPath();
    _0x2ef82d.moveTo(..._0x48c282(_0x5b3f73));
    for (let _0x2feba3 = 1; _0x2feba3 <= 8; _0x2feba3++) {
      _0x2ef82d.lineTo(..._0x48c282(_0x5b3f73 + ((_0x5c1b03 - _0x5b3f73) * _0x2feba3) / 8));
    }
    _0x2ef82d.strokeStyle = _0x3d5dd8;
    _0x2ef82d.stroke();
  }
  _0x2ef82d.fillStyle = _0x4c8ad4[_0x4c8ad4.length - 1][2];
  _0x2ef82d.beginPath();
  _0x2ef82d.arc(..._0x36a819, _0x22b349 / 2, 0, Math.PI * 2);
  _0x2ef82d.fill();
  _0x2ef82d.restore();
}
function Ss(_0x39c1c8, _0x1292b1, _0x407295 = 1) {
  if (_0x407295 > 0) {
    _0x39c1c8.save();
    _0x39c1c8.lineJoin = "round";
    _0x39c1c8.lineCap = "round";
    _0x39c1c8.strokeStyle = `rgba(246,216,178,${(_0x407295 * 0.36).toFixed(3)})`;
    _0x39c1c8.lineWidth = _0x407295 * 7.6;
    _0x39c1c8.stroke(_0x1292b1);
    _0x39c1c8.strokeStyle = `rgba(252,234,206,${(_0x407295 * 0.58).toFixed(3)})`;
    _0x39c1c8.lineWidth = _0x407295 * 3.8;
    _0x39c1c8.stroke(_0x1292b1);
    _0x39c1c8.restore();
  }
  _0x39c1c8.fillStyle = St;
  _0x39c1c8.fill(_0x1292b1);
}
function Yt(_0x1b6951, _0x569727, _0x4cc889) {
  _0x1b6951.fillStyle = _0x569727;
  _0x1b6951.save();
  _0x1b6951.shadowColor = _0x569727;
  _0x1b6951.shadowBlur = _0x4cc889;
  _0x1b6951.fill();
  _0x1b6951.restore();
  _0x1b6951.fill();
}
function ks(_0x2d3806, _0x331547, _0x2c1b48, _0x17e7dd) {
  _0x2d3806.fillStyle = _0x2c1b48;
  _0x2d3806.save();
  _0x2d3806.shadowColor = _0x2c1b48;
  _0x2d3806.shadowBlur = _0x17e7dd;
  _0x2d3806.fill(_0x331547);
  _0x2d3806.restore();
  _0x2d3806.fill(_0x331547);
}
function Ti(_0x1e9fc2, _0x411f40, _0x252b5b) {
  const _0x20f17e = (_0x5690bf, _0x3956bd, _0x50fa0b, _0x347dde) =>
    _0x252b5b(_0x5690bf + (_0x50fa0b - _0x5690bf) * _0x411f40, _0x3956bd + (_0x347dde - _0x3956bd) * _0x411f40);
  const _0x571f65 = Math.max(0, 1 - _0x411f40 / 0.32);
  const _0xdd8be2 = new Path2D();
  if (_0x571f65 > 0) {
    _0xdd8be2.moveTo(..._0x20f17e(-13, -104, 18, -94));
    _0xdd8be2.bezierCurveTo(
      ..._0x20f17e(-12, -41, 18, -78),
      ..._0x20f17e(-26, -18, 16, -68),
      ..._0x20f17e(-38, 3, 14, -62),
    );
    _0xdd8be2.lineTo(..._0x20f17e(37, 3, 30, -62));
    _0xdd8be2.bezierCurveTo(
      ..._0x20f17e(25, -18, 28, -68),
      ..._0x20f17e(12, -41, 26, -78),
      ..._0x20f17e(13, -104, 26, -94),
    );
    _0xdd8be2.closePath();
    _0x1e9fc2.save();
    _0x1e9fc2.globalAlpha *= _0x571f65;
    Ss(_0x1e9fc2, _0xdd8be2, 0.75 + _0x411f40 * 0.25);
    _0x1e9fc2.restore();
  }
  _0x1e9fc2.save();
  const _0x26b2ad = new Path2D();
  _0x26b2ad.rect(-2048, -2048, 4096, 4096);
  if (_0x571f65 > 0) {
    _0x26b2ad.addPath(_0xdd8be2);
  }
  _0x1e9fc2.clip(_0x26b2ad, "evenodd");
  _0x1e9fc2.fillStyle = "#bf8046";
  const _0x4e93d3 = Math.max(0, Math.min(1, _0x411f40 / 0.48));
  const _0x170da4 = 1 - _0x4e93d3 * _0x4e93d3 * (3 - _0x4e93d3 * 2);
  if (_0x170da4 > 0.005) {
    _0x1e9fc2.save();
    _0x1e9fc2.globalAlpha *= _0x170da4;
    for (const _0x996157 of [-1, 1]) {
      for (let _0x1acb79 = 0; _0x1acb79 < 3; _0x1acb79++) {
        const _0x4f69e7 = -130 + _0x1acb79 * 23;
        _0x1e9fc2.beginPath();
        _0x1e9fc2.moveTo(..._0x252b5b(_0x996157 * 72, _0x4f69e7));
        _0x1e9fc2.quadraticCurveTo(
          ..._0x252b5b(_0x996157 * 53, _0x4f69e7 + 15),
          ..._0x252b5b(_0x996157 * 38, _0x4f69e7 + 12),
        );
        _0x1e9fc2.quadraticCurveTo(
          ..._0x252b5b(_0x996157 * 55, _0x4f69e7 + 24),
          ..._0x252b5b(_0x996157 * 73, _0x4f69e7 + 9),
        );
        Yt(_0x1e9fc2, "#bf8046", 2.4);
      }
    }
    _0x1e9fc2.restore();
  }
  const _0x5d5121 = Math.max(0, Math.min(1, (_0x411f40 - 0.22) / 0.56));
  const _0x2e6cc1 = _0x5d5121 * _0x5d5121 * (3 - _0x5d5121 * 2);
  if (_0x2e6cc1 > 0.005) {
    _0x1e9fc2.save();
    _0x1e9fc2.globalAlpha *= _0x2e6cc1;
    for (let _0x23b2f6 = 0; _0x23b2f6 < 6; _0x23b2f6++) {
      const _0x4d473d = -65 + _0x23b2f6 * 13.5;
      _0x1e9fc2.beginPath();
      _0x1e9fc2.moveTo(..._0x252b5b(_0x4d473d, -192));
      _0x1e9fc2.quadraticCurveTo(
        ..._0x252b5b(_0x4d473d - 6, -148),
        ..._0x252b5b(_0x4d473d + 7, -124 + (_0x23b2f6 % 2) * 11),
      );
      _0x1e9fc2.quadraticCurveTo(..._0x252b5b(_0x4d473d + 10, -152), ..._0x252b5b(_0x4d473d + 13, -192));
      Yt(_0x1e9fc2, "#bf8046", 2.4);
    }
    _0x1e9fc2.restore();
  }
  _0x1e9fc2.restore();
}
function xi(_0x689a7a, _0x305afc, _0x2414d4) {
  const _0x9e77d9 = (_0x206da9, _0x18b1e9, _0x41fb95, _0x86478b) =>
    _0x2414d4(_0x206da9 + (_0x41fb95 - _0x206da9) * _0x305afc, _0x18b1e9 + (_0x86478b - _0x18b1e9) * _0x305afc);
  const _0x5aed45 = new Path2D();
  _0x5aed45.moveTo(..._0x9e77d9(-46, -190, 56, -148));
  _0x5aed45.bezierCurveTo(
    ..._0x9e77d9(-30, -154, 58, -131),
    ..._0x9e77d9(-16, -142, 60, -117),
    ..._0x9e77d9(-13, -106, 65, -110),
  );
  _0x5aed45.bezierCurveTo(
    ..._0x9e77d9(-13, -86, 70, -104),
    ..._0x9e77d9(13, -86, 78, -103),
    ..._0x9e77d9(13, -106, 86, -105),
  );
  _0x5aed45.bezierCurveTo(
    ..._0x9e77d9(16, -142, 98, -112),
    ..._0x9e77d9(30, -154, 102, -126),
    ..._0x9e77d9(48, -190, 86, -148),
  );
  _0x5aed45.closePath();
  const _0x3717a8 = 0.65 + _0x305afc * 0.35;
  _0x689a7a.save();
  _0x689a7a.lineJoin = "round";
  _0x689a7a.lineCap = "round";
  const _0x3c16c6 = new Path2D();
  _0x3c16c6.moveTo(..._0x9e77d9(-46, -190, 56, -148));
  _0x3c16c6.bezierCurveTo(
    ..._0x9e77d9(-30, -154, 58, -131),
    ..._0x9e77d9(-16, -142, 60, -117),
    ..._0x9e77d9(-13, -106, 65, -110),
  );
  _0x3c16c6.moveTo(..._0x9e77d9(13, -106, 86, -105));
  _0x3c16c6.bezierCurveTo(
    ..._0x9e77d9(16, -142, 98, -112),
    ..._0x9e77d9(30, -154, 102, -126),
    ..._0x9e77d9(48, -190, 86, -148),
  );
  _0x689a7a.strokeStyle = `rgba(246,216,178,${(_0x3717a8 * 0.36).toFixed(3)})`;
  _0x689a7a.lineWidth = _0x3717a8 * 7.6;
  _0x689a7a.stroke(_0x3c16c6);
  _0x689a7a.strokeStyle = `rgba(252,234,206,${(_0x3717a8 * 0.58).toFixed(3)})`;
  _0x689a7a.lineWidth = _0x3717a8 * 3.8;
  _0x689a7a.stroke(_0x3c16c6);
  if (_0x305afc > 0) {
    const _0xe9535c = new Path2D();
    _0xe9535c.moveTo(..._0x9e77d9(-13, -106, 65, -110));
    _0xe9535c.bezierCurveTo(
      ..._0x9e77d9(-13, -86, 70, -104),
      ..._0x9e77d9(13, -86, 78, -103),
      ..._0x9e77d9(13, -106, 86, -105),
    );
    _0x689a7a.globalAlpha *= _0x305afc;
    _0x689a7a.strokeStyle = `rgba(246,216,178,${(_0x3717a8 * 0.36).toFixed(3)})`;
    _0x689a7a.lineWidth = _0x3717a8 * 7.6;
    _0x689a7a.stroke(_0xe9535c);
    _0x689a7a.strokeStyle = `rgba(252,234,206,${(_0x3717a8 * 0.58).toFixed(3)})`;
    _0x689a7a.lineWidth = _0x3717a8 * 3.8;
    _0x689a7a.stroke(_0xe9535c);
  }
  _0x689a7a.restore();
  _0x689a7a.fillStyle = St;
  _0x689a7a.fill(_0x5aed45);
}
function $i(_0x17c6d3, _0x104967, _0x6f8175 = 0) {
  const _0x2ab01c = new Path2D();
  _0x2ab01c.moveTo(..._0x104967(-52, 42, 3));
  _0x2ab01c.bezierCurveTo(..._0x104967(-35, 36, 12), ..._0x104967(-15, 37, 24), ..._0x104967(0, 31, 28));
  _0x2ab01c.bezierCurveTo(..._0x104967(14, 37, 24), ..._0x104967(36, 36, 12), ..._0x104967(52, 42, 3));
  _0x2ab01c.lineTo(..._0x104967(65, 73, 0));
  _0x2ab01c.lineTo(..._0x104967(-65, 73, 0));
  _0x2ab01c.closePath();
  Ss(_0x17c6d3, _0x2ab01c, 0.6);
  _0x17c6d3.fillStyle = Et;
  for (const _0x11f020 of [-15, -5, 5, 15]) {
    const _0x10cf1e = Math.abs(_0x11f020) < 10;
    _0x17c6d3.beginPath();
    _0x17c6d3.moveTo(..._0x104967(_0x11f020, -41, 2));
    _0x17c6d3.quadraticCurveTo(
      ..._0x104967(_0x11f020 - 5, -24, 16),
      ..._0x104967(_0x11f020 * 0.85, _0x10cf1e ? -11 : -18, 21),
    );
    _0x17c6d3.quadraticCurveTo(..._0x104967(_0x11f020 + 4, -23, 16), ..._0x104967(_0x11f020 + 3, -41, 2));
    Yt(_0x17c6d3, Et, 2.4);
  }
  for (const _0x327ae4 of [-1, 1]) {
    for (const _0x487518 of [8, 18]) {
      _0x17c6d3.beginPath();
      _0x17c6d3.moveTo(..._0x104967(_0x327ae4 * 57, _0x487518 - 8, 0));
      _0x17c6d3.quadraticCurveTo(
        ..._0x104967(_0x327ae4 * 44, _0x487518 + 3, 10),
        ..._0x104967(_0x327ae4 * 32, _0x487518 + 4, 21),
      );
      _0x17c6d3.quadraticCurveTo(
        ..._0x104967(_0x327ae4 * 42, _0x487518 + 10, 12),
        ..._0x104967(_0x327ae4 * 57, _0x487518, 0),
      );
      Yt(_0x17c6d3, Et, 2.4);
    }
  }
  const _0x47caf6 = Math.max(0, Math.min(1, _0x6f8175 / 0.65));
  const _0x226337 = 1 - _0x47caf6 * _0x47caf6 * (3 - _0x47caf6 * 2);
  if (_0x226337 > 0.01) {
    _0x17c6d3.save();
    _0x17c6d3.globalAlpha *= _0x226337;
    _0x17c6d3.fillStyle = "#af6d57";
    _0x17c6d3.beginPath();
    _0x17c6d3.moveTo(..._0x104967(-4, 17, 26));
    _0x17c6d3.quadraticCurveTo(..._0x104967(0, 15, 27), ..._0x104967(4, 17, 26));
    _0x17c6d3.quadraticCurveTo(..._0x104967(0, 25, 28), ..._0x104967(-4, 17, 26));
    _0x17c6d3.fill();
    _0x17c6d3.restore();
  }
}
function Li(
  _0x1f241f,
  _0x2625e9,
  _0x3ee7c4,
  _0x2b62c8,
  _0x3df8e9 = 0,
  _0x48cb9e = false,
  _0x19cfd0 = false,
  _0x19cdce = 1,
) {
  const _0x38d116 = _0x1f241f.createLinearGradient(..._0x2625e9, ..._0x3ee7c4);
  const _0x27be23 = oe("#19171b", "#232127", _0x3df8e9);
  const _0x258d63 = _0x48cb9e ? oe("#19171b", "#232127", _0x3df8e9 * _0x3df8e9 * _0x3df8e9) : _0x27be23;
  const _0x1ad51a = oe(Ne, "#efede7", _0x3df8e9);
  const _0x2bce1e = _0x19cfd0 ? 0.45 : 0.65 - Number(_0x2b62c8) * 0.2;
  const _0x309905 = _0x19cfd0 ? 0.72 + (_0x2bce1e - 0.72) * _0x19cdce : _0x2bce1e;
  _0x38d116.addColorStop(0, _0x258d63);
  _0x38d116.addColorStop(_0x309905, _0x27be23);
  _0x38d116.addColorStop(_0x309905 + 0.035, _0x1ad51a);
  _0x38d116.addColorStop(1, _0x1ad51a);
  return _0x38d116;
}
function Pi(_0x5386cc, _0x5dc469, _0x2a72e5, _0x238fb2, _0x3de9af, _0x8137d8) {
  const _0x11811a = (_0x32e877) => {
    const _0x4d8edd = 1 - _0x32e877;
    return [0, 1].map(
      (_0x1946e6) =>
        _0x4d8edd * _0x4d8edd * _0x4d8edd * _0x5dc469[_0x1946e6] +
        _0x4d8edd * 3 * _0x4d8edd * _0x32e877 * _0x2a72e5[_0x1946e6] +
        _0x4d8edd * 3 * _0x32e877 * _0x32e877 * _0x238fb2[_0x1946e6] +
        _0x32e877 * _0x32e877 * _0x32e877 * _0x3de9af[_0x1946e6],
    );
  };
  _0x5386cc.save();
  _0x5386cc.lineCap = "butt";
  _0x5386cc.beginPath();
  _0x5386cc.moveTo(..._0x11811a(0.79));
  for (let _0x28f7c8 = 1; _0x28f7c8 <= 8; _0x28f7c8++) {
    _0x5386cc.lineTo(..._0x11811a(0.79 + (_0x28f7c8 * 0.21) / 8));
  }
  _0x5386cc.strokeStyle = "#333036";
  _0x5386cc.lineWidth = _0x8137d8 + 2.4;
  _0x5386cc.stroke();
  _0x5386cc.fillStyle = "#333036";
  _0x5386cc.beginPath();
  _0x5386cc.arc(..._0x3de9af, _0x8137d8 / 2 + 1.2, 0, Math.PI * 2);
  _0x5386cc.fill();
  _0x5386cc.beginPath();
  _0x5386cc.moveTo(..._0x11811a(0.79));
  for (let _0x1918be = 1; _0x1918be <= 8; _0x1918be++) {
    _0x5386cc.lineTo(..._0x11811a(0.79 + (_0x1918be * 0.21) / 8));
  }
  _0x5386cc.strokeStyle = Ne;
  _0x5386cc.lineWidth = _0x8137d8 - 0.4;
  _0x5386cc.stroke();
  _0x5386cc.fillStyle = Ne;
  _0x5386cc.beginPath();
  _0x5386cc.arc(..._0x3de9af, _0x8137d8 / 2 - 0.2, 0, Math.PI * 2);
  _0x5386cc.fill();
  _0x5386cc.restore();
}
function ws(_0x1fac3a, _0x230eee) {
  const _0x450bd5 = (_0x258c75, _0x503012) => _0x1fac3a(_0x258c75 * _0x230eee, _0x503012);
  const _0x1d2c95 = new Path2D();
  _0x1d2c95.moveTo(..._0x450bd5(-48, -190));
  _0x1d2c95.bezierCurveTo(..._0x450bd5(-34, -156), ..._0x450bd5(-20, -140), ..._0x450bd5(-20, -110));
  _0x1d2c95.bezierCurveTo(..._0x450bd5(-20, -45), ..._0x450bd5(-30, -18), ..._0x450bd5(-40, 4));
  _0x1d2c95.lineTo(..._0x450bd5(39, 4));
  _0x1d2c95.bezierCurveTo(..._0x450bd5(29, -18), ..._0x450bd5(20, -45), ..._0x450bd5(20, -110));
  _0x1d2c95.bezierCurveTo(..._0x450bd5(20, -140), ..._0x450bd5(35, -156), ..._0x450bd5(48, -190));
  _0x1d2c95.closePath();
  return _0x1d2c95;
}
function Ei(_0x41842a, _0xcc86b8, _0x132bd7) {
  const _0x2ced65 = (_0x236a92, _0x55d9e3, _0x205cc7, _0x94ec3a) =>
    _0x132bd7(_0x236a92 + (_0x205cc7 - _0x236a92) * _0xcc86b8, _0x55d9e3 + (_0x94ec3a - _0x55d9e3) * _0xcc86b8);
  const _0x4082e2 = Math.min(1, _0xcc86b8 / 0.34);
  if (_0x4082e2 < 1) {
    const _0x454e46 = 1 - _0x4082e2 * _0x4082e2;
    const _0xb962d7 = ws(
      (_0x555df1, _0x192bd6) => _0x2ced65(_0x555df1, _0x192bd6, 22, Math.max(-148, _0x192bd6)),
      _0x454e46,
    );
    ks(_0x41842a, _0xb962d7, Ne, 1.5);
  }
}
function Qi(_0x3b450a, _0x19539b, _0x158b0e) {
  const _0x773d4e = (_0x5df46e, _0x23a39b, _0x2e2fb4, _0x3017b8) =>
    _0x158b0e(_0x5df46e + (_0x2e2fb4 - _0x5df46e) * _0x19539b, _0x23a39b + (_0x3017b8 - _0x23a39b) * _0x19539b);
  const _0x11a1be = new Path2D();
  _0x11a1be.moveTo(..._0x773d4e(-48, -190, 56, -148));
  _0x11a1be.bezierCurveTo(
    ..._0x773d4e(-34, -156, 58, -130),
    ..._0x773d4e(-20, -140, 60, -116),
    ..._0x773d4e(-20, -110, 65, -108),
  );
  _0x11a1be.bezierCurveTo(
    ..._0x773d4e(-20, -85, 70, -102),
    ..._0x773d4e(20, -85, 78, -101),
    ..._0x773d4e(20, -110, 86, -103),
  );
  _0x11a1be.bezierCurveTo(
    ..._0x773d4e(20, -140, 98, -110),
    ..._0x773d4e(35, -156, 102, -124),
    ..._0x773d4e(48, -190, 86, -148),
  );
  _0x11a1be.closePath();
  ks(_0x3b450a, _0x11a1be, Ne, 1.5);
}
const Eo = "#faf8f4";
const Ri = "#544537";
const Rt = "#85725e";
const Cs = "#b5a390";
const Bi = "#cec0b0";
const Ko = "#77685a";
function A(_0x327fc1, _0x2311f7, _0x153365) {
  return [
    _0x327fc1[0] + (_0x2311f7[0] - _0x327fc1[0]) * _0x153365,
    _0x327fc1[1] + (_0x2311f7[1] - _0x327fc1[1]) * _0x153365,
  ];
}
function ye(_0x519ca6, _0x326d4c, _0x3d16b6, _0x2b97fc, _0x4f7a96) {
  _0x519ca6.quadraticCurveTo(_0x326d4c[0], _0x326d4c[1], _0x3d16b6[0], _0x3d16b6[1]);
  _0x519ca6.quadraticCurveTo(_0x2b97fc[0], _0x2b97fc[1], _0x4f7a96[0], _0x4f7a96[1]);
}
function Qa(_0x49ef5e, _0xf1c4ee, _0x58b86d, _0x1e10b6, _0x215704) {
  const _0x105d7f = A(_0x49ef5e, _0xf1c4ee, _0x215704);
  const _0xa5e56 = A(_0xf1c4ee, _0x58b86d, _0x215704);
  const _0x3b47b5 = A(_0x58b86d, _0x1e10b6, _0x215704);
  const _0x5bb94b = A(_0x105d7f, _0xa5e56, _0x215704);
  const _0x49917f = A(_0xa5e56, _0x3b47b5, _0x215704);
  const _0x45fd40 = A(_0x5bb94b, _0x49917f, _0x215704);
  return [_0x49ef5e, _0x105d7f, _0x5bb94b, _0x45fd40, _0x49917f, _0x3b47b5, _0x1e10b6];
}
function go(_0x4e8bb1, _0x5ea8a8, _0x2ec91b, _0x29ae57, _0x223828) {
  const _0x739d3c = 1 - _0x223828;
  const _0x22cc1c = [
    _0x739d3c * _0x739d3c * _0x739d3c * _0x4e8bb1[0] +
      _0x739d3c * 3 * _0x739d3c * _0x223828 * _0x5ea8a8[0] +
      _0x739d3c * 3 * _0x223828 * _0x223828 * _0x2ec91b[0] +
      _0x223828 * _0x223828 * _0x223828 * _0x29ae57[0],
    _0x739d3c * _0x739d3c * _0x739d3c * _0x4e8bb1[1] +
      _0x739d3c * 3 * _0x739d3c * _0x223828 * _0x5ea8a8[1] +
      _0x739d3c * 3 * _0x223828 * _0x223828 * _0x2ec91b[1] +
      _0x223828 * _0x223828 * _0x223828 * _0x29ae57[1],
  ];
  const _0x1a1246 =
    (_0x739d3c * _0x739d3c * (_0x5ea8a8[0] - _0x4e8bb1[0]) +
      _0x739d3c * 2 * _0x223828 * (_0x2ec91b[0] - _0x5ea8a8[0]) +
      _0x223828 * _0x223828 * (_0x29ae57[0] - _0x2ec91b[0])) *
    3;
  const _0x332158 =
    (_0x739d3c * _0x739d3c * (_0x5ea8a8[1] - _0x4e8bb1[1]) +
      _0x739d3c * 2 * _0x223828 * (_0x2ec91b[1] - _0x5ea8a8[1]) +
      _0x223828 * _0x223828 * (_0x29ae57[1] - _0x2ec91b[1])) *
    3;
  const _0x36300f = Math.hypot(_0x1a1246, _0x332158) || 1;
  const _0x16e653 = [_0x1a1246 / _0x36300f, _0x332158 / _0x36300f];
  const _0x11d2b = [-_0x16e653[1], _0x16e653[0]];
  const _0x250b97 = {
    pt: _0x22cc1c,
    tan: _0x16e653,
    outNormal: _0x11d2b,
  };
  return _0x250b97;
}
function Kt(_0x1f3a17, _0x4f1938, _0x528190, _0x17c9cc, _0x383d4c, _0x2528a6) {
  const _0x33e421 = _0x2528a6.amount ?? 1;
  if (_0x33e421 <= 0.02) {
    _0x1f3a17.bezierCurveTo(_0x528190[0], _0x528190[1], _0x17c9cc[0], _0x17c9cc[1], _0x383d4c[0], _0x383d4c[1]);
    return;
  }
  const [, _0x3cb219, _0x257dd5, _0x1fa66e, _0x55aa2a, _0x3cb355, _0x12ae19] = Qa(
    _0x4f1938,
    _0x528190,
    _0x17c9cc,
    _0x383d4c,
    _0x2528a6.tStart,
  );
  if (_0x2528a6.tStart > 0.001) {
    _0x1f3a17.bezierCurveTo(_0x3cb219[0], _0x3cb219[1], _0x257dd5[0], _0x257dd5[1], _0x1fa66e[0], _0x1fa66e[1]);
  }
  const _0x484e22 = (_0x2528a6.tEnd - _0x2528a6.tStart) / Math.max(0.001, 1 - _0x2528a6.tStart);
  const [, , , _0x3c8fdd, _0x572373, _0x1a39bc, _0x39a9a3] = Qa(_0x1fa66e, _0x55aa2a, _0x3cb355, _0x12ae19, _0x484e22);
  const _0x2b56e2 = _0x2528a6.tips.reduce((_0x3ceec0, _0x471ab4) => _0x3ceec0 + _0x471ab4.span, 0) || 1;
  let _0x20c490 = 0;
  for (let _0x319078 = 0; _0x319078 < _0x2528a6.tips.length; _0x319078++) {
    const _0x17a545 = _0x2528a6.tips[_0x319078];
    const _0x5035c2 = _0x20c490;
    const _0x32ac36 = _0x20c490 + _0x17a545.span / _0x2b56e2;
    _0x20c490 = _0x32ac36;
    const _0x301639 = _0x2528a6.tStart + (_0x2528a6.tEnd - _0x2528a6.tStart) * _0x5035c2;
    const _0x1f90c9 = _0x2528a6.tStart + (_0x2528a6.tEnd - _0x2528a6.tStart) * _0x32ac36;
    const _0xbb7ac3 =
      _0x2528a6.tStart +
      (_0x2528a6.tEnd - _0x2528a6.tStart) *
        (_0x5035c2 + (_0x32ac36 - _0x5035c2) * (_0x2528a6.flowDir > 0 ? 0.65 : 0.35));
    const _0x3f374a = go(_0x4f1938, _0x528190, _0x17c9cc, _0x383d4c, _0x301639);
    const _0x32a3fe = go(_0x4f1938, _0x528190, _0x17c9cc, _0x383d4c, _0xbb7ac3);
    const _0x478452 = go(_0x4f1938, _0x528190, _0x17c9cc, _0x383d4c, _0x1f90c9);
    const _0x3e2f90 = _0x17a545.out * _0x33e421;
    const _0x1ea4d1 = _0x17a545.sweep * _0x2528a6.flowDir * _0x33e421;
    const _0x40f17c = [
      _0x32a3fe.pt[0] + _0x32a3fe.outNormal[0] * _0x3e2f90 + _0x32a3fe.tan[0] * _0x1ea4d1,
      _0x32a3fe.pt[1] + _0x32a3fe.outNormal[1] * _0x3e2f90 + _0x32a3fe.tan[1] * _0x1ea4d1,
    ];
    const _0x41a136 =
      _0x319078 === _0x2528a6.tips.length - 1
        ? _0x3c8fdd
        : [
            _0x478452.pt[0] + _0x478452.outNormal[0] * (_0x33e421 * 0.8),
            _0x478452.pt[1] + _0x478452.outNormal[1] * (_0x33e421 * 0.8),
          ];
    if (_0x2528a6.flowDir > 0) {
      const _0x4aeb7e = [
        A(_0x3f374a.pt, _0x40f17c, 0.52)[0] + _0x32a3fe.outNormal[0] * (_0x3e2f90 * 0.42),
        A(_0x3f374a.pt, _0x40f17c, 0.52)[1] + _0x32a3fe.outNormal[1] * (_0x3e2f90 * 0.42),
      ];
      const _0xac0ff4 = [
        A(_0x40f17c, _0x41a136, 0.52)[0] + _0x32a3fe.tan[0] * (_0x1ea4d1 * 0.14),
        A(_0x40f17c, _0x41a136, 0.52)[1] + _0x32a3fe.tan[1] * (_0x1ea4d1 * 0.14),
      ];
      ye(_0x1f3a17, _0x4aeb7e, _0x40f17c, _0xac0ff4, _0x41a136);
    } else {
      const _0x4abbef = [
        A(_0x3f374a.pt, _0x40f17c, 0.48)[0] + _0x32a3fe.tan[0] * (_0x1ea4d1 * 0.14),
        A(_0x3f374a.pt, _0x40f17c, 0.48)[1] + _0x32a3fe.tan[1] * (_0x1ea4d1 * 0.14),
      ];
      const _0x15b274 = [
        A(_0x40f17c, _0x41a136, 0.48)[0] + _0x32a3fe.outNormal[0] * (_0x3e2f90 * 0.42),
        A(_0x40f17c, _0x41a136, 0.48)[1] + _0x32a3fe.outNormal[1] * (_0x3e2f90 * 0.42),
      ];
      ye(_0x1f3a17, _0x4abbef, _0x40f17c, _0x15b274, _0x41a136);
    }
  }
  if (_0x2528a6.tEnd < 0.999) {
    _0x1f3a17.bezierCurveTo(_0x572373[0], _0x572373[1], _0x1a39bc[0], _0x1a39bc[1], _0x39a9a3[0], _0x39a9a3[1]);
  }
}
function Ra(_0xf5a8ac, _0x22a632, _0x14d9b9, _0x4d95d0, _0x28eba8) {
  if (_0x22a632 === "left") {
    const _0x3950c = _0x4d95d0(163, 254);
    Kt(_0xf5a8ac, _0x14d9b9, _0x4d95d0(185, 183), _0x4d95d0(169, 216), _0x3950c, {
      tStart: 0.52,
      tEnd: 0.9,
      flowDir: 1,
      tips: [
        {
          out: 3,
          sweep: 4.5,
          span: 0.52,
        },
        {
          out: 3.6,
          sweep: 5.2,
          span: 0.48,
        },
      ],
    });
    Kt(_0xf5a8ac, _0x3950c, _0x4d95d0(158, 277), _0x4d95d0(161, 302), _0x28eba8, {
      tStart: 0.14,
      tEnd: 0.56,
      flowDir: 1,
      tips: [
        {
          out: 3.4,
          sweep: 4.6,
          span: 0.55,
        },
        {
          out: 2.6,
          sweep: 3.6,
          span: 0.45,
        },
      ],
    });
  } else {
    const _0x179c5f = _0x4d95d0(294, 229);
    const _0x2d3ed1 = {
      tStart: 0.44,
      tEnd: 0.86,
      flowDir: -1,
      tips: [
        {
          out: 2.6,
          sweep: 3.6,
          span: 0.45,
        },
        {
          out: 3.4,
          sweep: 4.6,
          span: 0.55,
        },
      ],
    };
    Kt(_0xf5a8ac, _0x28eba8, _0x4d95d0(304, 295), _0x4d95d0(304, 260), _0x179c5f, _0x2d3ed1);
    Kt(_0xf5a8ac, _0x179c5f, _0x4d95d0(288, 209), _0x4d95d0(277, 176), _0x14d9b9, {
      tStart: 0.12,
      tEnd: 0.48,
      flowDir: -1,
      tips: [
        {
          out: 3.6,
          sweep: 5.2,
          span: 0.48,
        },
        {
          out: 3,
          sweep: 4.5,
          span: 0.52,
        },
      ],
    });
  }
}
const _0x2d3f4a = {
  c1: [68, -54],
  c2: [66, -104],
  end: [74, -144],
};
const _0x1ed05e = {
  c1: [77, -162],
  tip: [90, -178],
  c2: [89, -170],
  end: [93, -167],
};
const _0x3b1043 = {
  c1: [106, -188],
  c2: [144, -184],
  end: [148, -156],
};
const _0x8d199e = {
  c1: [150, -142],
  tip: [140, -128],
  c2: [134, -133],
  end: [130, -135],
};
const _0x15a583 = {
  c1: [139, -125],
  tip: [133, -113],
  c2: [126, -117],
  end: [122, -119],
};
const _0x425d75 = {
  c1: [128, -102],
  c2: [126, -82],
  end: [116, -68],
};
const _0x7a0c3e = {
  c1: [119, -58],
  tip: [108, -46],
  c2: [103, -51],
  end: [98, -53],
};
const _0x62d8e3 = {
  c1: [99, -42],
  tip: [86, -33],
  c2: [82, -38],
  end: [77, -39],
};
const _0x51672f = {
  c1: [65, -29],
  c2: [52, -26],
  end: [43, -27],
};
const _0x23668c = {
  start: [43, -44],
  innerUp: _0x2d3f4a,
  crownNotch: _0x1ed05e,
  dome: _0x3b1043,
  overhang1: _0x8d199e,
  overhang2: _0x15a583,
  upperBelly: _0x425d75,
  lowerTuft1: _0x7a0c3e,
  lowerTuft2: _0x62d8e3,
  baseReturn: _0x51672f,
};
const _0x5b953c = {
  c1: [-104, -122],
  c2: [-122, -164],
  end: [-112, -206],
};
const _0x51870b = {
  c1: [-108, -224],
  tip: [-94, -242],
  c2: [-93, -234],
  end: [-89, -231],
};
const _0x210ef9 = {
  c1: [-74, -252],
  c2: [-36, -246],
  end: [-38, -218],
};
const _0x314327 = {
  c1: [-39, -206],
  tip: [-50, -194],
  c2: [-55, -199],
  end: [-59, -201],
};
const _0x292286 = {
  c1: [-51, -191],
  tip: [-58, -180],
  c2: [-64, -184],
  end: [-68, -186],
};
const _0x2999ae = {
  c1: [-62, -170],
  c2: [-64, -152],
  end: [-72, -140],
};
const _0x3530d6 = {
  c1: [-68, -132],
  tip: [-72, -121],
  c2: [-76, -125],
  end: [-78, -127],
};
const _0x395f78 = {
  c1: [-75, -119],
  tip: [-75, -112],
  c2: [-77, -115],
  end: [-76, -117],
};
const _0x31673f = {
  c1: [-72, -114],
  c2: [-66, -114],
  end: [-60, -115],
};
const _0x2ade39 = {
  start: [-70, -108],
  innerUp: _0x5b953c,
  crownNotch: _0x51870b,
  dome: _0x210ef9,
  overhang1: _0x314327,
  overhang2: _0x292286,
  upperBelly: _0x2999ae,
  lowerTuft1: _0x3530d6,
  lowerTuft2: _0x395f78,
  baseReturn: _0x31673f,
};
const _0x34a212 = {
  c1: [-68, -28],
  c2: [-116, -48],
  end: [-122, -119],
};
const _0x363b02 = {
  c1: [-133, -113],
  tip: [-142, -128],
  c2: [-136, -133],
  end: [-134, -135],
};
const _0x3a6cfb = {
  c1: [-152, -152],
  c2: [-144, -186],
  end: [-93, -172],
};
const _0x3ab1a0 = {
  c1: [-82, -176],
  tip: [-76, -162],
  c2: [-81, -157],
  end: [-79, -152],
};
const _0x146e65 = {
  c1: [-72, -144],
  tip: [-69, -131],
  c2: [-74, -128],
  end: [-74, -122],
};
const _0x20b7ef = {
  c1: [-72, -104],
  c2: [-70, -84],
  end: [-66, -68],
};
const _0x3130a8 = {
  c1: [-62, -58],
  tip: [-58, -48],
  c2: [-62, -46],
  end: [-60, -45],
};
const _0x479cf9 = {
  c1: [-56, -42],
  tip: [-51, -37],
  c2: [-53, -39],
  end: [-50, -41],
};
const _0x551f98 = {
  c1: [-48, -43],
  c2: [-45, -44],
  end: [-43, -44],
};
const _0x34bf16 = {
  start: [-43, -27],
  innerUp: _0x34a212,
  crownNotch: _0x363b02,
  dome: _0x3a6cfb,
  overhang1: _0x3ab1a0,
  overhang2: _0x146e65,
  upperBelly: _0x20b7ef,
  lowerTuft1: _0x3130a8,
  lowerTuft2: _0x479cf9,
  baseReturn: _0x551f98,
};
const Ms = _0x23668c;
const Ts = _0x2ade39;
const Ai = _0x34bf16;
function xs(_0x44b5f0, _0x9c096a, _0x19f6bc, _0x2cb204) {
  _0x44b5f0.moveTo(..._0x9c096a(_0x19f6bc.start, _0x2cb204.start, 0));
  _0x44b5f0.bezierCurveTo(
    ..._0x9c096a(_0x19f6bc.innerUp.c1, _0x2cb204.innerUp.c1, 0.18),
    ..._0x9c096a(_0x19f6bc.innerUp.c2, _0x2cb204.innerUp.c2, 0.42),
    ..._0x9c096a(_0x19f6bc.innerUp.end, _0x2cb204.innerUp.end, 0.66),
  );
  ye(
    _0x44b5f0,
    _0x9c096a(_0x19f6bc.crownNotch.c1, _0x2cb204.crownNotch.c1, 0.76),
    _0x9c096a(_0x19f6bc.crownNotch.tip, _0x2cb204.crownNotch.tip, 0.82),
    _0x9c096a(_0x19f6bc.crownNotch.c2, _0x2cb204.crownNotch.c2, 0.82),
    _0x9c096a(_0x19f6bc.crownNotch.end, _0x2cb204.crownNotch.end, 0.84),
  );
  _0x44b5f0.bezierCurveTo(
    ..._0x9c096a(_0x19f6bc.dome.c1, _0x2cb204.dome.c1, 0.94),
    ..._0x9c096a(_0x19f6bc.dome.c2, _0x2cb204.dome.c2, 1),
    ..._0x9c096a(_0x19f6bc.dome.end, _0x2cb204.dome.end, 0.95),
  );
  ye(
    _0x44b5f0,
    _0x9c096a(_0x19f6bc.overhang1.c1, _0x2cb204.overhang1.c1, 0.9),
    _0x9c096a(_0x19f6bc.overhang1.tip, _0x2cb204.overhang1.tip, 0.86),
    _0x9c096a(_0x19f6bc.overhang1.c2, _0x2cb204.overhang1.c2, 0.84),
    _0x9c096a(_0x19f6bc.overhang1.end, _0x2cb204.overhang1.end, 0.82),
  );
  ye(
    _0x44b5f0,
    _0x9c096a(_0x19f6bc.overhang2.c1, _0x2cb204.overhang2.c1, 0.78),
    _0x9c096a(_0x19f6bc.overhang2.tip, _0x2cb204.overhang2.tip, 0.74),
    _0x9c096a(_0x19f6bc.overhang2.c2, _0x2cb204.overhang2.c2, 0.72),
    _0x9c096a(_0x19f6bc.overhang2.end, _0x2cb204.overhang2.end, 0.7),
  );
  _0x44b5f0.bezierCurveTo(
    ..._0x9c096a(_0x19f6bc.upperBelly.c1, _0x2cb204.upperBelly.c1, 0.62),
    ..._0x9c096a(_0x19f6bc.upperBelly.c2, _0x2cb204.upperBelly.c2, 0.52),
    ..._0x9c096a(_0x19f6bc.upperBelly.end, _0x2cb204.upperBelly.end, 0.44),
  );
  ye(
    _0x44b5f0,
    _0x9c096a(_0x19f6bc.lowerTuft1.c1, _0x2cb204.lowerTuft1.c1, 0.38),
    _0x9c096a(_0x19f6bc.lowerTuft1.tip, _0x2cb204.lowerTuft1.tip, 0.34),
    _0x9c096a(_0x19f6bc.lowerTuft1.c2, _0x2cb204.lowerTuft1.c2, 0.32),
    _0x9c096a(_0x19f6bc.lowerTuft1.end, _0x2cb204.lowerTuft1.end, 0.3),
  );
  ye(
    _0x44b5f0,
    _0x9c096a(_0x19f6bc.lowerTuft2.c1, _0x2cb204.lowerTuft2.c1, 0.24),
    _0x9c096a(_0x19f6bc.lowerTuft2.tip, _0x2cb204.lowerTuft2.tip, 0.2),
    _0x9c096a(_0x19f6bc.lowerTuft2.c2, _0x2cb204.lowerTuft2.c2, 0.18),
    _0x9c096a(_0x19f6bc.lowerTuft2.end, _0x2cb204.lowerTuft2.end, 0.16),
  );
  _0x44b5f0.bezierCurveTo(
    ..._0x9c096a(_0x19f6bc.baseReturn.c1, _0x2cb204.baseReturn.c1, 0.1),
    ..._0x9c096a(_0x19f6bc.baseReturn.c2, _0x2cb204.baseReturn.c2, 0.04),
    ..._0x9c096a(_0x19f6bc.baseReturn.end, _0x2cb204.baseReturn.end, 0),
  );
  _0x44b5f0.closePath();
}
function Ni(_0x1540d4, _0x1de5b3, _0x110cb7 = false) {
  const _0x58c860 = _0x1de5b3.tail * 0.28;
  const _0x240231 = _0x1de5b3.tailTip * 0.38;
  const _0x203ab7 = ([_0xc9d0e2, _0x5291b1], _0x466f8a) => {
    const _0x587540 = Math.sin(Math.min(1, _0x466f8a * 1.2) * Math.PI * 0.85);
    const _0x2e4517 = _0x466f8a * _0x466f8a;
    return [
      231 + _0xc9d0e2 + _0x2e4517 * _0x240231 * 0.18,
      330 + _0x5291b1 + _0x587540 * _0x58c860 + _0x2e4517 * _0x240231,
    ];
  };
  _0x1540d4.save();
  const _0x13aeae = new Path2D();
  xs(_0x13aeae, (_0x37b2f5, _0x26144a, _0x3afbed) => _0x203ab7(_0x37b2f5, _0x3afbed), Ms, Ts);
  const [_0x263146, _0x26452d] = _0x203ab7([48, -34], 0);
  const [_0x5e1e0a, _0x33938b] = _0x203ab7([124, -176], 1);
  const _0xd94d2a = _0x1540d4.createLinearGradient(_0x263146, _0x26452d, _0x5e1e0a, _0x33938b);
  if (_0x110cb7) {
    _0xd94d2a.addColorStop(0, "#ffffff");
    _0xd94d2a.addColorStop(0.65, "#fcfdff");
    _0xd94d2a.addColorStop(1, "#f3f6fa");
  } else {
    _0xd94d2a.addColorStop(0, "#dbd2c7");
    _0xd94d2a.addColorStop(0.34, Cs);
    _0xd94d2a.addColorStop(0.72, Rt);
    _0xd94d2a.addColorStop(1, "#615040");
  }
  _0x1540d4.fillStyle = _0xd94d2a;
  _0x1540d4.fill(_0x13aeae);
  _0x1540d4.save();
  _0x1540d4.clip(_0x13aeae);
  _0x1540d4.strokeStyle = "rgba(252, 250, 246, 0.36)";
  _0x1540d4.lineWidth = 6.5;
  _0x1540d4.lineCap = "round";
  _0x1540d4.beginPath();
  _0x1540d4.moveTo(..._0x203ab7([56, -42], 0.08));
  _0x1540d4.bezierCurveTo(
    ..._0x203ab7([80, -68], 0.36),
    ..._0x203ab7([78, -142], 0.76),
    ..._0x203ab7([126, -168], 0.96),
  );
  _0x1540d4.stroke();
  _0x1540d4.strokeStyle = _0x110cb7 ? "rgba(155, 166, 182, 0.26)" : "rgba(84, 69, 55, 0.24)";
  _0x1540d4.lineWidth = 1.25;
  for (const [_0x503c49, _0x202d1e, _0x28dd6c, _0x1ea724, _0x353e3b] of [
    [[64, -40], [82, -62], [90, -90], 0.14, 0.42],
    [[82, -64], [96, -94], [104, -126], 0.36, 0.68],
    [[90, -112], [102, -138], [122, -156], 0.62, 0.88],
    [[82, -124], [90, -148], [108, -166], 0.7, 0.92],
  ]) {
    _0x1540d4.beginPath();
    _0x1540d4.moveTo(..._0x203ab7(_0x503c49, _0x1ea724));
    _0x1540d4.quadraticCurveTo(
      ..._0x203ab7(_0x202d1e, (_0x1ea724 + _0x353e3b) * 0.5),
      ..._0x203ab7(_0x28dd6c, _0x353e3b),
    );
    _0x1540d4.stroke();
  }
  _0x1540d4.restore();
  _0x1540d4.strokeStyle = _0x110cb7 ? "#9aa3b0" : Ko;
  _0x1540d4.lineWidth = 1.45;
  _0x1540d4.lineJoin = "round";
  _0x1540d4.stroke(_0x13aeae);
  _0x1540d4.restore();
}
function Er(
  _0x47f544,
  _0x430f1d,
  _0x55989b,
  _0x3efae9,
  _0x170133,
  _0x2fccb7,
  _0x18635a = 0,
  _0x54ac5f = 0,
  _0x34b583 = false,
) {
  const _0x7c3066 = Math.max(0, Math.min(1, _0x55989b * Math.abs(_0x3efae9)));
  const _0x2c15bb = _0x3efae9 < 0 ? -1 : 1;
  const _0x502a50 = _0x7c3066 * _0x7c3066 * (3 - _0x7c3066 * 2);
  const _0x1dec00 = _0x2c15bb > 0 ? Math.sin(_0x502a50 * Math.PI) * 38 : Math.sin(_0x502a50 * Math.PI) * -4;
  const _0x11a290 = _0x2c15bb > 0 ? Ms : Ai;
  const _0x43e473 = ([_0x4fbb04, _0x4a1186], _0x5349ee) => {
    const _0xc0afc9 = _0x5349ee * 4.5 * _0x54ac5f * Math.sin(_0x18635a - _0x5349ee * 0.8);
    const _0x1da923 = (1 - _0x2fccb7) * 9 * _0x5349ee;
    return [_0x4fbb04 + _0xc0afc9 * 0.45, _0x4a1186 + _0x170133 + _0x1da923 + _0xc0afc9 * 0.55];
  };
  const _0x2103fb = (_0x3ef12d, _0x4ee588, _0x273661) => {
    if (_0x502a50 === 0) {
      return _0x3ef12d;
    }
    const _0x5ead33 = _0x43e473(_0x4ee588, _0x273661);
    return [
      _0x3ef12d[0] + (_0x5ead33[0] - _0x3ef12d[0]) * _0x502a50,
      _0x3ef12d[1] + (_0x5ead33[1] - _0x3ef12d[1]) * _0x502a50 + _0x1dec00 * (0.25 + _0x273661 * 0.75),
    ];
  };
  _0x47f544.save();
  const _0x3991f8 = new Path2D();
  xs(_0x3991f8, _0x2103fb, _0x11a290, Ts);
  const _0x18f355 = _0x2103fb([_0x2c15bb * 48, -34], [-60, -114], 0);
  const _0xa0db23 = _0x2103fb([_0x2c15bb * 124, -176], [-56, -242], 1);
  const _0x227283 = _0x47f544.createLinearGradient(_0x18f355[0], _0x18f355[1], _0xa0db23[0], _0xa0db23[1]);
  if (_0x34b583) {
    _0x227283.addColorStop(0, "#ffffff");
    _0x227283.addColorStop(0.65, "#fcfdff");
    _0x227283.addColorStop(1, "#f3f6fa");
  } else {
    _0x227283.addColorStop(0, "#dbd2c7");
    _0x227283.addColorStop(0.34, Cs);
    _0x227283.addColorStop(0.72, Rt);
    _0x227283.addColorStop(1, "#615040");
  }
  _0x47f544.fillStyle = _0x227283;
  _0x47f544.fill(_0x3991f8);
  _0x47f544.save();
  _0x47f544.clip(_0x3991f8);
  _0x47f544.strokeStyle = "rgba(252, 250, 246, 0.36)";
  _0x47f544.lineWidth = 6;
  _0x47f544.lineCap = "round";
  _0x47f544.beginPath();
  _0x47f544.moveTo(..._0x2103fb([_0x2c15bb * 56, -42], [-70, -122], 0.1));
  _0x47f544.bezierCurveTo(
    ..._0x2103fb([_0x2c15bb * 80, -68], [-98, -156], 0.38),
    ..._0x2103fb([_0x2c15bb * 78, -142], [-96, -214], 0.76),
    ..._0x2103fb([_0x2c15bb * 126, -168], [-50, -234], 0.96),
  );
  _0x47f544.stroke();
  _0x47f544.strokeStyle = _0x34b583 ? "rgba(155, 166, 182, 0.26)" : "rgba(84, 69, 55, 0.24)";
  _0x47f544.lineWidth = 1.25;
  const _0x4a56b5 = [
    [
      [_0x2c15bb * 64, -40],
      [_0x2c15bb * 82, -62],
      [_0x2c15bb * 90, -90],
    ],
    [
      [_0x2c15bb * 82, -64],
      [_0x2c15bb * 96, -94],
      [_0x2c15bb * 104, -126],
    ],
    [
      [_0x2c15bb * 90, -112],
      [_0x2c15bb * 102, -138],
      [_0x2c15bb * 122, -156],
    ],
    [
      [_0x2c15bb * 82, -124],
      [_0x2c15bb * 90, -148],
      [_0x2c15bb * 108, -166],
    ],
  ];
  const _0x5d3a33 = [
    [
      [-66, -128],
      [-84, -154],
      [-86, -182],
    ],
    [
      [-72, -150],
      [-84, -182],
      [-72, -212],
    ],
    [
      [-82, -182],
      [-78, -210],
      [-52, -228],
    ],
    [
      [-92, -190],
      [-88, -216],
      [-70, -234],
    ],
  ];
  for (let _0x21cebf = 0; _0x21cebf < 4; _0x21cebf++) {
    const _0x16f45d = _0x4a56b5[_0x21cebf];
    const _0x422ec5 = _0x5d3a33[_0x21cebf];
    _0x47f544.beginPath();
    _0x47f544.moveTo(..._0x2103fb(_0x16f45d[0], _0x422ec5[0], 0.24));
    _0x47f544.quadraticCurveTo(
      ..._0x2103fb(_0x16f45d[1], _0x422ec5[1], 0.56),
      ..._0x2103fb(_0x16f45d[2], _0x422ec5[2], 0.88),
    );
    _0x47f544.stroke();
  }
  _0x47f544.restore();
  _0x47f544.strokeStyle = _0x34b583 ? "#9aa3b0" : Ko;
  _0x47f544.lineWidth = 1.45;
  _0x47f544.lineJoin = "round";
  _0x47f544.stroke(_0x3991f8);
  _0x47f544.restore();
}
function _i(_0x382f78, _0x58ef2b, _0x284511) {
  if (_0x58ef2b < 0.75) {
    const _0x6bcdd7 = Math.max(0, 1 - _0x58ef2b / 0.75);
    _0x382f78.save();
    _0x382f78.globalAlpha *= _0x6bcdd7;
    for (const _0x4d079f of [-1, 1]) {
      const [_0x5ef34b, _0x5cef36] = _0x284511(_0x4d079f * 74, -92);
      const _0x3bcfaf = _0x382f78.createRadialGradient(_0x5ef34b, _0x5cef36, 4, _0x5ef34b, _0x5cef36 + 4, 62);
      _0x3bcfaf.addColorStop(0, "rgba(198, 182, 165, 0.50)");
      _0x3bcfaf.addColorStop(0.55, "rgba(218, 206, 193, 0.22)");
      _0x3bcfaf.addColorStop(1, "rgba(250, 248, 244, 0)");
      _0x382f78.fillStyle = _0x3bcfaf;
      _0x382f78.beginPath();
      _0x382f78.ellipse(_0x5ef34b, _0x5cef36 + 2, 54, 72, _0x4d079f * -0.1, 0, Math.PI * 2);
      _0x382f78.fill();
    }
    _0x382f78.restore();
  }
  if (_0x58ef2b > 0.02) {
    const _0x3ba95f = Math.min(1, _0x58ef2b / 0.62);
    const _0x26a57 = _0x3ba95f * _0x3ba95f * (3 - _0x3ba95f * 2);
    const _0x2622e4 = _0x284511(0, 0);
    const _0x409009 = _0x284511(60, 0);
    const _0x30ad18 = _0x284511(0, -150);
    _0x382f78.save();
    _0x382f78.globalAlpha *= _0x26a57;
    _0x382f78.transform(
      (_0x409009[0] - _0x2622e4[0]) / 60,
      (_0x409009[1] - _0x2622e4[1]) / 60,
      (_0x2622e4[0] - _0x30ad18[0]) / 150,
      (_0x2622e4[1] - _0x30ad18[1]) / 150,
      ..._0x2622e4,
    );
    const _0x448813 = new Path2D(
      "M-118 -225 L76 -225 L76 -136 Q52 -128 32 -112 Q8 -90 -24 -82 Q-56 -76 -80 -64 Q-98 -56 -118 -64 Z",
    );
    const _0x2f955c = _0x382f78.createLinearGradient(-18, -190, -8, -62);
    _0x2f955c.addColorStop(0, "#bfb09f");
    _0x2f955c.addColorStop(0.46, Bi);
    _0x2f955c.addColorStop(0.76, "rgba(214, 202, 188, 0.66)");
    _0x2f955c.addColorStop(1, "rgba(250, 248, 244, 0)");
    _0x382f78.save();
    _0x382f78.shadowColor = "rgba(208, 195, 181, 0.72)";
    _0x382f78.shadowBlur = 10;
    _0x382f78.fillStyle = _0x2f955c;
    _0x382f78.fill(_0x448813);
    _0x382f78.restore();
    _0x382f78.fillStyle = _0x2f955c;
    _0x382f78.fill(_0x448813);
    _0x382f78.restore();
  }
}
let xe = false;
function et(_0x337fbd, _0x3552a0, _0xe1af5, _0x5cfdf4, _0x4dc6a4, _0x55532c, _0x4ca90b, _0x25e275) {
  const _0x3a10b5 = new Path2D();
  _0x3a10b5.moveTo(..._0x3552a0);
  let _0x133c9e = _0x3552a0;
  const _0x41de10 = [];
  for (const _0x3b4e7a of _0x5cfdf4) {
    _0x3a10b5.quadraticCurveTo(..._0x3b4e7a.c1, ..._0x3b4e7a.tip);
    _0x3a10b5.quadraticCurveTo(..._0x3b4e7a.c2, ..._0x3b4e7a.end);
    _0x41de10.push({
      p0: _0x133c9e,
      s: _0x3b4e7a,
    });
    _0x133c9e = _0x3b4e7a.end;
  }
  _0x3a10b5.quadraticCurveTo(..._0xe1af5, ..._0x3552a0);
  _0x3a10b5.closePath();
  if (_0x25e275) {
    _0x337fbd.save();
    _0x337fbd.clip(_0x25e275);
    _0x337fbd.translate(0, 4.8);
    const _0x3b2057 = _0x337fbd.createLinearGradient(_0x4dc6a4[0], _0x4dc6a4[1], _0x55532c[0], _0x55532c[1]);
    _0x3b2057.addColorStop(0, xe ? "rgba(195, 204, 218, 0.14)" : "rgba(176, 160, 144, 0.30)");
    _0x3b2057.addColorStop(0.75, xe ? "rgba(215, 222, 232, 0.08)" : "rgba(198, 186, 172, 0.18)");
    _0x3b2057.addColorStop(1, "rgba(234, 228, 220, 0)");
    _0x337fbd.fillStyle = _0x3b2057;
    _0x337fbd.fill(_0x3a10b5);
    _0x337fbd.restore();
  }
  const _0x43f509 = _0x337fbd.createLinearGradient(_0x4dc6a4[0], _0x4dc6a4[1], _0x55532c[0], _0x55532c[1]);
  for (const [_0x1bdf0b, _0x492cbe] of _0x4ca90b) {
    _0x43f509.addColorStop(
      _0x1bdf0b,
      xe ? (_0x1bdf0b < 0.2 ? "#f5f7fb" : _0x1bdf0b < 0.7 ? "#fcfdff" : "#ffffff") : _0x492cbe,
    );
  }
  _0x337fbd.fillStyle = _0x43f509;
  _0x337fbd.fill(_0x3a10b5);
  _0x337fbd.save();
  _0x337fbd.lineCap = "round";
  _0x337fbd.lineJoin = "round";
  for (const { p0: _0x19838d, s: _0x1791ec } of _0x41de10) {
    if (!_0x1791ec.wisp || _0x1791ec.wisp === "none") {
      continue;
    }
    const _0x20341f = _0x1791ec.wisp === "softTip";
    _0x337fbd.lineWidth = _0x20341f ? 0.95 : 1.1;
    const _0x206fd1 = _0x337fbd.createLinearGradient(_0x19838d[0], _0x19838d[1], _0x1791ec.tip[0], _0x1791ec.tip[1]);
    _0x206fd1.addColorStop(0, xe ? "rgba(170, 179, 192, 0.03)" : "rgba(186, 172, 157, 0.04)");
    _0x206fd1.addColorStop(
      0.55,
      _0x20341f
        ? xe
          ? "rgba(170, 179, 192, 0.20)"
          : "rgba(186, 172, 157, 0.28)"
        : xe
          ? "rgba(165, 174, 188, 0.30)"
          : "rgba(180, 166, 151, 0.44)",
    );
    _0x206fd1.addColorStop(
      1,
      _0x20341f
        ? xe
          ? "rgba(165, 174, 188, 0.24)"
          : "rgba(180, 166, 151, 0.34)"
        : xe
          ? "rgba(160, 170, 184, 0.36)"
          : "rgba(174, 160, 145, 0.52)",
    );
    _0x337fbd.strokeStyle = _0x206fd1;
    _0x337fbd.beginPath();
    _0x337fbd.moveTo(...A(_0x19838d, _0x1791ec.c1, _0x20341f ? 0.35 : 0.18));
    _0x337fbd.quadraticCurveTo(..._0x1791ec.c1, ..._0x1791ec.tip);
    if (_0x1791ec.wisp === "both" || _0x20341f) {
      _0x337fbd.quadraticCurveTo(..._0x1791ec.c2, ...A(_0x1791ec.tip, _0x1791ec.end, _0x20341f ? 0.62 : 0.72));
    } else {
      _0x337fbd.quadraticCurveTo(..._0x1791ec.c2, ...A(_0x1791ec.tip, _0x1791ec.end, 0.42));
    }
    _0x337fbd.stroke();
  }
  _0x337fbd.restore();
  return _0x3a10b5;
}
function Ba(_0x5f4a88, _0x516d4e) {
  const _0x15f541 = (_0x30b34d, _0x176513) => _0x516d4e(_0x30b34d, _0x176513);
  _0x5f4a88.save();
  const _0xf154d6 = et(
    _0x5f4a88,
    _0x15f541(-53, -169),
    _0x15f541(0, -176),
    [
      {
        c1: _0x15f541(-64, -162),
        tip: _0x15f541(-61, -148),
        c2: _0x15f541(-56, -150),
        end: _0x15f541(-54, -153),
        wisp: "both",
      },
      {
        c1: _0x15f541(-65, -144),
        tip: _0x15f541(-61, -130),
        c2: _0x15f541(-56, -133),
        end: _0x15f541(-53, -137),
        wisp: "both",
      },
      {
        c1: _0x15f541(-61, -128),
        tip: _0x15f541(-55, -114),
        c2: _0x15f541(-49, -118),
        end: _0x15f541(-46, -122),
        wisp: "both",
      },
      {
        c1: _0x15f541(-52, -115),
        tip: _0x15f541(-45, -104),
        c2: _0x15f541(-39, -108),
        end: _0x15f541(-36, -112),
        wisp: "both",
      },
      {
        c1: _0x15f541(-34, -105),
        tip: _0x15f541(-27, -97),
        c2: _0x15f541(-23, -101),
        end: _0x15f541(-20, -104),
        wisp: "softTip",
      },
      {
        c1: _0x15f541(-17, -98),
        tip: _0x15f541(-10, -93),
        c2: _0x15f541(-6, -98),
        end: _0x15f541(-3, -102),
        wisp: "softTip",
      },
      {
        c1: _0x15f541(0, -95),
        tip: _0x15f541(6, -91),
        c2: _0x15f541(10, -96),
        end: _0x15f541(13, -100),
        wisp: "both",
      },
      {
        c1: _0x15f541(17, -96),
        tip: _0x15f541(24, -94),
        c2: _0x15f541(28, -99),
        end: _0x15f541(30, -103),
        wisp: "softTip",
      },
      {
        c1: _0x15f541(33, -100),
        tip: _0x15f541(38, -99),
        c2: _0x15f541(40, -106),
        end: _0x15f541(39, -112),
        wisp: "softTip",
      },
      {
        c1: _0x15f541(43, -108),
        tip: _0x15f541(45, -104),
        c2: _0x15f541(52, -115),
        end: _0x15f541(46, -122),
        wisp: "both",
      },
      {
        c1: _0x15f541(50, -118),
        tip: _0x15f541(55, -114),
        c2: _0x15f541(61, -128),
        end: _0x15f541(53, -137),
        wisp: "both",
      },
      {
        c1: _0x15f541(57, -133),
        tip: _0x15f541(61, -130),
        c2: _0x15f541(65, -144),
        end: _0x15f541(54, -153),
        wisp: "both",
      },
      {
        c1: _0x15f541(57, -150),
        tip: _0x15f541(61, -148),
        c2: _0x15f541(64, -162),
        end: _0x15f541(53, -169),
        wisp: "both",
      },
    ],
    _0x15f541(0, -158),
    _0x15f541(0, -91),
    [
      [0, "#ddd5cb"],
      [0.44, "#f4f0ea"],
      [1, "#ffffff"],
    ],
  );
  et(
    _0x5f4a88,
    _0x15f541(-49, -171),
    _0x15f541(0, -178),
    [
      {
        c1: _0x15f541(-59, -164),
        tip: _0x15f541(-56, -152),
        c2: _0x15f541(-51, -154),
        end: _0x15f541(-49, -157),
        wisp: "both",
      },
      {
        c1: _0x15f541(-58, -150),
        tip: _0x15f541(-54, -138),
        c2: _0x15f541(-48, -141),
        end: _0x15f541(-45, -145),
        wisp: "both",
      },
      {
        c1: _0x15f541(-51, -138),
        tip: _0x15f541(-45, -127),
        c2: _0x15f541(-39, -131),
        end: _0x15f541(-36, -135),
        wisp: "both",
      },
      {
        c1: _0x15f541(-33, -127),
        tip: _0x15f541(-26, -118),
        c2: _0x15f541(-21, -122),
        end: _0x15f541(-18, -126),
        wisp: "none",
      },
      {
        c1: _0x15f541(-16, -119),
        tip: _0x15f541(-9, -113),
        c2: _0x15f541(-5, -118),
        end: _0x15f541(-2, -122),
        wisp: "none",
      },
      {
        c1: _0x15f541(1, -115),
        tip: _0x15f541(8, -111),
        c2: _0x15f541(12, -116),
        end: _0x15f541(15, -120),
        wisp: "none",
      },
      {
        c1: _0x15f541(19, -115),
        tip: _0x15f541(26, -114),
        c2: _0x15f541(30, -119),
        end: _0x15f541(32, -123),
        wisp: "none",
      },
      {
        c1: _0x15f541(35, -120),
        tip: _0x15f541(39, -121),
        c2: _0x15f541(40, -128),
        end: _0x15f541(38, -135),
        wisp: "none",
      },
      {
        c1: _0x15f541(41, -131),
        tip: _0x15f541(45, -127),
        c2: _0x15f541(51, -138),
        end: _0x15f541(45, -145),
        wisp: "both",
      },
      {
        c1: _0x15f541(49, -141),
        tip: _0x15f541(54, -138),
        c2: _0x15f541(58, -150),
        end: _0x15f541(49, -157),
        wisp: "both",
      },
      {
        c1: _0x15f541(52, -154),
        tip: _0x15f541(56, -152),
        c2: _0x15f541(59, -164),
        end: _0x15f541(49, -171),
        wisp: "both",
      },
    ],
    _0x15f541(0, -164),
    _0x15f541(0, -111),
    [
      [0, "#e8e2da"],
      [0.38, "#f9f6f2"],
      [1, "#ffffff"],
    ],
    _0xf154d6,
  );
  _0x5f4a88.save();
  _0x5f4a88.strokeStyle = "rgba(180, 166, 152, 0.54)";
  _0x5f4a88.lineWidth = 1.3;
  _0x5f4a88.lineCap = "round";
  _0x5f4a88.lineJoin = "round";
  _0x5f4a88.beginPath();
  _0x5f4a88.moveTo(..._0x15f541(-26, -142));
  _0x5f4a88.quadraticCurveTo(..._0x15f541(-33, -135), ..._0x15f541(-23, -133));
  _0x5f4a88.quadraticCurveTo(..._0x15f541(-27, -123), ..._0x15f541(-17, -125));
  _0x5f4a88.quadraticCurveTo(..._0x15f541(-17, -116), ..._0x15f541(-9, -121));
  _0x5f4a88.stroke();
  _0x5f4a88.strokeStyle = "rgba(188, 175, 162, 0.46)";
  _0x5f4a88.lineWidth = 1.2;
  _0x5f4a88.beginPath();
  _0x5f4a88.moveTo(..._0x15f541(25, -134));
  _0x5f4a88.quadraticCurveTo(..._0x15f541(29, -124), ..._0x15f541(20, -119));
  _0x5f4a88.moveTo(..._0x15f541(14, -121));
  _0x5f4a88.quadraticCurveTo(..._0x15f541(16, -113), ..._0x15f541(8, -110));
  _0x5f4a88.stroke();
  _0x5f4a88.restore();
  const _0x42dcff = new Path2D();
  _0x42dcff.moveTo(..._0x15f541(-36, -163));
  _0x42dcff.bezierCurveTo(..._0x15f541(-22, -146), ..._0x15f541(22, -146), ..._0x15f541(36, -163));
  _0x42dcff.quadraticCurveTo(..._0x15f541(0, -169), ..._0x15f541(-36, -163));
  _0x42dcff.closePath();
  const _0x512be0 = _0x15f541(0, -165);
  const _0x218e73 = _0x15f541(0, -146);
  const _0x5c20d5 = _0x5f4a88.createLinearGradient(_0x512be0[0], _0x512be0[1], _0x218e73[0], _0x218e73[1]);
  _0x5c20d5.addColorStop(0, "rgba(218, 210, 200, 0.72)");
  _0x5c20d5.addColorStop(0.68, "rgba(236, 232, 226, 0.48)");
  _0x5c20d5.addColorStop(1, "rgba(255, 255, 255, 0)");
  _0x5f4a88.fillStyle = _0x5c20d5;
  _0x5f4a88.fill(_0x42dcff);
  _0x5f4a88.strokeStyle = "rgba(188, 175, 162, 0.46)";
  _0x5f4a88.lineWidth = 1.15;
  for (const [_0x4807ef, _0x1b62d6, _0x59f7e9] of [
    [
      [-19, -152],
      [-23, -148],
      [-21, -144],
    ],
    [
      [4, -150],
      [8, -147],
      [9, -144],
    ],
    [
      [13, -151],
      [17, -148],
      [18, -145],
    ],
  ]) {
    _0x5f4a88.beginPath();
    _0x5f4a88.moveTo(..._0x15f541(_0x4807ef[0], _0x4807ef[1]));
    _0x5f4a88.quadraticCurveTo(..._0x15f541(_0x1b62d6[0], _0x1b62d6[1]), ..._0x15f541(_0x59f7e9[0], _0x59f7e9[1]));
    _0x5f4a88.stroke();
  }
  _0x5f4a88.restore();
}
function ft(_0x3cf7b0, _0x29eaa9, _0x2ede27) {
  return [
    _0x3cf7b0[0] + (_0x29eaa9[0] - _0x3cf7b0[0]) * _0x2ede27,
    _0x3cf7b0[1] + (_0x29eaa9[1] - _0x3cf7b0[1]) * _0x2ede27,
  ];
}
function yo(_0x58c42b, _0x36a2c1, _0x5f6921) {
  if (_0x5f6921 <= 0.001) {
    return _0x58c42b;
  } else if (_0x5f6921 >= 0.999) {
    return _0x36a2c1;
  } else {
    return _0x58c42b.map((_0x16c269, _0x481f03) => {
      const _0x219798 = _0x36a2c1[_0x481f03];
      return {
        c1: ft(_0x16c269.c1, _0x219798.c1, _0x5f6921),
        tip: ft(_0x16c269.tip, _0x219798.tip, _0x5f6921),
        c2: ft(_0x16c269.c2, _0x219798.c2, _0x5f6921),
        end: ft(_0x16c269.end, _0x219798.end, _0x5f6921),
        wisp: _0x16c269.wisp,
      };
    });
  }
}
function Di(_0x8748a4, _0x8b157e, _0x88c72 = 0) {
  const _0x5107a9 = (_0x52e56f, _0x39deaa) => _0x8b157e(_0x52e56f, _0x39deaa);
  const _0x3930a7 = Math.max(0, Math.min(1, _0x88c72));
  const _0x235666 = _0x3930a7 * _0x3930a7 * (3 - _0x3930a7 * 2);
  _0x8748a4.save();
  if (_0x235666 > 0.01) {
    _0x8748a4.save();
    _0x8748a4.globalAlpha *= _0x235666;
    et(
      _0x8748a4,
      _0x5107a9(42, -162 - _0x3930a7 * 8),
      _0x5107a9(56, -158 - _0x3930a7 * 6),
      [
        {
          c1: _0x5107a9(30, -161 - _0x3930a7 * 6),
          tip: _0x5107a9(26, -151 - _0x3930a7 * 4),
          c2: _0x5107a9(30, -149 - _0x3930a7 * 3),
          end: _0x5107a9(34, -148 - _0x3930a7 * 2),
          wisp: "both",
        },
        {
          c1: _0x5107a9(24, -143 - _0x3930a7 * 2),
          tip: _0x5107a9(22.5, -133),
          c2: _0x5107a9(28, -134),
          end: _0x5107a9(34, -136),
          wisp: "both",
        },
      ],
      _0x5107a9(44, -162 - _0x3930a7 * 6),
      _0x5107a9(32, -133),
      [
        [0, "#dcd4ca"],
        [0.52, "#f2eee8"],
        [1, "#faf8f4"],
      ],
    );
    _0x8748a4.restore();
  }
  const _0x295250 = [
    {
      c1: _0x5107a9(10, -114),
      tip: _0x5107a9(13, -102),
      c2: _0x5107a9(19, -106),
      end: _0x5107a9(23, -110),
      wisp: "both",
    },
    {
      c1: _0x5107a9(21, -99),
      tip: _0x5107a9(28, -86),
      c2: _0x5107a9(34, -90),
      end: _0x5107a9(38, -94),
      wisp: "both",
    },
    {
      c1: _0x5107a9(40, -83),
      tip: _0x5107a9(48, -72),
      c2: _0x5107a9(54, -77),
      end: _0x5107a9(58, -81),
      wisp: "both",
    },
    {
      c1: _0x5107a9(62, -73),
      tip: _0x5107a9(69, -68),
      c2: _0x5107a9(75, -75),
      end: _0x5107a9(77, -80),
      wisp: "both",
    },
    {
      c1: _0x5107a9(84, -76),
      tip: _0x5107a9(87, -85),
      c2: _0x5107a9(85, -94),
      end: _0x5107a9(81, -99),
      wisp: "both",
    },
    {
      c1: _0x5107a9(86, -104),
      tip: _0x5107a9(85, -113),
      c2: _0x5107a9(82, -119),
      end: _0x5107a9(78, -123),
      wisp: "outer",
    },
  ];
  const _0x4ba245 = [
    {
      c1: _0x5107a9(18, -114),
      tip: _0x5107a9(20, -103),
      c2: _0x5107a9(25, -107),
      end: _0x5107a9(28, -110),
      wisp: "both",
    },
    {
      c1: _0x5107a9(25, -99),
      tip: _0x5107a9(30, -87),
      c2: _0x5107a9(36, -91),
      end: _0x5107a9(39, -94),
      wisp: "both",
    },
    {
      c1: _0x5107a9(40, -83),
      tip: _0x5107a9(48, -72),
      c2: _0x5107a9(54, -77),
      end: _0x5107a9(58, -81),
      wisp: "both",
    },
    {
      c1: _0x5107a9(62, -73),
      tip: _0x5107a9(69, -68),
      c2: _0x5107a9(75, -75),
      end: _0x5107a9(77, -80),
      wisp: "both",
    },
    {
      c1: _0x5107a9(84, -76),
      tip: _0x5107a9(87, -85),
      c2: _0x5107a9(85, -94),
      end: _0x5107a9(81, -99),
      wisp: "both",
    },
    {
      c1: _0x5107a9(86, -104),
      tip: _0x5107a9(85, -113),
      c2: _0x5107a9(82, -119),
      end: _0x5107a9(78, -123),
      wisp: "outer",
    },
  ];
  const _0x3a5fe7 = et(
    _0x8748a4,
    ft(_0x5107a9(15, -130), _0x5107a9(21, -124), _0x235666),
    _0x5107a9(54, -138),
    yo(_0x295250, _0x4ba245, _0x235666),
    _0x5107a9(40, -132),
    _0x5107a9(69, -68),
    [
      [0, "#dcd4ca"],
      [0.45, "#f4f0ea"],
      [1, "#ffffff"],
    ],
  );
  const _0x512c9d = [
    {
      c1: _0x5107a9(10, -152),
      tip: _0x5107a9(8, -141),
      c2: _0x5107a9(11.5, -140.5),
      end: _0x5107a9(13.5, -140.5),
      wisp: "both",
    },
    {
      c1: _0x5107a9(9.5, -135),
      tip: _0x5107a9(13, -124),
      c2: _0x5107a9(18, -126.5),
      end: _0x5107a9(22, -129.5),
      wisp: "both",
    },
    {
      c1: _0x5107a9(20, -120),
      tip: _0x5107a9(25, -107),
      c2: _0x5107a9(31, -111),
      end: _0x5107a9(35, -114),
      wisp: "both",
    },
    {
      c1: _0x5107a9(35, -104),
      tip: _0x5107a9(42, -92),
      c2: _0x5107a9(48, -96),
      end: _0x5107a9(51, -99),
      wisp: "both",
    },
    {
      c1: _0x5107a9(53, -90),
      tip: _0x5107a9(60, -80),
      c2: _0x5107a9(66, -85),
      end: _0x5107a9(69, -89),
      wisp: "both",
    },
    {
      c1: _0x5107a9(75, -82),
      tip: _0x5107a9(81, -79),
      c2: _0x5107a9(84, -86),
      end: _0x5107a9(83, -92),
      wisp: "both",
    },
    {
      c1: _0x5107a9(89, -90),
      tip: _0x5107a9(89, -99),
      c2: _0x5107a9(85, -107),
      end: _0x5107a9(80, -119),
      wisp: "both",
    },
  ];
  const _0x50073e = [
    {
      c1: _0x5107a9(26, -145),
      tip: _0x5107a9(25, -136),
      c2: _0x5107a9(29, -136.5),
      end: _0x5107a9(32, -137),
      wisp: "both",
    },
    {
      c1: _0x5107a9(21, -125),
      tip: _0x5107a9(22.5, -115),
      c2: _0x5107a9(27.5, -117),
      end: _0x5107a9(31, -119),
      wisp: "both",
    },
    {
      c1: _0x5107a9(23, -112),
      tip: _0x5107a9(26, -103),
      c2: _0x5107a9(32, -107),
      end: _0x5107a9(36, -111),
      wisp: "both",
    },
    {
      c1: _0x5107a9(36, -102),
      tip: _0x5107a9(42, -91),
      c2: _0x5107a9(48, -96),
      end: _0x5107a9(51, -99),
      wisp: "both",
    },
    {
      c1: _0x5107a9(53, -90),
      tip: _0x5107a9(60, -80),
      c2: _0x5107a9(66, -85),
      end: _0x5107a9(69, -89),
      wisp: "both",
    },
    {
      c1: _0x5107a9(75, -82),
      tip: _0x5107a9(81, -79),
      c2: _0x5107a9(84, -86),
      end: _0x5107a9(83, -92),
      wisp: "both",
    },
    {
      c1: _0x5107a9(89, -90),
      tip: _0x5107a9(89, -99),
      c2: _0x5107a9(85, -107),
      end: _0x5107a9(80, -119),
      wisp: "both",
    },
  ];
  const _0x30b44b = et(
    _0x8748a4,
    ft(_0x5107a9(22, -155), _0x5107a9(30, -148), _0x235666),
    _0x5107a9(58, -146),
    yo(_0x512c9d, _0x50073e, _0x235666),
    _0x5107a9(46, -142),
    _0x5107a9(74, -79),
    [
      [0, "#e3dcd4"],
      [0.42, "#f6f3ee"],
      [1, "#ffffff"],
    ],
    _0x3a5fe7,
  );
  const _0x1d8425 = [
    {
      c1: _0x5107a9(18, -151),
      tip: _0x5107a9(18, -140),
      c2: _0x5107a9(24, -142),
      end: _0x5107a9(27, -144),
      wisp: "both",
    },
    {
      c1: _0x5107a9(23, -135),
      tip: _0x5107a9(27, -124),
      c2: _0x5107a9(33, -127),
      end: _0x5107a9(36, -130),
      wisp: "both",
    },
    {
      c1: _0x5107a9(34, -121),
      tip: _0x5107a9(40, -109),
      c2: _0x5107a9(46, -113),
      end: _0x5107a9(49, -116),
      wisp: "both",
    },
    {
      c1: _0x5107a9(50, -107),
      tip: _0x5107a9(57, -97),
      c2: _0x5107a9(62, -101),
      end: _0x5107a9(65, -104),
      wisp: "both",
    },
    {
      c1: _0x5107a9(70, -96),
      tip: _0x5107a9(77, -91),
      c2: _0x5107a9(81, -97),
      end: _0x5107a9(82, -101),
      wisp: "both",
    },
    {
      c1: _0x5107a9(88, -98),
      tip: _0x5107a9(89, -105),
      c2: _0x5107a9(86, -112),
      end: _0x5107a9(81, -120),
      wisp: "both",
    },
  ];
  const _0x245a9f = [
    {
      c1: _0x5107a9(20, -150),
      tip: _0x5107a9(19.5, -139),
      c2: _0x5107a9(23.5, -140),
      end: _0x5107a9(26, -141.5),
      wisp: "both",
    },
    {
      c1: _0x5107a9(22, -133),
      tip: _0x5107a9(26, -123),
      c2: _0x5107a9(32, -126),
      end: _0x5107a9(35, -129),
      wisp: "both",
    },
    {
      c1: _0x5107a9(34, -120),
      tip: _0x5107a9(40, -109),
      c2: _0x5107a9(46, -113),
      end: _0x5107a9(49, -116),
      wisp: "both",
    },
    {
      c1: _0x5107a9(50, -107),
      tip: _0x5107a9(57, -97),
      c2: _0x5107a9(62, -101),
      end: _0x5107a9(65, -104),
      wisp: "both",
    },
    {
      c1: _0x5107a9(70, -96),
      tip: _0x5107a9(77, -91),
      c2: _0x5107a9(81, -97),
      end: _0x5107a9(82, -101),
      wisp: "both",
    },
    {
      c1: _0x5107a9(88, -98),
      tip: _0x5107a9(89, -105),
      c2: _0x5107a9(86, -112),
      end: _0x5107a9(81, -120),
      wisp: "both",
    },
  ];
  const _0x316406 = et(
    _0x8748a4,
    _0x5107a9(28, -155.5),
    _0x5107a9(61, -148),
    yo(_0x1d8425, _0x245a9f, _0x235666),
    _0x5107a9(52, -144),
    _0x5107a9(77, -91),
    [
      [0, "#e8e2da"],
      [0.38, "#faf8f5"],
      [1, "#ffffff"],
    ],
    _0x30b44b,
  );
  et(
    _0x8748a4,
    _0x5107a9(33, -154),
    _0x5107a9(64, -148),
    [
      {
        c1: _0x5107a9(27, -148),
        tip: _0x5107a9(30, -137),
        c2: _0x5107a9(36, -140),
        end: _0x5107a9(39, -142),
        wisp: "both",
      },
      {
        c1: _0x5107a9(39, -135),
        tip: _0x5107a9(43, -124),
        c2: _0x5107a9(49, -127),
        end: _0x5107a9(52, -129),
        wisp: "both",
      },
      {
        c1: _0x5107a9(54, -121),
        tip: _0x5107a9(60, -112),
        c2: _0x5107a9(65, -115),
        end: _0x5107a9(68, -118),
        wisp: "both",
      },
      {
        c1: _0x5107a9(74, -112),
        tip: _0x5107a9(81, -109),
        c2: _0x5107a9(83, -116),
        end: _0x5107a9(80, -122),
        wisp: "both",
      },
    ],
    _0x5107a9(58, -146),
    _0x5107a9(75, -109),
    [
      [0, xe ? "rgba(246, 249, 253, 0.90)" : "rgba(222, 214, 204, 0.88)"],
      [0.45, xe ? "rgba(255, 255, 255, 0.98)" : "rgba(250, 248, 244, 0.97)"],
      [1, "rgba(255, 255, 255, 1.00)"],
    ],
    _0x316406,
  );
  _0x8748a4.restore();
}
function Wi(_0x2a56ab, _0x37d386, _0x453919, _0x497077, _0x5d508c = false) {
  xe = _0x5d508c;
  const _0x175a1b = Math.max(0, Math.min(1, _0x37d386));
  if (_0x175a1b <= 0.01) {
    Ba(_0x2a56ab, _0x453919);
    return;
  }
  const _0x499fd3 = _0x175a1b * _0x175a1b * (3 - _0x175a1b * 2);
  const _0x4cbec3 = _0x497077?.hx ?? 67;
  const _0x1d8049 = _0x497077?.hy ?? -146;
  const _0x43266a = _0x497077?.tension ?? 0;
  const _0x44b072 = _0x4cbec3 - 67;
  const _0x2ca3f6 = _0x1d8049 - -146;
  const _0x431df2 = _0x175a1b < 0.34 ? Math.max(0, 1 - _0x175a1b / 0.34) : 0;
  const _0x15f955 = Math.min(1, Math.max(0, (_0x175a1b - 0.12) / 0.24));
  const _0x4d37e3 = _0x453919(0, -169)[1];
  const _0x4b49cb = _0x497077 ? _0x1d8049 + 26 : _0x4d37e3;
  const _0x301cc8 = Math.min(0, _0x4b49cb - _0x4d37e3);
  const _0x2735d3 = (_0x27c994, _0x6a462f) => {
    const _0x38b50d = _0x453919(_0x27c994, _0x6a462f);
    return [_0x38b50d[0] + (_0x497077 ? _0x4cbec3 * 0.42 : 0), _0x38b50d[1] + _0x301cc8];
  };
  const _0x24a27f = Math.sin(_0x499fd3 * Math.PI);
  const _0x28f17a = (_0x435bf6, _0x5856a8) => {
    const _0x325cd6 = Math.max(0, Math.min(1, (_0x435bf6 - 4) / 80));
    const _0x7e9713 = 0.25 + _0x325cd6 * 0.5;
    const _0x315e58 = ((1 - _0x325cd6) * -6 + _0x325cd6 * 12) * _0x24a27f;
    const _0x265c32 = (_0x325cd6 * 6 - (1 - _0x325cd6) * 3) * _0x24a27f;
    return [
      _0x435bf6 + _0x44b072 * (0.46 + _0x325cd6 * 0.54) + _0x315e58,
      _0x5856a8 + _0x2ca3f6 * _0x7e9713 + _0x265c32,
    ];
  };
  if (_0x431df2 > 0.01) {
    _0x2a56ab.save();
    _0x2a56ab.globalAlpha *= _0x431df2;
    Ba(_0x2a56ab, _0x2735d3);
    _0x2a56ab.restore();
  }
  if (_0x15f955 > 0.01) {
    _0x2a56ab.save();
    _0x2a56ab.globalAlpha *= _0x15f955;
    Di(_0x2a56ab, _0x28f17a, _0x43266a);
    _0x2a56ab.restore();
  }
}
function Qo(_0x1bfd78, _0x5405cb, _0x3dee43, _0x250032) {
  const _0x236983 = A(_0x5405cb.outer, _0x5405cb.inner, 0.5);
  const _0x1066c2 = _0x5405cb.inner[0] - _0x5405cb.outer[0];
  const _0x3a1997 = _0x5405cb.inner[1] - _0x5405cb.outer[1];
  const _0xf1438f = Math.hypot(_0x1066c2, _0x3a1997) || 1;
  let _0x61cd90 = -_0x3a1997 / _0xf1438f;
  let _0x31afb8 = _0x1066c2 / _0xf1438f;
  let _0x722e05 = (_0x236983[0] - _0x5405cb.tip[0]) * _0x61cd90 + (_0x236983[1] - _0x5405cb.tip[1]) * _0x31afb8;
  if (_0x722e05 < 0) {
    _0x61cd90 = -_0x61cd90;
    _0x31afb8 = -_0x31afb8;
    _0x722e05 = -_0x722e05;
  }
  const _0x1293cb = _0x722e05 * (_0x3dee43 > 0 ? 0.65 : 1);
  const _0x1a90fe = _0x5405cb.tip[0] - _0x61cd90 * _0x1293cb;
  const _0x2ca115 = _0x5405cb.tip[1] - _0x31afb8 * _0x1293cb;
  const _0x2d7684 = Math.hypot(_0x5405cb.outer[0] - _0x1a90fe, _0x5405cb.outer[1] - _0x2ca115);
  const _0x1376fc = _0x1bfd78.createRadialGradient(
    _0x1a90fe,
    _0x2ca115,
    _0x1293cb * 0.75,
    _0x1a90fe,
    _0x2ca115,
    _0x2d7684 * 1.12,
  );
  _0x1376fc.addColorStop(0, _0x250032 ? "#44372c" : Ri);
  _0x1376fc.addColorStop(0.45, _0x250032 ? "#57483a" : "#6b5a49");
  _0x1376fc.addColorStop(0.75, _0x250032 ? "#756452" : Rt);
  _0x1376fc.addColorStop(0.95, "rgba(181, 163, 144, 0.45)");
  _0x1376fc.addColorStop(1, "rgba(250, 248, 244, 0)");
  _0x1bfd78.fillStyle = _0x1376fc;
  const _0x239465 = new Path2D();
  _0x239465.moveTo(..._0x5405cb.outer);
  _0x239465.bezierCurveTo(..._0x5405cb.outerBase, ..._0x5405cb.outerTip, ..._0x5405cb.tip);
  _0x239465.bezierCurveTo(..._0x5405cb.innerTip, ..._0x5405cb.innerBase, ..._0x5405cb.inner);
  _0x239465.quadraticCurveTo(_0x236983[0] + _0x61cd90 * 12, _0x236983[1] + _0x31afb8 * 12, ..._0x5405cb.outer);
  _0x239465.closePath();
  _0x1bfd78.fill(_0x239465);
}
function Ii(_0x10a96b, _0x15209b, _0xb585e, _0x2b2372) {
  if (_0x15209b < 1) {
    _0x10a96b.save();
    _0x10a96b.globalAlpha *= 1 - _0x15209b;
    for (const _0x1b46b6 of [-1, 1]) {
      const [_0x39b94e, _0x4aaa83] = _0xb585e(_0x1b46b6 * 32, -3, 14);
      _0x10a96b.save();
      _0x10a96b.translate(_0x39b94e, _0x4aaa83);
      _0x10a96b.rotate(_0x1b46b6 * 0.22);
      const _0xd58495 = _0x10a96b.createRadialGradient(_0x1b46b6 * 4, -2, 6, 0, 2, 40);
      _0xd58495.addColorStop(0, Rt);
      _0xd58495.addColorStop(0.5, "rgba(146, 128, 108, 0.84)");
      _0xd58495.addColorStop(0.78, "rgba(194, 179, 163, 0.40)");
      _0xd58495.addColorStop(1, "rgba(250, 248, 244, 0)");
      _0x10a96b.fillStyle = _0xd58495;
      _0x10a96b.beginPath();
      _0x10a96b.ellipse(0, 0, 36, 33, 0, 0, Math.PI * 2);
      _0x10a96b.fill();
      _0x10a96b.restore();
    }
    const _0x42a5f2 = new Path2D();
    _0x42a5f2.moveTo(..._0xb585e(0, -30, 20));
    _0x42a5f2.bezierCurveTo(..._0xb585e(-5, -15, 22), ..._0xb585e(-11, 0, 24), ..._0xb585e(-22, 17, 22));
    _0x42a5f2.bezierCurveTo(..._0xb585e(-34, 30, 14), ..._0xb585e(-48, 34, 6), ..._0xb585e(-72, 32, 0));
    _0x42a5f2.lineTo(..._0xb585e(-72, 72, 0));
    _0x42a5f2.lineTo(..._0xb585e(72, 72, 0));
    _0x42a5f2.lineTo(..._0xb585e(72, 32, 0));
    _0x42a5f2.bezierCurveTo(..._0xb585e(48, 34, 6), ..._0xb585e(34, 30, 14), ..._0xb585e(22, 17, 22));
    _0x42a5f2.bezierCurveTo(..._0xb585e(11, 0, 24), ..._0xb585e(5, -15, 22), ..._0xb585e(0, -30, 20));
    _0x42a5f2.closePath();
    _0x10a96b.fillStyle = Eo;
    _0x10a96b.fill(_0x42a5f2);
    _0x10a96b.restore();
  }
  if (_0x15209b > 0) {
    _0x10a96b.save();
    _0x10a96b.globalAlpha *= _0x15209b;
    const _0x2d6056 = _0x10a96b.createRadialGradient(-6, -13, 8, -6, -10, 52);
    _0x2d6056.addColorStop(0, Rt);
    _0x2d6056.addColorStop(0.56, "rgba(142, 124, 104, 0.82)");
    _0x2d6056.addColorStop(0.84, "rgba(198, 184, 168, 0.28)");
    _0x2d6056.addColorStop(1, "rgba(250, 248, 244, 0)");
    _0x10a96b.fillStyle = _0x2d6056;
    _0x10a96b.beginPath();
    _0x10a96b.ellipse(-6, -11, 51, 40, -0.14, 0, Math.PI * 2);
    _0x10a96b.fill();
    _0x10a96b.restore();
  }
  Qo(_0x10a96b, _0x2b2372[0], _0x15209b, false);
  if (_0x15209b <= 0.02) {
    Qo(_0x10a96b, _0x2b2372[1], 0, false);
  }
}
function zi(_0x131556, _0x39be87, _0x410145) {
  for (const _0x77caae of _0x410145) {
    if (_0x39be87 > 0.35 && _0x77caae.side > 0) {
      continue;
    }
    const _0x25cf0a = _0x77caae.side;
    const _0x8806ca = A(_0x77caae.outer, _0x77caae.inner, 0.5);
    const _0x5a48f8 = A(_0x8806ca, _0x77caae.tip, 0.12);
    const _0x1c7710 = (_0x504581) => A(_0x504581, _0x5a48f8, 0.25);
    const _0x1648ad = _0x1c7710(_0x77caae.inner);
    const _0x842a1 = _0x1c7710(_0x77caae.tip);
    const _0x1172f4 = A(_0x1648ad, _0x842a1, 0.3);
    const _0x4f4d9c = A(_0x1648ad, _0x5a48f8, 0.52);
    const _0xb6668f = A(_0x1172f4, _0x4f4d9c, 0.5);
    const _0x406823 = 1 - _0x39be87 * 0.45;
    const _0x56f23e = [
      {
        tRoot: 0,
        tip: [_0x77caae.outer[0] + _0x25cf0a * 4.2 * _0x406823, _0x77caae.outer[1] - 20.5],
        archY: -4.2,
      },
      {
        tRoot: 0.24,
        tip: [_0x77caae.outer[0] + _0x25cf0a * 3 * _0x406823, _0x77caae.outer[1] - 15.8],
        archY: -3.6,
      },
      {
        tRoot: 0.48,
        tip: [_0x77caae.outer[0] + _0x25cf0a * 1.4 * _0x406823, _0x77caae.outer[1] - 11.2],
        archY: -3,
      },
      {
        tRoot: 0.72,
        tip: [_0x77caae.outer[0] - _0x25cf0a * 0.4 * _0x406823, _0x77caae.outer[1] - 7],
        archY: -2.4,
      },
      {
        tRoot: 0.94,
        tip: [_0x77caae.outer[0] - _0x25cf0a * 2.2 * _0x406823, _0x77caae.outer[1] - 3.2],
        archY: -1.8,
      },
    ];
    const _0x59397d = new Path2D();
    _0x59397d.moveTo(_0x1172f4[0], _0x1172f4[1]);
    for (let _0xeceb56 = 0; _0xeceb56 < _0x56f23e.length; _0xeceb56++) {
      const _0x48f59d = _0x56f23e[_0xeceb56];
      const _0x535e54 = A(_0x1172f4, _0x4f4d9c, _0x48f59d.tRoot);
      const _0x1536e2 = [A(_0x535e54, _0x48f59d.tip, 0.52)[0], A(_0x535e54, _0x48f59d.tip, 0.52)[1] + _0x48f59d.archY];
      _0x59397d.quadraticCurveTo(_0x1536e2[0], _0x1536e2[1], _0x48f59d.tip[0], _0x48f59d.tip[1]);
      if (_0xeceb56 < _0x56f23e.length - 1) {
        const _0x2c9262 = _0x56f23e[_0xeceb56 + 1];
        const _0x318e77 = A(_0x1172f4, _0x4f4d9c, (_0x48f59d.tRoot + _0x2c9262.tRoot) * 0.5);
        const _0x216fa4 = A(_0x318e77, A(_0x48f59d.tip, _0x2c9262.tip, 0.5), 0.36);
        const _0x2ee3c5 = [
          A(_0x216fa4, _0x48f59d.tip, 0.5)[0],
          A(_0x216fa4, _0x48f59d.tip, 0.5)[1] + _0x48f59d.archY * 0.55,
        ];
        _0x59397d.quadraticCurveTo(_0x2ee3c5[0], _0x2ee3c5[1], _0x216fa4[0], _0x216fa4[1]);
      } else {
        const _0x13b073 = [
          A(_0x4f4d9c, _0x48f59d.tip, 0.5)[0],
          A(_0x4f4d9c, _0x48f59d.tip, 0.5)[1] + _0x48f59d.archY * 0.4,
        ];
        _0x59397d.quadraticCurveTo(_0x13b073[0], _0x13b073[1], _0x4f4d9c[0], _0x4f4d9c[1]);
      }
    }
    _0x59397d.quadraticCurveTo(_0xb6668f[0] - _0x25cf0a * 1.5, _0xb6668f[1], _0x1172f4[0], _0x1172f4[1]);
    _0x59397d.closePath();
    _0x131556.save();
    if (_0x39be87 > 0 && _0x77caae.side > 0) {
      _0x131556.globalAlpha *= Math.max(0, 1 - _0x39be87 / 0.35);
    }
    const _0x296b89 = _0x131556.createLinearGradient(
      _0xb6668f[0],
      _0xb6668f[1],
      _0x56f23e[0].tip[0],
      _0x56f23e[0].tip[1],
    );
    _0x296b89.addColorStop(0, "rgba(253, 252, 249, 0.06)");
    _0x296b89.addColorStop(0.32, "rgba(253, 252, 249, 0.58)");
    _0x296b89.addColorStop(1, "rgba(253, 252, 249, 0.46)");
    _0x131556.fillStyle = _0x296b89;
    _0x131556.fill(_0x59397d);
    _0x131556.restore();
  }
}
function Aa(_0x21ca5f, _0x42f967, _0x5e7e9e, _0x21cfd4, _0x47f8ea, _0x53e979) {
  const _0x437d80 = _0x42f967(_0x5e7e9e, 4, -34.5);
  const _0x1e5970 = Math.max(0, 1 - _0x53e979 * 1.1);
  if (_0x1e5970 <= 0.04) {
    _0x21ca5f.quadraticCurveTo(..._0x437d80, ..._0x47f8ea);
    return;
  }
  const _0x3876cb = A(_0x21cfd4, _0x47f8ea, 0.35);
  const _0x957fd9 = A(_0x21cfd4, _0x47f8ea, 0.67);
  ye(
    _0x21ca5f,
    [_0x21cfd4[0] + (_0x3876cb[0] - _0x21cfd4[0]) * 0.48, _0x437d80[1] + _0x1e5970 * 0.6],
    [_0x3876cb[0] + _0x1e5970 * 3, _0x437d80[1] - _0x1e5970 * 1.5],
    [_0x3876cb[0] + _0x1e5970 * 1.4, _0x437d80[1] + _0x1e5970 * 0.4],
    [_0x3876cb[0] + _0x1e5970 * 0.6, _0x437d80[1] + _0x1e5970 * 1],
  );
  ye(
    _0x21ca5f,
    [A(_0x3876cb, _0x957fd9, 0.52)[0], _0x437d80[1] - _0x1e5970 * 1.6],
    [_0x957fd9[0] + _0x1e5970 * 3.6, _0x437d80[1] - _0x1e5970 * 1.1],
    [_0x957fd9[0] + _0x1e5970 * 2, _0x437d80[1] + _0x1e5970 * 0.6],
    [_0x957fd9[0] + _0x1e5970 * 1, _0x437d80[1] + _0x1e5970 * 1.2],
  );
  _0x21ca5f.quadraticCurveTo(A(_0x957fd9, _0x47f8ea, 0.55)[0], _0x437d80[1] + _0x1e5970 * 1.3, ..._0x47f8ea);
}
function Na(_0x10391e, _0x43d104, _0x18f775, _0x321703) {
  ye(
    _0x10391e,
    _0x43d104(_0x18f775(-56, 39, 1), -38, 43),
    _0x43d104(_0x18f775(-62, 33, 0), -42.5, 36),
    _0x43d104(_0x18f775(-59, 30, 0), -40, 33),
    _0x43d104(_0x18f775(-58, 26, 0), -39.5, 29),
  );
  ye(
    _0x10391e,
    _0x43d104(_0x18f775(-64, 21, 0), -44, 24),
    _0x43d104(_0x18f775(-64.5, 14, 0), -44.5, 17),
    _0x43d104(_0x18f775(-59.5, 12, 0), -41, 14),
    _0x43d104(_0x18f775(-58, 9, 0), -40, 11),
  );
  _0x10391e.quadraticCurveTo(..._0x43d104(_0x18f775(-56, 0, 0), -39, 1), ..._0x321703);
}
function Gi(_0x1e01ba, _0x2a23db, _0x341668, _0x172278, _0x51cc76, _0x2b022c, _0x57c5dc, _0x5c7ca0, _0x4a453b) {
  if (_0x2a23db >= 0.72) {
    _0x1e01ba.bezierCurveTo(..._0x172278, ..._0x51cc76, ..._0x2b022c);
    _0x1e01ba.bezierCurveTo(..._0x57c5dc, ..._0x5c7ca0, ..._0x4a453b);
    return;
  }
  const _0x53e143 = 1 - _0x2a23db / 0.72;
  const _0x461f67 = (_0x9157db, _0x19dc8d) => [
    _0x19dc8d[0] + (_0x9157db[0] - _0x19dc8d[0]) * _0x53e143,
    _0x19dc8d[1] + (_0x9157db[1] - _0x19dc8d[1]) * _0x53e143,
  ];
  _0x1e01ba.quadraticCurveTo(
    ..._0x461f67(_0x341668(56, 0, 0), _0x172278),
    ..._0x461f67(_0x341668(58, 9, 0), _0x2b022c),
  );
  ye(
    _0x1e01ba,
    _0x461f67(_0x341668(59.5, 12, 0), _0x57c5dc),
    _0x461f67(_0x341668(64.5, 14, 0), A(_0x57c5dc, _0x5c7ca0, 0.35)),
    _0x461f67(_0x341668(64, 21, 0), A(_0x57c5dc, _0x5c7ca0, 0.7)),
    _0x461f67(_0x341668(58, 26, 0), _0x5c7ca0),
  );
  ye(
    _0x1e01ba,
    _0x461f67(_0x341668(59, 30, 0), A(_0x5c7ca0, _0x4a453b, 0.32)),
    _0x461f67(_0x341668(62, 33, 0), A(_0x5c7ca0, _0x4a453b, 0.58)),
    _0x461f67(_0x341668(56, 39, 1), A(_0x5c7ca0, _0x4a453b, 0.84)),
    _0x4a453b,
  );
}
const _0x1c74a9 = {
  fill: St,
  stroke: "#8c603d",
};
const _0x1587b9 = {
  fur: Po,
  edge: "#8c603d",
  iris: "#b7be73",
  whisker: "#fff5df",
  innerEar: "#e9ac83",
  muzzle: _0x1c74a9,
  tabby: true,
};
const _0x47d6c8 = {
  fill: Ne,
  stroke: "#88848c",
};
const _0x6cceb1 = {
  fur: "#19171b",
  edge: "#333036",
  iris: "#a8c973",
  whisker: "#c4c0ba",
  innerEar: "#383640",
  nose: "#eb98a2",
  muzzle: _0x47d6c8,
  tuxedo: true,
};
const _0x175cbb = {
  fur: pt,
  edge: la,
  iris: rs,
  whisker: is,
  innerEar: "#deb3a2",
  nose: cn,
  muzzle: {},
  bengal: true,
};
_0x175cbb.muzzle.fill = pt;
_0x175cbb.muzzle.stroke = la;
const _0x5c8b13 = {
  fur: gt,
  edge: ga,
  iris: us,
  whisker: Rn,
  innerEar: "#b49896",
  nose: An,
  muzzle: {},
  lihua: true,
};
_0x5c8b13.muzzle.fill = gt;
_0x5c8b13.muzzle.stroke = ga;
const _0x2f1ba3 = {
  fur: Eo,
  edge: Ko,
  iris: "#4fa6f2",
  whisker: "#94897e",
  innerEar: "#ebd0cc",
  nose: "#eba2aa",
  muzzle: {},
  ragdoll: true,
  light: true,
};
_0x2f1ba3.muzzle.fill = Eo;
_0x2f1ba3.muzzle.stroke = "#9e9185";
const _0x449444 = {
  fur: xa,
  edge: li,
  iris: di,
  whisker: "#8f867e",
  innerEar: hi,
  nose: ui,
  muzzle: {},
  calico: true,
  light: true,
};
_0x449444.muzzle.fill = xa;
_0x449444.muzzle.stroke = "#9f968d";
const _0x55d02c = {
  fur: Ht,
  edge: La,
  iris: yi,
  whisker: Si,
  innerEar: mi,
  nose: vi,
  muzzle: {},
  bluewhite: true,
  light: true,
};
_0x55d02c.muzzle.fill = Ht;
_0x55d02c.muzzle.stroke = La;
const _0x4772b3 = {
  fur: Qt,
  edge: ca,
  iris: ls,
  whisker: "#92603fa6",
  innerEar: "#deb3a2",
  nose: Cn,
  muzzle: {},
  golden: true,
};
_0x4772b3.muzzle.fill = kn;
_0x4772b3.muzzle.stroke = ca;
const _0x3f6c92 = {
  fur: hs,
  edge: Sa,
  iris: fs,
  whisker: "#555c69c9",
  innerEar: "#deb3a2",
  nose: qn,
  muzzle: {},
  silver: true,
};
_0x3f6c92.muzzle.fill = Kn;
_0x3f6c92.muzzle.stroke = Sa;
const _0x497b47 = {
  fur: Ot,
  edge: $o,
  iris: bs,
  whisker: "#555c69c9",
  innerEar: "#e3b8bc",
  nose: jn,
  muzzle: {},
  amshort: true,
};
_0x497b47.muzzle.fill = ps;
_0x497b47.muzzle.stroke = $o;
const _0x517433 = {
  black: {
    fur: "#19171b",
    edge: "#333036",
    iris: "#e5f672",
    whisker: "#b4aead",
    muzzle: {
      fill: "#25222a",
      stroke: "#68636f",
    },
  },
  huangzongzi: _0x1587b9,
  siamese: {
    fur: "#eee2cf",
    edge: "#6c594a",
    iris: "#69d1ff",
    whisker: "#675044",
    innerEar: "#6a5143",
    muzzle: {
      fill: "#523d30",
      stroke: "#8c7260",
    },
    point: "#3d2c22",
  },
  wangcai: {
    fur: "#faf8f4",
    edge: "#9e9890",
    iris: "#78c8ff",
    irisRight: "#f0b84a",
    whisker: "#9e9890",
    innerEar: "#f2c5c8",
    nose: "#e89aa2",
    muzzle: {
      fill: "#ffffff",
      stroke: "#9e9890",
    },
    light: true,
  },
  tuxedo: _0x6cceb1,
  bengal: _0x175cbb,
  lihua: _0x5c8b13,
  ragdoll: _0x2f1ba3,
  calico: _0x449444,
  blue: {
    fur: "#545e6e",
    edge: "#323945",
    iris: "#ea952c",
    whisker: "#c5cdd8",
    innerEar: "#787784",
    nose: "#363d49",
    muzzle: {
      fill: "#626d7e",
      stroke: "#323945",
    },
    farFur: ["#444d5b", "#3b4350"],
    light: true,
  },
  bluewhite: _0x55d02c,
  golden: _0x4772b3,
  silver: _0x3f6c92,
  amshort: _0x497b47,
  lioncat: {
    fur: "#ffffff",
    edge: "#9aa3b0",
    iris: "#86c9f5",
    irisRight: "#e5c878",
    whisker: "#919aa6",
    innerEar: "#f5c4cc",
    nose: "#f2a6b2",
    muzzle: {
      fill: "#ffffff",
      stroke: "#b2bac6",
    },
    ragdoll: true,
    lioncat: true,
    light: true,
  },
};
const $s = _0x517433;
const Ki = {
  black: "#f6bf58",
  huangzongzi: "#f7c574",
  siamese: "#78aaff",
  wangcai: "#78aaff",
  tuxedo: "#f0b84a",
  ragdoll: "#58a8ff",
  bengal: "#efb65b",
  lihua: "#efb65b",
  calico: "#f0b84a",
  blue: "#ea952c",
  bluewhite: "#e59a2e",
  golden: "#efb65b",
  silver: "#efb65b",
  amshort: "#efb65b",
  lioncat: "#78b8ff",
};
function Qr(_0x167370, _0x514538 = false) {
  const _0x49c168 = $s[_0x167370];
  const _0x591730 = {
    ..._0x49c168,
    iris: Ki[_0x167370],
    ...(_0x49c168.irisRight
      ? {
          irisRight: "#efb65b",
        }
      : {}),
  };
  if (_0x514538) {
    return _0x591730;
  } else {
    return _0x49c168;
  }
}
function ze(_0x217bc9, _0x350030, _0x4c89de, _0x255b5a, _0x39b517, _0x48fc0c, _0x3ddf55 = 0) {
  _0x217bc9.beginPath();
  _0x217bc9.ellipse(_0x350030, _0x4c89de, _0x255b5a, _0x39b517, _0x3ddf55, 0, Math.PI * 2);
  _0x217bc9.fillStyle = _0x48fc0c;
  _0x217bc9.fill();
}
function Oi(_0x485d67, _0x545d51, _0x421b45) {
  if (_0x421b45.ragdoll) {
    Ni(_0x485d67, _0x545d51, !!_0x421b45.lioncat);
    return;
  }
  const _0x16e411 = _0x545d51.tail * 0.28;
  const _0x26aa02 = _0x545d51.tailTip * 0.38;
  _0x485d67.save();
  _0x485d67.lineCap = "round";
  _0x485d67.lineJoin = "round";
  _0x485d67.beginPath();
  _0x485d67.moveTo(282, 288);
  _0x485d67.bezierCurveTo(304, 289, 314, 297, 325, 279 + _0x16e411);
  _0x485d67.bezierCurveTo(335, 262 + _0x16e411, 343, 252 + _0x26aa02, 363, 252 + _0x26aa02);
  _0x485d67.strokeStyle = _0x421b45.bluewhite ? gi : _0x421b45.edge;
  _0x485d67.lineWidth = 18.5;
  _0x485d67.stroke();
  _0x485d67.strokeStyle = _0x421b45.bluewhite ? yt : (_0x421b45.point ?? _0x421b45.fur);
  _0x485d67.lineWidth = 17;
  _0x485d67.stroke();
  if (_0x421b45.bengal || _0x421b45.lihua || _0x421b45.amshort) {
    Ea(
      _0x485d67,
      [325, 279 + _0x16e411],
      [335, 262 + _0x16e411],
      [343, 252 + _0x26aa02],
      [363, 252 + _0x26aa02],
      17,
      _0x421b45.amshort ? ri : _0x421b45.lihua ? Gn : Sn,
    );
  }
  if (_0x421b45.golden) {
    Pn(_0x485d67, [325, 279 + _0x16e411], [335, 262 + _0x16e411], [343, 252 + _0x26aa02], [363, 252 + _0x26aa02], 17);
  }
  if (_0x421b45.silver) {
    Vn(_0x485d67, [325, 279 + _0x16e411], [335, 262 + _0x16e411], [343, 252 + _0x26aa02], [363, 252 + _0x26aa02], 17);
  }
  if (_0x421b45.tabby) {
    Ea(_0x485d67, [325, 279 + _0x16e411], [335, 262 + _0x16e411], [343, 252 + _0x26aa02], [363, 252 + _0x26aa02], 17);
  }
  if (_0x421b45.tuxedo) {
    Pi(_0x485d67, [325, 279 + _0x16e411], [335, 262 + _0x16e411], [343, 252 + _0x26aa02], [363, 252 + _0x26aa02], 17);
  }
  if (_0x421b45.calico) {
    bi(_0x485d67, [325, 279 + _0x16e411], [335, 262 + _0x16e411], [343, 252 + _0x26aa02], [363, 252 + _0x26aa02], 17);
  }
  _0x485d67.restore();
}
function _a(_0x341431, _0x5241ac, _0x444d43, _0x12b906, _0x4e3b01, _0x41f53f, _0xfd1264) {
  const _0x177a1e = [
    ...Oo(_0x341431, _0x5241ac, _0x444d43, _0x12b906),
    q(_0x12b906, _0x4e3b01, 0.6666666666666666),
    q(_0x41f53f, _0x4e3b01, 0.6666666666666666),
    _0x41f53f,
  ];
  const _0x261b0b = {
    start: _0x341431,
    toe: _0x12b906,
    end: _0x41f53f,
    curves: _0x177a1e,
    marking: _0xfd1264,
  };
  return _0x261b0b;
}
const Vt = {
  left: _a([175, 314], [169, 325], [178, 333], [188, 330], [195, 329], [194, 322], [183, 325]),
  right: _a([265, 322], [264, 332], [276, 334], [283, 327], [288, 323], [284, 315], [277, 325]),
};
function Da(_0x480bae, _0x4d049f, _0x5eaadd) {
  for (let _0x2bd90d = 0; _0x2bd90d < _0x4d049f.length; _0x2bd90d += 3) {
    _0x480bae.bezierCurveTo(
      ..._0x5eaadd(..._0x4d049f[_0x2bd90d]),
      ..._0x5eaadd(..._0x4d049f[_0x2bd90d + 1]),
      ..._0x5eaadd(..._0x4d049f[_0x2bd90d + 2]),
    );
  }
}
function Wa(_0x1241e4, _0x5f439b, _0x118884, _0x4609bc) {
  if (_0x5f439b.bengal || _0x5f439b.lihua || _0x5f439b.amshort || _0x5f439b.golden || _0x5f439b.silver) {
    ze(
      _0x1241e4,
      _0x118884,
      _0x4609bc + 2,
      15,
      10,
      _0x5f439b.amshort ? Ut : _0x5f439b.lihua ? zo : _0x5f439b.golden ? Io : _0x5f439b.silver ? Go : Wo,
    );
    return;
  }
  if (_0x5f439b.tabby) {
    ze(_0x1241e4, _0x118884, _0x4609bc, 14, 14, St);
    return;
  }
  if (_0x5f439b.tuxedo) {
    ze(_0x1241e4, _0x118884, _0x4609bc - 2, 16, 17, Ne);
    return;
  }
  if (!_0x5f439b.point) {
    return;
  }
  const _0x237b36 = _0x1241e4.createLinearGradient(0, _0x4609bc - 12, 0, _0x4609bc + 2);
  _0x237b36.addColorStop(0, _0x5f439b.fur);
  _0x237b36.addColorStop(0.6, "#765e4c");
  _0x237b36.addColorStop(1, _0x5f439b.point);
  ze(_0x1241e4, _0x118884, _0x4609bc, 12, 10, _0x237b36);
}
function qi(_0x17b322) {
  return [
    _0x17b322(...Vt.left.end),
    _0x17b322(209, 326, true),
    _0x17b322(249, 326, true),
    _0x17b322(...Vt.right.start),
  ];
}
function Ls(_0x3ec734, _0x3766b4, _0x593e7c, _0x1e45d1 = false) {
  const _0x3a9b50 = (_0x2e78b7, _0x5680cd) => {
    const _0x3ca0c5 = vt(_0x5680cd);
    return _0x593e7c(
      _0x2e78b7 + _0x3ca0c5 * _0x3766b4.trunk.x,
      _0x5680cd + _0x3ca0c5 * (_0x3766b4.trunk.y + _0x3766b4.breath),
    );
  };
  const _0x5c058a = Jt(_0x3766b4);
  const _0x5a7f66 = _0x593e7c(190 + _0x5c058a.x, 148 + _0x5c058a.y + _0x3766b4.breath);
  const _0xcc07ac = _0x593e7c(271 + _0x5c058a.x, 148 + _0x5c058a.y + _0x3766b4.breath);
  const _0x1dc45b = Vt;
  const _0x187449 = _0x593e7c(..._0x1dc45b.left.start);
  const [, _0x3efddc, _0x5110f9, _0x428f95] = qi(_0x593e7c);
  _0x3ec734.beginPath();
  _0x3ec734.moveTo(..._0x5a7f66);
  if (_0x1e45d1) {
    Ra(_0x3ec734, "left", _0x5a7f66, _0x3a9b50, _0x187449);
  } else {
    _0x3ec734.bezierCurveTo(..._0x3a9b50(185, 183), ..._0x3a9b50(169, 216), ..._0x3a9b50(163, 254));
    _0x3ec734.bezierCurveTo(..._0x3a9b50(158, 277), ..._0x3a9b50(161, 302), ..._0x187449);
  }
  Da(_0x3ec734, _0x1dc45b.left.curves, _0x593e7c);
  _0x3ec734.bezierCurveTo(..._0x3efddc, ..._0x5110f9, ..._0x428f95);
  Da(_0x3ec734, _0x1dc45b.right.curves, _0x593e7c);
  if (_0x1e45d1) {
    Ra(_0x3ec734, "right", _0xcc07ac, _0x3a9b50, _0x593e7c(..._0x1dc45b.right.end));
  } else {
    _0x3ec734.bezierCurveTo(..._0x3a9b50(304, 295), ..._0x3a9b50(304, 260), ..._0x3a9b50(294, 229));
    _0x3ec734.bezierCurveTo(..._0x3a9b50(288, 209), ..._0x3a9b50(277, 176), ..._0xcc07ac);
  }
  _0x3ec734.closePath();
  return _0x3a9b50;
}
let Ro = null;
let rt = null;
function Fi(_0x333ab3, _0x1744a0, _0x5ef5e9, _0x26cd06 = 0) {
  const _0x500c14 = {
    b: _0x333ab3,
    r: _0x1744a0,
    t: _0x5ef5e9,
    side: _0x26cd06,
  };
  Ro = _0x500c14;
}
function Zi(_0x140b07, _0x396fe1, _0x501bcf, _0x38770a, _0x52548e) {
  if ((!_0x52548e.golden && !_0x52548e.silver && !_0x52548e.amshort) || !Ro || typeof document === "undefined") {
    return;
  }
  if (!rt) {
    rt = document.createElement("canvas");
    rt.width = 240;
    rt.height = 240;
  }
  const _0x52850b = rt.getContext("2d");
  if (!_0x52850b) {
    return;
  }
  const _0x16d4a0 = Ro;
  const _0x58ce78 = Math.floor(_0x501bcf.x - 120);
  const _0x4c050f = Math.floor(_0x501bcf.y - 120);
  const _0x59be70 = (_0x55f2be, _0xe3f7f8) => [
    _0x16d4a0.b[0] +
      ((_0x16d4a0.r[0] - _0x16d4a0.b[0]) * _0x55f2be) / 60 +
      ((_0x16d4a0.b[0] - _0x16d4a0.t[0]) * _0xe3f7f8) / 150,
    _0x16d4a0.b[1] +
      ((_0x16d4a0.r[1] - _0x16d4a0.b[1]) * _0x55f2be) / 60 +
      ((_0x16d4a0.b[1] - _0x16d4a0.t[1]) * _0xe3f7f8) / 150,
  ];
  _0x52850b.setTransform(1, 0, 0, 1, 0, 0);
  _0x52850b.globalCompositeOperation = "source-over";
  _0x52850b.globalAlpha = 1;
  _0x52850b.clearRect(0, 0, 240, 240);
  _0x52850b.save();
  _0x52850b.translate(-_0x58ce78, -_0x4c050f);
  if (_0x52548e.golden) {
    ds(_0x52850b, _0x16d4a0.side, _0x59be70);
    Ln(_0x52850b, _0x16d4a0.side, _0x59be70);
  } else if (_0x52548e.amshort) {
    ti(_0x52850b, _0x16d4a0.side, _0x59be70);
  } else {
    cs(_0x52850b, _0x16d4a0.side, _0x59be70);
    Yn(_0x52850b, _0x16d4a0.side, _0x59be70);
  }
  _0x52850b.globalCompositeOperation = "destination-in";
  const _0x218456 = _0x52850b.createLinearGradient(_0x501bcf.x, _0x501bcf.y, _0x38770a.x, _0x38770a.y);
  _0x218456.addColorStop(0, "rgba(0,0,0,1)");
  _0x218456.addColorStop(0.16, "rgba(0,0,0,0.90)");
  _0x218456.addColorStop(0.3, "rgba(0,0,0,0.42)");
  _0x218456.addColorStop(0.44, "rgba(0,0,0,0)");
  _0x52850b.fillStyle = _0x218456;
  _0x52850b.fillRect(_0x58ce78, _0x4c050f, 240, 240);
  _0x52850b.restore();
  _0x140b07.save();
  _0x140b07.clip(_0x396fe1);
  _0x140b07.drawImage(rt, _0x58ce78, _0x4c050f);
  _0x140b07.restore();
}
function Ui(_0x15371d, _0x2ac8d9, _0x3d554e, _0x58896d = (_0x43a7b1, _0x505336) => [_0x43a7b1, _0x505336]) {
  const _0x2eaff2 = Ls(_0x15371d, _0x2ac8d9, _0x58896d, !!_0x3d554e.ragdoll);
  if (_0x3d554e.golden || _0x3d554e.silver || _0x3d554e.amshort) {
    Fi(_0x2eaff2(231, 330), _0x2eaff2(291, 330), _0x2eaff2(231, 180), 0);
  }
  const _0x45a4ab = Vt;
  _0x15371d.fillStyle = _0x3d554e.fur;
  _0x15371d.fill();
  if (_0x3d554e.ragdoll) {
    const _0x118ea1 = _0x15371d.createLinearGradient(0, 175, 0, 232);
    _0x118ea1.addColorStop(0, "rgba(125, 98, 80, 0)");
    _0x118ea1.addColorStop(0.55, "rgba(125, 98, 80, 0.50)");
    _0x118ea1.addColorStop(1, _0x3d554e.edge);
    _0x15371d.strokeStyle = _0x118ea1;
    _0x15371d.lineWidth = 1.15;
  } else {
    _0x15371d.strokeStyle = _0x3d554e.edge;
    _0x15371d.lineWidth = 1;
  }
  _0x15371d.stroke();
  if (
    _0x3d554e.point ||
    _0x3d554e.tabby ||
    _0x3d554e.tuxedo ||
    _0x3d554e.ragdoll ||
    _0x3d554e.bengal ||
    _0x3d554e.lihua ||
    _0x3d554e.amshort ||
    _0x3d554e.calico ||
    _0x3d554e.bluewhite ||
    _0x3d554e.golden ||
    _0x3d554e.silver
  ) {
    _0x15371d.save();
    _0x15371d.clip();
    if (_0x3d554e.bengal || _0x3d554e.lihua || _0x3d554e.amshort) {
      (_0x3d554e.amshort ? oi : _0x3d554e.lihua ? _n : bn)(_0x15371d, 0, (_0xdbcae4, _0x13f5f8) =>
        _0x2eaff2(231 + _0xdbcae4, 330 + _0x13f5f8),
      );
    }
    if (_0x3d554e.golden) {
      ds(_0x15371d, 0, (_0x1a4b72, _0x23a6d4) => _0x2eaff2(231 + _0x1a4b72, 330 + _0x23a6d4));
    }
    if (_0x3d554e.silver) {
      cs(_0x15371d, 0, (_0x3dd139, _0x55d49e) => _0x2eaff2(231 + _0x3dd139, 330 + _0x55d49e));
    }
    if (_0x3d554e.tabby) {
      Ti(_0x15371d, 0, (_0x40cdc9, _0x5e9a77) => _0x2eaff2(231 + _0x40cdc9, 330 + _0x5e9a77));
    }
    if (_0x3d554e.tuxedo) {
      Ei(_0x15371d, 0, (_0x114dba, _0xe2f4ba) => _0x2eaff2(231 + _0x114dba, 330 + _0xe2f4ba));
    }
    if (_0x3d554e.ragdoll && !_0x3d554e.lioncat) {
      _i(_0x15371d, 0, (_0x4b1c9d, _0x1e94b9) => _0x2eaff2(231 + _0x4b1c9d, 330 + _0x1e94b9));
    }
    if (_0x3d554e.calico) {
      ci(_0x15371d, 0, (_0x5741ae, _0x33bebe) => _0x2eaff2(231 + _0x5741ae, 330 + _0x33bebe), true);
    }
    if (_0x3d554e.bluewhite) {
      wi(_0x15371d, 0, (_0x9df03, _0x585d00) => _0x2eaff2(231 + _0x9df03, 330 + _0x585d00));
    }
    Wa(_0x15371d, _0x3d554e, ..._0x45a4ab.left.marking);
    Wa(_0x15371d, _0x3d554e, ..._0x45a4ab.right.marking);
    _0x15371d.restore();
  }
}
function Hi(_0x571ba1, _0x307cec, _0x1a1a87, _0x250c06 = (_0xd8a33, _0x23e50a) => [_0xd8a33, _0x23e50a], _0x1f7e64) {
  if (!_0x1a1a87.tabby && !_0x1a1a87.tuxedo && !_0x1a1a87.ragdoll) {
    return;
  }
  const _0x3ec5b2 = Ls(_0x571ba1, _0x307cec, _0x250c06);
  if (_0x1a1a87.ragdoll) {
    const _0x2f8111 = Jt(_0x307cec);
    const _0x361f55 = vt(168);
    const _0x17e576 = (_0x2f8111.x - _0x361f55 * _0x307cec.trunk.x) * 0.62;
    const _0x306099 = (_0x2f8111.y - _0x361f55 * _0x307cec.trunk.y) * 0.62;
    Wi(
      _0x571ba1,
      0,
      (_0x2a5b17, _0x591e7b) => {
        const [_0x21f873, _0x3de8c9] = _0x3ec5b2(231 + _0x2a5b17, 330 + _0x591e7b);
        return [_0x21f873 + _0x17e576, _0x3de8c9 + _0x306099];
      },
      undefined,
      !!_0x1a1a87.lioncat,
    );
    return;
  }
  _0x571ba1.save();
  _0x571ba1.clip();
  if (_0x1a1a87.tabby) {
    xi(_0x571ba1, 0, (_0x567434, _0x4d3e46) => _0x3ec5b2(231 + _0x567434, 330 + _0x4d3e46));
  }
  if (_0x1a1a87.tuxedo && _0x1f7e64) {
    _0x571ba1.clip(ws((_0x11a31f, _0x1dbc22) => _0x3ec5b2(231 + _0x11a31f, 330 + _0x1dbc22), 1));
    const _0x47a6a9 = Bo(
      _0x1f7e64[0].start,
      _0x1f7e64[0].control,
      _0x1f7e64[0].paw,
      _0x1f7e64[0].fold,
      _0x1f7e64[0].grip,
    ).right;
    const _0x27e372 = Bo(
      _0x1f7e64[1].start,
      _0x1f7e64[1].control,
      _0x1f7e64[1].paw,
      _0x1f7e64[1].fold,
      _0x1f7e64[1].grip,
    ).left;
    const _0x19362a = 6;
    const _0x1a847a = 14;
    const _0x9fc7d = _0x3ec5b2(183, 140);
    const _0x10b8ad = _0x3ec5b2(279, 140);
    const _0x5da3cc = (_0x484f6b) => [
      _0x484f6b[_0x19362a][0] - (_0x484f6b[_0x19362a + 1][0] - _0x484f6b[_0x19362a][0]) * 6,
      _0x484f6b[_0x19362a][1] - (_0x484f6b[_0x19362a + 1][1] - _0x484f6b[_0x19362a][1]) * 6,
    ];
    _0x571ba1.beginPath();
    _0x571ba1.moveTo(..._0x9fc7d);
    _0x571ba1.bezierCurveTo(..._0x3ec5b2(197, 174), ..._0x5da3cc(_0x47a6a9), ..._0x47a6a9[_0x19362a]);
    for (let _0x5a35da = _0x19362a + 1; _0x5a35da <= _0x1a847a; _0x5a35da++) {
      _0x571ba1.lineTo(..._0x47a6a9[_0x5a35da]);
    }
    _0x571ba1.lineTo(..._0x27e372[_0x1a847a]);
    for (let _0x497c20 = _0x1a847a - 1; _0x497c20 >= _0x19362a; _0x497c20--) {
      _0x571ba1.lineTo(..._0x27e372[_0x497c20]);
    }
    _0x571ba1.bezierCurveTo(..._0x5da3cc(_0x27e372), ..._0x3ec5b2(266, 174), ..._0x10b8ad);
    _0x571ba1.closePath();
    _0x571ba1.fillStyle = Ne;
    _0x571ba1.fill();
  } else if (_0x1a1a87.tuxedo) {
    Qi(_0x571ba1, 0, (_0x22854d, _0x546f0a) => _0x3ec5b2(231 + _0x22854d, 330 + _0x546f0a));
  }
  _0x571ba1.restore();
}
function Yi(_0x41a6f3, _0x29fe0e = 0, _0x5468f8 = 0, _0x1849ca = 0) {
  const { project: _0x589d6c, cp: _0x3a2556 } = Do(_0x41a6f3.headYaw, _0x41a6f3.headPitch);
  const _0x885080 = (_0x543042, _0x5d5c4f, _0x124b07) =>
    _0x29fe0e === 0
      ? _0x543042
      : [_0x543042[0] + (_0x5d5c4f - _0x543042[0]) * _0x29fe0e, _0x543042[1] + (_0x124b07 - _0x543042[1]) * _0x29fe0e];
  const _0x21e1d0 = _0x41a6f3.gaze.y * 0.55 + _0x41a6f3.keyboardReady * 6;
  const _0x1afc94 = Math.sin(_0x41a6f3.headYaw);
  const _0x58e58f = 4.8 + _0x5468f8 * 11.2;
  const _0x5e5a3f = 32 + _0x5468f8 * 7.5;
  const _0x236a36 = 8 + _0x5468f8 * 10;
  return [-1, 1].map((_0x4bf2af) => {
    const _0x295e87 = Math.max(0, _0x4bf2af * _0x1afc94);
    const _0x40c082 = _0x4bf2af < 0;
    const _0xf998dc = _0x885080(
      _0x589d6c(_0x4bf2af * 23 + _0x41a6f3.turn * 0.35, _0x21e1d0, 16 - _0x295e87 * 24),
      _0x40c082 ? _0x58e58f : _0x5e5a3f,
      _0x40c082 ? _0x236a36 : _0x236a36 - _0x1849ca,
    );
    const _0xc097bf = (Math.cos(_0x41a6f3.headYaw + _0x4bf2af * 0.29) / Math.cos(0.29)) * (1 - _0x295e87 * 0.16);
    const _0x406319 = _0x3a2556 * (1 - _0x295e87 * 0.16);
    const _0x4d485e = _0x40c082 ? 0.96 + _0x5468f8 * 0.05 : 0.34 + _0x5468f8 * 0.02;
    const _0x1e9da8 = _0x3a2556 * (_0x40c082 ? 1 : 0.78 + _0x5468f8 * 0.22);
    const _0x4c31ce = _0xc097bf + (_0x4d485e - _0xc097bf) * _0x29fe0e;
    const _0x3d471f = _0x406319 + (_0x1e9da8 - _0x406319) * _0x29fe0e;
    const _0x1edb90 = {
      side: _0x4bf2af,
      center: _0xf998dc,
      width: _0x4c31ce,
      height: _0x3d471f,
      rx: _0x4c31ce * 16.4,
      ry: _0x3d471f * 14.7,
    };
    return _0x1edb90;
  });
}
function Vi(
  _0x30cca7,
  _0x423a6e,
  _0x36962e,
  _0x1ddf52,
  _0x78116e,
  _0x47870f,
  _0x1ec8c0,
  _0x1d6eef,
  _0xca6ffa,
  _0x5eb5cd = false,
  _0x3d4de9 = false,
  _0x5c0552 = false,
  _0x5b0b6b = false,
  _0x32328f = false,
  _0x239a48 = false,
) {
  _0x30cca7.save();
  _0x30cca7.translate(..._0x1ddf52);
  _0x30cca7.scale(_0x78116e, _0x47870f);
  _0x30cca7.rotate((_0x36962e < 0 ? 0.12 : -0.1) * (1 - _0xca6ffa));
  const _0x51426d = 1 - _0x423a6e.closed;
  if (_0x51426d < 0.08) {
    _0x30cca7.beginPath();
    _0x30cca7.moveTo(-13, 2);
    _0x30cca7.quadraticCurveTo(0, 7.5, 13, 1);
    _0x30cca7.strokeStyle = _0x32328f ? $o : _0x239a48 ? "#8c95a3" : _0x1ec8c0;
    _0x30cca7.lineWidth = 1.35;
    _0x30cca7.stroke();
  } else {
    _0x30cca7.scale(1, _0x51426d);
    const _0x1e2bcb = -23 + _0x1d6eef * 20;
    const _0xb77570 = _0x36962e * (11 + _0xca6ffa * 4) * _0x1d6eef;
    if (_0x1d6eef > 0) {
      _0x30cca7.beginPath();
      _0x30cca7.moveTo(-21, _0x1e2bcb + _0xb77570);
      _0x30cca7.lineTo(21, _0x1e2bcb - _0xb77570);
      _0x30cca7.lineTo(21, 20);
      _0x30cca7.lineTo(-21, 20);
      _0x30cca7.closePath();
      _0x30cca7.clip();
    }
    let _0x1c111a = _0x1ec8c0;
    if (_0x239a48) {
      const _0x250fe0 = _0x1ec8c0 === "#86c9f5";
      _0x1c111a = _0x30cca7.createRadialGradient(0, 2, 2, 0, 0, 16.4);
      _0x1c111a.addColorStop(0, _0x250fe0 ? "#d4f1ff" : "#fff5c8");
      _0x1c111a.addColorStop(0.7, _0x1ec8c0);
      _0x1c111a.addColorStop(1, _0x250fe0 ? "#5b9ed1" : "#c2a14c");
    } else if (_0x5eb5cd || _0x3d4de9 || _0x32328f || _0x5c0552 || _0x5b0b6b) {
      const _0x3b7767 = _0x32328f ? bs : _0x3d4de9 ? us : _0x5c0552 ? ls : _0x5b0b6b ? fs : rs;
      const _0x432f70 = _0x32328f ? Jn : _0x3d4de9 ? Bn : _0x5c0552 ? wn : _0x5b0b6b ? On : fn;
      _0x1c111a = _0x30cca7.createRadialGradient(0, 2, 2, 0, 0, 16.4);
      _0x1c111a.addColorStop(0, _0x1ec8c0 === _0x3b7767 ? _0x432f70 : "#ffdc91");
      _0x1c111a.addColorStop(0.75, _0x1ec8c0);
      _0x1c111a.addColorStop(1, _0x1ec8c0 === _0x3b7767 ? (_0x32328f ? "#8b8e44" : "#3d7d5b") : "#aa733a");
    }
    ze(_0x30cca7, 0, 0, 16.4, 14.7, _0x1c111a);
    _0x30cca7.save();
    _0x30cca7.clip();
    ze(
      _0x30cca7,
      _0x423a6e.gaze.x * 1.05,
      _0x423a6e.gaze.y * 1.05,
      _0x5c0552 || _0x5b0b6b ? 6.6 : _0x32328f ? 5.9 : 5.3,
      10.1,
      "#151518",
    );
    if (_0x5eb5cd || _0x3d4de9 || _0x32328f || _0x5c0552 || _0x5b0b6b) {
      ze(_0x30cca7, _0x423a6e.gaze.x * 1.05 - 1.8, _0x423a6e.gaze.y * 1.05 - 5.8, 1.5, 1.5, "#faf5e9");
      _0x30cca7.beginPath();
      _0x30cca7.ellipse(0, 0, 16.4, 14.7, 0, Math.PI * 1.08, Math.PI * 1.92);
      _0x30cca7.strokeStyle = _0x32328f ? ae : _0x3d4de9 ? Be : _0x5c0552 ? Tn : _0x5b0b6b ? Zn : ie;
      _0x30cca7.lineWidth = _0x5c0552 || _0x5b0b6b || _0x32328f ? 2 : 1.6;
      _0x30cca7.stroke();
    }
    if (_0x1d6eef > 0) {
      _0x30cca7.beginPath();
      _0x30cca7.moveTo(-21, _0x1e2bcb + _0xb77570);
      _0x30cca7.lineTo(21, _0x1e2bcb - _0xb77570);
      _0x30cca7.strokeStyle = "#2e2422";
      _0x30cca7.lineWidth = _0x1d6eef * 3;
      _0x30cca7.stroke();
    }
    _0x30cca7.restore();
  }
  _0x30cca7.restore();
}
function We(_0x44d20c, _0x5cfe56, _0x30779f) {
  const {
    outerBase: _0x19fbfe,
    outerTip: _0x22080f,
    outer: _0x2e8ad0,
    innerBase: _0x436806,
    innerTip: _0x3ae2f7,
    inner: _0x117056,
    tip: _0x189fb9,
  } = _0x5cfe56;
  if (_0x30779f) {
    _0x44d20c.bezierCurveTo(..._0x19fbfe, ..._0x22080f, ..._0x189fb9);
    _0x44d20c.bezierCurveTo(..._0x3ae2f7, ..._0x436806, ..._0x117056);
  } else {
    _0x44d20c.bezierCurveTo(..._0x436806, ..._0x3ae2f7, ..._0x189fb9);
    _0x44d20c.bezierCurveTo(..._0x22080f, ..._0x19fbfe, ..._0x2e8ad0);
  }
}
function Xi(_0x3c3525, _0x33fc1c, _0xeefa73, _0x186dd6 = 0, _0xead828 = 0, _0x227024, _0x542c1d = true) {
  _0x3c3525.save();
  const _0x129169 = Jt(_0x33fc1c);
  _0x3c3525.translate(231 + _0x129169.x, 126 + _0x129169.y + _0x33fc1c.breath);
  _0x3c3525.rotate(os(_0x33fc1c));
  if (_0xeefa73.golden || _0xeefa73.silver) {
    _0x3c3525.scale(1.065 - _0xead828 * 0.065, 1);
  } else if (_0xeefa73.amshort) {
    _0x3c3525.scale(1.042 - _0xead828 * 0.042, 1);
  }
  if ((_0xeefa73.farFur || _0xeefa73.bluewhite) && _0xead828 === 0) {
    _0x3c3525.scale(1.05, 0.97);
  }
  const {
    project: _0x2cb031,
    contour: _0x584854,
    crownControl: _0xff2834,
    cy: _0xf9e5e1,
    cp: _0x2e18f7,
  } = Do(_0x33fc1c.headYaw, _0x33fc1c.headPitch);
  const _0x198446 = (_0x48cdeb, _0x3e15ae, _0x5b569f) =>
    _0xead828 === 0
      ? _0x48cdeb
      : [_0x48cdeb[0] + (_0x3e15ae - _0x48cdeb[0]) * _0xead828, _0x48cdeb[1] + (_0x5b569f - _0x48cdeb[1]) * _0xead828];
  const _0x4a0af2 = To(_0x2cb031, -1, _0x33fc1c.earLeft);
  const _0x22eea2 = To(_0x2cb031, 1, _0x33fc1c.earRight);
  if (_0xead828 > 0) {
    const _0x4e271a = _0x186dd6 * 8;
    const _0x206069 = _0x186dd6 * 3.5;
    const _0x37d88e = _0x186dd6 * 8.5;
    const _0x4248fd = _0x186dd6 * 1.5;
    _0x4a0af2.temple = _0x198446(_0x4a0af2.temple, -44 + _0x4e271a * 0.4, 10);
    _0x4a0af2.outer = _0x198446(_0x4a0af2.outer, -36 + _0x4e271a, -8 + _0x206069 * 0.6);
    _0x4a0af2.outerBase = _0x198446(_0x4a0af2.outerBase, -38 + _0x4e271a, -20 + _0x206069 * 0.8);
    _0x4a0af2.outerTip = _0x198446(_0x4a0af2.outerTip, -39 + _0x4e271a, -53 + _0x206069);
    _0x4a0af2.tip = _0x198446(_0x4a0af2.tip, -33.5 + _0x4e271a, -58.5 + _0x206069);
    _0x4a0af2.innerTip = _0x198446(_0x4a0af2.innerTip, -27 + _0x4e271a, -61 + _0x206069);
    _0x4a0af2.innerBase = _0x198446(_0x4a0af2.innerBase, -11.5 + _0x4e271a, -44.5 + _0x206069 * 0.8);
    _0x4a0af2.inner = _0x198446(_0x4a0af2.inner, -4.5 + _0x4e271a, -33 + _0x206069 * 0.6);
    _0x22eea2.inner = _0x198446(_0x22eea2.inner, 0.5 + _0x37d88e, -32 + _0x4248fd);
    _0x22eea2.innerBase = _0x198446(_0x22eea2.innerBase, 3.5 + _0x37d88e, -42 + _0x4248fd);
    _0x22eea2.innerTip = _0x198446(_0x22eea2.innerTip, 6.5 + _0x37d88e, -55 + _0x4248fd);
    _0x22eea2.tip = _0x198446(_0x22eea2.tip, 12.5 + _0x37d88e, -53 + _0x4248fd);
    _0x22eea2.outerTip = _0x198446(_0x22eea2.outerTip, 17.5 + _0x37d88e, -50 + _0x4248fd);
    _0x22eea2.outerBase = _0x198446(_0x22eea2.outerBase, 23.5 + _0x37d88e, -34 + _0x4248fd);
    _0x22eea2.outer = _0x198446(_0x22eea2.outer, 24.5 + _0x37d88e, -24.5 + _0x4248fd);
    _0x22eea2.temple = _0x198446(_0x22eea2.temple, 34 + _0x186dd6 * 6, -19 + _0x186dd6 * 1);
  }
  if (_0xeefa73.golden || _0xeefa73.silver) {
    for (const _0x428f75 of [_0x4a0af2, _0x22eea2]) {
      for (const _0x2a0dce of ["tip", "innerTip", "outerTip"]) {
        _0x428f75[_0x2a0dce][1] += _0x2a0dce === "tip" ? 6 : 3;
      }
    }
  }
  const _0x3c185a = (_0x521704, _0x3642e4) => {
    if (!_0xeefa73.innerEar || _0x3642e4 <= 0.01) {
      return;
    }
    const _0x4d8fb5 = _0xeefa73.innerEar.replace("#", "");
    const _0x3424ff = `rgba(${parseInt(_0x4d8fb5.slice(0, 2), 16)},${parseInt(_0x4d8fb5.slice(2, 4), 16)},${parseInt(_0x4d8fb5.slice(4, 6), 16)},0)`;
    const _0x5d494d = q(_0x521704.outer, _0x521704.inner, 0.5);
    const _0x27aed1 = q(_0x5d494d, _0x521704.tip, _0xeefa73.point ? 0.1 : 0.06);
    const _0x35eb9f = (_0x548629) => q(_0x548629, _0x27aed1, 0.24);
    const _0x3cf7bc = _0x35eb9f(_0x521704.outer);
    const _0x15c281 = _0x35eb9f(_0x521704.tip);
    const _0x5a8a38 = _0x35eb9f(_0x521704.inner);
    _0x3c3525.save();
    _0x3c3525.globalAlpha *= _0x3642e4;
    _0x3c3525.beginPath();
    _0x3c3525.moveTo(..._0x3cf7bc);
    _0x3c3525.bezierCurveTo(..._0x35eb9f(_0x521704.outerBase), ..._0x35eb9f(_0x521704.outerTip), ..._0x15c281);
    _0x3c3525.bezierCurveTo(..._0x35eb9f(_0x521704.innerTip), ..._0x35eb9f(_0x521704.innerBase), ..._0x5a8a38);
    _0x3c3525.quadraticCurveTo(...q(_0x27aed1, _0x521704.tip, 0.02), ..._0x3cf7bc);
    _0x3c3525.closePath();
    const _0x3b7942 = _0x3c3525.createLinearGradient(_0x15c281[0], _0x15c281[1], _0x27aed1[0], _0x27aed1[1]);
    _0x3b7942.addColorStop(0, _0xeefa73.innerEar);
    _0x3b7942.addColorStop(_0xeefa73.point ? 0.48 : 0.58, _0xeefa73.innerEar);
    _0x3b7942.addColorStop(_0xeefa73.point ? 0.92 : 1, _0x3424ff);
    _0x3c3525.fillStyle = _0x3b7942;
    _0x3c3525.fill();
    _0x3c3525.restore();
  };
  const _0x26ab3e = (_0x2c835b, _0xd866c2) => {
    if (!_0xeefa73.point) {
      return;
    }
    const _0xc8c82d = q(_0x2c835b.outer, _0x2c835b.inner, 0.5);
    const _0x269ed2 = _0x2c835b.inner[0] - _0x2c835b.outer[0];
    const _0x4fbfa5 = _0x2c835b.inner[1] - _0x2c835b.outer[1];
    const _0x56eae2 = Math.hypot(_0x269ed2, _0x4fbfa5) || 1;
    let _0x36794d = -_0x4fbfa5 / _0x56eae2;
    let _0x18ff06 = _0x269ed2 / _0x56eae2;
    let _0x3bdab0 = (_0xc8c82d[0] - _0x2c835b.tip[0]) * _0x36794d + (_0xc8c82d[1] - _0x2c835b.tip[1]) * _0x18ff06;
    if (_0x3bdab0 < 0) {
      _0x36794d = -_0x36794d;
      _0x18ff06 = -_0x18ff06;
      _0x3bdab0 = -_0x3bdab0;
    }
    const _0x3f18e0 = _0x56eae2 * 0.5;
    const _0x30d1f0 = _0xead828 > 0 ? 0 : Math.max(0, _0x2c835b.side * _0xd866c2) * (0.12 - _0x33fc1c.headPitch * 0.08);
    const _0xeb4b27 = _0x3bdab0 * (_0xead828 > 0 ? 0.65 : 1.05);
    const _0x40232c = _0x2c835b.tip[0] - _0x36794d * _0xeb4b27;
    const _0x55f8e0 = _0x2c835b.tip[1] - _0x18ff06 * _0xeb4b27;
    const _0x12c6bf = Math.hypot(_0xeb4b27 + _0x3bdab0 * ((_0xead828 > 0 ? 0.94 : 0.92) - _0x30d1f0), _0x3f18e0);
    const _0x5d8287 = Math.max(0.01, _0xeb4b27 + _0x3bdab0 * (0.38 - _0x30d1f0 * 0.5));
    const _0x268ee8 = _0x12c6bf * (_0xead828 > 0 ? 1.08 : 1.04);
    const _0x147809 = Math.max(0, _0x268ee8 - _0xeb4b27 - _0x3bdab0) * 2.4 + _0x3bdab0 * 0.35;
    const _0x22c7ef = new Path2D();
    _0x22c7ef.moveTo(..._0x2c835b.outer);
    We(_0x22c7ef, _0x2c835b, true);
    _0x22c7ef.quadraticCurveTo(
      _0xc8c82d[0] + _0x36794d * _0x147809,
      _0xc8c82d[1] + _0x18ff06 * _0x147809,
      ..._0x2c835b.outer,
    );
    _0x22c7ef.closePath();
    const _0x563854 = _0x3c3525.createRadialGradient(_0x40232c, _0x55f8e0, _0x5d8287, _0x40232c, _0x55f8e0, _0x268ee8);
    _0x563854.addColorStop(0, _0xeefa73.point);
    _0x563854.addColorStop(0.28, "#473327");
    _0x563854.addColorStop(0.55, "#735a49");
    _0x563854.addColorStop(0.8, "#b8a08c");
    _0x563854.addColorStop(1, "rgba(238,226,207,0)");
    _0x3c3525.fillStyle = _0x563854;
    _0x3c3525.fill(_0x22c7ef);
  };
  const _0x4c8e5a = Math.sin(_0x33fc1c.headYaw);
  const _0x2149a0 =
    (_0xeefa73.ragdoll ? 1.15 : 0.9) +
    ((_0xeefa73.ragdoll ? 1.55 : 1.9) - (_0xeefa73.ragdoll ? 1.15 : 0.9)) * _0xead828;
  if (_0xead828 > 0.02) {
    const _0xd716ef = new Path2D();
    _0xd716ef.moveTo(..._0x22eea2.inner);
    We(_0xd716ef, _0x22eea2, false);
    _0xd716ef.lineTo(_0x22eea2.outer[0] - _0xead828 * 8, _0x22eea2.outer[1] + _0xead828 * 10);
    _0xd716ef.lineTo(_0x22eea2.inner[0] - _0xead828 * 4, _0x22eea2.inner[1] + _0xead828 * 10);
    _0xd716ef.closePath();
    _0x3c3525.fillStyle =
      _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver
        ? (_0xeefa73.amshort ? Ta : _0xeefa73.lihua ? ma : _0xeefa73.golden ? ba : _0xeefa73.silver ? wa : fa)(
            _0x3c3525,
          )
        : _0xeefa73.fur;
    _0x3c3525.fill(_0xd716ef);
    _0x3c3525.save();
    _0x3c3525.clip(_0xd716ef);
    if (_0xeefa73.ragdoll) {
      if (!_0xeefa73.lioncat) {
        Qo(_0x3c3525, _0x22eea2, _0xead828, true);
      }
    } else if (_0xeefa73.calico) {
      _0x3c3525.fillStyle = vs(_0x542c1d).far;
      _0x3c3525.fill(_0xd716ef);
    } else if (_0xeefa73.bluewhite) {
      _0x3c3525.fillStyle = yt;
      _0x3c3525.fill(_0xd716ef);
    } else if (_0xeefa73.point) {
      _0x26ab3e(_0x22eea2, _0x4c8e5a);
    } else if (_0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver) {
      const _0x29b11f = new Path2D();
      _0x29b11f.moveTo(..._0x22eea2.outer);
      We(_0x29b11f, _0x22eea2, true);
      const _0x1eea74 = q(_0x22eea2.outer, _0x22eea2.inner, 0.5);
      const _0xa368e9 = _0x3c3525.createLinearGradient(..._0x22eea2.tip, ..._0x1eea74);
      _0xa368e9.addColorStop(
        0,
        _0xeefa73.amshort
          ? "rgba(130,138,150,0.32)"
          : _0xeefa73.lihua
            ? Be
            : _0xeefa73.golden
              ? pa
              : _0xeefa73.silver
                ? ka
                : ie,
      );
      _0xa368e9.addColorStop(0.85, "#80533300");
      _0x3c3525.fillStyle = _0xa368e9;
      _0x3c3525.fill(_0x29b11f);
    } else {
      _0x3c3525.fillStyle = _0xeefa73.light
        ? `rgba(218, 210, 200, ${(_0xead828 * 0.38).toFixed(2)})`
        : `rgba(10, 9, 12, ${(_0xead828 * 0.35).toFixed(2)})`;
      _0x3c3525.fill(_0xd716ef);
    }
    _0x3c185a(_0x22eea2, Math.max(0, 1 - _0xead828 * 1.45));
    _0x3c3525.restore();
    const _0x1b0177 = new Path2D();
    _0x1b0177.moveTo(..._0x22eea2.inner);
    We(_0x1b0177, _0x22eea2, false);
    _0x3c3525.strokeStyle = _0xeefa73.edge;
    _0x3c3525.lineWidth = _0x2149a0;
    _0x3c3525.stroke(_0x1b0177);
  }
  const _0x5ad652 = _0x198446(_0xff2834, 10 + _0x186dd6 * 8, -31.8 + _0x186dd6 * 1.8);
  const _0x4cee50 = q(_0x22eea2.inner, _0x22eea2.outer, _0xead828);
  const _0x4c6285 = new Path2D();
  const _0x2fdaf7 = _0x198446(
    _0x584854(-49, 42, 5),
    _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver ? -22 : -34,
    _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver ? 40 : 47,
  );
  _0x4c6285.moveTo(..._0x2fdaf7);
  if (_0xeefa73.ragdoll) {
    Na(_0x4c6285, _0x198446, _0x584854, _0x4a0af2.outer);
  } else {
    _0x4c6285.bezierCurveTo(
      ..._0x198446(
        _0x584854(-62, 26, 0),
        _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver ? -40 : -52,
        _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver ? 28 : 37,
      ),
      ..._0x4a0af2.temple,
      ..._0x4a0af2.outer,
    );
  }
  _0x3c3525.strokeStyle = _0xeefa73.edge;
  const _0x280cfa = new Path2D();
  if (_0xeefa73.ragdoll && _0xead828 > 0) {
    _0x280cfa.moveTo(..._0x2fdaf7);
    Na(_0x280cfa, _0x198446, _0x584854, _0x4a0af2.outer);
  } else {
    _0x280cfa.moveTo(..._0x4a0af2.outer);
  }
  We(_0x280cfa, _0x4a0af2, true);
  if (_0xead828 <= 0.02) {
    if (_0xeefa73.ragdoll) {
      Aa(_0x280cfa, _0x198446, _0xff2834, _0x4a0af2.inner, _0x22eea2.inner, _0xead828);
    } else {
      _0x280cfa.quadraticCurveTo(..._0x198446(_0xff2834, 4, -34.5), ..._0x22eea2.inner);
    }
    We(_0x280cfa, _0x22eea2, false);
  } else {
    _0x280cfa.quadraticCurveTo(..._0x5ad652, ..._0x4cee50);
    if (_0xead828 < 0.99) {
      _0x280cfa.lineTo(..._0x22eea2.outer);
    }
  }
  const [_0xf6d579, _0x83f195, _0x2dde93, _0x1f22ce, _0x17f601, _0x426420] = Oo(
    _0x22eea2.outer,
    _0x22eea2.temple,
    _0x584854(61, 23, 0),
    _0x584854(49, 40, 5),
  );
  const _0x29073f = _0x198446(_0xf6d579, 34 + _0x186dd6 * 6, -19 + _0x186dd6 * 1);
  const _0x2472c4 = _0x198446(_0x83f195, 37.6 + _0x186dd6 * 8.4, 1.5 + _0x186dd6 * 0.5);
  const _0x210f0d = _0x198446(_0x2dde93, 38.2 + _0x186dd6 * 6.8, 11.5 + _0x186dd6 * 4.5);
  const _0x5d4241 = _0x198446(_0x1f22ce, 38.9 + _0x186dd6 * 4.6, 20 + _0x186dd6 * 4);
  const _0x25b11b = _0x198446(_0x17f601, 47.6 - _0x186dd6 * 8.6, 24.5 + _0x186dd6 * 9);
  const _0x35ec94 = _0x198446(_0x426420, 41.2 - _0x186dd6 * 7.7, 38.5 + _0x186dd6 * 1);
  const _0x296492 = (_0x90c986) => {
    if (_0xeefa73.ragdoll) {
      Gi(_0x90c986, _0xead828, _0x584854, _0x29073f, _0x2472c4, _0x210f0d, _0x5d4241, _0x25b11b, _0x35ec94);
    } else {
      _0x90c986.bezierCurveTo(..._0x29073f, ..._0x2472c4, ..._0x210f0d);
      _0x90c986.bezierCurveTo(..._0x5d4241, ..._0x25b11b, ..._0x35ec94);
    }
  };
  _0x296492(_0x280cfa);
  We(_0x4c6285, _0x4a0af2, true);
  if (_0xead828 <= 0.02) {
    if (_0xeefa73.ragdoll) {
      Aa(_0x4c6285, _0x198446, _0xff2834, _0x4a0af2.inner, _0x22eea2.inner, _0xead828);
    } else {
      _0x4c6285.quadraticCurveTo(..._0x198446(_0xff2834, 4, -34.5), ..._0x22eea2.inner);
    }
    We(_0x4c6285, _0x22eea2, false);
  } else {
    _0x4c6285.quadraticCurveTo(..._0x5ad652, ..._0x4cee50);
    if (_0xead828 < 0.99) {
      _0x4c6285.lineTo(..._0x22eea2.outer);
    }
  }
  _0x296492(_0x4c6285);
  if (_0xead828 <= 0.02) {
    _0x3c3525.save();
    _0x3c3525.globalAlpha *= 1 - _0xead828;
    _0x3c3525.lineWidth = _0xeefa73.ragdoll ? 1.15 : 0.85;
    if (_0xeefa73.ragdoll) {
      const _0x40bdae = _0xeefa73.lioncat ? "154, 163, 176" : "125, 98, 80";
      const _0x31703c = _0x3c3525.createLinearGradient(0, 24, 0, 43);
      _0x31703c.addColorStop(0, _0xeefa73.edge);
      _0x31703c.addColorStop(1, `rgba(${_0x40bdae}, 0)`);
      _0x3c3525.strokeStyle = _0x31703c;
    }
    _0x3c3525.stroke(_0x4c6285);
    _0x3c3525.restore();
  }
  const _0x3befa8 = _0x198446(_0x584854(36, 56, 12), 36.2 - _0x186dd6 * 13.2, 48 - _0x186dd6 * 3.5);
  const _0x4212c5 = _0x198446(
    _0x584854(-34, 58, 12),
    _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver ? -5 : -12,
    50,
  );
  _0x4c6285.bezierCurveTo(..._0x3befa8, ..._0x4212c5, ..._0x2fdaf7);
  _0x4c6285.closePath();
  _0x3c3525.fillStyle =
    _0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver
      ? (_0xeefa73.amshort ? Ta : _0xeefa73.lihua ? ma : _0xeefa73.golden ? ba : _0xeefa73.silver ? wa : fa)(_0x3c3525)
      : _0xeefa73.fur;
  _0x3c3525.fill(_0x4c6285);
  if (_0xead828 > 0.02) {
    _0x3c3525.save();
    _0x3c3525.globalAlpha *= _0xead828;
    if (_0x227024 && !_0xeefa73.ragdoll) {
      const _0x4e8c0a = new Path2D();
      _0x4e8c0a.rect(-350, -350, 700, 700);
      _0x4e8c0a.addPath(_0x227024.path, _0x3c3525.getTransform().inverse().multiply(_0x227024.transform));
      _0x3c3525.clip(_0x4e8c0a, "evenodd");
    }
    const _0x594b90 = new Path2D();
    _0x594b90.moveTo(..._0x35ec94);
    _0x594b90.bezierCurveTo(..._0x3befa8, ..._0x4212c5, ..._0x2fdaf7);
    if (_0xeefa73.ragdoll) {
      const _0x4267fc = _0xeefa73.lioncat ? "154, 163, 176" : "125, 98, 80";
      const _0xef509a = _0x3c3525.createLinearGradient(42, 38, 12, 48);
      if (_0x186dd6 > 0.05) {
        _0xef509a.addColorStop(0, _0xeefa73.edge);
        _0xef509a.addColorStop(0.55, `rgba(${_0x4267fc}, ${(0.42 + _0x186dd6 * 0.24).toFixed(2)})`);
        _0xef509a.addColorStop(1, `rgba(${_0x4267fc}, ${(_0x186dd6 * 0.28).toFixed(2)})`);
      } else {
        _0xef509a.addColorStop(0, _0xeefa73.edge);
        _0xef509a.addColorStop(0.55, `rgba(${_0x4267fc}, 0.42)`);
        _0xef509a.addColorStop(1, `rgba(${_0x4267fc}, 0)`);
      }
      _0x3c3525.strokeStyle = _0xef509a;
      _0x3c3525.lineWidth = 1.45;
    } else {
      _0x3c3525.strokeStyle = _0xeefa73.edge;
      _0x3c3525.lineWidth = _0x2149a0;
    }
    _0x3c3525.stroke(_0x594b90);
    _0x3c3525.restore();
  }
  if (_0xead828 > 0.02) {
    _0x3c3525.save();
    _0x3c3525.lineWidth = _0x2149a0;
    if (_0xeefa73.ragdoll) {
      const _0x4f6b01 = _0xeefa73.lioncat ? "154, 163, 176" : "125, 98, 80";
      const _0x3ba57a = _0x3c3525.createLinearGradient(-44, 45, -24, 18);
      _0x3ba57a.addColorStop(0, `rgba(${_0x4f6b01}, 0)`);
      _0x3ba57a.addColorStop(0.5, `rgba(${_0x4f6b01}, 0.65)`);
      _0x3ba57a.addColorStop(1, _0xeefa73.edge);
      _0x3c3525.strokeStyle = _0x3ba57a;
    } else {
      _0x3c3525.strokeStyle = _0xeefa73.edge;
    }
    _0x3c3525.stroke(_0x280cfa);
    _0x3c3525.restore();
  }
  const _0x5c19fc = _0x33fc1c.gaze.y * 0.55 + _0x33fc1c.keyboardReady * 6;
  if (_0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    (_0xeefa73.amshort ? ii : _0xeefa73.lihua ? zn : _0xeefa73.golden ? xn : _0xeefa73.silver ? Un : mn)(
      _0x3c3525,
      _0xead828,
      _0x2cb031,
      _0x5c19fc,
    );
    for (const _0x2ea0fc of _0xead828 <= 0.02 ? [_0x4a0af2, _0x22eea2] : [_0x4a0af2]) {
      const _0x2d133e = new Path2D();
      _0x2d133e.moveTo(..._0x2ea0fc.outer);
      We(_0x2d133e, _0x2ea0fc, true);
      const _0x1c8f2f = q(_0x2ea0fc.outer, _0x2ea0fc.inner, 0.5);
      const _0x49c510 = _0x3c3525.createLinearGradient(..._0x2ea0fc.tip, ..._0x1c8f2f);
      _0x49c510.addColorStop(
        0,
        _0xeefa73.amshort
          ? "rgba(130,138,150,0.32)"
          : _0xeefa73.lihua
            ? Be
            : _0xeefa73.golden
              ? pa
              : _0xeefa73.silver
                ? ka
                : ie,
      );
      _0x49c510.addColorStop(0.85, "#80533300");
      _0x3c3525.fillStyle = _0x49c510;
      _0x3c3525.fill(_0x2d133e);
    }
    _0x3c3525.restore();
  }
  if (_0xeefa73.point) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    _0x3c3525.save();
    _0x3c3525.translate(..._0x198446(_0x2cb031(0, _0x5c19fc + 6, 17), 31, 18));
    _0x3c3525.scale(_0xf9e5e1 * 54 + (47 - _0xf9e5e1 * 54) * _0xead828, _0x2e18f7 * 38);
    const _0x2cf45e = _0x3c3525.createRadialGradient(0, 0, 0, 0, 0, 1);
    _0x2cf45e.addColorStop(0, _0xeefa73.point);
    _0x2cf45e.addColorStop(0.48, "#453126");
    _0x2cf45e.addColorStop(0.72, "#846b58");
    _0x2cf45e.addColorStop(1, "rgba(238,226,207,0)");
    ze(_0x3c3525, 0, 0, 1, 1, _0x2cf45e);
    const [_0x20d490, _0x5edcce] = _0x198446(_0x2cb031(0, _0x5c19fc + 14, 21), 33.2, 22.4);
    _0x3c3525.restore();
    const _0x16eb28 = Math.max(0, Math.min(1, _0x186dd6 / 0.65));
    const _0x45f1aa = 1 - _0x16eb28 * _0x16eb28 * (3 - _0x16eb28 * 2);
    if (_0x45f1aa > 0.01) {
      _0x3c3525.save();
      _0x3c3525.globalAlpha *= _0x45f1aa;
      _0x3c3525.beginPath();
      _0x3c3525.moveTo(_0x20d490 - _0xf9e5e1 * 3.1, _0x5edcce);
      _0x3c3525.quadraticCurveTo(_0x20d490, _0x5edcce - 2, _0x20d490 + _0xf9e5e1 * 3.1, _0x5edcce);
      _0x3c3525.quadraticCurveTo(_0x20d490, _0x5edcce + 5, _0x20d490 - _0xf9e5e1 * 3.1, _0x5edcce);
      _0x3c3525.fillStyle = "#f6e9d8";
      _0x3c3525.fill();
      _0x3c3525.restore();
    }
    for (const _0x5d97d4 of _0xead828 <= 0.02 ? [_0x4a0af2, _0x22eea2] : [_0x4a0af2]) {
      _0x26ab3e(_0x5d97d4, _0x4c8e5a);
    }
    _0x3c3525.restore();
  }
  if (_0xeefa73.tabby) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    const _0x824192 = _0xead828 * _0xead828 * _0xead828 * _0xead828;
    $i(
      _0x3c3525,
      (_0x1b8af0, _0xf47b8c, _0x11a874) => {
        const _0xf7232f =
          _0xf47b8c > 30 && _0x1b8af0 < 0
            ? 17 + _0x1b8af0 * (0.65 - _0x824192 * 0.21) + _0x11a874 * 0.45
            : 17 + _0x1b8af0 * 0.65 + _0x11a874 * 0.45;
        return _0x198446(_0x2cb031(_0x1b8af0, _0xf47b8c, _0x11a874), _0xf7232f, _0xf47b8c * 0.91 + 7);
      },
      _0x186dd6,
    );
    _0x3c3525.restore();
  }
  if (_0xeefa73.tuxedo) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    ms(_0x3c3525, _0xead828, _0x2cb031, _0x186dd6, Ne, 1.5, 11);
    _0x3c3525.restore();
  }
  if (_0xeefa73.ragdoll) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    if (!_0xeefa73.lioncat) {
      Ii(_0x3c3525, _0xead828, _0x2cb031, [_0x4a0af2, _0x22eea2]);
    }
    _0x3c3525.restore();
  }
  if (_0xeefa73.calico) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    pi(_0x3c3525, _0xead828, _0x2cb031, _0x542c1d);
    _0x3c3525.restore();
  }
  if (_0xeefa73.bluewhite) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    Ci(_0x3c3525, _0xead828, _0x2cb031, _0x186dd6);
    _0x3c3525.restore();
  }
  if (_0xeefa73.innerEar) {
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    _0x3c185a(_0x4a0af2, 1);
    if (_0xead828 <= 0.02) {
      _0x3c185a(_0x22eea2, 1);
    }
    _0x3c3525.restore();
    if (_0xeefa73.ragdoll) {
      zi(_0x3c3525, _0xead828, [_0x4a0af2, _0x22eea2]);
    }
  }
  const _0x20bdfb = new Path2D();
  const _0x504d3a = new Path2D();
  const _0x55d1f5 = _0x198446(_0x2cb031(0, _0x5c19fc + 20, 26), 29.5 - _0x186dd6 * 1.5, 36.5 + _0x186dd6 * 2);
  const _0x452f56 = _0xf9e5e1 + (1.12 - _0xf9e5e1) * _0xead828;
  const _0xec74fa = _0x2e18f7;
  const _0x185900 = _0x186dd6 * _0x452f56;
  const _0x29fd6e = _0x186dd6 * _0xec74fa;
  const _0x1eb1a1 = (_0x17f7e0, _0x508ab4) => [
    _0x17f7e0 * (1 + (_0x17f7e0 < 0 ? 0.07 : -0.46) * _0xead828),
    _0x508ab4 * (_0x17f7e0 > 0 ? 1 - _0xead828 * 0.18 : 1) - _0x17f7e0 * 0.14 * _0xead828,
  ];
  const _0x4c64b8 = _0x186dd6 * _0x186dd6 * (3 - _0x186dd6 * 2);
  const _0x4a250d = 4.8 + _0x186dd6 * 11.2;
  const _0x6ce322 = 32 + _0x186dd6 * 7.5;
  const _0x1f295c = _0x186dd6 > 0 && _0xead828 > 0 ? _0x3c3525.getTransform() : undefined;
  const _0x57d119 = _0x1f295c ? (_0x186dd6 * (_0x6ce322 - _0x4a250d) * _0x1f295c.b) / _0x1f295c.d : 0;
  for (const _0x32d642 of Yi(_0x33fc1c, _0xead828, _0x186dd6, _0x57d119)) {
    const { side: _0x45a453, center: _0x5e5dc0, width: _0x26b100, height: _0xfeb1b5 } = _0x32d642;
    const _0x5b67a3 = _0x45a453 < 0;
    const _0x27cbd6 = _0xeefa73.lioncat
      ? (_0x542c1d ? _0x45a453 > 0 : _0x45a453 < 0)
        ? (_0xeefa73.irisRight ?? _0xeefa73.iris)
        : _0xeefa73.iris
      : _0x45a453 > 0
        ? (_0xeefa73.irisRight ?? _0xeefa73.iris)
        : _0xeefa73.iris;
    Vi(
      _0x3c3525,
      _0x33fc1c,
      _0x45a453,
      _0x5e5dc0,
      _0x26b100,
      _0xfeb1b5 * (_0xeefa73.golden || _0xeefa73.silver ? 1.07 : _0xeefa73.amshort ? 1.04 : 1),
      _0x27cbd6,
      _0x186dd6,
      _0xead828,
      _0xeefa73.bengal,
      _0xeefa73.lihua,
      _0xeefa73.golden,
      _0xeefa73.silver,
      _0xeefa73.amshort,
      _0xeefa73.lioncat,
    );
    if (!_0x5b67a3 && _0xead828 === 1) {
      continue;
    }
    const _0x6929eb = _0x5b67a3 ? _0x20bdfb : _0x504d3a;
    for (let _0x4ec366 = 0; _0x4ec366 < 3; _0x4ec366++) {
      const _0x301ad9 = 25 + _0x4ec366 * 5 + _0x33fc1c.keyboardReady * 6;
      const _0x3edbc1 = -0.6 + _0x4ec366 * 3.4;
      const _0x3d4c20 = _0x198446(
        _0x2cb031(_0x45a453 * (29 + _0x4ec366 * 0.5), _0x301ad9, 31),
        _0x5b67a3 ? -2 : 41,
        26 + _0x4ec366 * 5,
      );
      const _0x36d0d8 = _0x198446(
        _0x2cb031(_0x45a453 * 38, _0x301ad9 + _0x3edbc1 * 0.5 - 0.45, 40),
        _0x5b67a3 ? -13 : 41,
        26 + _0x4ec366 * 5,
      );
      const _0x25e3bb = _0x198446(
        _0x2cb031(_0x45a453 * (_0x4ec366 === 1 ? 48 : 46.5), _0x301ad9 + _0x3edbc1, 50),
        _0x5b67a3 ? -26 : 41,
        _0x5b67a3 ? 22 + _0x4ec366 * 8 : 26 + _0x4ec366 * 5,
      );
      if (_0x186dd6 > 0) {
        const [_0x45ea3f, _0x4ca01a] = _0x1eb1a1(_0x45a453 * (_0x4ec366 === 1 ? 9 : 7), _0x4ec366 * 2.3 - 2);
        const _0x1e7cf2 = _0x55d1f5[0] + _0x45ea3f * _0x452f56;
        const _0x15f0bc = _0x55d1f5[1] + _0x4ca01a * _0xec74fa;
        const _0x5c2c10 = (_0x4ec366 === 1 ? 34 : 31) * (_0x5b67a3 ? 1 - _0xead828 * 0.15 : 1 - _0xead828 * 0.78);
        const _0x144929 = (_0x4ec366 - 1) * 7;
        _0x6929eb.moveTo(...q(_0x3d4c20, [_0x1e7cf2, _0x15f0bc], _0x4c64b8));
        _0x6929eb.quadraticCurveTo(
          ...q(_0x36d0d8, [_0x1e7cf2 + _0x45a453 * _0x5c2c10 * 0.5, _0x15f0bc + _0x144929 * 0.35 - 1], _0x4c64b8),
          ...q(_0x25e3bb, [_0x1e7cf2 + _0x45a453 * _0x5c2c10, _0x15f0bc + _0x144929], _0x4c64b8),
        );
      } else {
        _0x6929eb.moveTo(..._0x3d4c20);
        _0x6929eb.quadraticCurveTo(..._0x36d0d8, ..._0x25e3bb);
      }
    }
  }
  if (_0x186dd6 > 0) {
    _0x3c3525.save();
    _0x3c3525.translate(..._0x55d1f5);
    _0x3c3525.scale(_0x185900, _0x29fd6e);
    _0x3c3525.beginPath();
    _0x3c3525.moveTo(..._0x1eb1a1(-14, -2));
    _0x3c3525.quadraticCurveTo(..._0x1eb1a1(-10, -9), ..._0x1eb1a1(0, -4));
    _0x3c3525.quadraticCurveTo(..._0x1eb1a1(11, -9), ..._0x1eb1a1(14, -1));
    _0x3c3525.bezierCurveTo(..._0x1eb1a1(15, 8), ..._0x1eb1a1(6, 11), ..._0x1eb1a1(0, 4));
    _0x3c3525.bezierCurveTo(..._0x1eb1a1(-7, 12), ..._0x1eb1a1(-17, 8), ..._0x1eb1a1(-14, -2));
    if (_0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver) {
      const _0x1c810d = _0x3c3525.createLinearGradient(0, -8, 0, 8);
      _0x1c810d.addColorStop(0, _0xeefa73.fur);
      _0x1c810d.addColorStop(
        0.45,
        _0xeefa73.silver ? "#eef1f6" : _0xeefa73.amshort ? ps : _0xeefa73.golden ? "#ffe2ab" : _0xeefa73.fur,
      );
      _0x1c810d.addColorStop(1, _0xeefa73.muzzle.fill);
      _0x3c3525.fillStyle = _0x1c810d;
    } else {
      _0x3c3525.fillStyle = _0xeefa73.muzzle.fill;
    }
    _0x3c3525.fill();
    _0x3c3525.strokeStyle = _0xeefa73.muzzle.stroke;
    _0x3c3525.lineWidth = 1.8;
    _0x3c3525.stroke();
    _0x3c3525.restore();
  }
  const _0x3aa9eb = Math.max(0, Math.min(1, _0x186dd6 / 0.65));
  const _0x58dd70 = 1 - _0x3aa9eb * _0x3aa9eb * (3 - _0x3aa9eb * 2);
  if (_0xeefa73.nose && _0x58dd70 > 0.01) {
    const [_0x1adc6e, _0xeeeab5] = _0x198446(_0x2cb031(0, _0x5c19fc + 14, 21), 33.2, 22.4);
    _0x3c3525.save();
    _0x3c3525.clip(_0x4c6285);
    _0x3c3525.globalAlpha *= _0x58dd70;
    if (_0xeefa73.golden || _0xeefa73.silver) {
      _0x3c3525.translate(_0x1adc6e, _0xeeeab5);
      _0x3c3525.scale(1.5 - _0xead828 * 0.4, 1.32);
      _0x3c3525.translate(-_0x1adc6e, -_0xeeeab5);
    } else if (_0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort) {
      _0x3c3525.translate(_0x1adc6e, _0xeeeab5);
      _0x3c3525.scale(1.9 - _0xead828 * 0.65, 1.45);
      _0x3c3525.translate(-_0x1adc6e, -_0xeeeab5);
    }
    const _0x4ef4e8 = _0xf9e5e1 * 3.1 + (2.5 - _0xf9e5e1 * 3.1) * _0xead828;
    const _0x1b367c = _0xf9e5e1 * 3.1 + (1.85 - _0xf9e5e1 * 3.1) * _0xead828;
    _0x3c3525.beginPath();
    _0x3c3525.moveTo(_0x1adc6e - _0x4ef4e8, _0xeeeab5 + _0xead828 * 0.3);
    _0x3c3525.quadraticCurveTo(_0x1adc6e, _0xeeeab5 - 2, _0x1adc6e + _0x1b367c, _0xeeeab5 - _0xead828 * 0.3);
    _0x3c3525.quadraticCurveTo(
      _0x1adc6e + _0xead828 * 0.2,
      _0xeeeab5 + 4.6,
      _0x1adc6e - _0x4ef4e8,
      _0xeeeab5 + _0xead828 * 0.3,
    );
    _0x3c3525.fillStyle = _0xeefa73.nose;
    _0x3c3525.fill();
    if (_0xeefa73.bengal || _0xeefa73.lihua || _0xeefa73.amshort || _0xeefa73.golden || _0xeefa73.silver) {
      _0x3c3525.strokeStyle = _0xeefa73.amshort
        ? ei
        : _0xeefa73.lihua
          ? Nn
          : _0xeefa73.golden
            ? Mn
            : _0xeefa73.silver
              ? Fn
              : pn;
      _0x3c3525.lineWidth = 1;
      _0x3c3525.stroke();
    }
    _0x3c3525.restore();
  }
  _0x3c3525.lineWidth = 1.35;
  for (const [_0x38b632, _0x13de5c] of [
    [_0x504d3a, 1 - _0xead828 * _0xead828],
    [_0x20bdfb, 1],
  ]) {
    if (_0x13de5c !== 0) {
      _0x3c3525.save();
      _0x3c3525.globalAlpha *= _0x13de5c;
      _0x3c3525.strokeStyle = _0xeefa73.tabby ? "#f2e4cd" : "#676269";
      _0x3c3525.stroke(_0x38b632);
      _0x3c3525.clip(_0x4c6285);
      _0x3c3525.strokeStyle = _0xeefa73.whisker;
      _0x3c3525.stroke(_0x38b632);
      _0x3c3525.restore();
    }
  }
  _0x3c3525.restore();
}
function q(_0x499c19, _0x42440b, _0x7c2821) {
  return [
    _0x499c19[0] + (_0x42440b[0] - _0x499c19[0]) * _0x7c2821,
    _0x499c19[1] + (_0x42440b[1] - _0x499c19[1]) * _0x7c2821,
  ];
}
function Oo(_0x108759, _0x23da5e, _0x325542, _0x32c7be) {
  const _0x41f59f = q(_0x108759, _0x23da5e, 0.5);
  const _0x34e6d2 = q(_0x23da5e, _0x325542, 0.5);
  const _0x561ce2 = q(_0x325542, _0x32c7be, 0.5);
  const _0x518523 = q(_0x41f59f, _0x34e6d2, 0.5);
  const _0x42a4c1 = q(_0x34e6d2, _0x561ce2, 0.5);
  return [_0x41f59f, _0x518523, q(_0x518523, _0x42a4c1, 0.5), _0x42a4c1, _0x561ce2, _0x32c7be];
}
function qo(_0x5e1fc6, _0x5ce46f, _0x1fa8b5, _0x4ba1d3 = 0, _0x17d5f8 = 0) {
  const _0x3fb3d5 = Math.hypot(_0x5ce46f.x - _0x5e1fc6.x, _0x5ce46f.y - _0x5e1fc6.y) || 1;
  const _0x2c311f = Math.hypot(_0x1fa8b5.x - _0x5ce46f.x, _0x1fa8b5.y - _0x5ce46f.y) || 1;
  const _0x6c884d = {
    x: (_0x5ce46f.x - _0x5e1fc6.x) / _0x3fb3d5,
    y: (_0x5ce46f.y - _0x5e1fc6.y) / _0x3fb3d5,
  };
  const _0x2c2b23 = {
    x: (_0x1fa8b5.x - _0x5ce46f.x) / _0x2c311f,
    y: (_0x1fa8b5.y - _0x5ce46f.y) / _0x2c311f,
  };
  const _0x266fdf = 10.2 - _0x17d5f8 * 2.4;
  const _0x40eee8 = 15 + _0x4ba1d3 * 7;
  const _0x58b5a5 = 6.5 + _0x4ba1d3 * 1.2;
  const _0x1ba325 = [_0x5e1fc6.x - _0x6c884d.y * _0x40eee8, _0x5e1fc6.y + _0x6c884d.x * _0x40eee8];
  const _0x4f80e1 = [_0x5e1fc6.x + _0x6c884d.y * _0x40eee8, _0x5e1fc6.y - _0x6c884d.x * _0x40eee8];
  const _0x7d5d9f = [
    _0x5ce46f.x - (_0x6c884d.y + _0x2c2b23.y) * _0x58b5a5,
    _0x5ce46f.y + (_0x6c884d.x + _0x2c2b23.x) * _0x58b5a5,
  ];
  const _0x551bef = [_0x5ce46f.x * 2 - _0x7d5d9f[0], _0x5ce46f.y * 2 - _0x7d5d9f[1]];
  const _0x4a4bf9 = [_0x1fa8b5.x - _0x2c2b23.y * _0x266fdf, _0x1fa8b5.y + _0x2c2b23.x * _0x266fdf];
  const _0x34622f = [_0x1fa8b5.x + _0x2c2b23.y * _0x266fdf, _0x1fa8b5.y - _0x2c2b23.x * _0x266fdf];
  const _0x4d94d5 = [_0x4a4bf9[0] + _0x2c2b23.x * 14, _0x4a4bf9[1] + _0x2c2b23.y * 14];
  const _0x146163 = [_0x34622f[0] + _0x2c2b23.x * 14, _0x34622f[1] + _0x2c2b23.y * 14];
  const _0x189d95 = {
    left: _0x1ba325,
    curveLeft: _0x7d5d9f,
    wristLeft: _0x4a4bf9,
    tipLeft: _0x4d94d5,
    tipRight: _0x146163,
    wristRight: _0x34622f,
    curveRight: _0x551bef,
    right: _0x4f80e1,
    width: _0x266fdf,
    direction: _0x2c2b23,
  };
  return _0x189d95;
}
function Rr(_0x431487, _0x434997, _0x3600ef) {
  const {
    left: _0x14acd6,
    curveLeft: _0x55cbf0,
    wristLeft: _0x464ac7,
    tipLeft: _0x3c6d7c,
    tipRight: _0x4b35f8,
    wristRight: _0x2120af,
    curveRight: _0x194267,
    right: _0x16bd9e,
    width: _0x1d8a18,
  } = qo(_0x431487, _0x434997, _0x3600ef);
  return {
    contour: [
      _0x14acd6,
      q(_0x14acd6, _0x55cbf0, 2 / 3),
      q(_0x464ac7, _0x55cbf0, 2 / 3),
      _0x464ac7,
      ...Oo(_0x464ac7, _0x3c6d7c, _0x4b35f8, _0x2120af),
      q(_0x2120af, _0x194267, 2 / 3),
      q(_0x16bd9e, _0x194267, 2 / 3),
      _0x16bd9e,
    ],
    width: _0x1d8a18,
  };
}
function Bo(_0x214a41, _0x4cdf3f, _0x3dfb6c, _0x3dd104, _0x1487d0 = 0) {
  const _0x510827 = qo(_0x214a41, _0x4cdf3f, _0x3dfb6c, _0x1487d0);
  const _0x44d4af = Math.max(0, Math.min(1, _0x3dd104 * 2));
  const _0x3457a7 = _0x44d4af * _0x44d4af * (3 - _0x44d4af * 2);
  const _0x44f346 = [];
  const _0x185f35 = [];
  const _0x2ca45f = (_0x3d6fe7, _0x1977cf, _0x2e6b34, _0x52a7b5) => [
    (1 - _0x52a7b5) ** 2 * _0x3d6fe7[0] +
      (1 - _0x52a7b5) * 2 * _0x52a7b5 * _0x1977cf[0] +
      _0x52a7b5 * _0x52a7b5 * _0x2e6b34[0],
    (1 - _0x52a7b5) ** 2 * _0x3d6fe7[1] +
      (1 - _0x52a7b5) * 2 * _0x52a7b5 * _0x1977cf[1] +
      _0x52a7b5 * _0x52a7b5 * _0x2e6b34[1],
  ];
  for (let _0x22cd93 = 0; _0x22cd93 <= 32; _0x22cd93++) {
    const _0x1faada = _0x22cd93 / 32;
    const _0x499bf4 = _0x2ca45f(
      [_0x214a41.x, _0x214a41.y],
      [_0x4cdf3f.x, _0x4cdf3f.y],
      [_0x3dfb6c.x, _0x3dfb6c.y],
      _0x1faada,
    );
    const _0x4b6116 = (_0x4cdf3f.x - _0x214a41.x) * (1 - _0x1faada) + (_0x3dfb6c.x - _0x4cdf3f.x) * _0x1faada;
    const _0x1c6719 = (_0x4cdf3f.y - _0x214a41.y) * (1 - _0x1faada) + (_0x3dfb6c.y - _0x4cdf3f.y) * _0x1faada;
    const _0x39e272 = Math.hypot(_0x4b6116, _0x1c6719);
    const _0x32a578 =
      _0x39e272 > 0.0001
        ? [-_0x1c6719 / _0x39e272, _0x4b6116 / _0x39e272]
        : [-_0x510827.direction.y, _0x510827.direction.x];
    _0x44f346.push(
      q(
        _0x2ca45f(_0x510827.left, _0x510827.curveLeft, _0x510827.wristLeft, _0x1faada),
        [_0x499bf4[0] + _0x32a578[0] * 11, _0x499bf4[1] + _0x32a578[1] * 11],
        _0x3457a7,
      ),
    );
    _0x185f35.push(
      q(
        _0x2ca45f(_0x510827.right, _0x510827.curveRight, _0x510827.wristRight, _0x1faada),
        [_0x499bf4[0] - _0x32a578[0] * 11, _0x499bf4[1] - _0x32a578[1] * 11],
        _0x3457a7,
      ),
    );
  }
  const _0x33e2b7 = {
    left: _0x44f346,
    right: _0x185f35,
  };
  return _0x33e2b7;
}
function Br(
  _0x4619a6,
  _0x3199a1,
  _0x4bff64,
  _0x6b3801,
  _0x3dc210,
  _0x117efa,
  _0x264687 = 0,
  _0x149103 = false,
  _0x529d23 = 0,
) {
  const {
    left: _0x54f2a1,
    curveLeft: _0x5d059e,
    wristLeft: _0x313271,
    tipLeft: _0x1f1cf2,
    tipRight: _0x6a5986,
    wristRight: _0x772f7e,
    curveRight: _0x2ed2bb,
    right: _0x362d5a,
    width: _0x4904d6,
    direction: _0x201785,
  } = qo(_0x3199a1, _0x4bff64, _0x6b3801, _0x3dc210, _0x264687);
  const _0x3782b6 = new Path2D();
  if (_0x529d23 > 0 && _0x264687 === 0) {
    const _0x14b78f = Bo(_0x3199a1, _0x4bff64, _0x6b3801, _0x529d23, _0x3dc210);
    _0x3782b6.moveTo(..._0x14b78f.left[0]);
    for (let _0x41b24b = 1; _0x41b24b < _0x14b78f.left.length; _0x41b24b++) {
      _0x3782b6.lineTo(..._0x14b78f.left[_0x41b24b]);
    }
    const _0xe4fde7 = _0x14b78f.left.length - 1;
    const _0x5eb9f0 = _0x14b78f.left[_0xe4fde7];
    const _0x1534a9 = _0x14b78f.right[_0xe4fde7];
    _0x3782b6.bezierCurveTo(
      _0x5eb9f0[0] + _0x201785.x * 14,
      _0x5eb9f0[1] + _0x201785.y * 14,
      _0x1534a9[0] + _0x201785.x * 14,
      _0x1534a9[1] + _0x201785.y * 14,
      ..._0x1534a9,
    );
    for (let _0x2006d7 = _0xe4fde7 - 1; _0x2006d7 >= 0; _0x2006d7--) {
      _0x3782b6.lineTo(..._0x14b78f.right[_0x2006d7]);
    }
  } else {
    _0x3782b6.moveTo(..._0x54f2a1);
    _0x3782b6.quadraticCurveTo(..._0x5d059e, ..._0x313271);
    _0x3782b6.bezierCurveTo(..._0x1f1cf2, ..._0x6a5986, ..._0x772f7e);
    _0x3782b6.quadraticCurveTo(..._0x2ed2bb, ..._0x362d5a);
  }
  if (_0x3dc210 > 0) {
    const _0x17f4df = _0x4904d6 + _0x3dc210 * 2;
    const _0x3c3e60 = new Path2D();
    _0x3c3e60.moveTo(-31, 8);
    _0x3c3e60.bezierCurveTo(-18, 8, -13, _0x17f4df, -5, _0x17f4df);
    _0x3c3e60.lineTo(0, _0x17f4df);
    _0x3c3e60.bezierCurveTo(14, _0x17f4df, 14, -_0x17f4df, 0, -_0x17f4df);
    _0x3c3e60.lineTo(-5, -_0x17f4df);
    _0x3c3e60.bezierCurveTo(-13, -_0x17f4df, -18, -8, -31, -8);
    _0x3c3e60.closePath();
    _0x3782b6.addPath(_0x3c3e60, {
      a: _0x201785.x,
      b: _0x201785.y,
      c: -_0x201785.y,
      d: _0x201785.x,
      e: _0x6b3801.x,
      f: _0x6b3801.y,
    });
  }
  ji(_0x4619a6, _0x3782b6, _0x3199a1, _0x4bff64, _0x6b3801, _0x4904d6, _0x117efa, _0x264687, undefined, _0x149103);
}
function Ji(_0x26750c, _0x54ac93, _0x2a7b02, _0x50c314, _0x2ad2ef) {
  const _0x4f3384 = _0x2ad2ef?.amount ?? 0;
  if (_0x54ac93.lioncat) {
    if (!_0x2ad2ef?.far || _0x4f3384 <= 0) {
      return "#ffffff";
    }
    const _0x285bf3 = _0x26750c.createLinearGradient(_0x2a7b02.x, _0x2a7b02.y, _0x50c314.x, _0x50c314.y);
    _0x285bf3.addColorStop(0, "#ffffff");
    _0x285bf3.addColorStop(0.28, oe("#ffffff", "#f3f6fa", _0x4f3384));
    _0x285bf3.addColorStop(1, oe("#ffffff", "#e8edf4", _0x4f3384));
    return _0x285bf3;
  }
  if (_0x54ac93.ragdoll && _0x2ad2ef && !_0x2ad2ef.far && _0x4f3384 > 0.02) {
    const _0x5735c6 = _0x26750c.createLinearGradient(_0x2a7b02.x, _0x2a7b02.y, _0x50c314.x, _0x50c314.y);
    _0x5735c6.addColorStop(0, "rgba(250, 248, 244, 0)");
    _0x5735c6.addColorStop(0.18, "rgba(250, 248, 244, 0.08)");
    _0x5735c6.addColorStop(0.38, "rgba(250, 248, 244, 0.82)");
    _0x5735c6.addColorStop(0.56, _0x54ac93.fur);
    _0x5735c6.addColorStop(1, _0x54ac93.fur);
    return _0x5735c6;
  }
  if ((_0x54ac93.calico || _0x54ac93.bluewhite) && _0x2ad2ef?.far && _0x4f3384 > 0.02) {
    const _0x3701ea = _0x26750c.createLinearGradient(_0x2a7b02.x, _0x2a7b02.y, _0x50c314.x, _0x50c314.y);
    _0x3701ea.addColorStop(0, _0x54ac93.fur);
    _0x3701ea.addColorStop(0.28, _0x54ac93.fur);
    _0x3701ea.addColorStop(0.62, oe(_0x54ac93.fur, "#eee9e1", _0x4f3384));
    _0x3701ea.addColorStop(1, oe(_0x54ac93.fur, "#e4ded5", _0x4f3384));
    return _0x3701ea;
  }
  if (!_0x54ac93.point && (!_0x2ad2ef?.far || _0x4f3384 === 0)) {
    return _0x54ac93.fur;
  }
  const _0x1c315b = _0x2ad2ef?.far;
  const _0x1f2246 = (_0x16f7e3, _0x216173) => _0x16f7e3 + (_0x216173 - _0x16f7e3) * _0x4f3384;
  const _0x3103d7 = _0x26750c.createLinearGradient(
    _0x1f2246(_0x2a7b02.x, _0x50c314.x),
    _0x1f2246(_0x2a7b02.y, _0x2ad2ef?.top ?? _0x2a7b02.y),
    _0x50c314.x,
    _0x1f2246(_0x50c314.y, _0x2ad2ef?.bottom ?? _0x50c314.y),
  );
  if (_0x54ac93.point) {
    const _0x4e6d14 = _0x1c315b ? Math.max(0, (_0x4f3384 - 0.9) * 10) : 0;
    _0x3103d7.addColorStop(0, oe(_0x54ac93.fur, "#b49a81", _0x4e6d14));
    _0x3103d7.addColorStop(_0x1f2246(0.22, 0.2), oe(_0x54ac93.fur, "#b1987e", _0x4e6d14));
    _0x3103d7.addColorStop(_0x1f2246(0.49, 0.57), oe("#d4c2ac", _0x1c315b ? "#ac9178" : _0x54ac93.fur, _0x4f3384));
    _0x3103d7.addColorStop(_0x1f2246(0.76, 0.85), oe("#856a55", _0x1c315b ? "#705945" : "#b8a18a", _0x4f3384));
    _0x3103d7.addColorStop(_0x1f2246(0.98, 1), oe(_0x54ac93.point, _0x1c315b ? "#584333" : "#79614c", _0x4f3384));
  } else if (_0x54ac93.farFur) {
    const _0x24b1c0 = _0x1c315b ? _0x4f3384 : 0;
    _0x3103d7.addColorStop(0, _0x54ac93.fur);
    _0x3103d7.addColorStop(0.28, oe(_0x54ac93.fur, _0x54ac93.farFur[0], _0x24b1c0));
    _0x3103d7.addColorStop(1, oe(_0x54ac93.fur, _0x54ac93.farFur[1], _0x24b1c0));
  } else if (_0x54ac93.light) {
    _0x3103d7.addColorStop(0, oe(_0x54ac93.fur, "#e3ded6", _0x4f3384));
    _0x3103d7.addColorStop(1, oe(_0x54ac93.fur, "#dad4cb", _0x4f3384));
  } else {
    _0x3103d7.addColorStop(0, oe(_0x54ac93.fur, "#211f22", _0x4f3384));
    _0x3103d7.addColorStop(1, oe(_0x54ac93.fur, "#171619", _0x4f3384));
  }
  return _0x3103d7;
}
function ji(
  _0x5a9058,
  _0x297909,
  _0x281327,
  _0x1aeb7d,
  _0x32c0e3,
  _0x45dff1,
  _0x45e697,
  _0x348d33 = 0,
  _0x311fff,
  _0xefa904 = false,
) {
  const _0x392253 = _0x311fff?.amount ?? 0;
  const _0x2a7d51 = 1 - _0x392253;
  const _0x58074d = q([_0x281327.x, _0x281327.y], [_0x1aeb7d.x, _0x1aeb7d.y], 0.48);
  const _0x15366f = q([_0x1aeb7d.x, _0x1aeb7d.y], [_0x32c0e3.x, _0x32c0e3.y], 0.48);
  const _0x104d39 = q(_0x58074d, _0x15366f, 0.48);
  const _0x2b752b = new Path2D();
  _0x2b752b.moveTo(..._0x104d39);
  _0x2b752b.quadraticCurveTo(..._0x15366f, _0x32c0e3.x, _0x32c0e3.y);
  const _0x50521c = _0x5a9058.createLinearGradient(_0x281327.x, _0x281327.y, _0x32c0e3.x, _0x32c0e3.y);
  const _0x287657 = _0x45e697.lihua
    ? "86,82,71"
    : _0x45e697.amshort
      ? "101,108,120"
      : _0x45e697.silver
        ? "83,89,101"
        : _0x45e697.bengal || _0x45e697.golden
          ? "84,54,32"
          : _0x45e697.tabby
            ? "142,96,62"
            : _0x45e697.point
              ? "104,84,68"
              : _0x45e697.farFur
                ? "50,57,69"
                : _0x45e697.lioncat
                  ? "154,163,176"
                  : _0x45e697.light
                    ? "158,152,144"
                    : _0x45e697.tuxedo
                      ? "140,136,144"
                      : "234,232,227";
  _0x50521c.addColorStop(0.24, `rgba(${_0x287657},0)`);
  _0x50521c.addColorStop(0.4, `rgba(${_0x287657},${_0x45e697.tabby ? 0.16 : 0.1})`);
  _0x50521c.addColorStop(0.56, `rgba(${_0x287657},${_0x45e697.tabby ? 0.56 : 0.4})`);
  _0x50521c.addColorStop(0.74, `rgba(${_0x287657},${_0x45e697.tabby ? 0.88 : 0.76})`);
  _0x50521c.addColorStop(
    1,
    _0x45e697.point ||
      _0x45e697.tabby ||
      _0x45e697.bengal ||
      _0x45e697.lihua ||
      _0x45e697.amshort ||
      _0x45e697.golden ||
      _0x45e697.silver ||
      _0x45e697.light
      ? _0x45e697.edge
      : _0x45e697.tuxedo
        ? "#8c8890"
        : "#eeece6",
  );
  _0x5a9058.save();
  _0x5a9058.globalAlpha *= _0x2a7d51 * (1 - _0x348d33 * 0.83);
  _0x5a9058.strokeStyle = _0x50521c;
  _0x5a9058.lineWidth = 3.6;
  _0x5a9058.stroke(_0x297909);
  if (_0x2a7d51 > 0) {
    _0x5a9058.lineWidth = (_0x45dff1 * 2 + 3.6) * _0x2a7d51;
    _0x5a9058.stroke(_0x2b752b);
  }
  _0x5a9058.restore();
  const _0x39ac17 = _0x311fff?.bottom ?? _0x32c0e3.y;
  const _0x5ce2cd = _0x311fff?.far ? Math.max(0, (_0x392253 - 0.68) / 0.32) : 0;
  const _0x1d5ea7 = (_0x281327.x + _0x32c0e3.x) * 0.5;
  const _0xb8fd99 = (_0x281327.y + _0x32c0e3.y) * 0.5;
  const _0x39575e = (_0x1aeb7d.x - _0x1d5ea7) * 0.42 * _0x2a7d51;
  const _0xbc5fab = (_0x1aeb7d.y - _0xb8fd99) * 0.42 * _0x2a7d51;
  const _0x14cb43 = q([_0x281327.x + _0x39575e, _0x281327.y + _0xbc5fab], [_0x32c0e3.x, _0x39ac17 - 66], _0x392253);
  const _0x414aa0 = [
    _0x32c0e3.x + _0x39575e * 0.35,
    _0x32c0e3.y + _0xbc5fab * 0.35 + (_0x39ac17 - _0x32c0e3.y) * _0x392253,
  ];
  const _0x11ed8a =
    _0x45e697.bengal || _0x45e697.lihua || _0x45e697.amshort || _0x45e697.golden || _0x45e697.silver
      ? (_0x45e697.amshort ? ni : _0x45e697.lihua ? In : _0x45e697.golden ? $n : _0x45e697.silver ? Hn : vn)(
          _0x5a9058,
          _0x14cb43,
          _0x414aa0,
          _0x5ce2cd,
          _0x2a7d51,
        )
      : _0x45e697.tabby
        ? Mi(
            _0x5a9058,
            q([_0x281327.x, _0x281327.y], [_0x32c0e3.x, _0x39ac17 - 66], _0x392253),
            [_0x32c0e3.x, _0x32c0e3.y + (_0x39ac17 - _0x32c0e3.y) * _0x392253],
            !!_0xefa904,
            _0x5ce2cd,
            true,
          )
        : _0x45e697.tuxedo
          ? Li(
              _0x5a9058,
              q([_0x281327.x, _0x281327.y], [_0x32c0e3.x, _0x39ac17 - 66], _0x392253),
              [_0x32c0e3.x, _0x32c0e3.y + (_0x39ac17 - _0x32c0e3.y) * _0x392253],
              _0xefa904,
              _0x5ce2cd,
              true,
            )
          : Ji(_0x5a9058, _0x45e697, _0x281327, _0x32c0e3, _0x311fff);
  _0x5a9058.fillStyle = _0x11ed8a;
  _0x5a9058.fill(_0x297909);
  if (_0x2a7d51 > 0) {
    _0x5a9058.strokeStyle = _0x11ed8a;
    _0x5a9058.lineWidth = _0x45dff1 * 2 * _0x2a7d51;
    _0x5a9058.stroke(_0x2b752b);
  }
  if (
    (_0x45e697.golden || _0x45e697.silver || _0x45e697.amshort) &&
    (!_0x311fff || !_0x311fff.far || _0x2a7d51 > 0.5)
  ) {
    Zi(_0x5a9058, _0x297909, _0x281327, _0x32c0e3, _0x45e697);
  }
  if (_0x311fff && _0x392253 > 0) {
    const _0x5d1d65 = _0x5a9058.createLinearGradient(_0x281327.x, _0x281327.y, _0x32c0e3.x, _0x32c0e3.y);
    if (
      _0x45e697.tabby ||
      _0x45e697.tuxedo ||
      _0x45e697.bengal ||
      _0x45e697.lihua ||
      _0x45e697.amshort ||
      _0x45e697.golden ||
      _0x45e697.silver
    ) {
      _0x5d1d65.addColorStop(_0x2a7d51 * 0.36 + _0x392253 * 0.34, _0x45e697.edge + "00");
      _0x5d1d65.addColorStop(_0x2a7d51 * 0.58 + _0x392253 * 0.6, _0x45e697.edge);
    } else {
      const _0x46f565 = Math.max(0, (_0x392253 - 0.88) / 0.12);
      _0x5d1d65.addColorStop(
        0,
        _0x45e697.edge +
          Math.round(_0x46f565 * 255)
            .toString(16)
            .padStart(2, "0"),
      );
      _0x5d1d65.addColorStop(0.24 + _0x2a7d51 * 0.42, _0x45e697.edge);
    }
    _0x5a9058.save();
    _0x5a9058.globalAlpha *= _0x392253;
    _0x5a9058.strokeStyle = _0x5d1d65;
    _0x5a9058.lineWidth = _0x311fff.far ? 1.7 : 1.9;
    _0x5a9058.stroke(_0x297909);
    _0x5a9058.restore();
  }
  if (_0x348d33 > 0) {
    for (const _0x4cc6b3 of [-1, 0, 1]) {
      ze(
        _0x5a9058,
        _0x32c0e3.x + _0x4cc6b3 * 5.4 * _0x348d33,
        _0x32c0e3.y + (_0x4cc6b3 === 0 ? 5.5 : 4) * _0x348d33,
        _0x348d33 * 4.8,
        _0x348d33 * 5.1,
        _0x45e697.bengal || _0x45e697.lihua || _0x45e697.amshort || _0x45e697.golden || _0x45e697.silver
          ? _0x45e697.amshort
            ? Ut
            : _0x45e697.lihua
              ? zo
              : _0x45e697.golden
                ? Io
                : _0x45e697.silver
                  ? Go
                  : Wo
          : _0x45e697.tabby
            ? St
            : _0x45e697.tuxedo
              ? Ne
              : (_0x45e697.point ?? _0x45e697.fur),
      );
    }
  }
}
const er = "/assets/r-Bh9MpIJ0.wav";
const tr = "/assets/r-C6CfiewP.wav";
const or = "/assets/r-oA6fP-ra.wav";
const ar = "/assets/r-Cz-KoJKX.wav";
const sr = "/assets/r-CUf1JhZ5.wav";
const nr = {
  mahjong: er,
  "mx-clear": tr,
  "mx-blue": or,
  crisp: ar,
  g502: sr,
};
const ir = 8000;
const rr = 0.25;
class Ps {
  constructor() {
    this.decoded = new Map();
    this.loading = new Map();
    this.sources = new Map();
    this.revisions = {
      default: 0,
      keyboard: 0,
      mouse: 0,
    };
  }
  ensureContext() {
    if (this.context) {
      const _0xe7a785 =
        typeof this.context.outputLatency == "number" &&
        Number.isFinite(this.context.outputLatency) &&
        this.context.outputLatency > rr;
      if (this.context.state === "closed" || _0xe7a785) {
        this.resetContext();
      }
    }
    this.context ||= new AudioContext({
      latencyHint: "interactive",
    });
    return this.context;
  }
  stopKeepWarm() {
    if (this.keepWarmTimer !== undefined) {
      clearTimeout(this.keepWarmTimer);
      this.keepWarmTimer = undefined;
    }
    if (this.keepWarmOsc) {
      try {
        this.keepWarmOsc.stop();
      } catch {}
      try {
        this.keepWarmOsc.disconnect();
      } catch {}
      this.keepWarmOsc = undefined;
    }
    if (this.keepWarmGain) {
      try {
        this.keepWarmGain.disconnect();
      } catch {}
      this.keepWarmGain = undefined;
    }
  }
  touchKeepWarm(_0x1f7b66) {
    if (_0x1f7b66.state === "running") {
      if (!this.keepWarmOsc || !this.keepWarmGain) {
        try {
          const _0x38d271 = _0x1f7b66.createGain();
          _0x38d271.gain.value = 0;
          const _0x166d34 = _0x1f7b66.createOscillator();
          _0x166d34.frequency.value = 1;
          _0x166d34.connect(_0x38d271).connect(_0x1f7b66.destination);
          _0x166d34.start();
          this.keepWarmOsc = _0x166d34;
          this.keepWarmGain = _0x38d271;
        } catch {
          this.stopKeepWarm();
          return;
        }
      }
      if (this.keepWarmTimer !== undefined) {
        clearTimeout(this.keepWarmTimer);
      }
      this.keepWarmTimer = setTimeout(() => this.stopKeepWarm(), ir);
    }
  }
  resetContext() {
    this.stopKeepWarm();
    for (const _0x3e5403 of this.sources.keys()) {
      try {
        _0x3e5403.stop();
      } catch {}
    }
    this.sources.clear();
    if (this.context) {
      this.context.close().catch(() => {});
      this.context = undefined;
    }
    this.decoded.clear();
    this.loading.clear();
  }
  loadBuffer(_0x592ff3, _0x20c804) {
    const _0x1cc3e5 = this.decoded.get(_0x20c804);
    if (_0x1cc3e5) {
      return Promise.resolve(_0x1cc3e5);
    }
    let _0x40b321 = this.loading.get(_0x20c804);
    if (!_0x40b321) {
      _0x40b321 = fetch(nr[_0x20c804])
        .then((_0x7c8552) => {
          if (!_0x7c8552.ok) {
            throw new Error("无法读取键鼠音效");
          }
          return _0x7c8552.arrayBuffer();
        })
        .then((_0x116ac7) => _0x592ff3.decodeAudioData(_0x116ac7))
        .then((_0x2eeb04) => {
          if (this.context === _0x592ff3) {
            this.decoded.set(_0x20c804, _0x2eeb04);
            this.loading.delete(_0x20c804);
          }
          return _0x2eeb04;
        })
        .catch((_0x23418d) => {
          this.loading.delete(_0x20c804);
          throw _0x23418d;
        });
      this.loading.set(_0x20c804, _0x40b321);
    }
    return _0x40b321;
  }
  startBuffer(_0x850c66, _0x3bd569, _0x104d76, _0x485463) {
    this.touchKeepWarm(_0x850c66);
    const _0x1e96e9 = _0x850c66.createGain();
    _0x1e96e9.gain.value = _0x104d76 / 100;
    const _0x91da0f = _0x850c66.createBufferSource();
    _0x91da0f.buffer = _0x3bd569;
    _0x91da0f.connect(_0x1e96e9).connect(_0x850c66.destination);
    this.sources.set(_0x91da0f, _0x485463);
    _0x91da0f.onended = () => {
      this.sources.delete(_0x91da0f);
      _0x91da0f.disconnect();
      _0x1e96e9.disconnect();
    };
    _0x91da0f.start(0);
  }
  preload(_0x172812) {
    const _0xe18ffd = this.ensureContext();
    this.loadBuffer(_0xe18ffd, _0x172812).catch(() => {});
  }
  async play(_0x44961d, _0x138359, _0x2f5335 = "default") {
    if (_0x138359 <= 0) {
      return;
    }
    const _0x3730f9 = this.ensureContext();
    const _0x301e88 = this.decoded.get(_0x44961d);
    if (_0x301e88 && _0x3730f9.state === "running") {
      this.startBuffer(_0x3730f9, _0x301e88, _0x138359, _0x2f5335);
      return;
    }
    const _0x250cae = this.revisions[_0x2f5335];
    const _0x52c173 = performance.now();
    const [_0x33cd95] = await Promise.all([
      this.loadBuffer(_0x3730f9, _0x44961d),
      _0x3730f9.state === "running" ? undefined : _0x3730f9.resume(),
    ]);
    if (
      _0x250cae === this.revisions[_0x2f5335] &&
      !(performance.now() - _0x52c173 > 200) &&
      this.context === _0x3730f9
    ) {
      this.startBuffer(_0x3730f9, _0x33cd95, _0x138359, _0x2f5335);
    }
  }
  stop(_0x5201e5) {
    if (_0x5201e5) {
      this.revisions[_0x5201e5]++;
      for (const [_0x10c517, _0x2ea893] of this.sources) {
        if (_0x2ea893 === _0x5201e5) {
          try {
            _0x10c517.stop();
          } catch {}
          this.sources.delete(_0x10c517);
        }
      }
      return;
    }
    this.revisions.default++;
    this.revisions.keyboard++;
    this.revisions.mouse++;
    for (const _0x37100c of this.sources.keys()) {
      try {
        _0x37100c.stop();
      } catch {}
    }
    this.sources.clear();
    this.stopKeepWarm();
  }
  dispose() {
    this.stop();
    this.resetContext();
  }
}
class Ar {
  constructor() {
    this.player = new Ps();
    this.lastPulse = 0;
    this.blocked = false;
  }
  configure(_0x537ce6, _0x2dd887) {
    for (const _0x5c2470 of ["keyboard", "mouse"]) {
      if (
        _0x2dd887.paused ||
        _0x2dd887.privacyMode ||
        _0x537ce6[`${_0x5c2470}Sound`] !== _0x2dd887[`${_0x5c2470}Sound`] ||
        _0x537ce6[`${_0x5c2470}Tone`] !== _0x2dd887[`${_0x5c2470}Tone`] ||
        _0x537ce6[`${_0x5c2470}Volume`] !== _0x2dd887[`${_0x5c2470}Volume`]
      ) {
        this.player.stop(_0x5c2470);
      }
    }
    if (!_0x2dd887.paused && !_0x2dd887.privacyMode) {
      if (_0x2dd887.keyboardSound) {
        this.player.preload(_0x2dd887.keyboardTone);
      }
      if (_0x2dd887.mouseSound) {
        this.player.preload(_0x2dd887.mouseTone);
      }
    }
  }
  receive(_0x4941d7, _0x191ad6, _0x5e18ba) {
    const _0xd249d8 =
      !_0x5e18ba ||
      _0x4941d7.privacy ||
      _0x4941d7.systemPrivacy ||
      _0x4941d7.paused ||
      _0x191ad6.paused ||
      _0x191ad6.privacyMode;
    if (_0xd249d8 && !this.blocked) {
      this.player.stop();
    }
    this.blocked = !!_0xd249d8;
    const _0x140ad = Date.now();
    for (const _0x45b23c of _0x4941d7.pulses) {
      if (
        _0x45b23c.id <= this.lastPulse ||
        ((this.lastPulse = _0x45b23c.id),
        _0xd249d8 || _0x140ad - _0x45b23c.atMs > 200 || _0x45b23c.code.startsWith("Wheel"))
      ) {
        continue;
      }
      const _0x25a30f = _0x45b23c.code.startsWith("Mouse") ? "mouse" : "keyboard";
      if (_0x191ad6[`${_0x25a30f}Sound`]) {
        this.player
          .play(_0x191ad6[`${_0x25a30f}Tone`], _0x191ad6[`${_0x25a30f}Volume`], _0x25a30f)
          .catch((_0x1878d9) => console.warn("键鼠音效播放失败", _0x1878d9));
      }
    }
  }
  dispose() {
    this.player.dispose();
  }
}
const _0x3cd035 = {
  match: /^网络不通，无法获取更新信息$/,
  en: () => "No network connection — could not fetch update info.",
};
const _0x27d09e = {
  match: /^读取更新信息失败$/,
  en: () => "Could not read the update info.",
};
const _0x1b58cb = {
  match: /^更新信息体积异常$/,
  en: () => "The update info has an unexpected size.",
};
const _0x36ee33 = {
  match: /^更新信息编码异常$/,
  en: () => "The update info could not be decoded.",
};
const _0x22c31e = {
  match: /^更新信息格式不正确$/,
  en: () => "The update info is malformed.",
};
const _0x3992f1 = {
  match: /^更新信息里的版本号无效$/,
  en: () => "The update info has an invalid version number.",
};
const _0x5d5495 = {
  match: /^更新信息未通过签名校验，已停止$/,
  en: () => "Update info failed signature verification; the update was stopped.",
};
const _0x1a48bd = {
  match: /^内置公钥损坏$/,
  en: () => "The built-in public key is corrupted.",
};
const _0x3bd2bd = {
  match: /^内置公钥长度不对$/,
  en: () => "The built-in public key has the wrong length.",
};
const _0x570d6d = {
  match: /^内置公钥无效$/,
  en: () => "The built-in public key is invalid.",
};
const _0xef36a0 = {
  match: /^更新签名格式不正确$/,
  en: () => "The update signature is malformed.",
};
const _0x3c7e9e = {
  match: /^更新签名长度不正确$/,
  en: () => "The update signature has the wrong length.",
};
const _0x10724f = {
  match: /^无法初始化网络$/,
  en: () => "Could not initialise networking.",
};
const _0x210e3a = {
  match: /^请先检查更新$/,
  en: () => "Check for updates first.",
};
const _0x58ce13 = {
  match: /^当前系统没有对应的安装包$/,
  en: () => "There is no installer for this system.",
};
const _0x190e60 = {
  match: /^下载文件名不合法$/,
  en: () => "The download file name is not valid.",
};
const _0x13cd35 = {
  match: /^下载请求失败$/,
  en: () => "The download request failed.",
};
const _0x593826 = {
  match: /^无法写入下载目录$/,
  en: () => "Could not write to the download folder.",
};
const _0x4e0a79 = {
  match: /^已取消下载$/,
  en: () => "The download was cancelled.",
};
const _0x55f993 = {
  match: /^下载中断$/,
  en: () => "The download was interrupted.",
};
const _0x3e9286 = {
  match: /^写入下载文件失败$/,
  en: () => "Could not write the downloaded file.",
};
const _0x2bcf4a = {
  match: /^下载的文件大小不正确，已删除$/,
  en: () => "The downloaded file had the wrong size and was deleted.",
};
const _0x3f54bc = {
  match: /^文件校验失败，已删除，请重新下载$/,
  en: () => "File verification failed and the file was deleted; please download again.",
};
const _0x53e428 = {
  match: /^无法保存下载的文件$/,
  en: () => "Could not save the downloaded file.",
};
const _0x2290d6 = {
  match: /^选择安装包保存位置$/,
  en: () => "Choose where to save the installer",
};
const _0x11bd5b = {
  match: /^已取消选择保存位置$/,
  en: () => "No save location was chosen.",
};
const _0x484544 = {
  match: /^文件不存在$/,
  en: () => "File not found.",
};
const _0x436167 = {
  match: /^无法打开访达$/,
  en: () => "Could not open Finder.",
};
const _0x28a9a9 = {
  match: /^无法打开资源管理器$/,
  en: () => "Could not open File Explorer.",
};
const _0x1c3c5c = {
  match: /^当前系统暂不支持$/,
  en: () => "Not supported on this system.",
};
const _0x26bbb3 = {
  match: /^不允许打开该地址$/,
  en: () => "That address is not allowed.",
};
const _0x5b960c = {
  match: /^无法打开浏览器$/,
  en: () => "Could not open the browser.",
};
const _0xc16f9d = {
  match: /^当前系统不支持$/,
  en: () => "Launch at login is not supported on this system.",
};
const _0x17dc1e = {
  match: /^系统没有接受这个设置$/,
  en: () => "The system did not accept the change.",
};
const _0x525654 = {
  match: /^无法读取开机自启状态$/,
  en: () => "Could not read the launch-at-login state.",
};
const _0x2c6d48 = {
  match: /^无法确认开机自启状态$/,
  en: () => "Could not confirm the launch-at-login state.",
};
const _0x1a5f0f = {
  match: /^当前是从磁盘映像或临时位置运行的，请先把 Clack Clack 拖进「应用程序」文件夹再开启$/,
  en: () => "Clack Clack is running from a disk image or temporary location. Drag it to the Applications folder first.",
};
const _0x313d9f = {
  match: /^请选择应用程序（\.app 包）$/,
  en: () => "Please choose an application (.app bundle).",
};
const _0x4e7b22 = {
  match: /^无法读取这个应用的标识$/,
  en: () => "Could not read this app’s identifier.",
};
const _0xe198f7 = {
  match: /^无法读取文件名$/,
  en: () => "Could not read the file name.",
};
const _0x1753cd = {
  match: /^当前系统无法创建 Canvas 2D 画布。$/,
  en: () => "This system could not create a Canvas 2D context.",
};
const _0x3b1741 = {
  match: /^这次操作没有完成，请从菜单栏重试。$/,
  en: () => "That didn’t work — try again from the menu bar.",
};
const lr = [
  _0x3cd035,
  {
    match: /^更新服务返回 (\d+)$/,
    en: (_0x23f716) => `The update service returned a ${_0x23f716[1]} error.`,
  },
  _0x27d09e,
  _0x1b58cb,
  _0x36ee33,
  _0x22c31e,
  _0x3992f1,
  _0x5d5495,
  _0x1a48bd,
  _0x3bd2bd,
  _0x570d6d,
  _0xef36a0,
  _0x3c7e9e,
  _0x10724f,
  _0x210e3a,
  _0x58ce13,
  _0x190e60,
  _0x13cd35,
  {
    match: /^下载失败，服务器返回 (\d+)$/,
    en: (_0x2b60d3) => `The download failed — the server returned a ${_0x2b60d3[1]} error.`,
  },
  _0x593826,
  _0x4e0a79,
  _0x55f993,
  _0x3e9286,
  _0x2bcf4a,
  _0x3f54bc,
  _0x53e428,
  _0x2290d6,
  _0x11bd5b,
  _0x484544,
  _0x436167,
  _0x28a9a9,
  _0x1c3c5c,
  _0x26bbb3,
  _0x5b960c,
  _0xc16f9d,
  _0x17dc1e,
  _0x525654,
  _0x2c6d48,
  _0x1a5f0f,
  _0x313d9f,
  _0x4e7b22,
  _0xe198f7,
  _0x1753cd,
  _0x3b1741,
];
function vo(_0x1e408d) {
  if (_0x3ddd06() === "zh") {
    return _0x1e408d;
  }
  for (const _0x29f1fd of lr) {
    const _0x2d51e0 = _0x1e408d.match(_0x29f1fd.match);
    if (_0x2d51e0) {
      return _0x29f1fd.en(_0x2d51e0);
    }
  }
  return _0x1e408d;
}
const Ao = {
  black: {
    filter: "solid",
    tag: "solid",
  },
  wangcai: {
    filter: "solid",
    tag: "solid",
  },
  blue: {
    filter: "solid",
    tag: "solid",
  },
  tuxedo: {
    filter: "solid",
    tag: "bicolor",
  },
  bluewhite: {
    filter: "solid",
    tag: "bicolor",
  },
  huangzongzi: {
    filter: "tabby",
    tag: "tabby",
  },
  lihua: {
    filter: "tabby",
    tag: "tabby",
  },
  bengal: {
    filter: "tabby",
    tag: "tabby",
  },
  amshort: {
    filter: "tabby",
    tag: "tabby",
  },
  calico: {
    filter: "tabby",
    tag: "calico",
  },
  golden: {
    filter: "shaded",
    tag: "shaded",
  },
  silver: {
    filter: "shaded",
    tag: "shaded",
  },
  siamese: {
    filter: "shaded",
    tag: "point",
  },
  ragdoll: {
    filter: "longhair",
    tag: "longhair",
  },
  lioncat: {
    filter: "longhair",
    tag: "longhair",
  },
};
function dr(_0x33992d) {
  const _0xe4e43e = new Set();
  const _0x4852f4 = [];
  for (const _0x20b93b of _0x33992d) {
    if (_0x20b93b in Ao && !_0xe4e43e.has(_0x20b93b)) {
      _0xe4e43e.add(_0x20b93b);
      _0x4852f4.push(_0x20b93b);
    }
  }
  for (const _0x5b9cca of _0x3192fc) {
    if (!_0xe4e43e.has(_0x5b9cca)) {
      _0xe4e43e.add(_0x5b9cca);
      _0x4852f4.push(_0x5b9cca);
    }
  }
  return _0x4852f4;
}
function ur(_0x589ff2, _0xa72eac) {
  const _0x2c204f = _0x589ff2.trim();
  const _0x4e9ad0 = _0xa72eac.trim();
  if (!/^\d{1,2}$/.test(_0x2c204f) || !/^\d{1,2}$/.test(_0x4e9ad0)) {
    return null;
  }
  const _0x13b23e = Number(_0x2c204f);
  const _0x249845 = Number(_0x4e9ad0);
  if (_0x13b23e < 0 || _0x13b23e > 23 || _0x249845 < 0 || _0x249845 > 59) {
    return null;
  } else {
    return `${String(_0x13b23e).padStart(2, "0")}:${String(_0x249845).padStart(2, "0")}`;
  }
}
function hr(_0x31e32b, _0x2a6e4b) {
  if (_0x31e32b.includes(_0x2a6e4b)) {
    return null;
  } else {
    return [..._0x31e32b, _0x2a6e4b].sort((_0x47c9a8, _0x477d6c) => _0x47c9a8.localeCompare(_0x477d6c));
  }
}
const Ia = new Map();
let Ie = null;
function fr(_0x2c1ecb) {
  const _0x2f54bf = Ia.get(_0x2c1ecb);
  if (_0x2f54bf) {
    return _0x2f54bf;
  }
  if (typeof document === "undefined") {
    return "";
  }
  if (!Ie) {
    Ie = new dn(_0x2182f5).pose;
    Ie.gaze = {
      x: 0,
      y: 0,
    };
    Ie.headYaw = 0;
    Ie.headPitch = 0;
  }
  const _0x5bd75c = document.createElement("canvas");
  _0x5bd75c.width = 240;
  _0x5bd75c.height = 206;
  const _0x1cae82 = _0x5bd75c.getContext("2d");
  if (!_0x1cae82) {
    return "";
  }
  const _0x599a8f = $s[_0x2c1ecb];
  _0x1cae82.save();
  _0x1cae82.translate(-70.80000000000001, 1.5999999999999943);
  _0x1cae82.scale(0.8, 0.8);
  Oi(_0x1cae82, Ie, _0x599a8f);
  Ui(_0x1cae82, Ie, _0x599a8f);
  if (_0x599a8f.tabby || _0x599a8f.tuxedo || _0x599a8f.ragdoll) {
    Hi(_0x1cae82, Ie, _0x599a8f);
  }
  Xi(_0x1cae82, Ie, _0x599a8f, 0, 0);
  _0x1cae82.restore();
  const _0x384b3c = _0x5bd75c.toDataURL("image/png");
  Ia.set(_0x2c1ecb, _0x384b3c);
  return _0x384b3c;
}
const cr = "/assets/r-aRLm1GxX.jpg";
const pr =
  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.5 4.5C11 2 4 7 5 13c.6 3.9 4.9 6.1 8.5 4.2C18 14.9 19.5 9.9 19.5 4.5Z" fill="currentColor" opacity=".22"/><path d="M5 20c2-5 5-8 10-11M19.5 4.5C11 2 4 7 5 13c.6 3.9 4.9 6.1 8.5 4.2C18 14.9 19.5 9.9 19.5 4.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const br =
  '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
const za = "https://gitee.com/chingyim/clack-clack";
const Ga = "https://github.com/Chingyim/Clack-Clack";
function Ka(_0x3ed549) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${_0x3ed549}"/></svg>`;
}
const mo = ["keyboard", "mouse"];
function gr(_0xffe324, _0x10387a) {
  const _0x28e94a = _0x114142();
  const _0x585e6f = _0x3ddd06();
  const _0x34efc8 = [
    {
      id: "general",
      title: _0x28e94a.pages.general,
      path: "M4 6h6m4 0h6M4 12h10m4 0h2M4 18h2m4 0h10 M10 3.5v5m4 1v5m-8 1v5",
    },
    {
      id: "cats",
      title: _0x28e94a.pages.cats,
      path: "M8.5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm7 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5.5 15a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Zm13 0a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM12 13.5c-2.8 0-4.8 1.9-4.8 4.1 0 1.4 1.1 2.4 2.5 2.4 1 0 1.6-.4 2.3-.4s1.3.4 2.3.4c1.4 0 2.5-1 2.5-2.4 0-2.2-2-4.1-4.8-4.1Z",
    },
    {
      id: "input",
      title: _0x28e94a.pages.input,
      path: "M4 6.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V8A1.5 1.5 0 0 1 4 6.5Z M6.5 10h.1m3.5 0h.1m3.5 0h.1m3.5 0h.1M7 14h.1m3 0h6",
    },
    {
      id: "privacy",
      title: _0x28e94a.pages.privacyNav,
      path: "M12 2.8c2.8 2 5.6 3.2 8 3.6v5.3c0 4.9-3.6 8.1-8 10.2-4.4-2.1-8-5.3-8-10.2V6.4c2.4-.4 5.2-1.6 8-3.6Z M8.7 11.9l2.2 2.2 4.6-4.6",
    },
    {
      id: "about",
      title: _0x28e94a.pages.about,
      path: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 8.2v.1m0 3.2v5.5",
    },
    {
      id: "coffee",
      title: _0x28e94a.pages.coffee,
      path: "M4.5 9h11.5v5.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5V9Z M16 10.5h2a2.5 2.5 0 0 1 0 5h-2 M8 5.5c0-1 .8-1.5.8-2.5 M12 5.5c0-1 .8-1.5.8-2.5",
    },
  ];
  const _0x15d0de = {
    handoverAnimation: _0x28e94a.general.handoverAnimation,
    autoSwap: _0x28e94a.general.autoSwap,
    autoSwapFavoritesOnly: [_0x28e94a.cats.scheduleTitle, _0x28e94a.cats.scheduleNote],
    keyboardSound: _0x28e94a.input.keyboardSound,
    mouseSound: _0x28e94a.input.mouseSound,
    duelVoice: _0x28e94a.general.duelVoice,
    mirrorMode: _0x28e94a.general.mirrorMode,
    showOnAllSpaces: _0x28e94a.general.showOnAllSpaces,
    alwaysOnTop: _0x28e94a.general.alwaysOnTop,
    hoverFade: _0x28e94a.general.hoverFade,
    clickThrough: _0x28e94a.general.clickThrough,
    reducedMotion: _0x28e94a.general.reducedMotion,
    christmasTestMode: _0x28e94a.general.christmasTestMode,
    paused: _0x28e94a.input.paused,
    showKeyBubbles: _0x28e94a.input.keyBubbles,
    showKeyLabels: _0x28e94a.input.keyLabels,
    showNumpad: _0x28e94a.input.numpad,
    privacyMode: _0x28e94a.privacy.privacyMode,
    hideInFullscreen: _0x28e94a.general.workMode,
  };
  const _0x279577 = _0x28e94a.general.workMode[1];
  function _0x41f100(_0x259558, _0x1acf99) {
    const [_0x38ebc9, _0x298971] = _0x15d0de[_0x259558];
    return `<div class="pref-row">
      <div><span class="pref-label" id="label-${_0x259558}">${_0x38ebc9}</span><p id="note-${_0x259558}">${_0x1acf99 ?? _0x298971}</p></div>
      <button class="switch" type="button" role="switch" aria-checked="false"
        aria-labelledby="label-${_0x259558}" aria-describedby="note-${_0x259558}" data-setting="${_0x259558}"><span></span></button>
    </div>`;
  }
  function _0x21fc88(_0x358965) {
    const _0x1c20cc = _0x358965 === "keyboard" ? _0xca2a1a : _0xe8358c;
    const _0x4de6cc = _0x358965 === "keyboard" ? _0x28e94a.input.keyboardTone : _0x28e94a.input.mouseTone;
    const _0x3c47f5 = _0x358965 === "keyboard" ? _0x28e94a.input.keyboardVolume : _0x28e94a.input.mouseVolume;
    const _0x5b0344 = _0x358965 === "keyboard" ? _0x28e94a.input.previewKeyboard : _0x28e94a.input.previewMouse;
    return `<div class="pref-group">
      ${_0x41f100(`${_0x358965}Sound`)}
      <div class="pref-row">
        <label class="pref-label" for="${_0x358965}-tone">${_0x4de6cc}</label>
        <div class="sound-options">
          <select class="breed-select" id="${_0x358965}-tone">
            ${Object.entries(_0x1c20cc)
              .map(
                ([_0x8fe0b0]) =>
                  `<option value="${_0x8fe0b0}">${_0x28e94a.general.tones[_0x8fe0b0] ?? _0x8fe0b0}</option>`,
              )
              .join("")}
          </select>
          <button class="secondary-button" id="${_0x358965}-preview" type="button" aria-label="${_0x5b0344}">${_0x28e94a.input.previewTone}</button>
        </div>
      </div>
      <div class="pref-row">
        <label class="pref-label" for="${_0x358965}-volume">${_0x3c47f5}</label>
        <div class="scale-control">
          <input id="${_0x358965}-volume" type="range" min="0" max="100" step="1">
          <output id="${_0x358965}-value" for="${_0x358965}-volume"></output>
        </div>
      </div>
    </div>`;
  }
  const _0x39f89e =
    _0x585e6f === "en"
      ? `<span lang="en">${_0x28e94a.general.language}</span>`
      : `<span>${_0x28e94a.general.language}</span> / <span lang="en">${_0x114142("en").general.language}</span>`;
  const _0x1134b4 = (_0x1e13c9) => _0xffe324.querySelector(_0x1e13c9);
  const _0x49db87 = {
    ..._0x2182f5,
  };
  let _0x3bdf0a = _0x49db87;
  const _0x3ce37a = new Ps();
  let _0xf5a03c;
  let _0x7d46a1 = 0;
  let _0x3bcfd5;
  _0xffe324.innerHTML = `
    <section class="settings-panel" id="settings" role="dialog" aria-label="${_0x15f4f0} ${_0x28e94a.frame.title}">
      <div class="panel-titlebar" data-tauri-drag-region>
        <button class="icon-button" id="close-settings" type="button" aria-label="${_0x28e94a.frame.close}">${br}</button>
      </div>
      <div class="panel-layout">
        <aside class="panel-sidebar">
          <h2>${_0x28e94a.frame.title}</h2>
          <nav aria-label="${_0x28e94a.frame.nav}">${_0x34efc8
            .map(
              ({ id: _0x4299ec, title: _0x5b7acf, path: _0xe8d34a }) => `
            <button type="button" data-page="${_0x4299ec}" aria-controls="page-${_0x4299ec}" ${_0x4299ec === "general" ? 'aria-current="page"' : ""}>
              ${Ka(_0xe8d34a)}<span>${_0x5b7acf}</span>
            </button>`,
            )
            .join("")}
          </nav>
          <footer class="panel-footer">
            <div><strong>${_0x15f4f0}</strong><span>${Lt}</span></div>
            <button class="icon-button" id="quit" type="button" aria-label="${_0x28e94a.frame.quit} ${_0x15f4f0}" title="${_0x28e94a.frame.quit} ${_0x15f4f0}">${Ka("M12 3v8m-4.5-6a8 8 0 1 0 9 0")}</button>
          </footer>
        </aside>
        <div class="panel-scroll">
          <section id="page-general" aria-labelledby="title-general">
            <h1 id="title-general">${_0x28e94a.general.title}</h1>
            <h3>${_0x28e94a.general.appearance}</h3>
            <div class="pref-group">
              <div class="pref-row language-row">
                <div>
                  <label class="pref-label" id="label-language" for="language">${_0x39f89e}</label>
                  <p id="language-note">${_0x28e94a.general.languageNote}</p>
                </div>
                <select id="language" class="breed-select" aria-describedby="language-note">
                  <option value="auto">${_0x28e94a.general.languageAuto}</option>
                  ${_0x40de9f.map((_0x2c842e) => `<option value="${_0x2c842e}">${_0x46b9c0[_0x2c842e]}</option>`).join("")}
                </select>
              </div>
              ${_0x41f100("handoverAnimation")}
              ${_0x41f100("duelVoice")}
              <div class="pref-row scale-row">
                <label class="pref-label" for="scale">${_0x28e94a.general.petSize}</label>
                <div class="scale-control">
                  <input id="scale" type="range" min="40" max="140" step="5" value="100"/>
                  <output id="scale-value" for="scale">100%</output>
                </div>
              </div>
              ${_0x41f100("mirrorMode")}
              ${_0x41f100("reducedMotion")}
            </div>
            <h3>${_0x28e94a.general.behavior}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label" id="label-visible">${_0x28e94a.general.showPet[0]}</span>
                <p>${_0x28e94a.general.showPet[1]}</p></div>
                <button class="switch" id="visible-switch" type="button" role="switch" aria-checked="true"
                  aria-labelledby="label-visible"><span></span></button>
              </div>
              ${_0x41f100("hideInFullscreen", _0x279577)}
              <div class="fullscreen-add">
                <button class="secondary-button" id="add-fullscreen-app" type="button">${_0x28e94a.general.addApp}</button>
                <button class="secondary-button" id="browse-fullscreen-app" type="button" ${Je ? "" : "hidden"}>${_0x28e94a.general.browse}</button>
              </div>
              <div id="running-apps" class="running-apps-host"></div>
              <div id="fullscreen-apps" class="fullscreen-apps"></div>
            </div>
            <h3>${_0x28e94a.general.desktop}</h3>
            <div class="pref-group">
              ${_0x41f100("alwaysOnTop")}
              ${te && navigator.platform.startsWith("Mac") ? _0x41f100("showOnAllSpaces") : ""}
              ${_0x41f100("hoverFade")}
              <div class="pref-row scale-row" id="hover-opacity-row" hidden>
                <label class="pref-label" for="hover-opacity">${_0x28e94a.general.hoverOpacity}</label>
                <div class="scale-control">
                  <input id="hover-opacity" type="range" min="1" max="90" step="1" value="35"/>
                  <output id="hover-opacity-value" for="hover-opacity">35%</output>
                </div>
              </div>
              ${_0x41f100("clickThrough")}
              <div class="pref-row">
                <div><label class="pref-label" for="stream-background">${_0x28e94a.general.streamBackground[0]}</label><p id="stream-background-note">${_0x28e94a.general.streamBackground[1]}</p></div>
                <select class="breed-select" id="stream-background" aria-describedby="stream-background-note">${Object.entries(
                  _0x28e94a.general.streamBackgrounds,
                )
                  .map(([_0x5d0af5, _0x46c854]) => `<option value="${_0x5d0af5}">${_0x46c854}</option>`)
                  .join("")}</select>
              </div>
              <div class="pref-row">
                <div><span class="pref-label">${_0x28e94a.general.position}</span><p>${_0x28e94a.general.positionNote}</p></div>
                <button class="secondary-button" id="reset-position" type="button">${_0x28e94a.general.findPet}</button>
              </div>
            </div>
          </section>
          <section id="page-cats" aria-labelledby="title-cats" hidden>
            <div class="cats-head">
              <div>
                <h1 id="title-cats">${_0x28e94a.cats.title}</h1>
                <p class="cats-sort-hint">${_0x28e94a.cats.sortHint}</p>
              </div>
              <input id="cat-search" class="cat-search-input" type="search" autocomplete="off" spellcheck="false" placeholder="${_0x28e94a.cats.searchPlaceholder}" aria-label="${_0x28e94a.cats.searchPlaceholder}">
            </div>
            <div class="cat-filter-bar" id="cat-filter-bar" role="tablist">
              <button type="button" class="cat-chip is-on" data-cat-filter="all" id="filter-all">${_0x28e94a.cats.filters.all} ${_0x3192fc.length}</button>
              <button type="button" class="cat-chip is-fav" data-cat-filter="favorites" id="filter-favorites">${_0x28e94a.cats.filters.favorites} 0</button>
              <button type="button" class="cat-chip" data-cat-filter="solid">${_0x28e94a.cats.filters.solid}</button>
              <button type="button" class="cat-chip" data-cat-filter="tabby">${_0x28e94a.cats.filters.tabby}</button>
              <button type="button" class="cat-chip" data-cat-filter="shaded">${_0x28e94a.cats.filters.shaded}</button>
              <button type="button" class="cat-chip" data-cat-filter="longhair">${_0x28e94a.cats.filters.longhair}</button>
            </div>
            <div id="cat-name-editor" class="cat-name-editor cat-name-editor-card" hidden>
              <label class="pref-label" for="cat-name-input">${_0x28e94a.catNaming.label}</label>
              <p id="cat-name-original" class="pref-note"></p>
              <input id="cat-name-input" type="text" autocomplete="off" spellcheck="false" aria-describedby="cat-name-original cat-name-hint cat-name-error">
              <p id="cat-name-hint" class="pref-note">${_0x28e94a.catNaming.hint}</p>
              <p id="cat-name-error" class="pref-note" role="alert" hidden></p>
              <div class="cat-name-actions">
                <button id="cat-name-save" class="secondary-button" type="button">${_0x28e94a.catNaming.save}</button>
                <button id="cat-name-cancel" class="secondary-button" type="button">${_0x28e94a.catNaming.cancel}</button>
                <button id="cat-name-reset" class="secondary-button" type="button">${_0x28e94a.catNaming.reset}</button>
              </div>
            </div>
            <div id="cat-gallery-grid" class="cat-gallery-grid"></div>
            <div class="sched-card" id="sched-card">
              <div class="sched-top">
                <div>
                  <span class="pref-label" id="label-autoSwap">${_0x28e94a.cats.scheduleTitle}</span>
                  <p id="note-autoSwap" class="sched-note">${_0x28e94a.cats.scheduleNote}</p>
                </div>
                <div class="sched-controls">
                  <div class="sched-seg" role="group">
                    <button type="button" id="pool-all" class="sched-seg-btn is-on" data-pool="all"></button>
                    <button type="button" id="pool-fav" class="sched-seg-btn" data-pool="favorites"></button>
                  </div>
                  <button class="switch" type="button" role="switch" aria-checked="false"
                    aria-labelledby="label-autoSwap" aria-describedby="note-autoSwap" data-setting="autoSwap"><span></span></button>
                </div>
              </div>
              <div class="sched-times-row">
                <div class="time-picker-inline" id="time-picker-inline">
                  <input id="sched-hour" class="tp-input" type="text" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="--" aria-label="${_0x28e94a.cats.hourAria}">
                  <span class="tp-colon">:</span>
                  <input id="sched-minute" class="tp-input" type="text" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="--" aria-label="${_0x28e94a.cats.minuteAria}">
                  <button id="sched-add" class="tp-btn" type="button">${_0x28e94a.cats.addTime}</button>
                </div>
                <div id="sched-times-list" class="sched-times-list"></div>
              </div>
            </div>
          </section>
          <section id="page-input" aria-labelledby="title-input" hidden>
            <h1 id="title-input">${_0x28e94a.input.title}</h1>
            <h3>${_0x28e94a.input.consoleSection}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><label class="pref-label" for="work-mode">${_0x28e94a.input.workMode}</label><p>${_0x28e94a.input.workModeNote}</p></div>
                <select class="breed-select" id="work-mode">
                  <option value="desk">${_0x28e94a.input.workModes.desk}</option>
                  <option value="dj">${_0x28e94a.input.workModes.dj}</option>
                  <option value="game">${_0x28e94a.input.workModes.game}</option>
                </select>
              </div>
              <div class="pref-row" id="gamepad-style-row" hidden>
                <div><label class="pref-label" for="gamepad-style">${_0x28e94a.input.gamepadStyle}</label><p>${_0x28e94a.input.gamepadStyleNote}</p></div>
                <select class="breed-select" id="gamepad-style">
                  <option value="xbox">${_0x28e94a.input.gamepadStyles.xbox}</option>
                  <option value="ps5">${_0x28e94a.input.gamepadStyles.ps5}</option>
                  <option value="hitbox">${_0x28e94a.input.gamepadStyles.hitbox}</option>
                </select>
              </div>
            </div>
            <h3>${_0x28e94a.input.connection}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label">${_0x28e94a.input.globalMonitor}</span><p id="permission-description">${_0x28e94a.input.badge.detecting}</p></div>
                <span class="connection-status" id="permission-badge" role="status">${_0x28e94a.input.badge.detecting}</span>
              </div>
              <div class="pref-row connection-help" id="connection-help" hidden>
                <p>${_0x28e94a.input.status.help}</p>
                <button type="button" class="secondary-button" data-open-privacy>${_0x28e94a.input.status.viewPermission}</button>
              </div>
              ${_0x41f100("paused")}
            </div>
            <h3>${_0x28e94a.input.keyboardFeedback}</h3>
            <div class="pref-group"><div class="pref-row"><label class="pref-label" for="keyboard-layout">${_0x28e94a.input.keyboardLayout}</label>
              <select class="breed-select" id="keyboard-layout">${_0x3d846f.map((_0x265eb1) => `<option value="${_0x265eb1}">${_0x28e94a.input.layouts[_0x265eb1]}</option>`).join("")}</select></div>${_0x41f100("showNumpad")}${_0x41f100("showKeyBubbles")}${_0x41f100("showKeyLabels")}</div>
            <h3>${_0x28e94a.input.sounds}</h3>
            ${mo.map(_0x21fc88).join("")}
          </section>
          <section id="page-privacy" aria-labelledby="title-privacy" hidden>
            <h1 id="title-privacy">${_0x28e94a.privacy.title}</h1>
            <h3>${_0x28e94a.privacy.privacy}</h3>
            <div class="pref-group">${_0x41f100("privacyMode")}</div>
            <p class="pref-note">${_0x28e94a.privacy.note}</p>
            <h3>${_0x28e94a.privacy.launch}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label" id="label-autostart">${_0x28e94a.privacy.launchAtLogin[0]}</span>
                <p id="note-autostart">${_0x28e94a.privacy.launchAtLogin[1]}</p></div>
                <button class="switch" id="autostart-switch" type="button" role="switch" aria-checked="false"
                  aria-labelledby="label-autostart" aria-describedby="note-autostart"><span></span></button>
              </div>
            </div>
            <h3>${_0x28e94a.privacy.permissions}</h3>
            ${Je ? `<p class="pref-note">${_0x28e94a.privacy.windowsNote}</p>` : ""}
            <div class="pref-group" ${Je ? "hidden" : ""}>
              <div class="pref-row permission-row">
                <div><span class="pref-label">${_0x28e94a.privacy.inputMonitoring}</span><p id="input-permission-note">${_0x28e94a.privacy.inputMonitoringNote}</p></div>
                <div class="permission-actions">
                  <button class="primary-button" id="request-input" type="button">${_0x28e94a.privacy.enableInput}</button>
                  <button class="secondary-button" id="open-input-settings" type="button">${_0x28e94a.privacy.systemSettings} ↗</button>
                </div>
              </div>
              <div class="pref-row permission-row">
                <div><span class="pref-label">${_0x28e94a.privacy.accessibility}</span><p>${_0x28e94a.privacy.accessibilityNote}</p></div>
                <button class="secondary-button" id="request-accessibility" type="button">${_0x28e94a.privacy.grantAccessibility}</button>
              </div>
            </div>
          </section>
          <section id="page-about" aria-labelledby="title-about" hidden>
            <h1 id="title-about">${_0x28e94a.about.title}</h1>
            <div class="pref-group about-brand">
              <strong>${_0x15f4f0}</strong>
              <span>${_0x28e94a.about.version} ${Lt}</span>
              <p>${_0x28e94a.about.tagline}</p>
            </div>
            <h3>${_0x28e94a.about.updates}</h3>
            <div class="pref-group" id="update-card">
              <div id="update-body" class="update-body"></div>
            </div>
            <h3>${_0x28e94a.about.downloadSection}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label">${_0x28e94a.about.chinaNetwork}</span><p>gitee.com/chingyim/clack-clack</p></div>
                <button class="secondary-button" type="button" data-link="${za}">${_0x28e94a.about.open}</button>
              </div>
              <div class="pref-row">
                <div><span class="pref-label">${_0x28e94a.about.worldNetwork}</span><p>github.com/Chingyim/Clack-Clack</p></div>
                <button class="secondary-button" type="button" data-link="${Ga}">${_0x28e94a.about.open}</button>
              </div>
            </div>
            <h3>${_0x28e94a.about.privacySection}</h3>
            <div class="pref-group notes">
              <p class="pref-note">${_0x28e94a.about.privacyNotes[0]}</p>
              <p class="pref-note">${_0x28e94a.about.privacyNotes[1]}</p>
              <p class="pref-note">${_0x28e94a.about.privacyNotes[Je ? 3 : 2]}</p>
            </div>
          </section>
          <section id="page-coffee" aria-labelledby="title-coffee" hidden>
            <h1 id="title-coffee">${_0x28e94a.coffee.title}</h1>
            <div class="pref-group coffee-card">
              <p class="coffee-note">${_0x28e94a.coffee.note}</p>
              <div class="coffee-qr-wrap">
                <img class="coffee-qr" src="${cr}" alt="${_0x28e94a.coffee.qrAlt}" width="216" height="216" />
              </div>
              <p class="coffee-scan-hint">${_0x28e94a.coffee.scanHint}</p>
              <div class="coffee-clink-wrap">
                <button class="secondary-button coffee-clink" id="coffee-clink" type="button">☕ ${_0x28e94a.coffee.clinkButton}</button>
                <span class="coffee-hearts" id="coffee-hearts" aria-hidden="true"></span>
              </div>
            </div>
            <p class="coffee-minor" role="note">${_0x28e94a.coffee.minorNotice}</p>
          </section>
        </div>
      </div>
      <div class="toast" id="panel-toast" role="status" hidden></div>
    </section>`;
  const _0x56120c = _0x1134b4("#settings");
  const _0x1b6c2d = _0x1134b4("#scale");
  const _0x29fc35 = _0x1134b4("#work-mode");
  const _0x270b01 = _0x1134b4("#gamepad-style-row");
  const _0x411076 = _0x1134b4("#gamepad-style");
  _0x29fc35.addEventListener("change", () => {
    const _0x1042a4 = {
      workMode: _0x29fc35.value,
    };
    _0x1fd346(_0x1042a4);
  });
  _0x411076.addEventListener("change", () => {
    const _0x1c532c = {
      gamepadStyle: _0x411076.value,
    };
    _0x1fd346(_0x1c532c);
  });
  const _0x1acb4a = _0x1134b4("#coffee-clink");
  const _0x499dea = _0x1134b4("#coffee-hearts");
  const _0x3033e3 = ["#ff4d6d", "#ff6b81", "#ff3b5c", "#ff758f", "#f24b6a"];
  _0x1acb4a.addEventListener("click", () => {
    _0x1acb4a.classList.remove("clinked");
    _0x1acb4a.offsetWidth;
    _0x1acb4a.classList.add("clinked");
    const _0x34d957 = 8;
    for (let _0x1680e7 = 0; _0x1680e7 < _0x34d957; _0x1680e7++) {
      const _0x58f868 = document.createElement("span");
      _0x58f868.className = "coffee-heart";
      _0x58f868.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      const _0x167460 = 11 + Math.round(Math.random() * 10);
      const _0x2a2804 = 6 + Math.round(Math.random() * 38);
      const _0x8199fc = -4 + Math.round(Math.random() * 18);
      const _0x23f490 = -10 + Math.round(Math.random() * 28);
      const _0x1daeb3 = 58 + Math.round(Math.random() * 34);
      const _0x16c2aa = -18 + Math.round(Math.random() * 36);
      const _0x5411b7 = Math.round(Math.random() * 220);
      const _0x592642 = 950 + Math.round(Math.random() * 420);
      _0x58f868.style.width = `${_0x167460}px`;
      _0x58f868.style.height = `${_0x167460}px`;
      _0x58f868.style.left = `${_0x2a2804}px`;
      _0x58f868.style.top = `${_0x8199fc}px`;
      _0x58f868.style.color = _0x3033e3[_0x1680e7 % _0x3033e3.length];
      _0x58f868.style.setProperty("--drift", `${_0x23f490}px`);
      _0x58f868.style.setProperty("--rise", `-${_0x1daeb3}px`);
      _0x58f868.style.setProperty("--rot", `${_0x16c2aa}deg`);
      _0x58f868.style.animationDelay = `${_0x5411b7}ms`;
      _0x58f868.style.animationDuration = `${_0x592642}ms`;
      _0x58f868.addEventListener("animationend", () => _0x58f868.remove());
      _0x499dea.appendChild(_0x58f868);
    }
  });
  const _0x59581a = _0x1134b4("#keyboard-layout");
  _0x59581a.addEventListener("change", () => {
    const _0x1a03b1 = {
      keyboardLayout: _0x59581a.value,
    };
    _0x1fd346(_0x1a03b1);
  });
  const _0x5424d2 = _0x1134b4("#stream-background");
  _0x5424d2.addEventListener("change", () => {
    const _0x16947d = {
      streamBackground: _0x5424d2.value,
    };
    _0x1fd346(_0x16947d);
  });
  const _0x3cae86 = _0x1134b4("#cat-name-editor");
  const _0x270be0 = _0x1134b4("#cat-name-input");
  const _0x343176 = _0x1134b4("#cat-gallery-grid");
  const _0x572ce9 = _0x1134b4("#cat-search");
  const _0x4ca59 = _0x1134b4("#cat-filter-bar");
  const _0x534fcb = _0x1134b4("#sched-hour");
  const _0x3a1fd6 = _0x1134b4("#sched-minute");
  const _0x19f18f = _0x1134b4("#sched-add");
  const _0x5e8791 = _0x1134b4("#sched-times-list");
  const _0x5116d8 = _0x1134b4("#time-picker-inline");
  let _0x106969 = "all";
  let _0x369c9c = "";
  let _0x1e87a6 = null;
  let _0x4e4aa3 = false;
  function _0x46a316() {
    _0x1e87a6 = null;
    _0x3cae86.hidden = true;
  }
  function _0x52406a(_0x3242b6) {
    _0x1e87a6 = _0x3242b6;
    _0x270be0.value = ao(_0x3bdf0a, _0x3242b6);
    _0x1134b4("#cat-name-original").textContent = _0x4aadc9(_0x28e94a.catNaming.original, {
      breed: _0x28e94a.general.breeds[_0x3242b6],
    });
    _0x3cae86.hidden = false;
    _0x1e2b10(null);
    _0x270be0.focus();
    _0x270be0.select();
  }
  function _0x1e2b10(_0x4fff67) {
    _0x1134b4("#cat-name-error").hidden = !_0x4fff67;
    _0x1134b4("#cat-name-error").textContent = _0x4fff67 ? _0x28e94a.catNaming.errors[_0x4fff67] : "";
    _0x270be0.setAttribute("aria-invalid", String(!!_0x4fff67));
  }
  _0x1134b4("#cat-name-cancel").addEventListener("click", () => {
    _0x46a316();
  });
  _0x270be0.addEventListener("input", () => _0x1e2b10(null));
  async function _0x2fe61b(_0x2d4241 = false) {
    if (!_0x1e87a6 || _0x4e4aa3) {
      return;
    }
    const _0x524b68 = _0x1e87a6;
    if (!_0x2d4241) {
      const _0x2a4eb8 = Ha(_0x270be0.value, _0x524b68, _0x3bdf0a.breedNames ?? {});
      if (_0x2a4eb8) {
        _0x1e2b10(_0x2a4eb8);
        _0x270be0.focus();
        return;
      }
    }
    _0x4e4aa3 = true;
    const _0x3f1339 = [..._0x3cae86.querySelectorAll("button")];
    _0x3f1339.forEach((_0x37e436) => (_0x37e436.disabled = true));
    _0x270be0.disabled = true;
    try {
      const _0xf5e7f6 = await ee.updateSettings({
        breedNames: {
          [_0x524b68]: _0x2d4241 ? "" : _0x270be0.value.trim(),
        },
      });
      _0x56f90a(_0xf5e7f6);
      _0x46a316();
      _0x4b45f2(_0x2d4241 ? _0x28e94a.catNaming.restored : _0x28e94a.catNaming.saved);
    } catch (_0x26b23c) {
      const _0x400c53 = typeof _0x26b23c == "string" && _0x26b23c.startsWith("cat-name-") ? _0x26b23c.slice(9) : "";
      if (Object.prototype.hasOwnProperty.call(_0x28e94a.catNaming.errors, _0x400c53)) {
        _0x1e2b10(_0x400c53);
      } else {
        _0x44977d(_0x26b23c);
      }
    } finally {
      _0x4e4aa3 = false;
      _0x270be0.disabled = false;
      _0x3f1339.forEach((_0x24ccc0) => (_0x24ccc0.disabled = false));
    }
  }
  _0x1134b4("#cat-name-save").addEventListener("click", () => {
    _0x2fe61b();
  });
  _0x1134b4("#cat-name-reset").addEventListener("click", () => {
    _0x2fe61b(true);
  });
  _0x3cae86.addEventListener("keydown", (_0x397546) => {
    if (!_0x397546.isComposing) {
      if (_0x397546.key === "Enter" && _0x397546.target === _0x270be0) {
        _0x397546.preventDefault();
        _0x397546.stopPropagation();
        _0x2fe61b();
      }
      if (_0x397546.key === "Escape") {
        _0x397546.preventDefault();
        _0x397546.stopPropagation();
        if (!_0x4e4aa3) {
          _0x46a316();
        }
      }
    }
  });
  function _0x1828b3() {
    const _0x618ec8 = _0x3bdf0a.favoriteBreeds ?? [];
    const _0x40a702 = new Set(_0x618ec8);
    const _0x292502 = _0x618ec8.length;
    _0x1134b4("#filter-favorites").textContent = `${_0x28e94a.cats.filters.favorites} ${_0x292502}`;
    _0x1134b4("#pool-all").textContent = _0x4aadc9(_0x28e94a.cats.poolAll, {
      count: _0x3192fc.length,
    });
    _0x1134b4("#pool-fav").textContent = _0x4aadc9(_0x28e94a.cats.poolFav, {
      count: _0x292502,
    });
    _0x1134b4("#pool-all").classList.toggle("is-on", !_0x3bdf0a.autoSwapFavoritesOnly);
    _0x1134b4("#pool-fav").classList.toggle("is-on", !!_0x3bdf0a.autoSwapFavoritesOnly);
    const _0x37e0e1 = _0x369c9c.trim().toLowerCase();
    const _0x2ad483 = dr(_0x618ec8).filter((_0xe15deb) => {
      if (
        (_0x106969 === "favorites" && !_0x40a702.has(_0xe15deb)) ||
        (_0x106969 !== "all" && _0x106969 !== "favorites" && Ao[_0xe15deb].filter !== _0x106969)
      ) {
        return false;
      }
      if (_0x37e0e1) {
        const _0x5b7a2f = ao(_0x3bdf0a, _0xe15deb).toLowerCase();
        const _0x155377 = (_0x28e94a.general.breeds[_0xe15deb] ?? "").toLowerCase();
        if (!_0x5b7a2f.includes(_0x37e0e1) && !_0x155377.includes(_0x37e0e1)) {
          return false;
        }
      }
      return true;
    });
    if (_0x2ad483.length === 0) {
      _0x343176.innerHTML = `<p class="cat-gallery-empty">${_0x28e94a.cats.emptySearch}</p>`;
      return;
    }
    _0x343176.innerHTML = _0x2ad483
      .map((_0x5c2086) => {
        const _0x3c8f77 = _0x5c2086 === _0x3bdf0a.breed;
        const _0x4e607b = _0x40a702.has(_0x5c2086);
        const _0x13a759 = _0x46339a(ao(_0x3bdf0a, _0x5c2086));
        const _0xf9dab9 = _0x28e94a.cats.tags[Ao[_0x5c2086].tag];
        const _0x280aa0 = fr(_0x5c2086);
        return `<div class="cat-card${_0x3c8f77 ? " is-active" : ""}${_0x4e607b ? " is-fav" : ""}" data-cat-pick="${_0x5c2086}" role="button" tabindex="0" aria-pressed="${_0x3c8f77}">
        <div class="cat-card-top">
          ${_0x3c8f77 ? `<span class="cat-live-badge"><i class="cat-live-dot"></i>${_0x28e94a.cats.onDuty}</span>` : `<span class="cat-tag">${_0xf9dab9}</span>`}
          <button type="button" class="cat-star-btn${_0x4e607b ? " is-on" : ""}" data-cat-fav="${_0x5c2086}" aria-label="${_0x28e94a.cats.favoriteAria} ${_0x13a759}" aria-pressed="${_0x4e607b}">${_0x4e607b ? "★" : "☆"}</button>
        </div>
        <div class="cat-thumb-wrap"><img src="${_0x280aa0}" alt="${_0x13a759}" draggable="false"></div>
        <div class="cat-card-foot">
          <span class="cat-card-name" title="${_0x13a759}">${_0x13a759}</span>
          <button type="button" class="cat-edit-btn" data-cat-rename="${_0x5c2086}" aria-label="${_0x28e94a.catNaming.rename} ${_0x13a759}" title="${_0x28e94a.catNaming.rename}">✎</button>
        </div>
      </div>`;
      })
      .join("");
  }
  function _0x4d7cee() {
    const _0xc1810b = _0x3bdf0a.autoSwapTimes ?? [];
    if (_0xc1810b.length === 0) {
      _0x5e8791.innerHTML = `<span class="sched-empty">${_0x28e94a.cats.timesEmpty}</span>`;
      return;
    }
    _0x5e8791.innerHTML = _0xc1810b
      .map(
        (_0x3d73d4) => `
      <span class="time-pill">
        <i class="time-pill-dot"></i>
        <span>${_0x3d73d4}</span>
        <button type="button" class="time-pill-del" data-remove-time="${_0x3d73d4}" aria-label="${_0x28e94a.cats.removeTime} ${_0x3d73d4}">×</button>
      </span>`,
      )
      .join("");
  }
  _0x4ca59.addEventListener("click", (_0x4d4785) => {
    const _0x5e0909 = _0x4d4785.target.closest("[data-cat-filter]");
    if (_0x5e0909) {
      _0x106969 = _0x5e0909.dataset.catFilter;
      _0x4ca59.querySelectorAll("[data-cat-filter]").forEach((_0x36aec2) => {
        _0x36aec2.classList.toggle("is-on", _0x36aec2 === _0x5e0909);
      });
      _0x1828b3();
    }
  });
  _0x572ce9.addEventListener("input", () => {
    _0x369c9c = _0x572ce9.value;
    _0x1828b3();
  });
  _0x343176.addEventListener("click", (_0x20b165) => {
    const _0x3e518d = _0x20b165.target;
    const _0x58f787 = _0x3e518d.closest("[data-cat-fav]");
    if (_0x58f787) {
      _0x20b165.stopPropagation();
      const _0x30cb66 = _0x58f787.dataset.catFav;
      const _0x22d6dc = _0x3bdf0a.favoriteBreeds ?? [];
      const _0x12d07c = _0x22d6dc.includes(_0x30cb66)
        ? _0x22d6dc.filter((_0x5096a6) => _0x5096a6 !== _0x30cb66)
        : [_0x30cb66, ..._0x22d6dc];
      const _0x56faaa = {
        favoriteBreeds: _0x12d07c,
      };
      _0x1fd346(_0x56faaa);
      return;
    }
    const _0x31278f = _0x3e518d.closest("[data-cat-rename]");
    if (_0x31278f) {
      _0x20b165.stopPropagation();
      _0x52406a(_0x31278f.dataset.catRename);
      return;
    }
    const _0x42fc83 = _0x3e518d.closest("[data-cat-pick]");
    if (_0x42fc83) {
      const _0x1f273b = _0x42fc83.dataset.catPick;
      if (!_0x4e4aa3) {
        _0x46a316();
      }
      if (_0x1f273b !== _0x3bdf0a.breed) {
        _0x1fd346({
          breed: _0x1f273b,
        });
      }
    }
  });
  _0x343176.addEventListener("keydown", (_0x43161f) => {
    if (_0x43161f.key !== "Enter" && _0x43161f.key !== " ") {
      return;
    }
    const _0x306792 = _0x43161f.target.closest("[data-cat-pick]");
    if (!_0x306792 || _0x43161f.target !== _0x306792) {
      return;
    }
    _0x43161f.preventDefault();
    const _0x5bc0f5 = _0x306792.dataset.catPick;
    if (_0x5bc0f5 !== _0x3bdf0a.breed) {
      _0x1fd346({
        breed: _0x5bc0f5,
      });
    }
  });
  _0x1134b4("#pool-all").addEventListener("click", () => {
    if (_0x3bdf0a.autoSwapFavoritesOnly) {
      _0x1fd346({
        autoSwapFavoritesOnly: false,
      });
    }
  });
  _0x1134b4("#pool-fav").addEventListener("click", () => {
    if (!_0x3bdf0a.autoSwapFavoritesOnly) {
      _0x1fd346({
        autoSwapFavoritesOnly: true,
      });
    }
  });
  _0x5116d8.addEventListener("mousedown", (_0x2940a1) => {
    const _0xc737c2 = _0x2940a1.target;
    if (_0xc737c2 !== _0x19f18f && !_0xc737c2.closest("#sched-add")) {
      if (_0xc737c2 === _0x534fcb || _0xc737c2 === _0x3a1fd6) {
        if (_0xc737c2 === _0x3a1fd6 && !_0x534fcb.value && !_0x3a1fd6.value) {
          _0x2940a1.preventDefault();
          _0x534fcb.focus();
        }
        return;
      }
      _0x2940a1.preventDefault();
      _0x534fcb.focus();
      if (_0x534fcb.value) {
        _0x534fcb.select();
      }
    }
  });
  for (const _0x17dc35 of [_0x534fcb, _0x3a1fd6]) {
    _0x17dc35.addEventListener("focus", () => {
      if (_0x17dc35.value) {
        _0x17dc35.select();
      }
    });
    _0x17dc35.addEventListener("mouseup", (_0x2de22c) => {
      if (_0x17dc35.value) {
        _0x2de22c.preventDefault();
        _0x17dc35.select();
      }
    });
    _0x17dc35.addEventListener("keydown", (_0x35a9db) => {
      if (_0x35a9db.key === "Enter") {
        _0x35a9db.preventDefault();
        _0x6aeb3e();
        return;
      }
      if (_0x35a9db.key === "Backspace" && _0x17dc35 === _0x3a1fd6 && !_0x3a1fd6.value) {
        _0x534fcb.focus();
        if (_0x534fcb.value) {
          _0x534fcb.select();
        }
        return;
      }
      if (!_0x35a9db.ctrlKey && !_0x35a9db.metaKey && !_0x35a9db.altKey) {
        if (_0x35a9db.key.length === 1 && !/^\d$/.test(_0x35a9db.key)) {
          _0x35a9db.preventDefault();
        }
      }
    });
    _0x17dc35.addEventListener("input", () => {
      const _0x170ba2 = _0x17dc35.value.replace(/\D/g, "").slice(0, 2);
      if (_0x17dc35.value !== _0x170ba2) {
        _0x17dc35.value = _0x170ba2;
      }
      if (_0x17dc35 === _0x534fcb && _0x170ba2.length === 2) {
        _0x3a1fd6.focus();
        if (_0x3a1fd6.value) {
          _0x3a1fd6.select();
        }
      }
    });
  }
  async function _0x6aeb3e() {
    const _0x7e61b4 = ur(_0x534fcb.value, _0x3a1fd6.value);
    if (!_0x7e61b4) {
      _0x4b45f2(_0x28e94a.cats.invalidTime);
      if (_0x534fcb.value) {
        _0x3a1fd6.focus();
      } else {
        _0x534fcb.focus();
      }
      return;
    }
    const _0x26c2be = _0x3bdf0a.autoSwapTimes ?? [];
    const _0x3696aa = hr(_0x26c2be, _0x7e61b4);
    if (!_0x3696aa) {
      _0x4b45f2(_0x28e94a.cats.duplicateTime);
      _0x534fcb.focus();
      _0x534fcb.select();
      return;
    }
    _0x534fcb.value = "";
    _0x3a1fd6.value = "";
    const _0x333717 = {
      autoSwapTimes: _0x3696aa,
    };
    const _0x3eca17 = _0x333717;
    if (!_0x3bdf0a.autoSwap) {
      _0x3eca17.autoSwap = true;
    }
    await _0x1fd346(_0x3eca17);
  }
  _0x19f18f.addEventListener("click", () => {
    _0x6aeb3e();
  });
  _0x5e8791.addEventListener("click", (_0x9d0262) => {
    const _0x524058 = _0x9d0262.target.closest("[data-remove-time]");
    if (!_0x524058) {
      return;
    }
    const _0x4e0fab = _0x524058.dataset.removeTime;
    const _0x29b302 = (_0x3bdf0a.autoSwapTimes ?? []).filter((_0x55ed2c) => _0x55ed2c !== _0x4e0fab);
    const _0x16ba6a = {
      autoSwapTimes: _0x29b302,
    };
    _0x1fd346(_0x16ba6a);
  });
  const _0x5c61e2 = _0x1134b4("#language");
  const _0x25d312 = _0x1134b4("#hover-opacity");
  const _0x87c7d5 = _0x1134b4("#hover-opacity-row");
  function _0x4a75d8(_0x3b10e3) {
    _0x1134b4("#hover-opacity-value").textContent = `${_0x3b10e3}%`;
    _0x25d312.setAttribute("aria-valuetext", `${_0x3b10e3}%`);
    const _0x16b5a8 = (_0x3b10e3 - Number(_0x25d312.min)) / (Number(_0x25d312.max) - Number(_0x25d312.min));
    _0x25d312.style.setProperty("--filled", `${_0x16b5a8 * 100}%`);
  }
  let _0x1b397d;
  function _0x37fd02() {
    clearTimeout(_0x1b397d);
    const _0x9d432a = Number(_0x25d312.value);
    if (_0x9d432a !== _0x3bdf0a.hoverOpacity) {
      _0x1fd346({
        hoverOpacity: _0x9d432a,
      });
    }
  }
  _0x25d312.addEventListener("input", () => {
    _0x4a75d8(Number(_0x25d312.value));
    clearTimeout(_0x1b397d);
    _0x1b397d = setTimeout(_0x37fd02, 120);
  });
  _0x25d312.addEventListener("change", _0x37fd02);
  const _0x39ae8d = [..._0x56120c.querySelectorAll("[data-setting]")];
  function _0x5a6e05(_0x4536ab) {
    for (const { id: _0x23c4e0 } of _0x34efc8) {
      const _0x33493f = _0x23c4e0 === _0x4536ab;
      const _0x3ca680 = _0x1134b4(`[data-page="${_0x23c4e0}"]`);
      if (_0x33493f) {
        _0x3ca680.setAttribute("aria-current", "page");
      } else {
        _0x3ca680.removeAttribute("aria-current");
      }
      _0x1134b4(`#page-${_0x23c4e0}`).hidden = !_0x33493f;
    }
    _0x1134b4(".panel-scroll").scrollTop = 0;
  }
  for (const { id: _0x1210fe } of _0x34efc8) {
    _0x1134b4(`[data-page="${_0x1210fe}"]`).addEventListener("click", () => _0x5a6e05(_0x1210fe));
  }
  _0x1134b4("[data-open-privacy]").addEventListener("click", () => {
    _0x5a6e05("privacy");
    _0x1134b4('[data-page="privacy"]').focus();
  });
  function _0x844c4e(_0x41ac58) {
    _0x1134b4("#scale-value").textContent = `${_0x41ac58}%`;
    _0x1b6c2d.setAttribute("aria-valuetext", `${_0x41ac58}%`);
    const _0x565200 = (_0x41ac58 - Number(_0x1b6c2d.min)) / (Number(_0x1b6c2d.max) - Number(_0x1b6c2d.min));
    _0x1b6c2d.style.setProperty("--filled", `${_0x565200 * 100}%`);
  }
  function _0x4aa7fb(_0x1a8c82, _0x52270d) {
    const _0x1cde50 = _0x1134b4(`#${_0x1a8c82}-volume`);
    _0x1134b4(`#${_0x1a8c82}-value`).textContent = `${_0x52270d}%`;
    _0x1cde50.setAttribute("aria-valuetext", `${_0x52270d}%`);
    _0x1cde50.style.setProperty("--filled", `${_0x52270d}%`);
  }
  function _0x4b45f2(_0x3f6bc6) {
    const _0x106759 = _0x1134b4("#panel-toast");
    _0x106759.textContent = _0x3f6bc6;
    _0x106759.hidden = false;
    clearTimeout(_0x3bcfd5);
    _0x3bcfd5 = setTimeout(() => {
      _0x106759.hidden = true;
    }, 4500);
  }
  function _0x44977d(_0x527011) {
    console.error(_0x527011);
    _0x4b45f2(typeof _0x527011 == "string" ? vo(_0x527011) : _0x28e94a.toast.failed);
  }
  function _0x56f90a(_0x1b5650) {
    const _0xa9ee26 = {
      ..._0x1b5650,
    };
    _0x3bdf0a = _0xa9ee26;
    _0x29fc35.value = _0x3bdf0a.workMode ?? "desk";
    _0x270b01.hidden = _0x29fc35.value !== "game";
    _0x411076.value = _0x3bdf0a.gamepadStyle ?? "xbox";
    _0x59581a.value = _0x3bdf0a.keyboardLayout;
    _0x5424d2.value = _0x3bdf0a.streamBackground === "green" ? "green" : "transparent";
    _0x87c7d5.hidden = !_0x3bdf0a.hoverFade;
    const _0x1f82c8 = Math.min(90, Math.max(1, Math.round(_0x3bdf0a.hoverOpacity ?? 35)));
    _0x25d312.value = String(_0x1f82c8);
    _0x4a75d8(_0x1f82c8);
    _0x1828b3();
    _0x4d7cee();
    _0x5c61e2.value = _0x3bdf0a.language;
    for (const _0x3008ee of mo) {
      _0x1134b4(`#${_0x3008ee}-tone`).value = _0x3bdf0a[`${_0x3008ee}Tone`];
      const _0x3a2cba = _0x3bdf0a[`${_0x3008ee}Volume`];
      _0x1134b4(`#${_0x3008ee}-volume`).value = String(_0x3a2cba);
      _0x4aa7fb(_0x3008ee, _0x3a2cba);
    }
    for (const _0x2e5745 of _0x39ae8d) {
      const _0x28727d = _0x2e5745.dataset.setting;
      _0x2e5745.setAttribute("aria-checked", String(_0x3bdf0a[_0x28727d]));
    }
    const _0x6f30ea = Math.round(_0x3bdf0a.scale * 100);
    _0x1b6c2d.value = String(_0x6f30ea);
    _0x844c4e(_0x6f30ea);
    _0x47fdae();
    if (_0xf5a03c) {
      _0x42c3ee(_0xf5a03c);
    }
  }
  async function _0x1fd346(_0x2ee9cf) {
    const _0x28bd12 = ++_0x7d46a1;
    try {
      const _0x22776d = await ee.updateSettings(_0x2ee9cf);
      if (_0x28bd12 === _0x7d46a1) {
        _0x56f90a(_0x22776d);
      }
    } catch (_0x1dcc16) {
      _0x44977d(_0x1dcc16);
      _0x56f90a(_0x3bdf0a);
    }
  }
  function _0x42c3ee(_0x4e81ef) {
    const _0x4d72e9 = _0x4e81ef.permissions;
    const _0x409ad1 = _0x4d72e9.listenerRunning;
    const _0x3acbe5 =
      _0x4e81ef.paused || _0x3bdf0a.paused
        ? _0x28e94a.input.status.paused
        : _0x4e81ef.systemPrivacy
          ? _0x28e94a.input.status.secure
          : _0x3bdf0a.privacyMode
            ? _0x28e94a.privacy.privacyMode[0]
            : _0x28e94a.input.status.following;
    _0x1134b4("#permission-description").textContent = te
      ? _0x409ad1
        ? _0x3acbe5
        : Je
          ? _0x28e94a.input.status.connecting
          : _0x4d72e9.message || _0x28e94a.input.status.waiting
      : _0x28e94a.input.status.preview;
    const _0x534198 = _0x1134b4("#permission-badge");
    _0x534198.textContent = te
      ? _0x409ad1
        ? _0x28e94a.input.badge.connected
        : _0x4d72e9.inputMonitoring
          ? _0x28e94a.input.badge.connecting
          : _0x28e94a.input.badge.pending
      : _0x28e94a.input.badge.preview;
    _0x534198.classList.toggle("is-ready", te && _0x409ad1);
    _0x1134b4("#connection-help").hidden = !te || _0x409ad1 || _0x4d72e9.inputMonitoring;
    const _0x258b48 = _0x4d72e9.inputMonitoring || _0x409ad1;
    _0x1134b4("#input-permission-note").textContent = te
      ? _0x258b48
        ? _0x28e94a.privacy.inputMonitoringGranted
        : _0x28e94a.privacy.inputMonitoringPending
      : _0x28e94a.input.status.disabled;
    _0x1134b4("#request-input").hidden = !te || _0x258b48;
    _0x1134b4("#open-input-settings").disabled = !te;
    const _0x2eeff7 = _0x1134b4("#request-accessibility");
    _0x2eeff7.disabled = !te || _0x4d72e9.accessibility;
    _0x2eeff7.textContent = _0x4d72e9.accessibility ? _0x28e94a.privacy.granted : _0x28e94a.privacy.grantAccessibility;
  }
  function _0x462dcd(_0x3bb70e) {
    _0xf5a03c = _0x3bb70e;
    _0x42c3ee(_0x3bb70e);
  }
  for (const _0x415f20 of mo) {
    const _0x2b8078 = _0x1134b4(`#${_0x415f20}-tone`);
    const _0x47f2d0 = _0x1134b4(`#${_0x415f20}-volume`);
    const _0x151c94 = () => {
      _0x3ce37a.stop();
      _0x3ce37a.play(_0x2b8078.value, Number(_0x47f2d0.value)).catch(_0x44977d);
    };
    _0x2b8078.addEventListener("change", () => {
      _0x151c94();
      _0x1fd346({
        [`${_0x415f20}Tone`]: _0x2b8078.value,
      });
    });
    _0x47f2d0.addEventListener("input", () => _0x4aa7fb(_0x415f20, Number(_0x47f2d0.value)));
    _0x47f2d0.addEventListener("change", () => {
      _0x151c94();
      _0x1fd346({
        [`${_0x415f20}Volume`]: Number(_0x47f2d0.value),
      });
    });
    _0x1134b4(`#${_0x415f20}-preview`).addEventListener("click", _0x151c94);
  }
  function _0x47fdae() {
    const _0x27836e = _0xffe324.querySelector("#fullscreen-apps");
    if (!_0x27836e) {
      return;
    }
    const _0x302084 = _0x3bdf0a.fullscreenTargets ?? [];
    if (_0x302084.length === 0) {
      _0x27836e.innerHTML = `<p class="pref-note fullscreen-empty">${_0x28e94a.general.appsEmpty}</p>`;
      return;
    }
    _0x27836e.innerHTML = `<div class="pill-row">${_0x302084
      .map(
        (_0xb26240, _0x2b5025) => `
      <span class="app-pill" title="${_0xb26240.id}">
        <span class="app-pill-name">${_0xb26240.name}</span>
        <button class="app-pill-remove" type="button" data-fullscreen-remove="${_0x2b5025}"
          aria-label="${_0x28e94a.general.removeApp} ${_0xb26240.name}">×</button>
      </span>`,
      )
      .join("")}</div>`;
  }
  _0xffe324.querySelector("#fullscreen-apps")?.addEventListener("click", (_0x4f8699) => {
    const _0x5999a3 = _0x4f8699.target.closest("[data-fullscreen-remove]");
    if (!_0x5999a3) {
      return;
    }
    const _0x33aadf = Number(_0x5999a3.dataset.fullscreenRemove);
    const _0x193a52 = (_0x3bdf0a.fullscreenTargets ?? []).filter((_0x12403b, _0x546a96) => _0x546a96 !== _0x33aadf);
    const _0x1b02e4 = {
      fullscreenTargets: _0x193a52,
    };
    _0x1fd346(_0x1b02e4);
  });
  const _0x50d5d2 = _0xffe324.querySelector("#running-apps");
  function _0x4c3640() {
    if (_0x50d5d2) {
      _0x50d5d2.innerHTML = "";
    }
  }
  async function _0x5c7890() {
    if (_0x50d5d2) {
      try {
        const _0x5eae07 = (await ee.listRunningApps()).filter(
          (_0x467242) => !(_0x3bdf0a.fullscreenTargets ?? []).some((_0x1f39f1) => _0x1f39f1.id === _0x467242.id),
        );
        if (_0x5eae07.length === 0) {
          _0x50d5d2.innerHTML = `<p class="pref-note fullscreen-empty">${_0x28e94a.general.pickerEmpty}</p>`;
          return;
        }
        _0x50d5d2.innerHTML = `<div class="running-apps">
        ${_0x5eae07
          .map(
            (_0x1c65b3) => `<button type="button" class="running-app" data-running-app="${_0x1c65b3.id}"
            data-running-name="${_0x1c65b3.appName}" data-running-dir="${_0x1c65b3.dir ?? ""}" title="${_0x1c65b3.title}">
          <span class="running-app-name">${_0x1c65b3.appName}</span>
          <span class="running-app-title">${_0x1c65b3.title}</span>
        </button>`,
          )
          .join("")}
      </div>`;
      } catch (_0x336b7a) {
        _0x44977d(_0x336b7a);
      }
    }
  }
  _0x50d5d2?.addEventListener("click", (_0x3bf8cd) => {
    const _0x18587 = _0x3bf8cd.target.closest("[data-running-app]");
    if (!_0x18587) {
      return;
    }
    const _0x59b76d = _0x18587.dataset.runningApp;
    const _0x2c7545 = (_0x18587.dataset.runningName ?? _0x59b76d).trim();
    const _0x40c8f6 = _0x18587.dataset.runningDir || undefined;
    const _0x2ba461 = [
      ...(_0x3bdf0a.fullscreenTargets ?? []),
      {
        id: _0x59b76d,
        name: _0x2c7545,
        dir: _0x40c8f6,
      },
    ];
    _0x4c3640();
    _0x1fd346({
      fullscreenTargets: _0x2ba461,
    });
  });
  _0xffe324.querySelector("#add-fullscreen-app")?.addEventListener("click", () => {
    if (Je) {
      _0x5c7890();
      return;
    }
    ee.pickFullscreenApp()
      .then((_0x32393f) => {
        if (_0x32393f) {
          _0x4b45f2(
            _0x4aadc9(_0x28e94a.toast.added, {
              name: _0x32393f.name,
            }),
          );
        }
      })
      .catch(_0x44977d);
  });
  _0xffe324.querySelector("#browse-fullscreen-app")?.addEventListener("click", () => {
    ee.pickFullscreenApp()
      .then((_0x33c993) => {
        if (_0x33c993) {
          _0x4b45f2(
            _0x4aadc9(_0x28e94a.toast.added, {
              name: _0x33c993.name,
            }),
          );
        }
      })
      .catch(_0x44977d);
  });
  const _0x1a97ff = _0x1134b4("#visible-switch");
  function _0x4e862c(_0x251d2d) {
    _0x1a97ff.setAttribute("aria-checked", String(_0x251d2d));
    _0x1a97ff.disabled = !te;
  }
  async function _0x1b123b() {
    if (!te) {
      _0x4e862c(true);
      return;
    }
    try {
      _0x4e862c(!(await ee.petHidden()));
    } catch (_0x2d031b) {
      _0x4e862c(true);
      _0x44977d(_0x2d031b);
    }
  }
  _0x1a97ff.addEventListener("click", async () => {
    if (!te) {
      return;
    }
    const _0x1c1580 = _0x1a97ff.getAttribute("aria-checked") !== "true";
    _0x4e862c(_0x1c1580);
    try {
      await ee.setPetHidden(!_0x1c1580);
    } catch (_0x557a15) {
      _0x4e862c(!_0x1c1580);
      _0x44977d(_0x557a15);
    }
    _0x1b123b();
  });
  _0x1b123b();
  const _0x12529e = _0x1134b4("#autostart-switch");
  const _0xded3fb = _0x1134b4("#note-autostart");
  let _0x5ba2c9 = false;
  function _0x5e4f61(_0x13a20b) {
    _0x12529e.setAttribute("aria-checked", String(_0x13a20b.enabled));
    _0x12529e.disabled = !te || _0x5ba2c9;
    if (te) {
      if (_0x13a20b.requiresApproval) {
        _0xded3fb.textContent = _0x28e94a.toast.autostartPending;
      } else {
        _0xded3fb.textContent = _0x28e94a.privacy.launchAtLogin[1];
      }
    } else {
      _0xded3fb.textContent = _0x28e94a.toast.autostartUnsupported;
    }
  }
  async function _0x5803fb() {
    if (!te) {
      _0x5e4f61({
        enabled: false,
        requiresApproval: false,
      });
      return;
    }
    try {
      _0x5e4f61(await ee.autostartEnabled());
    } catch (_0x39fa14) {
      _0x5e4f61({
        enabled: false,
        requiresApproval: false,
      });
      _0x44977d(_0x39fa14);
    }
  }
  _0x12529e.addEventListener("click", async () => {
    if (!te || _0x5ba2c9) {
      return;
    }
    const _0x22a2c6 = _0x12529e.getAttribute("aria-checked") !== "true";
    const _0x29a769 = {
      enabled: !_0x22a2c6,
      requiresApproval: false,
    };
    _0x5ba2c9 = true;
    _0x5e4f61(_0x29a769);
    try {
      const _0x3943fa = await ee.setAutostart(_0x22a2c6);
      _0x5e4f61(_0x3943fa);
      if (_0x3943fa.requiresApproval) {
        _0x4b45f2(_0x28e94a.toast.autostartPending);
      } else if (_0x3943fa.enabled) {
        _0x4b45f2(_0x28e94a.toast.autostartOn);
      }
    } catch (_0x1e325a) {
      const _0x26aff0 = {
        enabled: !_0x22a2c6,
        requiresApproval: false,
      };
      _0x5e4f61(_0x26aff0);
      _0x44977d(_0x1e325a);
    } finally {
      _0x5ba2c9 = false;
      try {
        _0x5e4f61(await ee.autostartEnabled());
      } catch {
        _0x5e4f61({
          enabled: false,
          requiresApproval: false,
        });
      }
    }
  });
  _0x5803fb();
  let _0x5cceed = {
    kind: "idle",
  };
  let _0xf8a440 = null;
  function _0x46339a(_0x55d225) {
    return _0x55d225.replace(
      /[&<>"']/g,
      (_0x183637) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[_0x183637],
    );
  }
  function _0x14176a(_0x4767fa) {
    if (_0x4767fa) {
      if (_0x4767fa >= 1048576) {
        return `${(_0x4767fa / 1024 / 1024).toFixed(1)} MB`;
      } else {
        return `${Math.round(_0x4767fa / 1024)} KB`;
      }
    } else {
      return "";
    }
  }
  function _0x5b5d26() {
    return `<p class="update-links">${_0x28e94a.about.webDownload}
      <button type="button" class="link-button" data-link="${za}/releases">${_0x28e94a.about.gitee}</button>
      <button type="button" class="link-button" data-link="${Ga}/releases">${_0x28e94a.about.github}</button></p>`;
  }
  function _0x40dec3() {
    const _0x3e6465 = _0x1134b4("#update-body");
    const _0x5dc080 = _0x5cceed;
    if (_0x5dc080.kind === "idle") {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x28e94a.about.currentVersion} ${_0x46339a(Lt)}</span>
        <p>${te ? _0x28e94a.about.checkNote : _0x28e94a.about.checkDisabled}</p></div>
        <button class="secondary-button" type="button" data-update="check" ${te ? "" : "disabled"}>${_0x28e94a.about.check}</button>
      </div>`;
    } else if (_0x5dc080.kind === "checking") {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x28e94a.about.checking}</span><p>${_0x28e94a.about.checkingNote}</p></div>
        <button class="secondary-button" type="button" disabled>${_0x28e94a.about.checkingButton}</button>
      </div>`;
    } else if (_0x5dc080.kind === "current") {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x28e94a.about.currentVersion} ${_0x46339a(_0x5dc080.version)}</span><p>${_0x28e94a.about.upToDate}</p></div>
        <button class="secondary-button" type="button" data-update="check">${_0x28e94a.about.checkAgain}</button>
      </div>`;
    } else if (_0x5dc080.kind === "available") {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x4aadc9(_0x28e94a.about.available, {
          version: _0x46339a(_0x5dc080.version),
        })}${_0x5dc080.size ? ` (${_0x14176a(_0x5dc080.size)})` : ""}</span>
        ${_0x5dc080.notes ? `<p class="update-notes">${_0x46339a(_0x5dc080.notes)}</p>` : ""}</div>
        <button class="primary-button" type="button" data-update="download">${_0x28e94a.about.download}</button>
      </div>${_0x5b5d26()}`;
    } else if (_0x5dc080.kind === "downloading") {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x4aadc9(_0x28e94a.about.downloading, {
          version: _0x46339a(_0x5dc080.version),
          percent: _0x5dc080.percent,
        })}</span>
        <div class="update-progress" role="progressbar" aria-valuenow="${_0x5dc080.percent}" aria-valuemin="0" aria-valuemax="100">
          <span style="width:${_0x5dc080.percent}%"></span></div></div>
        <button class="secondary-button" type="button" data-update="cancel">${_0x28e94a.about.cancel}</button>
      </div>`;
    } else if (_0x5dc080.kind === "done") {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x4aadc9(_0x28e94a.about.downloaded, {
          version: _0x46339a(_0x5dc080.version),
        })}</span>
        <p>${_0x5dc080.zipped ? _0x28e94a.about.installZipNote : _0x28e94a.about.installNote}</p>
        ${Je || _0x5dc080.zipped ? "" : `<p>${_0x28e94a.about.gatekeeperNote}</p>`}</div>
        <button class="secondary-button" type="button" data-update="reveal">${_0x28e94a.about.reveal}</button>
      </div>`;
    } else {
      _0x3e6465.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${_0x28e94a.about.failed}</span><p>${_0x46339a(_0x5dc080.message)}</p></div>
        <button class="secondary-button" type="button" data-update="check">${_0x28e94a.about.retry}</button>
      </div>${_0x5b5d26()}`;
    }
  }
  async function _0x3feba8() {
    _0x5cceed = {
      kind: "checking",
    };
    _0x40dec3();
    try {
      const _0x33315d = await ee.checkUpdate();
      if (_0x33315d.available && _0x33315d.version && _0x33315d.file) {
        _0xf8a440 = {
          file: _0x33315d.file,
        };
        _0x5cceed = {
          kind: "available",
          version: _0x33315d.version,
          notes: _0x33315d.notes,
          size: _0x33315d.size,
          file: _0x33315d.file,
        };
      } else if (_0x33315d.available && _0x33315d.version) {
        _0x5cceed = {
          kind: "failed",
          message: `v${_0x33315d.version}`,
        };
      } else {
        _0x5cceed = {
          kind: "current",
          version: _0x33315d.current,
        };
      }
    } catch (_0x314e8b) {
      _0x5cceed = {
        kind: "failed",
        message: typeof _0x314e8b == "string" ? vo(_0x314e8b) : _0x28e94a.toast.updateOffline,
      };
    }
    _0x40dec3();
  }
  async function _0x13338a() {
    if (!_0xf8a440) {
      return;
    }
    const _0x3098b3 = _0x5cceed.kind === "available" ? _0x5cceed.version : "";
    const _0x3a798a = {
      kind: "downloading",
      version: _0x3098b3,
      percent: 0,
    };
    _0x5cceed = _0x3a798a;
    _0x40dec3();
    try {
      const _0x26b403 = await ee.downloadUpdate(_0xf8a440.file);
      _0x5cceed = {
        kind: "done",
        version: _0x3098b3,
        path: _0x26b403,
        zipped: _0xf8a440?.file.toLowerCase().endsWith(".zip") ?? false,
      };
    } catch (_0x484d5b) {
      _0x5cceed = {
        kind: "failed",
        message: typeof _0x484d5b == "string" ? vo(_0x484d5b) : _0x28e94a.toast.updateFailed,
      };
    }
    _0x40dec3();
  }
  _0x1134b4("#update-body").addEventListener("click", (_0x459a78) => {
    const _0x5ad636 = _0x459a78.target;
    const _0x5e976f = _0x5ad636.closest("[data-link]");
    if (_0x5e976f) {
      ee.openLink(_0x5e976f.dataset.link).catch(_0x44977d);
      return;
    }
    const _0xc40712 = _0x5ad636.closest("[data-update]")?.dataset.update;
    if (_0xc40712 === "check") {
      _0x3feba8();
    } else if (_0xc40712 === "download") {
      _0x13338a();
    } else if (_0xc40712 === "cancel") {
      ee.cancelUpdate();
    } else if (_0xc40712 === "reveal" && _0x5cceed.kind === "done") {
      ee.revealDownload(_0x5cceed.path).catch(_0x44977d);
    }
  });
  ee.onUpdateProgress(({ downloaded: _0x2bea1a, total: _0xbf1288 }) => {
    if (_0x5cceed.kind !== "downloading") {
      return;
    }
    const _0x330e9b = _0xbf1288 > 0 ? Math.min(100, Math.round((_0x2bea1a / _0xbf1288) * 100)) : 0;
    if (_0x330e9b !== _0x5cceed.percent) {
      _0x5cceed = {
        ..._0x5cceed,
        percent: _0x330e9b,
      };
      _0x40dec3();
    }
  });
  _0x56120c.querySelectorAll("[data-link]").forEach((_0x58d25b) => {
    if (!_0x58d25b.closest("#update-body")) {
      _0x58d25b.addEventListener("click", () => {
        ee.openLink(_0x58d25b.dataset.link).catch(_0x44977d);
      });
    }
  });
  _0x40dec3();
  function _0x4e592a() {
    _0x3ce37a.dispose();
    _0x10387a();
  }
  _0x1134b4("#close-settings").addEventListener("click", _0x4e592a);
  _0xffe324.addEventListener("keydown", (_0x4cd087) => {
    if (_0x4cd087.key === "Escape") {
      _0x4cd087.preventDefault();
      _0x4e592a();
    }
    if (_0x4cd087.key === "Tab" && !te) {
      const _0x375d3a = [..._0x56120c.querySelectorAll("button:enabled, input:enabled, select:enabled")].filter(
        (_0x573b71) => _0x573b71.getClientRects().length > 0,
      );
      const _0x3edc20 = _0x375d3a[0];
      const _0x484fba = _0x375d3a[_0x375d3a.length - 1];
      if (_0x4cd087.shiftKey && document.activeElement === _0x3edc20) {
        _0x4cd087.preventDefault();
        _0x484fba?.focus();
      } else if (!_0x4cd087.shiftKey && document.activeElement === _0x484fba) {
        _0x4cd087.preventDefault();
        _0x3edc20?.focus();
      }
    }
  });
  _0x56120c.addEventListener("click", (_0x936db6) => {
    const _0x56300a = _0x936db6.target.closest("[data-setting]")?.dataset.setting;
    if (_0x56300a) {
      _0x1fd346({
        [_0x56300a]: !_0x3bdf0a[_0x56300a],
      });
    }
  });
  let _0x50602e;
  function _0x6a96d3() {
    clearTimeout(_0x50602e);
    const _0x22a362 = Number(_0x1b6c2d.value) / 100;
    if (_0x22a362 !== _0x3bdf0a.scale) {
      _0x1fd346({
        scale: _0x22a362,
      });
    }
  }
  _0x1b6c2d.addEventListener("input", () => {
    _0x844c4e(Number(_0x1b6c2d.value));
    clearTimeout(_0x50602e);
    _0x50602e = setTimeout(_0x6a96d3, 120);
  });
  _0x1b6c2d.addEventListener("change", _0x6a96d3);
  _0x5c61e2.addEventListener("change", () => {
    const _0x5e50cb = _0x5c61e2.value;
    const _0x14b348 = {
      language: _0x5e50cb,
    };
    ee.updateSettings(_0x14b348)
      .then(() => window.location.reload())
      .catch(_0x44977d);
  });
  _0x1134b4("#request-input").addEventListener("click", () => {
    ee.permission("inputMonitoring")
      .then(() => _0x4b45f2(_0x28e94a.toast.requestInput))
      .catch(_0x44977d);
  });
  _0x1134b4("#open-input-settings").addEventListener("click", () => {
    ee.permission("inputMonitoring", true).catch(_0x44977d);
  });
  _0x1134b4("#request-accessibility").addEventListener("click", () => {
    ee.permission("accessibility")
      .then(() => _0x4b45f2(_0x28e94a.toast.requestAccessibility))
      .catch(_0x44977d);
  });
  _0x1134b4("#reset-position").addEventListener("click", () => {
    ee.reset()
      .then(() => _0x4b45f2(_0x28e94a.toast.positionReset))
      .catch(_0x44977d);
  });
  _0x1134b4("#quit").addEventListener("click", () => {
    if (te) {
      ee.quit().catch(_0x44977d);
    } else {
      _0x4b45f2(_0x28e94a.toast.previewQuit);
    }
  });
  function _0x5e3c35(_0xba2e88) {
    if (_0x34efc8.some((_0x25136f) => _0x25136f.id === _0xba2e88)) {
      _0x5a6e05(_0xba2e88);
    }
  }
  const _0x17204f = {
    setSettings: _0x56f90a,
    setStatus: _0x462dcd,
    report: _0x44977d,
    navigate: _0x5e3c35,
  };
  return _0x17204f;
}
const _0x57b3c5 = {
  __proto__: null,
  leafIcon: pr,
  mountSettingsPanel: gr,
};
const Nr = Object.freeze(
  Object.defineProperty(_0x57b3c5, Symbol.toStringTag, {
    value: "Module",
  }),
);
export {
  Hn as $,
  ri as A,
  gi as B,
  vr as C,
  ce as D,
  Gn as E,
  Sn as F,
  Pn as G,
  Vn as H,
  Pi as I,
  bi as J,
  Ya as K,
  Ui as L,
  Fi as M,
  Ds as N,
  Hi as O,
  Kt as P,
  Wa as Q,
  lt as R,
  Vt as S,
  Zi as T,
  qi as U,
  Oo as V,
  ji as W,
  ni as X,
  In as Y,
  vn as Z,
  $n as _,
  os as a,
  Mi as a0,
  Li as a1,
  oi as a2,
  _n as a3,
  bn as a4,
  ds as a5,
  Ln as a6,
  cs as a7,
  Yn as a8,
  Ti as a9,
  Je as aA,
  ao as aB,
  Nr as aC,
  Ei as aa,
  _i as ab,
  ci as ac,
  wi as ad,
  ae,
  Lr as af,
  $r as ag,
  Pr as ah,
  Wi as ai,
  xi as aj,
  Qi as ak,
  Zt as al,
  Oi as am,
  wr as an,
  Br as ao,
  Cr as ap,
  Mr as aq,
  kr as ar,
  te as as,
  pr as at,
  as as au,
  xr as av,
  ee as aw,
  Ar as ax,
  vo as ay,
  gr as az,
  en as b,
  Do as c,
  se as d,
  tn as e,
  mr as f,
  ot as g,
  Jt as h,
  Sr as i,
  $t as j,
  Zs as k,
  Is as l,
  ne as m,
  wo as n,
  Ws as o,
  dn as p,
  Tr as q,
  mt as r,
  ia as s,
  Rr as t,
  Qr as u,
  Xi as v,
  $s as w,
  Er as x,
  yt as y,
  Ea as z,
};
