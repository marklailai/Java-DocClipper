import { E as _0x3bc0ac, i as _0x4a3c81, f as _0x273ec6, n as _0x2c9999, A as _0x41f8c3, m as _0x15cc24, S as _0x11deac, O as _0x25fc69, J as _0x5e33ea, g as _0x2388fa, h as _0x3c669c, l as _0x40737f, H as _0x201cb4, N as _0x2a0e5b, c as _0x379f4c } from "./vendor-modules-Bfm1VIhr.js";
import { _ as _0x51650f } from "./main-Cldc3oo0.js";
import { l as _0x26a49f } from "./logo-CHS6UP4E.js";
import { d as _0x255fa5 } from "./server-1qW-4ieX.js";
const f = new class {
  dbName = "BatchDocDB";
  storeName = "docs";
  version = 1;
  db = null;
  async init() {
    if (this.db) {
      return this.db;
    } else {
      return new Promise((_0x232d99, _0x18b568) => {
        const _0x5d8536 = indexedDB.open(this.dbName, this.version);
        _0x5d8536.onupgradeneeded = () => {
          const _0x5e626a = _0x5d8536.result;
          if (!_0x5e626a.objectStoreNames.contains(this.storeName)) {
            _0x5e626a.createObjectStore(this.storeName, {
              keyPath: "id"
            });
          }
        };
        _0x5d8536.onsuccess = () => {
          this.db = _0x5d8536.result;
          this.db.onversionchange = () => {
            this.close();
          };
          _0x232d99(this.db);
        };
        _0x5d8536.onerror = () => {
          _0x18b568(_0x5d8536.error);
        };
      });
    }
  }
  close() {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }
  async saveDoc(_0x108807, _0x1a45af = null) {
    const _0x60e0f4 = await this.init();
    return new Promise((_0x25c795, _0xfa5a02) => {
      const _0x366dbe = _0x60e0f4.transaction(this.storeName, "readwrite").objectStore(this.storeName);
      const {
        children: _0x1609af,
        ..._0xd5382b
      } = _0x108807;
      const _0x54f5f3 = {
        ..._0xd5382b,
        parentId: _0x1a45af || _0xd5382b.parentId,
        sortId: _0xd5382b.sortId ?? 0
      };
      const _0x5e9418 = _0x366dbe.add(_0x54f5f3);
      _0x5e9418.onsuccess = () => _0x25c795();
      _0x5e9418.onerror = () => {
        if (_0x5e9418.error?.name === "ConstraintError") {
          _0x25c795();
        } else {
          _0xfa5a02(_0x5e9418.error);
        }
      };
    });
  }
  async saveDocs(_0x3a8511, _0x3bcb7f = null) {
    for (const _0x249dd1 of _0x3a8511) {
      await this.saveDoc(_0x249dd1, _0x3bcb7f);
    }
  }
  async saveTree(_0x2d65d4, _0x561a6c = null) {
    for (const _0x151965 of _0x2d65d4) {
      await this.saveDoc(_0x151965, _0x561a6c);
      if (_0x151965.children && _0x151965.children.length > 0) {
        await this.saveTree(_0x151965.children, _0x151965.id);
      }
    }
  }
  async updateDoc(_0x33b384, _0x206db3) {
    const _0x5b8521 = await this.init();
    return new Promise((_0xd04cc7, _0x50c3a3) => {
      const _0x222a1a = _0x5b8521.transaction(this.storeName, "readwrite").objectStore(this.storeName);
      const _0x5a4406 = _0x222a1a.get(_0x33b384);
      _0x5a4406.onsuccess = () => {
        const _0x432f79 = _0x5a4406.result;
        if (_0x432f79) {
          _0x222a1a.put({
            ..._0x432f79,
            ..._0x206db3
          });
        }
        _0xd04cc7();
      };
      _0x5a4406.onerror = () => _0x50c3a3(_0x5a4406.error);
    });
  }
  async getDocById(_0x481916) {
    const _0x3a57df = await this.init();
    return new Promise((_0x4f1548, _0x342548) => {
      const _0x297b05 = _0x3a57df.transaction(this.storeName, "readonly").objectStore(this.storeName).get(_0x481916);
      _0x297b05.onsuccess = () => {
        _0x4f1548(_0x297b05.result || null);
      };
      _0x297b05.onerror = () => _0x342548(_0x297b05.error);
    });
  }
  async deleteDocs(_0xacf2b4, _0x1fd98c) {
    const _0x252b68 = await this.init();
    return new Promise((_0x3dcea7, _0x1de5f6) => {
      const _0x52cf46 = _0x252b68.transaction(this.storeName, "readwrite");
      const _0x2ef6ec = _0x52cf46.objectStore(this.storeName);
      _0xacf2b4.forEach(_0x2f3792 => _0x2ef6ec.delete(_0x2f3792));
      _0x52cf46.oncomplete = () => _0x3dcea7();
      _0x52cf46.onerror = () => _0x1de5f6(_0x52cf46.error);
    });
  }
  async clearAll() {
    const _0x1764d6 = await this.init();
    return new Promise((_0x51a6e0, _0x3d289f) => {
      const _0x31e64a = _0x1764d6.transaction(this.storeName, "readwrite");
      _0x31e64a.objectStore(this.storeName).clear();
      _0x31e64a.oncomplete = () => _0x51a6e0();
      _0x31e64a.onerror = () => _0x3d289f(_0x31e64a.error);
    });
  }
  async getTree() {
    const _0x2234cf = await this.init();
    return new Promise((_0x16508f, _0x5e9233) => {
      const _0x5948c6 = _0x2234cf.transaction(this.storeName, "readonly").objectStore(this.storeName).getAll();
      _0x5948c6.onsuccess = () => {
        const _0x168c0a = _0x5948c6.result;
        const _0x51a27a = new Map();
        const _0x1ffcaa = [];
        _0x168c0a.forEach(_0x3f0985 => {
          _0x51a27a.set(_0x3f0985.id, {
            ..._0x3f0985,
            children: []
          });
        });
        _0x51a27a.forEach(_0x55437d => {
          if (_0x55437d.parentId && _0x51a27a.has(_0x55437d.parentId)) {
            _0x51a27a.get(_0x55437d.parentId).children.push(_0x55437d);
          } else {
            _0x1ffcaa.push(_0x55437d);
          }
        });
        const _0x5108a5 = (_0x3ff026, _0x9cc8c6) => (_0x3ff026.sortId || 0) - (_0x9cc8c6.sortId || 0);
        _0x1ffcaa.sort(_0x5108a5);
        _0x51a27a.forEach(_0x160932 => {
          if (_0x160932.children && _0x160932.children.length > 0) {
            _0x160932.children.sort(_0x5108a5);
          }
        });
        _0x16508f(_0x1ffcaa);
      };
      _0x5948c6.onerror = () => _0x5e9233(_0x5948c6.error);
    });
  }
}();
const x = {
  xmlns: "http://www.w3.org/2000/svg",
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  class: "lucide lucide-crown-icon lucide-crown"
};
const v = _0x51650f({}, [["render", function (_0x231f4a, _0x1b28c3) {
  _0x3bc0ac();
  return _0x4a3c81("svg", x, [...(_0x1b28c3[0] ||= [_0x273ec6("path", {
    d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"
  }, null, -1), _0x273ec6("path", {
    d: "M5 21h14"
  }, null, -1)])]);
}]]);
const y = {
  class: "bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm"
};
const N = {
  class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
};
const j = {
  class: "flex items-center gap-3"
};
const I = {
  class: "flex flex-col leading-none"
};
const D = {
  class: "font-bold text-gray-800 text-lg"
};
const S = {
  class: "text-gray-400 text-xs mt-0.5"
};
const k = {
  class: "flex items-center gap-4"
};
const P = {
  class: "flex items-center gap-2 text-sm text-gray-600"
};
const E = {
  class: "font-medium flex items-center gap-1"
};
const B = _0x2c9999({
  __name: "header",
  props: {
    desc: {}
  },
  setup(_0x42a436) {
    const _0x4180d2 = _0x201cb4("未登录");
    const _0x290391 = _0x201cb4(false);
    const _0x3ac6a5 = _0x201cb4({});
    function _0x52baa3() {
      _0x379f4c.tabs.create({
        url: _0x255fa5.baseUrl + "url/help"
      });
    }
    _0x41f8c3(() => {
      (async function () {
        const _0x2d5d42 = await _0x2a0e5b.getItem("local:user");
        _0x4180d2.value = _0x2d5d42?.email || _0x2d5d42?.name || "未登录";
        _0x290391.value = _0x2d5d42?.isSvip || false;
      })();
      (async function () {
        _0x3ac6a5.value = (await _0x2a0e5b.getItem("local:site")) || {};
      })();
    });
    return (_0x4d09cf, _0x38bdc2) => {
      _0x3bc0ac();
      return _0x4a3c81("header", y, [_0x273ec6("div", N, [_0x273ec6("div", j, [_0x15cc24(_0x11deac(_0x26a49f), {
        class: "w-10 h-10 text-emerald-600 text-3xl"
      }), _0x273ec6("div", I, [_0x273ec6("h1", D, _0x25fc69(_0x3ac6a5.value.name || "游侠飞书剪存"), 1), _0x273ec6("span", S, _0x25fc69(_0x42a436.desc), 1)])]), _0x5e33ea(_0x4d09cf.$slots, "default"), _0x273ec6("div", k, [_0x273ec6("div", P, [_0x273ec6("span", E, [_0x290391.value ? (_0x3bc0ac(), _0x2388fa(v, {
        key: 0,
        class: "w-4 h-4 text-amber-500 inline-block"
      })) : _0x3c669c("", true), _0x40737f(" " + _0x25fc69(_0x4180d2.value), 1)])]), _0x38bdc2[0] ||= _0x273ec6("div", {
        class: "h-4 w-px bg-gray-300"
      }, null, -1), _0x273ec6("a", {
        href: "#",
        onClick: _0x52baa3,
        class: "text-sm text-error transition-colors"
      }, "使用教程")])])]);
    };
  }
});
export { B as _, f as b };