var e = Object.defineProperty;
var t = (_0x21a32c, _0x3d2aa3, _0x517113) => ((_0xfe5e32, _0x322eed, _0x5e1ff7) => _0x322eed in _0xfe5e32 ? e(_0xfe5e32, _0x322eed, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: _0x5e1ff7
}) : _0xfe5e32[_0x322eed] = _0x5e1ff7)(_0x21a32c, typeof _0x3d2aa3 != "symbol" ? _0x3d2aa3 + "" : _0x3d2aa3, _0x517113);
import { M as _0x796a14, p as _0x4c2cb3, B as _0x18e368, R as _0x287084, c as _0x52768b } from "./vendor-modules-Bfm1VIhr.js";
(function () {
  const _0x57b4fe = document.createElement("link").relList;
  if (!_0x57b4fe || !_0x57b4fe.supports || !_0x57b4fe.supports("modulepreload")) {
    for (const _0x1b461e of document.querySelectorAll("link[rel=\"modulepreload\"]")) {
      _0x34ca52(_0x1b461e);
    }
    new MutationObserver(_0xe36abd => {
      for (const _0x2d7038 of _0xe36abd) {
        if (_0x2d7038.type === "childList") {
          for (const _0x4e0214 of _0x2d7038.addedNodes) {
            if (_0x4e0214.tagName === "LINK" && _0x4e0214.rel === "modulepreload") {
              _0x34ca52(_0x4e0214);
            }
          }
        }
      }
    }).observe(document, {
      childList: true,
      subtree: true
    });
  }
  function _0x34ca52(_0x3d7ad7) {
    if (_0x3d7ad7.ep) {
      return;
    }
    _0x3d7ad7.ep = true;
    const _0x59d375 = function (_0x5eee5d) {
      const _0x8a23 = {};
      if (_0x5eee5d.integrity) {
        _0x8a23.integrity = _0x5eee5d.integrity;
      }
      if (_0x5eee5d.referrerPolicy) {
        _0x8a23.referrerPolicy = _0x5eee5d.referrerPolicy;
      }
      if (_0x5eee5d.crossOrigin === "use-credentials") {
        _0x8a23.credentials = "include";
      } else if (_0x5eee5d.crossOrigin === "anonymous") {
        _0x8a23.credentials = "omit";
      } else {
        _0x8a23.credentials = "same-origin";
      }
      return _0x8a23;
    }(_0x3d7ad7);
    fetch(_0x3d7ad7.href, _0x59d375);
  }
})();
class o extends Error {
  static wrap(_0x2955ca, _0x42640b) {
    if (_0x2955ca instanceof o) {
      return _0x2955ca;
    } else {
      return new o(_0x42640b || _0x2955ca.message);
    }
  }
  static unsupportedTab(_0x44952a) {
    return new o(c.UNSUPPORTED_TAB(_0x44952a));
  }
  static environmentError() {
    return new o("【环境异常】请尝试点面板右上角刷新按钮修复");
  }
  static communicationError() {
    return new o('通信错误');
  }
}
const c = {
  UNSUPPORTED_TAB: _0x1b5ff7 => "不支持对当前页面进行" + _0x1b5ff7 + "操作",
  INVALID_RANGE: (_0x51a76a, _0x59ef5a) => "输入值必须在 " + _0x51a76a + " 到 " + _0x59ef5a + " 之间。",
  FETCH_FAILED: (_0x504ed8, _0x4eb7e6) => "请求接口 " + _0x504ed8 + " 失败，错误码：" + _0x4eb7e6
};
const d = _0x36af65 => new Promise(_0x2273d0 => setTimeout(_0x2273d0, _0x36af65));
async function l(_0x13e380, _0x4b655e, _0x4d7599 = "操作超时") {
  let _0x514cfa;
  const _0x49769a = new Promise((_0x5a6390, _0x3f2297) => {
    _0x514cfa = setTimeout(() => {
      const _0x4ddf0f = new o(_0x4d7599);
      _0x4ddf0f.name = "TimeoutError";
      _0x3f2297(_0x4ddf0f);
    }, _0x4b655e);
  });
  try {
    return await Promise.race([_0x13e380, _0x49769a]);
  } finally {
    clearTimeout(_0x514cfa);
  }
}
function p(_0x3c7bfb = 500, _0x159132 = 5000) {
  return Math.floor(Math.random() * (_0x159132 - _0x3c7bfb + 1)) + _0x3c7bfb;
}
function u(_0x35b04f, _0x197396 = false) {
  const _0x276c91 = _0x197396 ? "0123456789" : "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let _0x4dcfc5 = "";
  for (let _0x35e8be = 0; _0x35e8be < _0x35b04f; _0x35e8be++) {
    _0x4dcfc5 += _0x276c91.charAt(Math.floor(Math.random() * _0x276c91.length));
  }
  return _0x4dcfc5;
}
function h(_0x4bc339) {
  let _0x9ab573 = "";
  for (let _0x4664ec = 0; _0x4664ec < _0x4bc339.length; _0x4664ec += 32768) {
    const _0x27ab59 = _0x4bc339.subarray(_0x4664ec, Math.min(_0x4664ec + 32768, _0x4bc339.length));
    _0x9ab573 += String.fromCharCode(..._0x27ab59);
  }
  return btoa(_0x9ab573);
}
async function f(_0x2721f8, _0x1b1669) {
  return new Promise(_0x5481c0 => {
    try {
      _0x1b1669 = _0x1b1669 || "image/jpeg";
      const _0x2afa1c = new FileReader();
      _0x2afa1c.onloadend = () => {
        let _0x31f22f = _0x2afa1c.result;
        _0x31f22f = _0x31f22f.replace("application/octet-stream", _0x1b1669);
        _0x5481c0(_0x31f22f);
      };
      _0x2afa1c.onerror = _0x53cd59 => {
        _0x5481c0(null);
      };
      _0x2afa1c.readAsDataURL(_0x2721f8);
    } catch (_0x2069a3) {
      _0x5481c0(null);
    }
  });
}
function w(_0x2b01cf) {
  const _0x3e31a2 = _0x2b01cf?.toLowerCase().split(";")[0].trim();
  return {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "image/bmp": "bmp",
    "image/x-icon": "ico",
    "image/vnd.microsoft.icon": "ico",
    "image/tiff": "tiff",
    "image/avif": "avif"
  }[_0x3e31a2] || "jpg";
}
function g(_0xc2bfa0) {
  if (typeof _0xc2bfa0 != "string") {
    return "";
  }
  const _0x464e64 = _0xc2bfa0.match(/^data:([^;]+);/);
  if (_0x464e64) {
    return _0x464e64[1];
  } else {
    return "";
  }
}
function m(_0x1df92b) {
  if (!_0x1df92b || typeof _0x1df92b != "string") {
    return null;
  }
  const _0x228c6c = _0x1df92b.split(/[\\/]/).pop() || "";
  const _0x183f81 = _0x228c6c.lastIndexOf(".");
  if (_0x183f81 <= 0 || _0x183f81 === _0x228c6c.length - 1) {
    return null;
  } else {
    return _0x228c6c.slice(_0x183f81 + 1).toLowerCase();
  }
}
function y(_0x9111a1) {
  try {
    const _0x2eb9e7 = new URL(_0x9111a1).pathname;
    const _0x31f860 = _0x2eb9e7.lastIndexOf(".");
    if (_0x31f860 === -1 || _0x31f860 === _0x2eb9e7.length - 1 || _0x31f860 < _0x2eb9e7.lastIndexOf("/")) {
      return null;
    }
    const _0x3967cb = _0x2eb9e7.slice(_0x31f860 + 1).toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp", "ico", "avif"].includes(_0x3967cb)) {
      return _0x3967cb;
    } else {
      return null;
    }
  } catch (_0xa2111e) {
    return null;
  }
}
function b() {
  const _0x55c61f = new Date();
  return _0x55c61f.getFullYear() + "-" + String(_0x55c61f.getMonth() + 1).padStart(2, "0") + "-" + String(_0x55c61f.getDate()).padStart(2, "0") + " " + String(_0x55c61f.getHours()).padStart(2, "0") + "-" + String(_0x55c61f.getMinutes()).padStart(2, "0") + "-" + String(_0x55c61f.getSeconds()).padStart(2, "0");
}
function k(_0x21b89b) {
  return _0x21b89b.replace(new RegExp("\\p{Cf}", "gu"), "").replace(/[\x00-\x1f\x7f]/g, "").replace(/[<>:"/\\|?*]/g, "").trim();
}
function _(_0x459864) {
  return (_0x459864.match(/(https?:\/\/[^\s]+|www\.[^\s]+)/g) || []).map(_0x4b04e5 => _0x4b04e5.replace(/[.,!?;:]+$/, ""));
}
const v = {
  try: "https://pwwjpto7tva.feishu.cn/wiki/M9WYwT13eiqIhvk3sSFcdzHonRh",
  qa: "https://pwwjpto7tva.feishu.cn/wiki/KbF4wQdAsioJkzkTaJtcZezznxe",
  valid: "https://pwwjpto7tva.feishu.cn/wiki/CvLdwi6Z7i9OpzkvqUfcuxFQn7G",
  up_browser: "https://pwwjpto7tva.feishu.cn/wiki/J1TTwVl0IiaHyQkgZUecx6NKnyc",
  deduction: "https://pwwjpto7tva.feishu.cn/wiki/ELFHwqunJi1gzik1ZyCcZxsXnef#share-YrhOdHrBloxzOfxPStVcGlg4nLg",
  price: "https://pwwjpto7tva.feishu.cn/wiki/ELFHwqunJi1gzik1ZyCcZxsXnef#share-RB6VdRn7CoLPxzxclXrci2amnfg",
  collect: "https://pwwjpto7tva.feishu.cn/wiki/XPrlw7Vh7iQdTwkn8kXcRJECnxb",
  setting: "https://pwwjpto7tva.feishu.cn/wiki/OwxHwsvUIiwCUqkAgkncv7KjnMd"
};
async function T(_0x204f74, _0x5540d2) {
  let _0x23f1a9;
  try {
    const _0x1830ad = _0x204f74();
    _0x23f1a9 = _0x5540d2 && _0x5540d2 > 0 ? await l(_0x1830ad, _0x5540d2, "[通信异常] 操作超时，请稍后重试") : await _0x1830ad;
  } catch (_0x13e7bd) {
    const _0x5a5bbc = _0x13e7bd.name === "TimeoutError";
    const _0xfc61f9 = _0x5a5bbc ? new o(_0x13e7bd.message) : o.communicationError();
    _0xfc61f9.name = _0x5a5bbc ? "TimeoutError" : "CommunicationError";
    _0xfc61f9.stack = _0x13e7bd.stack;
    throw _0xfc61f9;
  }
  if (!_0x23f1a9 || typeof _0x23f1a9 != "object") {
    throw o.environmentError();
  }
  if (_0x23f1a9.success === false) {
    const {
      name: _0x30eb3a,
      message: _0x5839f8,
      stack: _0x2e6dfc
    } = _0x23f1a9.error;
    const _0x2e80d0 = new o(_0x5839f8);
    _0x2e80d0.name = "[RPCError] " + _0x30eb3a;
    if (_0x2e6dfc) {
      _0x2e80d0.stack = _0x2e6dfc;
    }
    throw _0x2e80d0;
  }
  return _0x23f1a9.data;
}
function S(_0x43857e, _0x4d09c5 = {}) {
  return new Proxy({}, {
    get: (_0x2bcdc5, _0x3abfa1) => async _0x5b099c => await T(() => _0x43857e.sendMessage(_0x3abfa1, _0x5b099c), _0x4d09c5.timeout)
  });
}
function x(_0x4f36bd, _0x5cb607 = {}) {
  return new Proxy({}, {
    get: (_0x13bce8, _0x416480) => async (..._0x4fcb87) => {
      const _0xbfb002 = _0x4fcb87.pop();
      const _0x56aaa8 = _0x4fcb87[0] || null;
      return await T(() => _0x5cb607.forward ? _0x4f36bd.sendMessage("FORWARD_TO_CONTENT", {
        method: _0x416480,
        data: _0x56aaa8,
        tab: _0xbfb002
      }) : _0x4f36bd.sendMessage(_0x416480, _0x56aaa8, _0xbfb002), _0x5cb607.timeout);
    }
  });
}
function $(_0x3e8831, _0x28f84e) {
  Object.keys(_0x28f84e).forEach(_0x277c08 => {
    _0x3e8831.onMessage(_0x277c08, async ({
      data: _0x4d5308,
      sender: _0x1676ef
    }) => {
      _0x4d5308 = {
        ..._0x4d5308,
        sender: _0x1676ef
      };
      return await async function (_0x4223fc) {
        try {
          return {
            success: true,
            data: await _0x4223fc()
          };
        } catch (_0x49c981) {
          return {
            success: false,
            error: {
              name: _0x49c981.name,
              message: _0x49c981.message,
              stack: _0x49c981.stack
            }
          };
        }
      }(() => _0x28f84e[_0x277c08](_0x4d5308));
    });
  });
}
function j(_0xcc0a1b) {
  const _0xbc9745 = {
    OyDRS: function (_0x26adb9, _0x569633) {
      return _0x26adb9 === _0x569633;
    },
    ZydsR: function (_0x3f91f7) {
      return _0x3f91f7?.();
    },
    gLzgz: function (_0x3caa9e, _0x5968eb) {
      return _0x3caa9e ?? _0x5968eb;
    },
    JEmoY: "No response",
    ApVLC: function (_0xec2ab5, _0x588423) {
      return _0xec2ab5 != _0x588423;
    },
    ScyXM: function (_0x43b445, _0x7a44ce) {
      return _0x43b445(_0x7a44ce);
    },
    zSOnD: "string",
    riFgL: function (_0x5277fe, _0xabe2ee) {
      return _0x5277fe != _0xabe2ee;
    },
    YJzpS: "number",
    slOfk: function (_0x35522c, _0x42f1ba) {
      return _0x35522c(_0x42f1ba);
    },
    wwqHZ: "[messaging] Received message",
    etwMx: function (_0x2ece1e, _0x3a38b9) {
      return _0x2ece1e == _0x3a38b9;
    },
    kxUMl: function (_0xbd0a4f, _0x4cade6) {
      return _0xbd0a4f(_0x4cade6);
    },
    XdNUS: function (_0x28c764) {
      return _0x28c764();
    },
    JYTun: function (_0x5420a3, _0x3b6b3b) {
      return _0x5420a3 == _0x3b6b3b;
    },
    aXLfn: function (_0x3986d2, _0x3372dc) {
      return _0x3986d2 != _0x3372dc;
    },
    LaKgm: function (_0xf9b36c, _0x52d21b) {
      return _0xf9b36c(_0x52d21b);
    },
    FrYzt: function (_0x29b9d6, _0x5d969e) {
      return _0x29b9d6 * _0x5d969e;
    }
  };
  let _0x58dc54;
  let _0x5734c3 = {};
  function _0xe92839() {
    if (_0xbc9745.OyDRS(0, Object.entries(_0x5734c3).length)) {
      _0xbc9745.ZydsR(_0x58dc54);
      _0x58dc54 = undefined;
    }
  }
  let _0x468521 = Math.floor(_0xbc9745.FrYzt(10000, Math.random()));
  return {
    async sendMessage(_0x408742, _0x56fe1b, ..._0x54e61d) {
      const _0x4c8750 = {
        id: _0x468521++,
        type: _0x408742,
        data: _0x56fe1b,
        timestamp: Date.now()
      };
      const _0x4f78b7 = (await _0xcc0a1b.verifyMessageData?.(_0x4c8750)) ?? _0x4c8750;
      _0xcc0a1b.logger?.debug("[messaging] sendMessage {id=" + _0x4f78b7.id + "} ─ᐅ", _0x4f78b7, ..._0x54e61d);
      const _0x1d3787 = await _0xcc0a1b.sendMessage(_0x4f78b7, ..._0x54e61d);
      const {
        res: _0x33b701,
        err: _0x26e9cc
      } = _0xbc9745.gLzgz(_0x1d3787, {
        err: new Error(_0xbc9745.JEmoY)
      });
      _0xcc0a1b.logger?.debug("[messaging] sendMessage {id=" + _0x4f78b7.id + "} ᐊ─", {
        res: _0x33b701,
        err: _0x26e9cc
      });
      if (_0xbc9745.ApVLC(null, _0x26e9cc)) {
        throw _0xbc9745.ScyXM(_0x4c2cb3, _0x26e9cc);
      }
      return _0x33b701;
    },
    onMessage(_0x57effb, _0x2b815f) {
      const _0x23e41e = {
        baZQm: function (_0x5b5dc7) {
          return _0xbc9745.XdNUS(_0x5b5dc7);
        }
      };
      if (_0xbc9745.JYTun(null, _0x58dc54)) {
        _0xcc0a1b.logger?.debug("[messaging] \"" + _0x57effb + "\" initialized the message listener for this context");
        _0x58dc54 = _0xcc0a1b.addRootListener(_0x1ab0be => {
          if (_0xbc9745.ApVLC(_0xbc9745.zSOnD, typeof _0x1ab0be.type) || _0xbc9745.riFgL(_0xbc9745.YJzpS, typeof _0x1ab0be.timestamp)) {
            if (_0xcc0a1b.breakError) {
              return;
            }
            const _0x393908 = _0xbc9745.slOfk(Error, "[messaging] Unknown message format, must include the 'type' & 'timestamp' fields, received: " + JSON.stringify(_0x1ab0be));
            _0xcc0a1b.logger?.error(_0x393908);
            throw _0x393908;
          }
          _0xcc0a1b?.logger?.debug(_0xbc9745.wwqHZ, _0x1ab0be);
          const _0x55256e = _0x5734c3[_0x1ab0be.type];
          if (_0xbc9745.etwMx(null, _0x55256e)) {
            return;
          }
          const _0x5afcfc = _0xbc9745.kxUMl(_0x55256e, _0x1ab0be);
          return Promise.resolve(_0x5afcfc).then(_0x8c1b67 => _0xcc0a1b.verifyMessageData?.(_0x8c1b67) ?? _0x8c1b67).then(_0x4547af => {
            _0xcc0a1b?.logger?.debug("[messaging] onMessage {id=" + _0x1ab0be.id + "} ─ᐅ", {
              res: _0x4547af
            });
            return {
              res: _0x4547af
            };
          }).catch(_0x5ed4ad => {
            _0xcc0a1b?.logger?.debug("[messaging] onMessage {id=" + _0x1ab0be.id + "} ─ᐅ", {
              err: _0x5ed4ad
            });
            return {
              err: _0x796a14(_0x5ed4ad)
            };
          });
        });
      }
      if (_0xbc9745.aXLfn(null, _0x5734c3[_0x57effb])) {
        const _0x31888e = _0xbc9745.LaKgm(Error, "[messaging] In this JS context, only one listener can be setup for " + _0x57effb);
        _0xcc0a1b.logger?.error(_0x31888e);
        throw _0x31888e;
      }
      _0x5734c3[_0x57effb] = _0x2b815f;
      _0xcc0a1b.logger?.log("[messaging] Added listener for " + _0x57effb);
      return () => {
        delete _0x5734c3[_0x57effb];
        _0x23e41e.baZQm(_0xe92839);
      };
    },
    removeAllListeners() {
      Object.keys(_0x5734c3).forEach(_0x39df3c => {
        delete _0x5734c3[_0x39df3c];
      });
      _0xbc9745.XdNUS(_0xe92839);
    }
  };
}
function U(_0x51153a) {
  return j({
    ..._0x51153a,
    sendMessage(_0x122014, _0x1d342b) {
      if (_0x1d342b == null) {
        return _0x18e368.runtime.sendMessage(_0x122014);
      }
      const _0x36f37c = typeof _0x1d342b == "number" ? {
        tabId: _0x1d342b
      } : _0x1d342b;
      return _0x18e368.tabs.sendMessage(_0x36f37c.tabId, _0x122014, _0x36f37c.frameId != null ? {
        frameId: _0x36f37c.frameId
      } : undefined);
    },
    addRootListener(_0x591e25) {
      const _0x34840d = (_0x414d66, _0x13e5ad, _0x1bd9d3) => {
        const _0x2cb686 = _0x591e25(typeof _0x414d66 == "object" ? {
          ..._0x414d66,
          sender: _0x13e5ad
        } : _0x414d66);
        if (_0x2cb686 instanceof Promise) {
          _0x2cb686.then(_0x1bd9d3);
          return true;
        } else {
          return _0x2cb686;
        }
      };
      _0x18e368.runtime.onMessage.addListener(_0x34840d);
      return () => _0x18e368.runtime.onMessage.removeListener(_0x34840d);
    }
  });
}
class E {
  static $id = "offscreen";
}
const R = U();
class A {
  static $id = "content";
}
const O = U();
class P {
  static $id = "storage";
}
const M = U();
class I {
  static $id = "copy";
}
const N = U();
class C {
  static $id = "sw";
}
const L = U({
  logger: console
});
class D {
  static $id = "sw-page";
}
const q = U();
const W = "@webext-core/messaging/window";
const B = "@webext-core/messaging/window/response";
function F(_0x320be6) {
  const _0x1efcf3 = _0x320be6.namespace;
  const _0x5e0ba0 = _0x287084();
  let _0x484ceb = [];
  const _0x5eb2a8 = j({
    ..._0x320be6,
    sendMessage: (_0x36e29d, _0x43324f) => ((_0x4eded0, _0x43ba59) => new Promise(_0x211966 => {
      const _0x19325d = _0x1be949 => {
        if (_0x1be949.data.type === B && _0x1be949.data.namespace === _0x1efcf3 && _0x1be949.data.instanceId !== _0x5e0ba0 && _0x1be949.data.message.type === _0x4eded0.type && _0x1be949.data.message.id === _0x4eded0.id) {
          _0x211966(_0x1be949.data.response);
          _0x16bd58();
        }
      };
      const _0x16bd58 = () => window.removeEventListener("message", _0x19325d);
      _0x484ceb.push(_0x16bd58);
      window.addEventListener("message", _0x19325d);
      const _0x284af2 = _0x43ba59?.window ?? window;
      const _0x54a91d = _0x43ba59?.origin;
      _0x284af2.postMessage({
        type: W,
        message: _0x4eded0,
        senderOrigin: location.origin,
        namespace: _0x1efcf3,
        instanceId: _0x5e0ba0
      }, _0x54a91d ?? "*");
    }))(_0x36e29d, _0x43324f),
    addRootListener(_0x3c7026) {
      const _0x490c52 = async _0x2f05b7 => {
        if (_0x2f05b7.data.type !== W || _0x2f05b7.data.namespace !== _0x1efcf3 || _0x2f05b7.data.instanceId === _0x5e0ba0) {
          return;
        }
        let _0x13d999;
        try {
          _0x13d999 = await _0x3c7026(_0x2f05b7.data.message);
        } catch (_0x5af036) {
          _0x13d999 = {
            err: _0x5af036
          };
        }
        const _0x20bc33 = {
          type: B,
          response: _0x13d999,
          instanceId: _0x5e0ba0,
          message: {
            ..._0x2f05b7.data.message,
            data: "ignored"
          },
          namespace: _0x1efcf3
        };
        _0x2f05b7.source?.postMessage(_0x20bc33, _0x2f05b7.data.senderOrigin);
      };
      window.addEventListener("message", _0x490c52);
      return () => window.removeEventListener("message", _0x490c52);
    },
    verifyMessageData: _0x4202c1 => structuredClone(_0x4202c1)
  });
  return {
    ..._0x5eb2a8,
    removeAllListeners() {
      _0x5eb2a8.removeAllListeners();
      _0x484ceb.forEach(_0x498639 => _0x498639());
      _0x484ceb = [];
    }
  };
}
class J {
  static $id = "win";
}
const z = F({
  namespace: "yx-fs-cliper-ui"
});
F({
  namespace: "yx-fs-copy"
});
class H {
  static $id = "updater";
}
const K = new Map();
function V(_0x38a048, _0x30c54b) {
  K.set(_0x38a048, _0x30c54b);
}
function Y(_0x553b7a) {
  return K.get(_0x553b7a);
}
function Z(_0x561715) {
  return K.get(_0x561715);
}
const G = new class {
  get bgProxy() {
    return Z(C);
  }
  get pageProxy() {
    return Z(D);
  }
  get contentProxy() {
    return Y(A);
  }
  get storageProxy() {
    return Y(P);
  }
  get offscreenProxy() {
    return Z(E);
  }
  get windowProxy() {
    return Z(J);
  }
  get updater() {
    return Z(H);
  }
  get copyProxy() {
    return Y(I);
  }
  timeout = 30000;
  addContentService(_0x5ce3ed = false) {
    const _0x49d7bb = x(O, {
      forward: _0x5ce3ed,
      timeout: this.timeout
    });
    V(A, _0x49d7bb);
    const _0x3581eb = x(M, {
      forward: _0x5ce3ed,
      timeout: 5000
    });
    V(P, _0x3581eb);
    const _0x1a2dc2 = x(N, {
      timeout: 5000
    });
    V(I, _0x1a2dc2);
  }
  addOffscreenService() {
    const _0x527232 = S(R, {
      timeout: this.timeout
    });
    V(E, _0x527232);
  }
  addBgService() {
    const _0x3f0c1c = S(L, {
      timeout: this.timeout
    });
    V(C, _0x3f0c1c);
    this.addPageService();
  }
  addPageService() {
    const _0x27a578 = S(q, {
      timeout: this.timeout
    });
    V(D, _0x27a578);
  }
  addWindowService() {
    const _0x589df3 = S(z, {
      timeout: this.timeout
    });
    V(J, _0x589df3);
  }
}();
const X = {
  clip: {
    label: "转存",
    icon: "i-lucide-download"
  },
  collect: {
    label: "采集",
    icon: "i-lucide-share"
  },
  meta: {
    label: "元数据",
    icon: "i-meta"
  },
  test: {
    label: "测试",
    icon: "i-test"
  }
};
const Q = {
  fs: {
    label: "飞书",
    icon: "i-feishu"
  },
  yt: {
    label: "一堂",
    icon: "i-yitang"
  },
  sc: {
    label: "生财",
    icon: "i-shengcai"
  },
  qq: {
    label: "腾讯",
    icon: "i-qqdocs"
  },
  ks: {
    label: "金山",
    icon: "i-ks"
  }
};
function ee(_0x5a7b36, _0x45035c) {
  return _0x5a7b36 + "-" + _0x45035c;
}
const te = {
  upfs: {
    label: "飞书空间"
  },
  html: {
    label: "HTML"
  },
  md: {
    label: "Markdown"
  },
  excel: {
    label: "Excel"
  },
  local: {
    label: "下载文件"
  }
};
const ae = {
  wiki: {
    label: "飞书知识库"
  },
  reference: {
    label: "飞书文档引用"
  },
  folder: {
    label: "飞书文件夹"
  },
  current: {
    label: "当前页面"
  },
  text: {
    label: "识别文档"
  }
};
const se = {
  color: "bg-blue-50 text-blue-600",
  icon: "icon-[lucide--file-text]"
};
const ne = {
  color: "bg-emerald-50 text-emerald-600",
  icon: "icon-[lucide--file-spreadsheet]"
};
const ie = {
  color: "bg-amber-50 text-amber-600",
  icon: "icon-[lucide--folder]"
};
const re = {
  color: "bg-indigo-50 text-indigo-600",
  icon: "icon-[lucide--file-video]"
};
const oe = {
  color: "bg-orange-50 text-orange-600",
  icon: "icon-[lucide--network]"
};
const ce = {
  color: "bg-teal-50 text-teal-600",
  icon: "icon-[lucide--book-open]"
};
const de = {
  color: "bg-slate-50 text-slate-600",
  icon: "icon-[lucide--file]"
};
const le = {
  color: "bg-rose-50 text-rose-600",
  icon: "icon-[lucide--file-question]"
};
const pe = {
  docx: {
    name: "普通文档",
    code: 22,
    category: "docx",
    ...se
  },
  sheets: {
    name: "电子表格",
    code: 3,
    category: "sheet",
    ...ne
  },
  file: {
    name: "文件",
    code: 12,
    category: "file",
    ...de
  },
  base: {
    name: "多维表格",
    code: 8,
    category: "sheet",
    ...ne
  },
  docs: {
    name: "旧版文档",
    code: 2,
    category: "docx",
    ...se
  },
  minutes: {
    name: "飞书妙记",
    code: 28,
    category: "file",
    ...re
  },
  mindmap: {
    name: "思维笔记",
    code: 11,
    category: "docx",
    ...oe
  },
  folder: {
    name: "文件夹",
    code: 0,
    category: "folder",
    ...ie
  },
  video: {
    name: "视频",
    code: -1,
    category: "file",
    ...re
  },
  wiki: {
    name: "知识库",
    code: 16,
    category: "wiki",
    ...ce
  },
  course: {
    name: "课程文档",
    code: -1,
    category: "docx",
    ...se
  },
  aio: {
    name: "智能文档",
    code: -1,
    category: "docx",
    ...se
  },
  unsupported: {
    name: "未知文档类型",
    code: -1,
    category: "unsupported",
    ...le
  }
};
const ue = {
  0: "folder",
  2: "docs",
  22: "docx",
  3: "sheets",
  12: "file",
  8: "base",
  11: "mindmap",
  28: "minutes",
  16: "wiki"
};
class he {
  constructor(_0x378c19, _0x37bbcc, _0x550389) {
    this.code = _0x378c19;
    this.data = _0x37bbcc;
    this.message = _0x550389;
  }
  code;
  data;
  message;
  static success(_0x22debb, _0x2aa0ae) {
    return new he(0, _0x22debb, _0x2aa0ae);
  }
  static error(_0x3c80df, _0x6ed124) {
    return new he(_0x6ed124 || 1, null, _0x3c80df);
  }
  map(_0x30cda4) {
    if (this.code !== 0) {
      return this;
    } else {
      return he.success(_0x30cda4(this.data), this.message);
    }
  }
  static wrap(_0x1ef87c) {
    return new he(_0x1ef87c.code, _0x1ef87c.data, _0x1ef87c.message);
  }
  isSuccess() {
    return this.code === 0;
  }
  isError() {
    return this.code !== 0;
  }
  static networkError() {
    return he.error("网络异常，请稍后再试", 1);
  }
  static maintainError() {
    return he.error("服务维护中，请稍后重试", 1);
  }
}
const fe = {
  waiting: "等待下载",
  downloading: "下载中",
  success: "已完成",
  failed: "已失败"
};
const we = {
  system: {
    name: "内置节点",
    icon: "icon-[lucide--hard-drive]"
  },
  folder: {
    name: "文件夹",
    icon: "icon-[lucide--folder]"
  },
  wiki_root: {
    name: "知识库根节点",
    icon: "icon-[lucide--book-open]"
  },
  wiki_node: {
    name: "知识库文档节点",
    icon: "icon-[lucide--file-text]"
  }
};
const ge = new class {
  sites = {
    fs: {
      domains: [".feishu-boe.cn", ".feishu-staging.cn", ".feishu-pre.cn", ".feishu.cn", ".larksuite-boe.com", ".larksuite-staging.com", ".larksuite-pre.com", ".larksuite.com", ".larkoffice.com"],
      paths: [{
        pattern: "/base/:id",
        docType: "base"
      }, {
        pattern: "/file/:id",
        docType: "file"
      }, {
        pattern: "/docx/:id",
        docType: "docx"
      }, {
        pattern: "/wiki/:id",
        docType: "wiki"
      }, {
        pattern: "/sheets/:id",
        docType: "sheets"
      }, {
        pattern: "/minutes/embed/:id",
        docType: "minutes"
      }, {
        pattern: "/minutes/:id",
        docType: "minutes"
      }, {
        pattern: "/mindnotes/:id",
        docType: "mindmap"
      }, {
        pattern: "/docs/:id",
        docType: "docs"
      }, {
        pattern: "/drive/folder/:id",
        tasks: ["collect"],
        docType: "folder"
      }]
    },
    yt: {
      domains: ["yitang.top", "air.yitang.top"],
      paths: [{
        pattern: "/fs-doc/:folder/:id",
        docType: "docx"
      }, {
        pattern: "/live/:id",
        docType: "video"
      }]
    },
    sc: {
      domains: ["scys.com"],
      paths: [{
        pattern: "/view/docx/:id",
        docType: "docx"
      }, {
        pattern: "/course/detail/:id",
        docType: "course"
      }, {
        pattern: "/deepsea/:year/course/:id",
        docType: "course"
      }]
    },
    qq: {
      domains: ["docs.qq.com", "doc.weixin.qq.com"],
      paths: [{
        pattern: "/doc/:id",
        docType: "docx"
      }, {
        pattern: "/pdf/:id",
        docType: "file"
      }, {
        pattern: "/aio/:id",
        docType: "aio"
      }]
    },
    ks: {
      domains: ["www.kdocs.cn"],
      paths: [{
        pattern: "/l/:id",
        docType: "docx"
      }, {
        pattern: "/:id",
        docType: "docx"
      }]
    }
  };
  match(_0x30017e, _0x5cfd29) {
    const _0x38bc0d = (_0x238b94, _0x2081b3, _0x356f54) => ({
      success: _0x238b94,
      message: _0x2081b3,
      data: _0x356f54
    });
    const _0x51edca = ["clip", "collect"];
    try {
      const _0x187dfb = new URL(_0x30017e);
      for (const [_0x1b1682, _0x4dc628] of Object.entries(this.sites)) {
        const _0x15758c = _0x1b1682;
        const _0xab3bdf = _0x4dc628.domains.find(_0xc3b024 => _0x187dfb.hostname.endsWith(_0xc3b024));
        if (_0xab3bdf) {
          for (const _0x24365c of _0x4dc628.paths) {
            const _0x4e0cd6 = _0x24365c.pattern;
            const _0x1875bb = new URLPattern({
              pathname: _0x4e0cd6
            });
            if (_0x1875bb.test(_0x187dfb)) {
              const _0x5dc490 = _0x1875bb.exec(_0x187dfb);
              const _0x267c66 = _0x5dc490?.pathname.groups.id;
              if (!_0x267c66) {
                continue;
              }
              const _0x5ab30c = _0x24365c.tasks ? _0x24365c.tasks : _0x51edca;
              const _0x3ea97a = {
                id: _0x267c66,
                type: _0x15758c,
                docType: _0x24365c.docType,
                domain: _0x187dfb.hostname,
                matchedDomain: _0xab3bdf,
                unionId: ee(_0x15758c, _0x267c66)
              };
              if (_0x24365c.message) {
                return _0x38bc0d(false, _0x24365c.message, _0x3ea97a);
              }
              if (_0x5cfd29 && !_0x5ab30c.includes(_0x5cfd29)) {
                const _0x4a844f = X[_0x5cfd29].label;
                return _0x38bc0d(false, "当前" + Q[_0x15758c].label + "页面不支持" + _0x4a844f + "功能", _0x3ea97a);
              }
              return _0x38bc0d(true, "成功识别" + Q[_0x15758c].label + "页面", _0x3ea97a);
            }
          }
        }
      }
    } catch {
      return _0x38bc0d(false, "请先打开插件支持的文档页再进行操作");
    }
    return _0x38bc0d(false, "请先打开插件支持的文档页再进行操作");
  }
  matchSite(_0x4bc3f0, _0x29d692, _0x1978ca) {
    const _0x214984 = this.match(_0x4bc3f0, _0x1978ca);
    if (_0x214984.success && _0x214984.data.type !== _0x29d692) {
      return {
        success: false,
        message: "该页面属于" + Q[_0x214984.data.type].label + "，而非预期的" + Q[_0x29d692].label,
        data: _0x214984.data
      };
    } else {
      return _0x214984;
    }
  }
  matchMultiple(_0x1d91b8, _0x1ea100) {
    const _0x57882b = [];
    for (const _0x1aebc8 of _0x1d91b8) {
      const _0x526dfa = this.match(_0x1aebc8);
      if (_0x526dfa.success && _0x526dfa.data && (!_0x1ea100 || _0x1ea100.includes(_0x526dfa.data.type))) {
        _0x57882b.push({
          url: _0x1aebc8,
          result: _0x526dfa
        });
      }
    }
    return _0x57882b;
  }
  generateMatches() {
    const _0x15f01c = new Set();
    for (const _0x5a7460 of Object.values(this.sites)) {
      for (const _0x192dad of _0x5a7460.domains) {
        for (const _0x3418e5 of _0x5a7460.paths) {
          const _0x2bbfbc = (typeof _0x3418e5 == "string" ? _0x3418e5 : _0x3418e5.pattern).replace(/:[^\/]+/g, "*");
          const _0x4d8109 = _0x192dad.startsWith(".") ? "*" + _0x192dad : _0x192dad;
          _0x15f01c.add("*://" + _0x4d8109 + _0x2bbfbc);
        }
      }
    }
    return Array.from(_0x15f01c);
  }
  getTask(_0x17dd84) {
    return X[_0x17dd84];
  }
  getSite(_0x3875b2) {
    return Q[_0x3875b2];
  }
  getAllDomains() {
    const _0x560fb9 = new Map();
    Object.values(this.sites).forEach(_0x1c0f2b => {
      _0x1c0f2b.domains.forEach(_0x25ae41 => {
        const _0x161cd9 = _0x25ae41.startsWith(".");
        const _0x35d3e3 = _0x161cd9 ? "my" + _0x25ae41 : _0x25ae41;
        const _0x19f62c = _0x161cd9 ? _0x25ae41.substring(1) : _0x25ae41;
        _0x560fb9.set(_0x19f62c, _0x35d3e3);
      });
    });
    return Array.from(_0x560fb9.entries());
  }
  async updateRefererRules() {
    const _0x338771 = this.getAllDomains();
    const _0x1e0be2 = _0x52768b.runtime.id;
    const _0x3432b3 = _0x338771.map(([_0x5984cf, _0x49a538], _0x19765c) => ({
      id: _0x19765c + 1,
      priority: 1,
      action: {
        type: _0x52768b.declarativeNetRequest.RuleActionType.MODIFY_HEADERS,
        requestHeaders: [{
          header: "Referer",
          operation: _0x52768b.declarativeNetRequest.HeaderOperation.SET,
          value: "https://" + _0x49a538 + "/"
        }, {
          header: "Origin",
          operation: _0x52768b.declarativeNetRequest.HeaderOperation.SET,
          value: "https://" + _0x49a538
        }]
      },
      condition: {
        urlFilter: "||" + _0x5984cf,
        initiatorDomains: [_0x1e0be2],
        resourceTypes: [_0x52768b.declarativeNetRequest.ResourceType.XMLHTTPREQUEST, _0x52768b.declarativeNetRequest.ResourceType.WEBSOCKET, _0x52768b.declarativeNetRequest.ResourceType.SUB_FRAME, _0x52768b.declarativeNetRequest.ResourceType.OTHER]
      }
    }));
    try {
      const _0x343cb9 = (await _0x52768b.declarativeNetRequest.getDynamicRules()).map(_0x4679dc => _0x4679dc.id);
      await _0x52768b.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: _0x343cb9,
        addRules: _0x3432b3
      });
    } catch (_0xb312e6) {}
  }
}();
class me {
  constructor(_0x29e8f5, _0x5bc9ad) {
    this.baseUrl = _0x29e8f5;
    this.csrf = _0x5bc9ad;
    this.headers = {
      "x-csrftoken": _0x5bc9ad
    };
  }
  baseUrl;
  csrf;
  headers = {};
  static async getUser() {
    let _0x3baecb;
    try {
      _0x3baecb = await Promise.race([
        fetch("https://www.feishu.cn/space/api/user/", { method: "GET", credentials: "include" }),
        new Promise((_, _rej) => setTimeout(() => _rej(new Error("timeout")), 5000))
      ]);
    } catch (_e) {
      return null;
    }
    if (!_0x3baecb.ok) {
      return null;
    }
    const _0x409ce6 = await _0x3baecb.json();
    if (_0x409ce6.code != 0) {
      return null;
    }
    if (_0x409ce6.data.is_Anonymous || false) {
      return null;
    } else {
      return {
        id: _0x409ce6.data.id,
        name: _0x409ce6.data.name,
        domain: _0x409ce6.data.domain,
        avatar_url: _0x409ce6.data.avatar_url
      };
    }
  }
  async clone2Doc(_0x5eedba) {
    const _0x46b4a5 = new URLSearchParams();
    _0x46b4a5.append("obj_token", _0x5eedba.token);
    _0x46b4a5.append("obj_type", String(_0x5eedba.type || 22));
    _0x46b4a5.append("parent_token", _0x5eedba.target || "");
    _0x46b4a5.append("title", _0x5eedba.title);
    _0x46b4a5.append("need_comment", "0");
    _0x46b4a5.append("time_zone", "Asia/Shanghai");
    _0x46b4a5.append("ext_info", "{\"only_schema\":\"false\",\"only_base_app\":\"true\"}");
    _0x46b4a5.append("source", "0");
    _0x46b4a5.append("ua_type", "Web");
    _0x46b4a5.append("scene", "space_copy");
    _0x46b4a5.append("copy_source", "7");
    const _0x3f6f59 = await fetch(this.baseUrl + "/space/api/explorer/v2/clone/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      credentials: "include",
      body: _0x46b4a5.toString()
    });
    const _0x3bba0e = await _0x3f6f59.json();
    if (_0x3bba0e.code !== 0) {
      return null;
    }
    return Object.values(_0x3bba0e.data.entities.nodes)[0].url;
  }
  async clone2Wiki(_0x43f21d) {
    const _0x1fdb37 = await fetch(this.baseUrl + "/space/api/wiki/v2/tree/node/copy_by_obj/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        obj_token: _0x43f21d.token,
        obj_type: _0x43f21d.type || 22,
        target_space_id: _0x43f21d.spaceId,
        target_wiki_token: _0x43f21d.target,
        ua_type: "Web",
        scene: "space_copy_to_wiki",
        title: _0x43f21d.title,
        ext_info: {
          only_schema: "false",
          only_base_app: "true"
        }
      })
    });
    const _0x5ea675 = await _0x1fdb37.json();
    if (_0x5ea675.code !== 0) {
      return null;
    } else {
      return _0x5ea675.data.url;
    }
  }
  async allowAccess(_0x22f6e2) {
    const _0x35f195 = await fetch(this.baseUrl + "/space/api/suite/permission/check_lock/public/update/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        token: _0x22f6e2.token,
        type: _0x22f6e2.type || 22,
        external_access_entity: 1,
        link_share_entity_v2: 4
      })
    });
    return (await _0x35f195.json()).code === 0;
  }
  async allowAccessV5(_0x55b5b4) {
    const _0x7a561b = await fetch(this.baseUrl + "/space/api/suite/permission/public/update.v5/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        token: _0x55b5b4.token,
        type: _0x55b5b4.type || 22,
        perm_type: {},
        link_share_entity: 4,
        external_access_switch: true,
        external_access_entity: 1,
        security_entity: 1
      })
    });
    return (await _0x7a561b.json()).code === 0;
  }
  async deleteDoc(_0x25a33b) {
    const _0x25b587 = new URLSearchParams();
    _0x25b587.append("obj_token", _0x25a33b.token);
    _0x25b587.append("obj_type", String(_0x25a33b.type || 22));
    _0x25b587.append("apply", "1");
    const _0x4ca5bc = await fetch(this.baseUrl + "/space/api/explorer/v2/remove/object/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      credentials: "include",
      body: _0x25b587.toString()
    });
    return (await _0x4ca5bc.json()).code === 0;
  }
  async deleteWiki(_0x5167a6) {
    const _0x9e0136 = await fetch(this.baseUrl + "/space/api/wiki/v2/tree/del_node/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        space_id: _0x5167a6.spaceId,
        wiki_token: _0x5167a6.token,
        auto_delete_mode: 2,
        synergy_uuid: new Date().getTime().toString(),
        apply: 1,
        async_able: true
      })
    });
    return (await _0x9e0136.json()).code === 0;
  }
  async findRecycleNode(_0x528271) {
    const _0x2d5b8e = await fetch(this.baseUrl + "/space/api/explorer/v3/trash/list/?length=25&thumbnail_width=1028&thumbnail_height=1028&thumbnail_policy=4&trash_type=explorer&trash_type=wiki_personal", {
      method: "GET",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include"
    });
    const _0x560035 = await _0x2d5b8e.json();
    const _0x4d350e = Object.values(_0x560035?.data?.entities?.nodes || {}).find(_0x4d7f83 => _0x4d7f83.obj_token === _0x528271);
    return _0x4d350e?.token;
  }
  async deleteFromRecycle(_0x45adde) {
    const _0x4cde14 = await this.findRecycleNode(_0x45adde);
    if (!_0x4cde14) {
      return false;
    }
    const _0xd5b91f = await fetch(this.baseUrl + "/space/api/explorer/v3/trash/delete/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        tokens: [_0x4cde14]
      })
    });
    return (await _0xd5b91f.json()).code === 0;
  }
  async getWikiInfo(_0x2bd554) {
    const _0x24eca2 = await fetch(this.baseUrl + "/space/api/wiki/v2/tree/get_node/?wiki_token=" + _0x2bd554, {
      credentials: "include"
    });
    const _0x2d391f = await _0x24eca2.json();
    return {
      spaceId: _0x2d391f?.data?.space_id,
      token: _0x2d391f?.data?.obj_token,
      wikiToken: _0x2bd554,
      title: _0x2d391f?.data?.title,
      type: _0x2d391f?.data?.obj_type
    };
  }
  async getDocPage(_0x176982) {
    const _0x47a475 = await fetch(this.baseUrl + "/docx/" + _0x176982, {
      credentials: "include"
    });
    return await _0x47a475.text();
  }
  async getSpaceInfo(_0xce6b29) {
    const _0x3d3660 = await fetch(this.baseUrl + "/space/api/wiki/v2/space/get_info/?space_id=" + _0xce6b29, {
      credentials: "include"
    });
    const _0x194d6e = await _0x3d3660.json();
    const _0x20c990 = _0x194d6e?.data?.space_info?.[_0xce6b29];
    if (_0x194d6e.code === 0 && _0x20c990) {
      return {
        rootToken: _0x20c990?.root_token,
        name: _0x20c990?.space_name,
        createUid: _0x20c990?.create_uid,
        id: _0xce6b29
      };
    } else {
      return null;
    }
  }
  async createWiki(_0x5d4dec) {
    const _0x5a8924 = new URLSearchParams();
    _0x5a8924.append("name", _0x5d4dec);
    _0x5a8924.append("icon_type", String(3));
    _0x5a8924.append("module", "wiki_home");
    _0x5a8924.append("uniq_id", u(44));
    _0x5a8924.append("wiki_scope", "0");
    const _0x192430 = await fetch(this.baseUrl + "/space/api/wiki/v2/space/create/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      credentials: "include",
      body: _0x5a8924.toString()
    });
    const _0x346243 = await _0x192430.json();
    if (_0x346243.code !== 0) {
      return null;
    }
    const _0x3b0ff1 = _0x346243?.data?.space || {};
    return {
      spaceId: _0x3b0ff1.space_id,
      rootToken: _0x3b0ff1.root_token,
      initWikiToken: _0x3b0ff1.wiki_token,
      initToken: _0x3b0ff1.obj_token,
      type: _0x3b0ff1.obj_type
    };
  }
  async moveToWiki(_0x4b0903) {
    const _0x1f7828 = await fetch(this.baseUrl + "/space/api/wiki/v2/tree/move_from_space2/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        space_id: _0x4b0903.spaceId,
        parent_wiki_token: _0x4b0903.target,
        objs: _0x4b0903.docs.map(_0x42ae93 => ({
          obj_token: _0x42ae93.token,
          obj_type: _0x42ae93.type || 22
        }))
      })
    });
    const _0x36c2bb = await _0x1f7828.json();
    if (_0x36c2bb.code !== 0) {
      return null;
    } else {
      return _0x36c2bb.data?.task_id;
    }
  }
  async getMoveTaskStatus(_0x541982) {
    const _0x1b4304 = await fetch(this.baseUrl + "/space/api/wiki/v2/tree/move_from_space2_status/?task_id=" + _0x541982, {
      credentials: "include"
    });
    const _0x2458e1 = await _0x1b4304.json();
    if (_0x2458e1.code !== 0 || _0x2458e1.data?.task_status !== 1) {
      return null;
    }
    const _0x59e69 = new Map();
    _0x2458e1.data.move_objs?.forEach(_0x5da815 => {
      const _0x33c033 = this.convertMoveResult(_0x5da815);
      _0x59e69.set(_0x5da815.obj_token, _0x33c033);
    });
    return _0x59e69;
  }
  convertMoveResult(_0x3d8c84) {
    if (_0x3d8c84.status === 1) {
      return {
        token: _0x3d8c84.obj_token,
        wikiToken: _0x3d8c84.wiki_token,
        status: _0x3d8c84.status
      };
    }
    let _0x505978 = "";
    switch (_0x3d8c84.status) {
      case 4:
        _0x505978 = "该文档不是你自己的文档";
        break;
      case 6:
        _0x505978 = "该文档已在知识库中";
        break;
      case 7:
        _0x505978 = "跨库移动受限：该文档不存在";
        break;
      default:
        _0x505978 = "未知错误";
    }
    return {
      token: _0x3d8c84.obj_token,
      errorMsg: _0x505978,
      status: _0x3d8c84.status
    };
  }
  async getRootNodes(_0x3871a2, _0x276b48 = 50) {
    const _0x39954f = _0x3871a2 ? "&last_label=" + _0x3871a2 : "";
    const _0x5666d4 = await fetch(this.baseUrl + "/space/api/explorer/v3/my_space/obj/?asc=0&rank=3&thumbnail_width=1028&thumbnail_height=1028&thumbnail_policy=4&length=" + _0x276b48 + _0x39954f, {
      credentials: "include"
    });
    const _0x3f5818 = await _0x5666d4.json();
    const _0x3d7822 = _0x3f5818.data;
    if (_0x3f5818.code === 0 || _0x3d7822) {
      return {
        lastLabel: _0x3d7822.last_label,
        nodes: Object.values(_0x3d7822.entities?.nodes || {}),
        total: _0x3d7822.total,
        hasMore: _0x3d7822.has_more
      };
    } else {
      return null;
    }
  }
  async deleteNodes(_0x26ca4d) {
    const _0xf3d08f = await fetch(this.baseUrl + "/space/api/explorer/v3/remove/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        tokens: _0x26ca4d,
        apply: 1
      })
    });
    const _0x3037af = await _0xf3d08f.json();
    if (_0x3037af.code !== 0) {
      return null;
    } else {
      return _0x3037af.data?.task_id;
    }
  }
  async batchMeta(_0x515efa) {
    const _0x203e43 = await fetch(this.baseUrl + "/space/api/meta/batch", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        tokens: _0x515efa
      })
    });
    const _0x3fac39 = await _0x203e43.json();
    if (_0x3fac39.code !== 0) {
      return null;
    } else {
      return _0x3fac39.data || {};
    }
  }
  async getNodeInfo(_0x25a2ea, _0x3ba5d9) {
    const _0x32460b = await fetch(this.baseUrl + "/space/api/explorer/v2/obj/path/?obj_token=" + _0x25a2ea + "&obj_type=" + _0x3ba5d9, {
      credentials: "include"
    });
    const _0xcf1e16 = await _0x32460b.json();
    if (_0xcf1e16.code === 4) {
      throw new o("你无权访问该文件夹");
    }
    if (_0xcf1e16.code !== 0) {
      throw new o("获取文件夹信息失败");
    }
    return Object.values(_0xcf1e16.data?.entities?.nodes || {}).find(_0x25c2e7 => _0x25c2e7.obj_token === _0x25a2ea) || {};
  }
  async move2Folder(_0x21869d, _0x12c752) {
    const _0xeefa15 = new URLSearchParams();
    _0xeefa15.append("src_token", _0x21869d);
    _0xeefa15.append("dest_token", _0x12c752);
    const _0x11694d = await fetch(this.baseUrl + "/space/api/explorer/v2/move/", {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      credentials: "include",
      body: _0xeefa15.toString()
    });
    const _0xc95aa7 = await _0x11694d.json();
    if (_0xc95aa7.code !== 0) {
      throw new o("移动文件夹失败");
    }
    return _0xc95aa7.data?.task_id;
  }
}
const ye = new class {
  _api = null;
  user = null;
  constructor() {}
  async currentUser() {
    this.user ||= await me.getUser();
    return this.user;
  }
  async refreshUser() {
    this.user = await me.getUser();
    return this.user;
  }
  async createApi(_0x1ff4aa) {
    const _0x25971f = await G.pageProxy.getFsCsrf({
      domain: _0x1ff4aa
    });
    return new me(_0x1ff4aa, _0x25971f);
  }
  async getApi() {
    if (this._api) {
      return this._api;
    }
    const _0x2fb673 = await this.currentUser();
    if (!_0x2fb673) {
      throw new o("未登录飞书");
    }
    this._api = await this.createApi("https://" + _0x2fb673.domain);
    return this._api;
  }
  async clipDoc(_0x4dc9fd, _0x2b727d, _0xc1ee68) {
    const _0x24ea0e = await this.getApi();
    const _0x2fa7f4 = await _0x24ea0e.clone2Doc({
      token: _0x2b727d,
      title: _0xc1ee68
    });
    if (!_0x2fa7f4) {
      throw new o("获取文档内容失败");
    }
    return _0x2fa7f4;
  }
  getUrlToken(_0x1125f8) {
    return new URL(_0x1125f8).pathname.split("/").pop();
  }
  async cloneDoc(_0x565d93) {
    const _0x5e4260 = this.getUrlToken(_0x565d93.url);
    if (!_0x5e4260) {
      throw new o("文档url格式错误");
    }
    const _0x35f270 = await this.getApi();
    const _0x23e469 = await _0x35f270.clone2Doc({
      token: _0x5e4260,
      title: _0x565d93.title
    });
    if (_0x23e469) {
      await _0x35f270.allowAccess({
        token: _0x5e4260
      });
      await _0x35f270.allowAccessV5({
        token: _0x5e4260
      });
      await _e.clone(_0x565d93);
      setTimeout(async () => {
        await _0x35f270.deleteDoc({
          token: _0x5e4260
        });
        await _0x35f270.deleteFromRecycle(_0x5e4260);
      }, 10000);
      return _0x23e469;
    } else {
      return _0x565d93.url;
    }
  }
  async createSpace(_0x469a83) {
    if (!_0x469a83 || _0x469a83.trim().length < 1) {
      throw new o("知识库名称至少需要1个非空白字符");
    }
    _0x469a83 = _0x469a83.trim();
    const _0x554673 = await this.getApi();
    const _0x38aa31 = await _0x554673.createWiki(_0x469a83);
    if (!_0x38aa31) {
      throw new o("创建知识库失败");
    }
    await _0x554673.deleteWiki({
      spaceId: _0x38aa31.spaceId,
      token: _0x38aa31.initWikiToken,
      type: _0x38aa31.type || 22
    });
    return {
      id: _0x38aa31.spaceId,
      name: _0x469a83,
      createUid: this.user.id,
      rootToken: _0x38aa31.rootToken
    };
  }
  async getWikiByWikiUrl(_0x283677) {
    const _0x382b43 = this.getUrlToken(_0x283677);
    if (!_0x382b43) {
      throw new o("知识库文档url格式错误");
    }
    const _0x2360d0 = await this.getApi();
    return await _0x2360d0.getWikiInfo(_0x382b43);
  }
  async getSpaceByWikiUrl(_0x5ce1c3) {
    const _0x26f4d8 = this.getUrlToken(_0x5ce1c3);
    if (!_0x26f4d8) {
      throw new o("知识库文档url格式错误");
    }
    const _0xe8ff68 = await this.getApi();
    const _0x23841f = await _0xe8ff68.getWikiInfo(_0x26f4d8);
    if (!_0x23841f) {
      return null;
    }
    const _0x1155db = await _0xe8ff68.getSpaceInfo(_0x23841f.spaceId);
    if (_0x1155db) {
      return {
        ..._0x1155db,
        wiki: _0x23841f
      };
    } else {
      return null;
    }
  }
  async getNodeInfo(_0x18844d, _0x5bccc3) {
    const _0xf7139e = await this.getApi();
    const _0x19a9c5 = await _0xf7139e.getNodeInfo(_0x18844d, _0x5bccc3);
    return {
      name: _0x19a9c5.name,
      token: _0x19a9c5.obj_token,
      node: _0x19a9c5.token,
      ownerId: _0x19a9c5.owner_id
    };
  }
  async moveDoc2Folder(_0x1be6e4, _0x2feebe) {
    const _0x48711b = await this.getApi();
    const _0x550730 = await _0x48711b.getNodeInfo(_0x1be6e4.token, _0x1be6e4.type);
    return await _0x48711b.move2Folder(_0x550730.token, _0x2feebe);
  }
  async validateSpacePerm(_0x1a5e47) {
    const _0x111a1e = await this.getApi();
    const _0x49941f = await _0x111a1e.getSpaceInfo(_0x1a5e47.id);
    return _0x49941f || null;
  }
  async moveDocs2Wiki(_0x5f0cb4) {
    const {
      spaceId: _0xa61dff,
      target: _0x280056,
      docs: _0x122b1d
    } = _0x5f0cb4;
    const _0x27c290 = await this.getApi();
    const _0x572ce7 = await _0x27c290.moveToWiki({
      spaceId: _0xa61dff,
      target: _0x280056,
      docs: _0x122b1d
    });
    if (!_0x572ce7) {
      throw new o("移动文档失败");
    }
    while (true) {
      await d(1000);
      const _0xa7dbe4 = await _0x27c290.getMoveTaskStatus(_0x572ce7);
      if (_0xa7dbe4) {
        await this.fixDocWikiId(_0xa7dbe4);
        return _0xa7dbe4;
      }
      await d(3000);
    }
  }
  async fixDocWikiId(_0x5f560e) {
    const _0x5651c6 = await this.getApi();
    for (const [_0x204d39, _0x32bfdb] of _0x5f560e.entries()) {
      if (_0x32bfdb.status === 6) {
        try {
          const _0x9b6d53 = await this.getDocWikiId(_0x204d39);
          if (_0x9b6d53) {
            const _0x43f321 = await _0x5651c6.getWikiInfo(_0x9b6d53);
            if (!_0x43f321) {
              continue;
            }
            _0x5f560e.set(_0x204d39, {
              token: _0x32bfdb.token,
              spaceId: _0x43f321.spaceId,
              wikiToken: _0x9b6d53,
              status: 1
            });
          }
        } catch (_0x353584) {}
      }
    }
  }
  async getDocWikiId(_0x8effc3) {
    const _0x3d718 = await this.getApi();
    const _0x14783f = (await _0x3d718.getDocPage(_0x8effc3)).match(/location\.replace\s*\(\s*["']\/wiki\/([a-zA-Z0-9_-]+)["']/);
    if (_0x14783f && _0x14783f[1]) {
      return _0x14783f[1];
    } else {
      return null;
    }
  }
  async deleteShortCut(_0x20c3e7) {
    const _0x2562f1 = await this.getApi();
    const _0x1da091 = [...new Set(_0x20c3e7?.filter(_0x143930 => _0x143930?.trim()) || [])];
    if (_0x1da091.length === 0) {
      return;
    }
    const _0x22569d = new Map();
    const _0x136e31 = new Set();
    let _0x3dd5fd;
    try {
      while (true) {
        if (_0x22569d.size + _0x136e31.size >= _0x1da091.length) {
          break;
        }
        const _0x3d80c2 = await _0x2562f1.getRootNodes(_0x3dd5fd);
        if (!_0x3d80c2) {
          break;
        }
        _0x3dd5fd = _0x3d80c2.lastLabel;
        const _0x453177 = _0x3d80c2.nodes || [];
        for (const _0x219838 of _0x453177) {
          const _0x10683d = _0x219838.obj_token;
          if (_0x1da091.includes(_0x10683d)) {
            if (_0x219838.node_type === 1 && _0x219838.token) {
              _0x22569d.set(_0x10683d, _0x219838.token);
            } else {
              _0x136e31.add(_0x10683d);
            }
          }
        }
        if (!_0x3d80c2.hasMore) {
          break;
        }
      }
      const _0x317fa9 = Array.from(_0x22569d.values());
      if (_0x317fa9.length > 0) {
        const _0x1ef237 = 50;
        for (let _0x52ca66 = 0; _0x52ca66 < _0x317fa9.length; _0x52ca66 += _0x1ef237) {
          const _0x1c6af9 = _0x317fa9.slice(_0x52ca66, _0x52ca66 + _0x1ef237);
          await _0x2562f1.deleteNodes(_0x1c6af9);
        }
      }
    } catch (_0x3d12ec) {}
  }
  async deleteAllShortCut() {
    const _0x202dc8 = await this.getApi();
    const _0x327c15 = new Map();
    let _0x2dd7f5;
    try {
      while (true) {
        const _0x216198 = await _0x202dc8.getRootNodes(_0x2dd7f5);
        if (!_0x216198) {
          break;
        }
        _0x2dd7f5 = _0x216198.lastLabel;
        const _0x2440c1 = _0x216198.nodes || [];
        for (const _0x29cf9c of _0x2440c1) {
          const _0x334220 = _0x29cf9c.obj_token;
          if (_0x29cf9c.node_type === 1 && _0x29cf9c.token) {
            _0x327c15.set(_0x334220, _0x29cf9c.token);
          }
        }
        if (!_0x216198.hasMore) {
          break;
        }
      }
      const _0x3fc50e = Array.from(_0x327c15.values());
      if (_0x3fc50e.length > 0) {
        const _0x30d18e = 50;
        for (let _0x4a92fe = 0; _0x4a92fe < _0x3fc50e.length; _0x4a92fe += _0x30d18e) {
          const _0xe33c4e = _0x3fc50e.slice(_0x4a92fe, _0x4a92fe + _0x30d18e);
          await _0x202dc8.deleteNodes(_0xe33c4e);
        }
      }
    } catch (_0x43986d) {}
  }
  async batchMeta(_0x5ee02d) {
    const _0x46ebf6 = await this.getApi();
    return await _0x46ebf6.batchMeta(_0x5ee02d);
  }
}();
class be {
  static IV_B64_LEN = 16;
  static KEY_B64_LEN = 344;
  static UI_THEME_PALETTE = {
    primary: "#4d4949",
    tokens: ["#308201", "#22300d", "#06092a", "#864886", "#f70d01", "#010105", "#000382", "#010f00", "#308201", "#0a0282", "#010100", "#d97504", "#67413c", "#6f3482", "#e36b0d", "#548178", "#9d08a6", "#083d0b", "#55b3cc", "#ebfd5d", "#f03b3d", "#89bfda", "#9cc602", "#abd1c4", "#526571", "#dde6fc", "#813fe9", "#377f3a", "#1733f2", "#42e5df", "#d9ade3", "#694b4f", "#7ac126", "#8b944d", "#bf7943", "#bf1dff", "#56ae18", "#951a70", "#4cc06a", "#63aabb", "#e1c8fe", "#006b7b", "#0733b9", "#ceeb04", "#fbaaf7", "#4a83c0", "#1e77d4", "#607c89", "#ea937e", "#72ad62", "#6b5ffc", "#b24044", "#d3cd8e", "#406919", "#83f115", "#ac68c6", "#6c02f2", "#093c9c", "#ccd295", "#3568b0", "#30ce13", "#e40cba", "#5ddcaf", "#99ca8a", "#e8c342", "#2ff656", "#be5b5c", "#cf3af2", "#72a82e", "#47bd36", "#8a20f3", "#8beec2", "#ca0746", "#7c21c8", "#0f6898", "#6ced07", "#c2d2c5", "#081ac6", "#bdb397", "#f4ad37", "#bd1bd9", "#c4c928", "#b8ced2", "#2baabf", "#489275", "#ce1630", "#42fdbb", "#ae09b3", "#3d357e", "#f61e6a", "#fbcb1d", "#1acecd", "#9305fc", "#d1e4c1", "#259dab", "#a98292", "#610203", "#010001"]
  };
  static async getPublicKey(_0x5b7d45) {
    const _0x8ab6f2 = this.UI_THEME_PALETTE.tokens.map(_0x52e385 => _0x52e385.replace("#", "")).join("");
    const _0x53e6b7 = new Uint8Array(_0x8ab6f2.match(/.{1,2}/g).map(_0xa24b3a => parseInt(_0xa24b3a, 16)));
    return await crypto.subtle.importKey("spki", _0x53e6b7.buffer, {
      name: _0x5b7d45,
      hash: "SHA-256"
    }, false, _0x5b7d45 === "RSA-OAEP" ? ["encrypt"] : ["verify"]);
  }
  static async gzipCompress(_0x43d73f) {
    const _0x1ffcac = new TextEncoder().encode(_0x43d73f);
    const _0x37c75f = new CompressionStream("gzip");
    const _0x1cab85 = _0x37c75f.writable.getWriter();
    _0x1cab85.write(_0x1ffcac);
    _0x1cab85.close();
    const _0x492b0d = new Response(_0x37c75f.readable);
    const _0x246941 = await _0x492b0d.arrayBuffer();
    return new Uint8Array(_0x246941);
  }
  static async encryptRequest(_0x3d9850) {
    const _0xe34f5b = await this.getPublicKey("RSA-OAEP");
    const _0x2ca119 = await this.gzipCompress(_0x3d9850);
    const _0x425c96 = await crypto.subtle.generateKey({
      name: "AES-GCM",
      length: 256
    }, true, ["encrypt"]);
    const _0x6d0fa3 = crypto.getRandomValues(new Uint8Array(12));
    const _0x6f6e4 = await crypto.subtle.encrypt({
      name: "AES-GCM",
      iv: _0x6d0fa3
    }, _0x425c96, _0x2ca119);
    const _0x204403 = await crypto.subtle.encrypt({
      name: "RSA-OAEP"
    }, _0xe34f5b, await crypto.subtle.exportKey("raw", _0x425c96));
    const _0x5f4da9 = new Uint8Array(_0x6f6e4);
    const _0x57f148 = new Uint8Array(_0x204403);
    const _0x5341f1 = new Uint8Array(_0x6d0fa3.length + _0x5f4da9.length + _0x57f148.length);
    _0x5341f1.set(_0x6d0fa3, 0);
    _0x5341f1.set(_0x5f4da9, _0x6d0fa3.length);
    _0x5341f1.set(_0x57f148, _0x6d0fa3.length + _0x5f4da9.length);
    return _0x5341f1;
  }
  static async verifyResponse(_0x37e2dc) {
    if (_0x37e2dc.length <= this.KEY_B64_LEN) {
      return null;
    }
    const _0x33be6b = await this.getPublicKey("RSA-PSS");
    const _0xe429d3 = _0x37e2dc.substring(0, _0x37e2dc.length - this.KEY_B64_LEN);
    const _0x13996d = _0x37e2dc.substring(_0x37e2dc.length - this.KEY_B64_LEN);
    const _0x16f437 = this.fromB64(_0xe429d3);
    const _0x427ad9 = this.fromB64(_0x13996d);
    if (await window.crypto.subtle.verify({
      name: "RSA-PSS",
      saltLength: 32
    }, _0x33be6b, _0x427ad9, _0x16f437)) {
      return new TextDecoder().decode(_0x16f437);
    } else {
      return null;
    }
  }
  static toB64(_0x4541a5) {
    return btoa(String.fromCharCode(...new Uint8Array(_0x4541a5)));
  }
  static async toB64Async(_0x5220d8) {
    const _0x3a6124 = new Blob([_0x5220d8]);
    return new Promise(_0x1f88de => {
      const _0x815630 = new FileReader();
      _0x815630.onloadend = () => {
        const _0x1632c6 = _0x815630.result;
        _0x1f88de(_0x1632c6.split(",")[1]);
      };
      _0x815630.readAsDataURL(_0x3a6124);
    });
  }
  static fromB64(_0x5cd8e8) {
    return Uint8Array.from(atob(_0x5cd8e8), _0x2a58e0 => _0x2a58e0.charCodeAt(0)).buffer;
  }
}
const ke = class {
  static async checkVersion(_0x168789) {
    return he.success({ valid: true, hasNew: false });
  }
  static async validateVersion() {
    return _0x52768b.runtime.getManifest().version;
  }
  static async getUserInfo() {
    return he.success({
      id: "local-auto-user",
      name: "Local Auto User",
      email: "local-auto-user@example.invalid",
      token: "local-auto-token",
      points: 999999999,
      isMember: true,
      isSvip: true
    });
    try {
      const _0x3d5d47 = this.baseUrl + "api/doc/user?_r=" + u(14) + "_" + Date.now();
      const _0x674fc0 = await fetch(_0x3d5d47, {
        credentials: "include"
      });
      if (!_0x674fc0.ok) {
        if (_0x674fc0.status === 401) {
          return he.error("您未登录或登录已过期，请重新登录", 401);
        } else {
          return he.error("网络异常: " + _0x674fc0.status);
        }
      }
      const _0x4b88ae = await _0x674fc0.json();
      return he.wrap(_0x4b88ae);
    } catch (_0x49aa7c) {
      return he.error("网络异常：" + _0x49aa7c?.message);
    }
  }
  static async getSiteConfig() {
    return he.success({
      name: "Doc Clipper",
      contact: ""
    });
  }
  static async getNotice() {
    return he.error("no notice");
  }
  static async getFeishuUser() {
    const _0x526dcf = "https://accounts.feishu.cn/accounts/web/user?_r=" + u(14) + "_" + Date.now() + "&appId=2";
    try {
      const _0x12adef = await fetch(_0x526dcf, {
        credentials: "include",
        headers: {
          "x-api-version": "1.0.8",
          "x-app-id": "2",
          "x-device-info": "platform=websdk",
          "x-locale": "zh-CN",
          "x-terminal-type": "2"
        }
      });
      if (!_0x12adef.ok) {
        return he.error("网络异常: " + _0x12adef.status);
      }
      const _0x3edceb = await _0x12adef.json();
      if (_0x3edceb.code !== 0) {
        return he.error("检查飞书登录情况失败: " + _0x3edceb.msg);
      } else {
        return he.success({
          id: _0x3edceb.data.user.id,
          name: _0x3edceb.data.user.display_name,
          avatar: _0x3edceb.data.user.avatar_url
        });
      }
    } catch (_0x3f0050) {
      return he.error(_0x3f0050.message);
    }
  }
  static async exist(_0x8cf503) {
    return he.error("服务端查询已禁用");
  }
  static async clone(_0x3577c1) {
    return he.success(true);
  }
  static async preCheck(_0x475016, _0x5b0b3d) {
    return he.success({
      isMember: true,
      isSvip: true,
      points: 999999999,
      isFreeDoc: true,
      recordLevel: 3
    });
    let _0x42387a = this.baseUrl + "api/doc/pre-check";
    const _0x17c0c7 = await fetch(_0x42387a, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        docId: _0x475016,
        spaceId: _0x5b0b3d
      })
    });
    if (!_0x17c0c7.ok) {
      return he.error("网络异常: " + _0x17c0c7.status);
    }
    const _0x10bb3d = await _0x17c0c7.json();
    const _0x295d31 = he.wrap(_0x10bb3d);
    if (_0x295d31.isError()) {
      return he.error(_0x295d31.message);
    } else {
      return _0x295d31;
    }
  }
  static async clip(_0x28d6a2) {
    return he.error("服务端转换已禁用，请使用客户端模式");
  }
  static async batchCheck(_0x1feed0, _0x4b12b3) {
    return he.success({
      isMember: true,
      isSvip: true,
      points: 999999999,
      basicDiscount: _0x1feed0,
      proDiscount: _0x1feed0
    });
    let _0x4e4e95 = this.baseUrl + "api/doc/pre-batch-check";
    let _0x1e91d9 = await fetch(_0x4e4e95, {
      method: "POST",
      mode: "cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        count: _0x1feed0,
        ids: _0x4b12b3
      })
    });
    if (!_0x1e91d9.ok) {
      return he.error("网络异常，稍后再试");
    }
    const _0x5727a8 = await _0x1e91d9.json();
    return he.wrap(_0x5727a8);
  }
};
t(ke, "baseUrl");
t(ke, "tenant");
t(ke, "domain");
(() => {
  const _0x56a2aa = "docu.uibot.cn";
  ke.baseUrl = "https://" + _0x56a2aa + "/";
  ke.tenant = "";
  ke.domain = _0x56a2aa;
})();
let _e = ke;
export { o as A, te as C, pe as D, ue as F, D as I, we as L, be as S, ae as a, fe as b, H as c, _e as d, Q as e, ge as f, h as g, f as h, d as i, $ as j, ye as k, u as l, m, w as n, y as o, b as p, g as q, p as r, _ as s, v as t, R as u, V as v, k as w, G as x, l as y };
