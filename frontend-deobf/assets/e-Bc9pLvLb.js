import {
  b as _0x2e3ed4,
  R as _0x2c1fd1,
  i,
  c as _0x459e76,
  o as _0x56b3d1,
  e as _0x31331f,
  d as _0x539b15,
  T as _0x36cfc8,
  r as _0x1696bd,
  s as _0x25a834,
  t as _0xbed0e9,
  _ as _0x8a4f9,
} from "./c-DwdWpPjb.js";
class C {
  constructor(..._0x21bb4d) {
    this.type = "Logical";
    if (_0x21bb4d.length === 1) {
      if ("Logical" in _0x21bb4d[0]) {
        this.width = _0x21bb4d[0].Logical.width;
        this.height = _0x21bb4d[0].Logical.height;
      } else {
        this.width = _0x21bb4d[0].width;
        this.height = _0x21bb4d[0].height;
      }
    } else {
      this.width = _0x21bb4d[0];
      this.height = _0x21bb4d[1];
    }
  }
  toPhysical(_0x4f55d8) {
    return new d(this.width * _0x4f55d8, this.height * _0x4f55d8);
  }
  [_0x2e3ed4]() {
    const _0x233686 = {
      width: this.width,
      height: this.height,
    };
    return _0x233686;
  }
  toJSON() {
    return this[_0x2e3ed4]();
  }
}
class d {
  constructor(..._0x1fa15c) {
    this.type = "Physical";
    if (_0x1fa15c.length === 1) {
      if ("Physical" in _0x1fa15c[0]) {
        this.width = _0x1fa15c[0].Physical.width;
        this.height = _0x1fa15c[0].Physical.height;
      } else {
        this.width = _0x1fa15c[0].width;
        this.height = _0x1fa15c[0].height;
      }
    } else {
      this.width = _0x1fa15c[0];
      this.height = _0x1fa15c[1];
    }
  }
  toLogical(_0x18904e) {
    return new C(this.width / _0x18904e, this.height / _0x18904e);
  }
  [_0x2e3ed4]() {
    const _0x2f6cc0 = {
      width: this.width,
      height: this.height,
    };
    return _0x2f6cc0;
  }
  toJSON() {
    return this[_0x2e3ed4]();
  }
}
class c {
  constructor(_0x20c65c) {
    this.size = _0x20c65c;
  }
  toLogical(_0x46dd5e) {
    if (this.size instanceof C) {
      return this.size;
    } else {
      return this.size.toLogical(_0x46dd5e);
    }
  }
  toPhysical(_0x583d23) {
    if (this.size instanceof d) {
      return this.size;
    } else {
      return this.size.toPhysical(_0x583d23);
    }
  }
  [_0x2e3ed4]() {
    return {
      [`${this.size.type}`]: {
        width: this.size.width,
        height: this.size.height,
      },
    };
  }
  toJSON() {
    return this[_0x2e3ed4]();
  }
}
class W {
  constructor(..._0x452deb) {
    this.type = "Logical";
    if (_0x452deb.length === 1) {
      if ("Logical" in _0x452deb[0]) {
        this.x = _0x452deb[0].Logical.x;
        this.y = _0x452deb[0].Logical.y;
      } else {
        this.x = _0x452deb[0].x;
        this.y = _0x452deb[0].y;
      }
    } else {
      this.x = _0x452deb[0];
      this.y = _0x452deb[1];
    }
  }
  toPhysical(_0x38b011) {
    return new h(this.x * _0x38b011, this.y * _0x38b011);
  }
  [_0x2e3ed4]() {
    const _0x134adf = {
      x: this.x,
      y: this.y,
    };
    return _0x134adf;
  }
  toJSON() {
    return this[_0x2e3ed4]();
  }
}
class h {
  constructor(..._0x17a38b) {
    this.type = "Physical";
    if (_0x17a38b.length === 1) {
      if ("Physical" in _0x17a38b[0]) {
        this.x = _0x17a38b[0].Physical.x;
        this.y = _0x17a38b[0].Physical.y;
      } else {
        this.x = _0x17a38b[0].x;
        this.y = _0x17a38b[0].y;
      }
    } else {
      this.x = _0x17a38b[0];
      this.y = _0x17a38b[1];
    }
  }
  toLogical(_0x559236) {
    return new W(this.x / _0x559236, this.y / _0x559236);
  }
  [_0x2e3ed4]() {
    const _0x902c05 = {
      x: this.x,
      y: this.y,
    };
    return _0x902c05;
  }
  toJSON() {
    return this[_0x2e3ed4]();
  }
}
class b {
  constructor(_0x5e4dbd) {
    this.position = _0x5e4dbd;
  }
  toLogical(_0x4744c0) {
    if (this.position instanceof W) {
      return this.position;
    } else {
      return this.position.toLogical(_0x4744c0);
    }
  }
  toPhysical(_0xc48831) {
    if (this.position instanceof h) {
      return this.position;
    } else {
      return this.position.toPhysical(_0xc48831);
    }
  }
  [_0x2e3ed4]() {
    return {
      [`${this.position.type}`]: {
        x: this.position.x,
        y: this.position.y,
      },
    };
  }
  toJSON() {
    return this[_0x2e3ed4]();
  }
}
class w extends _0x2c1fd1 {
  constructor(_0xb4bb6c) {
    super(_0xb4bb6c);
  }
  static async new(_0x5b1dcd, _0x461192, _0x5e2355) {
    const _0x4242db = {
      rgba: _0x5b1dcd,
      width: _0x461192,
      height: _0x5e2355,
    };
    return i("plugin:image|new", _0x4242db).then((_0x40a16b) => new w(_0x40a16b));
  }
  static async fromBytes(_0x285db6) {
    const _0x1697eb = {
      bytes: _0x285db6,
    };
    return i("plugin:image|from_bytes", _0x1697eb).then((_0x191cea) => new w(_0x191cea));
  }
  static async fromPath(_0x46dd43) {
    const _0x1c3fa3 = {
      path: _0x46dd43,
    };
    return i("plugin:image|from_path", _0x1c3fa3).then((_0x23c43b) => new w(_0x23c43b));
  }
  async rgba() {
    const _0x30942f = {
      rid: this.rid,
    };
    return i("plugin:image|rgba", _0x30942f).then((_0x1c1c42) => new Uint8Array(_0x1c1c42));
  }
  async size() {
    const _0x377b24 = {
      rid: this.rid,
    };
    return i("plugin:image|size", _0x377b24);
  }
}
function f(_0x28b678) {
  if (_0x28b678 == null) {
    return null;
  } else if (typeof _0x28b678 == "string") {
    return _0x28b678;
  } else if (_0x28b678 instanceof w) {
    return _0x28b678.rid;
  } else {
    return _0x28b678;
  }
}
var m;
(function (_0x436502) {
  _0x436502[(_0x436502.Critical = 1)] = "Critical";
  _0x436502[(_0x436502.Informational = 2)] = "Informational";
})((m ||= {}));
class F {
  constructor(_0x44e6e0) {
    this._preventDefault = false;
    this.event = _0x44e6e0.event;
    this.id = _0x44e6e0.id;
  }
  preventDefault() {
    this._preventDefault = true;
  }
  isPreventDefault() {
    return this._preventDefault;
  }
}
var D;
(function (_0x272820) {
  _0x272820.None = "none";
  _0x272820.Normal = "normal";
  _0x272820.Indeterminate = "indeterminate";
  _0x272820.Paused = "paused";
  _0x272820.Error = "error";
})((D ||= {}));
function O() {
  return new k(window.__TAURI_INTERNALS__.metadata.currentWindow.label, {
    skip: true,
  });
}
async function p() {
  return i("plugin:window|get_all_windows").then((_0x464b1b) =>
    _0x464b1b.map(
      (_0x3269b9) =>
        new k(_0x3269b9, {
          skip: true,
        }),
    ),
  );
}
const _ = ["tauri://created", "tauri://error"];
class k {
  constructor(_0x8da87b, _0x314aaf = {}) {
    this.label = _0x8da87b;
    this.listeners = Object.create(null);
    if (!_0x314aaf?.skip) {
      i("plugin:window|create", {
        options: {
          ..._0x314aaf,
          parent: typeof _0x314aaf.parent == "string" ? _0x314aaf.parent : _0x314aaf.parent?.label,
          label: _0x8da87b,
        },
      })
        .then(async () => this.emit("tauri://created"))
        .catch(async (_0x29a533) => this.emit("tauri://error", _0x29a533));
    }
  }
  static async getByLabel(_0x5df242) {
    return (await p()).find((_0x2e9ebb) => _0x2e9ebb.label === _0x5df242) ?? null;
  }
  static getCurrent() {
    return O();
  }
  static async getAll() {
    return p();
  }
  static async getFocusedWindow() {
    for (const _0x5ad693 of await p()) {
      if (await _0x5ad693.isFocused()) {
        return _0x5ad693;
      }
    }
    return null;
  }
  async listen(_0x367982, _0x3bfbd7) {
    if (this._handleTauriEvent(_0x367982, _0x3bfbd7)) {
      return () => {
        const _0x380041 = this.listeners[_0x367982];
        _0x380041.splice(_0x380041.indexOf(_0x3bfbd7), 1);
      };
    } else {
      return _0x459e76(_0x367982, _0x3bfbd7, {
        target: {
          kind: "Window",
          label: this.label,
        },
      });
    }
  }
  async once(_0x52e566, _0x164cac) {
    if (this._handleTauriEvent(_0x52e566, _0x164cac)) {
      return () => {
        const _0x46c1e3 = this.listeners[_0x52e566];
        _0x46c1e3.splice(_0x46c1e3.indexOf(_0x164cac), 1);
      };
    } else {
      return _0x56b3d1(_0x52e566, _0x164cac, {
        target: {
          kind: "Window",
          label: this.label,
        },
      });
    }
  }
  async emit(_0xd89f14, _0x255dfe) {
    if (_.includes(_0xd89f14)) {
      for (const _0x2d7f1f of this.listeners[_0xd89f14] || []) {
        _0x2d7f1f({
          event: _0xd89f14,
          id: -1,
          payload: _0x255dfe,
        });
      }
      return;
    }
    return _0x31331f(_0xd89f14, _0x255dfe);
  }
  async emitTo(_0x501255, _0x3ddb5d, _0x586e76) {
    if (_.includes(_0x3ddb5d)) {
      for (const _0x504332 of this.listeners[_0x3ddb5d] || []) {
        _0x504332({
          event: _0x3ddb5d,
          id: -1,
          payload: _0x586e76,
        });
      }
      return;
    }
    return _0x539b15(_0x501255, _0x3ddb5d, _0x586e76);
  }
  _handleTauriEvent(_0x804080, _0x5d630d) {
    if (_.includes(_0x804080)) {
      if (_0x804080 in this.listeners) {
        this.listeners[_0x804080].push(_0x5d630d);
      } else {
        this.listeners[_0x804080] = [_0x5d630d];
      }
      return true;
    } else {
      return false;
    }
  }
  async scaleFactor() {
    const _0x2a51e8 = {
      label: this.label,
    };
    return i("plugin:window|scale_factor", _0x2a51e8);
  }
  async innerPosition() {
    const _0x795cdf = {
      label: this.label,
    };
    return i("plugin:window|inner_position", _0x795cdf).then((_0x3d62a6) => new h(_0x3d62a6));
  }
  async outerPosition() {
    const _0x377078 = {
      label: this.label,
    };
    return i("plugin:window|outer_position", _0x377078).then((_0x5aa933) => new h(_0x5aa933));
  }
  async innerSize() {
    const _0x241c9c = {
      label: this.label,
    };
    return i("plugin:window|inner_size", _0x241c9c).then((_0x541584) => new d(_0x541584));
  }
  async outerSize() {
    const _0x38f198 = {
      label: this.label,
    };
    return i("plugin:window|outer_size", _0x38f198).then((_0x2e26a7) => new d(_0x2e26a7));
  }
  async isFullscreen() {
    const _0x4416af = {
      label: this.label,
    };
    return i("plugin:window|is_fullscreen", _0x4416af);
  }
  async isMinimized() {
    const _0x555641 = {
      label: this.label,
    };
    return i("plugin:window|is_minimized", _0x555641);
  }
  async isMaximized() {
    const _0xf32ee3 = {
      label: this.label,
    };
    return i("plugin:window|is_maximized", _0xf32ee3);
  }
  async isFocused() {
    const _0x347c54 = {
      label: this.label,
    };
    return i("plugin:window|is_focused", _0x347c54);
  }
  async isDecorated() {
    const _0x1c35a3 = {
      label: this.label,
    };
    return i("plugin:window|is_decorated", _0x1c35a3);
  }
  async isResizable() {
    const _0x4212d4 = {
      label: this.label,
    };
    return i("plugin:window|is_resizable", _0x4212d4);
  }
  async isMaximizable() {
    const _0x31249f = {
      label: this.label,
    };
    return i("plugin:window|is_maximizable", _0x31249f);
  }
  async isMinimizable() {
    const _0x307a7d = {
      label: this.label,
    };
    return i("plugin:window|is_minimizable", _0x307a7d);
  }
  async isClosable() {
    const _0x5ae34a = {
      label: this.label,
    };
    return i("plugin:window|is_closable", _0x5ae34a);
  }
  async isVisible() {
    const _0x17a90c = {
      label: this.label,
    };
    return i("plugin:window|is_visible", _0x17a90c);
  }
  async title() {
    const _0x326b54 = {
      label: this.label,
    };
    return i("plugin:window|title", _0x326b54);
  }
  async theme() {
    const _0x5de8e5 = {
      label: this.label,
    };
    return i("plugin:window|theme", _0x5de8e5);
  }
  async isAlwaysOnTop() {
    const _0x295be1 = {
      label: this.label,
    };
    return i("plugin:window|is_always_on_top", _0x295be1);
  }
  async activityName() {
    const _0x5efe6d = {
      label: this.label,
    };
    return i("plugin:window|activity_name", _0x5efe6d);
  }
  async sceneIdentifier() {
    const _0x1f2e59 = {
      label: this.label,
    };
    return i("plugin:window|scene_identifier", _0x1f2e59);
  }
  async center() {
    const _0x3c261e = {
      label: this.label,
    };
    return i("plugin:window|center", _0x3c261e);
  }
  async requestUserAttention(_0x34854a) {
    let _0x4ac7de = null;
    if (_0x34854a) {
      if (_0x34854a === m.Critical) {
        _0x4ac7de = {
          type: "Critical",
        };
      } else {
        _0x4ac7de = {
          type: "Informational",
        };
      }
    }
    return i("plugin:window|request_user_attention", {
      label: this.label,
      value: _0x4ac7de,
    });
  }
  async setResizable(_0x43ad5b) {
    const _0x726570 = {
      label: this.label,
      value: _0x43ad5b,
    };
    return i("plugin:window|set_resizable", _0x726570);
  }
  async setEnabled(_0x179c48) {
    const _0x762ab0 = {
      label: this.label,
      value: _0x179c48,
    };
    return i("plugin:window|set_enabled", _0x762ab0);
  }
  async isEnabled() {
    const _0x504720 = {
      label: this.label,
    };
    return i("plugin:window|is_enabled", _0x504720);
  }
  async setMaximizable(_0x3435f5) {
    const _0x4799c4 = {
      label: this.label,
      value: _0x3435f5,
    };
    return i("plugin:window|set_maximizable", _0x4799c4);
  }
  async setMinimizable(_0x13ca8e) {
    const _0x2e0dfd = {
      label: this.label,
      value: _0x13ca8e,
    };
    return i("plugin:window|set_minimizable", _0x2e0dfd);
  }
  async setClosable(_0xe64552) {
    const _0x144b25 = {
      label: this.label,
      value: _0xe64552,
    };
    return i("plugin:window|set_closable", _0x144b25);
  }
  async setTitle(_0x10779d) {
    const _0x294a81 = {
      label: this.label,
      value: _0x10779d,
    };
    return i("plugin:window|set_title", _0x294a81);
  }
  async maximize() {
    const _0x1b848e = {
      label: this.label,
    };
    return i("plugin:window|maximize", _0x1b848e);
  }
  async unmaximize() {
    const _0x5ca08a = {
      label: this.label,
    };
    return i("plugin:window|unmaximize", _0x5ca08a);
  }
  async toggleMaximize() {
    const _0x367651 = {
      label: this.label,
    };
    return i("plugin:window|toggle_maximize", _0x367651);
  }
  async minimize() {
    const _0x2fb3a0 = {
      label: this.label,
    };
    return i("plugin:window|minimize", _0x2fb3a0);
  }
  async unminimize() {
    const _0x1519a7 = {
      label: this.label,
    };
    return i("plugin:window|unminimize", _0x1519a7);
  }
  async show() {
    const _0x3f4984 = {
      label: this.label,
    };
    return i("plugin:window|show", _0x3f4984);
  }
  async hide() {
    const _0x56369e = {
      label: this.label,
    };
    return i("plugin:window|hide", _0x56369e);
  }
  async close() {
    const _0x2b8891 = {
      label: this.label,
    };
    return i("plugin:window|close", _0x2b8891);
  }
  async destroy() {
    const _0x51f0a7 = {
      label: this.label,
    };
    return i("plugin:window|destroy", _0x51f0a7);
  }
  async setDecorations(_0x10ba4e) {
    const _0x39e1c2 = {
      label: this.label,
      value: _0x10ba4e,
    };
    return i("plugin:window|set_decorations", _0x39e1c2);
  }
  async setShadow(_0x34100e) {
    const _0x3b97b7 = {
      label: this.label,
      value: _0x34100e,
    };
    return i("plugin:window|set_shadow", _0x3b97b7);
  }
  async setEffects(_0x6f30be) {
    const _0x3e42ec = {
      label: this.label,
      value: _0x6f30be,
    };
    return i("plugin:window|set_effects", _0x3e42ec);
  }
  async clearEffects() {
    const _0x1d220c = {
      label: this.label,
      value: null,
    };
    return i("plugin:window|set_effects", _0x1d220c);
  }
  async setAlwaysOnTop(_0x5ef48d) {
    const _0x2e543d = {
      label: this.label,
      value: _0x5ef48d,
    };
    return i("plugin:window|set_always_on_top", _0x2e543d);
  }
  async setAlwaysOnBottom(_0x464fc6) {
    const _0x297ab8 = {
      label: this.label,
      value: _0x464fc6,
    };
    return i("plugin:window|set_always_on_bottom", _0x297ab8);
  }
  async setContentProtected(_0x44adb7) {
    const _0x5cdd16 = {
      label: this.label,
      value: _0x44adb7,
    };
    return i("plugin:window|set_content_protected", _0x5cdd16);
  }
  async setSize(_0x524e2b) {
    return i("plugin:window|set_size", {
      label: this.label,
      value: _0x524e2b instanceof c ? _0x524e2b : new c(_0x524e2b),
    });
  }
  async setMinSize(_0x3becad) {
    return i("plugin:window|set_min_size", {
      label: this.label,
      value: _0x3becad instanceof c ? _0x3becad : _0x3becad ? new c(_0x3becad) : null,
    });
  }
  async setMaxSize(_0x592482) {
    return i("plugin:window|set_max_size", {
      label: this.label,
      value: _0x592482 instanceof c ? _0x592482 : _0x592482 ? new c(_0x592482) : null,
    });
  }
  async setSizeConstraints(_0x1fabde) {
    function _0x55f468(_0x14909b) {
      if (_0x14909b) {
        return {
          Logical: _0x14909b,
        };
      } else {
        return null;
      }
    }
    return i("plugin:window|set_size_constraints", {
      label: this.label,
      value: {
        minWidth: _0x55f468(_0x1fabde?.minWidth),
        minHeight: _0x55f468(_0x1fabde?.minHeight),
        maxWidth: _0x55f468(_0x1fabde?.maxWidth),
        maxHeight: _0x55f468(_0x1fabde?.maxHeight),
      },
    });
  }
  async setPosition(_0x4c0297) {
    return i("plugin:window|set_position", {
      label: this.label,
      value: _0x4c0297 instanceof b ? _0x4c0297 : new b(_0x4c0297),
    });
  }
  async setFullscreen(_0x54a1c8) {
    const _0x187fd6 = {
      label: this.label,
      value: _0x54a1c8,
    };
    return i("plugin:window|set_fullscreen", _0x187fd6);
  }
  async setFullscreenOnMonitor(_0xec0e) {
    const _0x5f0b85 = {
      label: this.label,
      value: _0xec0e,
    };
    return i("plugin:window|set_fullscreen_on_monitor", _0x5f0b85);
  }
  async setSimpleFullscreen(_0x56d28a) {
    const _0x3e6888 = {
      label: this.label,
      value: _0x56d28a,
    };
    return i("plugin:window|set_simple_fullscreen", _0x3e6888);
  }
  async setFocus() {
    const _0x40d5ab = {
      label: this.label,
    };
    return i("plugin:window|set_focus", _0x40d5ab);
  }
  async setFocusable(_0x35290e) {
    const _0x4c8a4a = {
      label: this.label,
      value: _0x35290e,
    };
    return i("plugin:window|set_focusable", _0x4c8a4a);
  }
  async setIcon(_0x11efb6) {
    return i("plugin:window|set_icon", {
      label: this.label,
      value: f(_0x11efb6),
    });
  }
  async setSkipTaskbar(_0x1ec214) {
    const _0x4bd9ca = {
      label: this.label,
      value: _0x1ec214,
    };
    return i("plugin:window|set_skip_taskbar", _0x4bd9ca);
  }
  async setCursorGrab(_0x117a29) {
    const _0x4a9bfc = {
      label: this.label,
      value: _0x117a29,
    };
    return i("plugin:window|set_cursor_grab", _0x4a9bfc);
  }
  async setCursorVisible(_0x38273d) {
    const _0xb67990 = {
      label: this.label,
      value: _0x38273d,
    };
    return i("plugin:window|set_cursor_visible", _0xb67990);
  }
  async setCursorIcon(_0x10b768) {
    const _0x4e9cfd = {
      label: this.label,
      value: _0x10b768,
    };
    return i("plugin:window|set_cursor_icon", _0x4e9cfd);
  }
  async setBackgroundColor(_0x109d8a) {
    const _0x276c80 = {
      label: this.label,
      value: _0x109d8a,
    };
    return i("plugin:window|set_background_color", _0x276c80);
  }
  async setCursorPosition(_0x174d8b) {
    return i("plugin:window|set_cursor_position", {
      label: this.label,
      value: _0x174d8b instanceof b ? _0x174d8b : new b(_0x174d8b),
    });
  }
  async setIgnoreCursorEvents(_0x200528) {
    const _0x47df61 = {
      label: this.label,
      value: _0x200528,
    };
    return i("plugin:window|set_ignore_cursor_events", _0x47df61);
  }
  async startDragging() {
    const _0x21538c = {
      label: this.label,
    };
    return i("plugin:window|start_dragging", _0x21538c);
  }
  async startResizeDragging(_0x394e55) {
    const _0x20023a = {
      label: this.label,
      value: _0x394e55,
    };
    return i("plugin:window|start_resize_dragging", _0x20023a);
  }
  async setBadgeCount(_0x2d5376) {
    const _0x56618c = {
      label: this.label,
      value: _0x2d5376,
    };
    return i("plugin:window|set_badge_count", _0x56618c);
  }
  async setBadgeLabel(_0x38919f) {
    const _0x3d4680 = {
      label: this.label,
      value: _0x38919f,
    };
    return i("plugin:window|set_badge_label", _0x3d4680);
  }
  async setOverlayIcon(_0x38d778) {
    return i("plugin:window|set_overlay_icon", {
      label: this.label,
      value: _0x38d778 ? f(_0x38d778) : undefined,
    });
  }
  async setProgressBar(_0x2865a0) {
    const _0x1ee850 = {
      label: this.label,
      value: _0x2865a0,
    };
    return i("plugin:window|set_progress_bar", _0x1ee850);
  }
  async setVisibleOnAllWorkspaces(_0x38f023) {
    const _0x57f818 = {
      label: this.label,
      value: _0x38f023,
    };
    return i("plugin:window|set_visible_on_all_workspaces", _0x57f818);
  }
  async setTitleBarStyle(_0x40111d) {
    const _0x1666c4 = {
      label: this.label,
      value: _0x40111d,
    };
    return i("plugin:window|set_title_bar_style", _0x1666c4);
  }
  async setTheme(_0x2aeedc) {
    const _0xed3e2c = {
      label: this.label,
      value: _0x2aeedc,
    };
    return i("plugin:window|set_theme", _0xed3e2c);
  }
  async onResized(_0xffb604) {
    return this.listen(_0x36cfc8.WINDOW_RESIZED, (_0x3c87dd) => {
      _0x3c87dd.payload = new d(_0x3c87dd.payload);
      _0xffb604(_0x3c87dd);
    });
  }
  async onMoved(_0x5da5d0) {
    return this.listen(_0x36cfc8.WINDOW_MOVED, (_0x533ee3) => {
      _0x533ee3.payload = new h(_0x533ee3.payload);
      _0x5da5d0(_0x533ee3);
    });
  }
  async onCloseRequested(_0x48d5ba) {
    return this.listen(_0x36cfc8.WINDOW_CLOSE_REQUESTED, async (_0x30da0d) => {
      const _0x299ab9 = new F(_0x30da0d);
      await _0x48d5ba(_0x299ab9);
      if (!_0x299ab9.isPreventDefault()) {
        await this.destroy();
      }
    });
  }
  async onDragDropEvent(_0x12e469) {
    const _0x57fa3a = await this.listen(_0x36cfc8.DRAG_ENTER, (_0x844313) => {
      _0x12e469({
        ..._0x844313,
        payload: {
          type: "enter",
          paths: _0x844313.payload.paths,
          position: new h(_0x844313.payload.position),
        },
      });
    });
    const _0x3acb73 = await this.listen(_0x36cfc8.DRAG_OVER, (_0x323bb2) => {
      _0x12e469({
        ..._0x323bb2,
        payload: {
          type: "over",
          position: new h(_0x323bb2.payload.position),
        },
      });
    });
    const _0x2364b8 = await this.listen(_0x36cfc8.DRAG_DROP, (_0x54c535) => {
      _0x12e469({
        ..._0x54c535,
        payload: {
          type: "drop",
          paths: _0x54c535.payload.paths,
          position: new h(_0x54c535.payload.position),
        },
      });
    });
    const _0x181134 = await this.listen(_0x36cfc8.DRAG_LEAVE, (_0x1eb720) => {
      const _0x4f118e = {
        ..._0x1eb720,
      };
      _0x4f118e.payload = {
        type: "leave",
      };
      _0x12e469(_0x4f118e);
    });
    return async () => {
      await Promise.all([_0x57fa3a(), _0x2364b8(), _0x3acb73(), _0x181134()]);
    };
  }
  async onFocusChanged(_0x4b91e0) {
    const _0xc63052 = await this.listen(_0x36cfc8.WINDOW_FOCUS, (_0x32e2cd) => {
      const _0x3e9013 = {
        ..._0x32e2cd,
      };
      _0x3e9013.payload = true;
      _0x4b91e0(_0x3e9013);
    });
    const _0x56c0a9 = await this.listen(_0x36cfc8.WINDOW_BLUR, (_0x472a29) => {
      const _0x59e70b = {
        ..._0x472a29,
      };
      _0x59e70b.payload = false;
      _0x4b91e0(_0x59e70b);
    });
    return async () => {
      await Promise.all([_0xc63052(), _0x56c0a9()]);
    };
  }
  async onScaleChanged(_0x4037e7) {
    return this.listen(_0x36cfc8.WINDOW_SCALE_FACTOR_CHANGED, (_0x2743fd) => {
      _0x2743fd.payload.size = new d(_0x2743fd.payload.size);
      _0x4037e7(_0x2743fd);
    });
  }
  async onThemeChanged(_0x5c037a) {
    return this.listen(_0x36cfc8.WINDOW_THEME_CHANGED, _0x5c037a);
  }
}
var x;
(function (_0x3a5e6a) {
  _0x3a5e6a.Disabled = "disabled";
  _0x3a5e6a.Throttle = "throttle";
  _0x3a5e6a.Suspend = "suspend";
})((x ||= {}));
var L;
(function (_0x417687) {
  _0x417687.Default = "default";
  _0x417687.FluentOverlay = "fluentOverlay";
})((L ||= {}));
var S;
(function (_0x37f58f) {
  _0x37f58f.AppearanceBased = "appearanceBased";
  _0x37f58f.Light = "light";
  _0x37f58f.Dark = "dark";
  _0x37f58f.MediumLight = "mediumLight";
  _0x37f58f.UltraDark = "ultraDark";
  _0x37f58f.Titlebar = "titlebar";
  _0x37f58f.Selection = "selection";
  _0x37f58f.Menu = "menu";
  _0x37f58f.Popover = "popover";
  _0x37f58f.Sidebar = "sidebar";
  _0x37f58f.HeaderView = "headerView";
  _0x37f58f.Sheet = "sheet";
  _0x37f58f.WindowBackground = "windowBackground";
  _0x37f58f.HudWindow = "hudWindow";
  _0x37f58f.FullScreenUI = "fullScreenUI";
  _0x37f58f.Tooltip = "tooltip";
  _0x37f58f.ContentBackground = "contentBackground";
  _0x37f58f.UnderWindowBackground = "underWindowBackground";
  _0x37f58f.UnderPageBackground = "underPageBackground";
  _0x37f58f.LiquidGlassRegular = "liquidGlassRegular";
  _0x37f58f.LiquidGlassClear = "liquidGlassClear";
  _0x37f58f.Mica = "mica";
  _0x37f58f.Blur = "blur";
  _0x37f58f.Acrylic = "acrylic";
  _0x37f58f.Tabbed = "tabbed";
  _0x37f58f.TabbedDark = "tabbedDark";
  _0x37f58f.TabbedLight = "tabbedLight";
})((S ||= {}));
var P;
(function (_0x3799c0) {
  _0x3799c0.FollowsWindowActiveState = "followsWindowActiveState";
  _0x3799c0.Active = "active";
  _0x3799c0.Inactive = "inactive";
})((P ||= {}));
document.body.classList.toggle("mac-settings", navigator.platform.startsWith("Mac"));
const v = document.querySelector("#app");
let u;
async function G() {
  const _0x418b45 = await i("get_settings_state");
  const _0x259590 = _0x1696bd(_0x418b45.settings.language, _0x418b45.settings.systemLanguage);
  _0x25a834(_0x259590);
  document.title = `Clack Clack ${_0xbed0e9().frame.title}`;
  const { mountSettingsPanel: _0x5db86e } = await _0x8a4f9(async () => {
    const { mountSettingsPanel: _0x22f1a7 } = await import("./c-NnxDdNV-.js").then((_0x4a90c9) => _0x4a90c9.aC);
    const _0x18544b = {
      mountSettingsPanel: _0x22f1a7,
    };
    return _0x18544b;
  }, []);
  u = _0x5db86e(v, () => {
    O().close().catch(u?.report);
  });
  const _0x2a5496 = window.location.hash.replace(/^#/, "");
  if (_0x2a5496) {
    u.navigate(_0x2a5496);
  }
  await _0x459e76("settings-navigate", ({ payload: _0x93249 }) => {
    u?.navigate(_0x93249);
  });
  await _0x459e76("pet-settings", ({ payload: _0x5ef3dc }) => {
    if (
      _0x5ef3dc.language === "auto" &&
      _0x418b45.settings.language === "auto" &&
      _0x1696bd(_0x5ef3dc.language, _0x5ef3dc.systemLanguage) !== _0x259590
    ) {
      window.location.reload();
      return;
    }
    u?.setSettings(_0x5ef3dc);
  });
  await _0x459e76("panel-status", (_0x4630ef) => u?.setStatus(_0x4630ef.payload), {
    target: "settings",
  });
  u.setSettings(_0x418b45.settings);
  u.setStatus(_0x418b45.status);
  v.focus();
}
v.tabIndex = -1;
G().catch((_0x4a09e4) => u?.report(_0x4a09e4));
