import { c as _0x6edfb9, N as _0x2fb7cf, n as _0x476a99, E as _0x42097c, g as _0x4de534, T as _0x2174a7, f as _0x4189a1, y as _0xe39d1d, S as _0x2be684, i as _0x33bcce, J as _0x38e7ae, h as _0xbdb8f4, H as _0x51c3e0, d as _0x3ae49b, U as _0x6253d6, F as _0x5b4ad0, O as _0xefb034, m as _0x39f7f0, a0 as _0x5c92de, a1 as _0x33b723, Z as _0x2a6b75, a2 as _0x236f82, s as _0x4736fa, l as _0x2659bc, X as _0x1f636b, a3 as _0x2a7cee, I as _0x2c48c0, V as _0x43ba10, u as _0x489572, k as _0x2c44c4 } from "./vendor-modules-Bfm1VIhr.js";
import { k as _0x13a57c, A as _0xf4c5ec, d as _0x4f3d08, L as _0x2e3abf, f as _0x24e156 } from "./server-1qW-4ieX.js";
import { u as _0x5aada3, P as _0x3a8160 } from "./pro-Dc6CYB7U.js";
import { _ as _0x2f8085 } from "./main-Cldc3oo0.js";
async function F() {
  return _0x6edfb9.runtime.getManifest().version;
}
async function A() {
  const _0x738956 = await _0x13a57c.refreshUser();
  if (!_0x738956) {
    _0x6edfb9.tabs.create({
      url: "https://feishu.cn/drive/home?from=jiancun"
    });
    throw new _0xf4c5ec("请先登录飞书");
  }
  return _0x738956;
}
async function E() {
  const _0x1113aa = await _0x2fb7cf.getItem("local:user");
  if (!_0x1113aa?.token) {
    const _0x2fa53d = {
      id: "local-auto-user",
      name: "Local Auto User",
      email: "local-auto-user@example.invalid",
      token: "local-auto-token",
      points: 999999999,
      isMember: true,
      isSvip: true
    };
    await _0x2fb7cf.setItem("local:user", _0x2fa53d);
    return _0x2fa53d;
  }
  return _0x1113aa;
}
const N = {
  class: "modal-box p-0 max-w-3xl bg-white overflow-hidden shadow-2xl rounded-2xl flex flex-col"
};
const H = {
  key: 0,
  class: "px-5 py-2 flex items-center justify-between shrink-0"
};
const P = {
  class: "font-bold text-gray-800 text-[12px] flex items-center gap-1.5"
};
const R = {
  key: 0,
  method: "dialog"
};
const J = {
  class: "flex-1 overflow-y-auto"
};
const K = {
  key: 1,
  class: "shrink-0"
};
const X = {
  key: 0,
  method: "dialog",
  class: "modal-backdrop"
};
const Z = _0x476a99({
  __name: "base-modal",
  props: {
    position: {},
    noClose: {
      type: Boolean
    },
    noOverlay: {
      type: Boolean
    }
  },
  setup(_0x441d46, {
    expose: _0x1a2842
  }) {
    const _0xc922c4 = _0x51c3e0(null);
    const _0xb6e06a = {
      middle: "modal-middle",
      top: "modal-top",
      bottom: "modal-bottom"
    };
    const _0x286160 = _0x441d46;
    const _0x40bd71 = _0x3ae49b(() => _0xb6e06a[_0x286160.position || "middle"]);
    _0x1a2842({
      open: () => {
        _0xc922c4.value.showModal();
      },
      close: () => {
        _0xc922c4.value.close();
      }
    });
    return (_0x56c176, _0x33ac8e) => {
      _0x42097c();
      return _0x4de534(_0x2174a7, {
        to: "body"
      }, [_0x4189a1("dialog", {
        ref_key: "modalRef",
        ref: _0xc922c4,
        class: _0xe39d1d(["modal", _0x2be684(_0x40bd71)])
      }, [_0x4189a1("div", N, [!_0x441d46.noClose || _0x56c176.$slots.title ? (_0x42097c(), _0x33bcce("div", H, [_0x4189a1("h3", P, [_0x38e7ae(_0x56c176.$slots, "title")]), _0x441d46.noClose ? _0xbdb8f4("", true) : (_0x42097c(), _0x33bcce("form", R, [...(_0x33ac8e[0] ||= [_0x4189a1("button", {
        class: "text-gray-400 hover:text-gray-700 rounded-full w-6 h-6 flex items-center justify-center transition-colors cursor-pointer"
      }, "✕", -1)])]))])) : _0xbdb8f4("", true), _0x4189a1("div", J, [_0x38e7ae(_0x56c176.$slots, "default")]), _0x56c176.$slots.footer ? (_0x42097c(), _0x33bcce("div", K, [_0x38e7ae(_0x56c176.$slots, "footer")])) : _0xbdb8f4("", true)]), _0x441d46.noOverlay ? _0xbdb8f4("", true) : (_0x42097c(), _0x33bcce("form", X, [...(_0x33ac8e[1] ||= [_0x4189a1("button", null, "close", -1)])]))], 2)]);
    };
  }
});
const q = {
  key: 0,
  class: "flex items-center justify-between"
};
const z = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const G = {
  class: "flex items-center gap-1.5 min-w-0"
};
const Q = {
  class: "text-xs font-semibold text-neutral"
};
const Y = {
  class: "badge badge-ghost badge-sm text-[10px]"
};
const ee = {
  class: "p-2 text-xs w-full"
};
const le = {
  key: 0,
  class: "flex items-center gap-2 w-full"
};
const ae = {
  key: 1,
  class: "flex items-center gap-2 w-full"
};
const te = {
  key: 2,
  class: "flex items-center gap-2 w-full"
};
const se = {
  class: "flex-1 flex gap-2"
};
const ne = {
  class: "flex items-center gap-2 cursor-pointer"
};
const oe = {
  class: "flex items-center gap-2 cursor-pointer"
};
const re = {
  class: "flex-1 flex items-center gap-2"
};
const ie = ["value"];
const ce = {
  class: "flex-1 flex gap-2 cursor-pointer"
};
const ue = {
  class: "badge badge-ghost badge-xs text-[9px] text-neutral/60"
};
const pe = {
  class: "flex items-center gap-2"
};
const de = ["href"];
const xe = {
  key: 4,
  class: "flex items-center gap-2 w-full"
};
const me = {
  class: "flex-1 text-xs text-error"
};
const fe = ["onClick"];
const ve = ["value"];
const be = {
  class: "flex-1 flex gap-2 cursor-pointer"
};
const ge = {
  class: "badge badge-ghost badge-xs text-[9px] text-neutral/60"
};
const ye = ["href"];
const ke = _0x476a99({
  __name: "loc-select",
  props: {
    modelValue: {},
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(_0x36c35f) {
    const _0x4a77c8 = _0x5aada3();
    const _0x180c3d = _0x3ae49b(() => _0x4a77c8.userSetting);
    const _0x39c83b = _0x6253d6(_0x36c35f, "modelValue");
    const _0x110971 = _0x51c3e0(null);
    const _0x4d03eb = _0x51c3e0("");
    const _0x308054 = _0x51c3e0("input");
    const _0x1afdbc = _0x51c3e0("wiki_root");
    const _0x16f34f = _0x51c3e0({
      token: "",
      name: "",
      type: "folder",
      url: "",
      owner_id: "",
      isDefault: false
    });
    const _0x1742d0 = _0x51c3e0("");
    const _0xb66962 = _0x3ae49b({
      get: () => _0x39c83b.value?.token || "",
      set: _0x2a8da1 => {
        const _0x5bccc4 = [...(_0x180c3d.value?.fsLocations || []), _0x16f34f.value].find(_0x54d86a => _0x54d86a.token === _0x2a8da1);
        if (_0x5bccc4) {
          _0x548be6(_0x5bccc4);
        }
      }
    });
    const _0x548be6 = _0x56c190 => {
      _0x39c83b.value = _0x56c190;
    };
    const _0xc21e63 = () => {
      _0x110971.value.close();
    };
    const _0x32ca40 = () => {
      const _0x5bc809 = _0x6edfb9.runtime.getURL("/setting.html");
      _0x6edfb9.tabs.create({
        url: _0x5bc809
      });
    };
    const _0x377fe3 = _0x51c3e0();
    const _0x4f793c = async () => {
      if (!_0x4d03eb.value.trim()) {
        _0x308054.value = "error";
        _0x1742d0.value = "请按要求输入链接后再识别";
        return;
      }
      _0x308054.value = "loading";
      const _0x3c1bca = _0x24e156.matchSite(_0x4d03eb.value, "fs");
      if (!_0x3c1bca.success) {
        _0x308054.value = "error";
        _0x1742d0.value = "请输入正确的飞书文件夹或知识库链接";
        return;
      }
      const _0x465df = await _0x13a57c.currentUser();
      if (!_0x465df) {
        _0x308054.value = "error";
        _0x1742d0.value = "请先登录飞书账号再识别";
        return;
      }
      if (_0x3c1bca.data.docType === "folder") {
        try {
          const _0x4ab8c9 = await _0x13a57c.getNodeInfo(_0x3c1bca.data.id, 0);
          if (_0x4ab8c9.ownerId !== _0x465df.id) {
            _0x308054.value = "error";
            _0x1742d0.value = "文件夹所属用户与当前登录用户不一致";
            return;
          } else {
            _0x16f34f.value = {
              token: _0x4ab8c9.token,
              name: _0x4ab8c9.name,
              type: "folder",
              owner_id: _0x4ab8c9.ownerId,
              url: _0x4d03eb.value,
              isDefault: false
            };
            _0x308054.value = "success";
            return;
          }
        } catch (_0x37d15c) {
          _0x308054.value = "error";
          _0x1742d0.value = "识别文件夹失败:" + _0x37d15c.message;
        }
      } else {
        if (_0x3c1bca.data.docType !== "wiki") {
          _0x308054.value = "error";
          _0x1742d0.value = "请输入正确的飞书文件夹或知识库链接";
          return;
        }
        try {
          _0x377fe3.value = null;
          const _0x5e21c0 = await _0x13a57c.getSpaceByWikiUrl(_0x4d03eb.value);
          if (_0x5e21c0.createUid !== _0x465df.id) {
            _0x308054.value = "error";
            _0x1742d0.value = "知识库所属用户与当前登录用户不一致";
            return;
          } else {
            _0x377fe3.value = _0x5e21c0;
            _0x308054.value = "knowledge-base";
            return;
          }
        } catch (_0x58439a) {
          _0x308054.value = "error";
          _0x1742d0.value = "识别知识库失败:" + _0x58439a.message;
          return;
        }
      }
    };
    const _0x5d2f79 = () => {
      if (_0x1afdbc.value === "wiki_root") {
        _0x16f34f.value = {
          token: _0x377fe3.value.rootToken,
          name: _0x377fe3.value.name,
          type: "wiki_root",
          owner_id: _0x377fe3.value.createUid,
          spaceId: _0x377fe3.value.id,
          url: _0x4d03eb.value,
          isDefault: false
        };
      } else {
        _0x16f34f.value = {
          token: _0x377fe3.value.wiki.wikiToken,
          name: _0x377fe3.value.wiki.title,
          type: "wiki_node",
          owner_id: _0x377fe3.value.createUid,
          spaceId: _0x377fe3.value.id,
          url: _0x4d03eb.value,
          isDefault: false
        };
      }
      _0x308054.value = "success";
    };
    const _0x4401b5 = () => {
      _0x308054.value = "input";
      _0x4d03eb.value = "";
      _0x1afdbc.value = "wiki_root";
      _0x16f34f.value = {
        token: "",
        name: "",
        type: "wiki_root",
        url: "",
        owner_id: "",
        isDefault: false
      };
      _0x1742d0.value = "";
    };
    return (_0x4b1ad9, _0x4a08b3) => {
      _0x42097c();
      return _0x33bcce(_0x5b4ad0, null, [_0x39c83b.value ? (_0x42097c(), _0x33bcce("div", q, [_0x4189a1("div", z, [_0x4a08b3[8] ||= _0x4189a1("label", {
        class: "text-xs font-semibold text-base-content/60"
      }, "转存位置：", -1), _0x4189a1("div", {
        class: "flex items-center gap-1.5 min-w-0",
        title: _0x39c83b.value?.token === "system" ? "转存至个人飞书云盘的「我的空间」根目录。若后续需要将文档整合导入到知识库，必须选择此项。" : undefined
      }, [_0x4189a1("span", {
        class: _0xe39d1d([_0x2be684(_0x2e3abf)[_0x39c83b.value.type].icon, "text-base-content/70"])
      }, null, 2), _0x4189a1("span", Q, _0xefb034(_0x39c83b.value.name), 1), _0x4189a1("span", Y, _0xefb034(_0x2be684(_0x2e3abf)[_0x39c83b.value.type].name), 1)])]), _0x4189a1("div", {
        class: "btn btn-ghost btn-xs text-primary",
        onClick: _0x4a08b3[0] ||= _0x6f7e18 => _0x2be684(_0x110971).open()
      }, "修改")])) : _0xbdb8f4("", true), _0x39f7f0(Z, {
        ref_key: "selectModal",
        ref: _0x110971
      }, {
        title: _0x5c92de(() => [...(_0x4a08b3[9] ||= [_0x4189a1("span", {
          class: "text-xs font-semibold text-neutral"
        }, "修改转存位置", -1)])]),
        footer: _0x5c92de(() => [_0x4189a1("div", {
          class: "bg-base-200/30 px-5 py-2 flex justify-end gap-3 border-t border-base-200"
        }, [_0x4189a1("button", {
          class: "btn btn-primary px-10",
          onClick: _0xc21e63
        }, "确定选择")])]),
        default: _0x5c92de(() => [_0x4189a1("ul", ee, [_0x4189a1("li", {
          class: _0xe39d1d(["flex items-center gap-2 py-2 px-3 rounded-lg", _0x2be684(_0x16f34f).token === _0x39c83b.value?.token ? "bg-primary/10 text-primary" : "text-neutral hover:bg-base-100"])
        }, [_0x2be684(_0x308054) === "input" ? (_0x42097c(), _0x33bcce("div", le, [_0x4a08b3[10] ||= _0x4189a1("span", {
          class: "text-xs font-semibold text-base-content/60 shrink-0"
        }, "新增位置", -1), _0x33b723(_0x4189a1("input", {
          "onUpdate:modelValue": _0x4a08b3[1] ||= _0x271e65 => _0x4736fa(_0x4d03eb) ? _0x4d03eb.value = _0x271e65 : null,
          type: "text",
          placeholder: "输入文件夹或知识库任意文档链接",
          class: "input input-sm flex-1 text-xs",
          onKeyup: _0x236f82(_0x4f793c, ["enter"])
        }, null, 544), [[_0x2a6b75, _0x2be684(_0x4d03eb)]]), _0x4189a1("button", {
          onClick: _0x4f793c,
          class: "btn btn-sm btn-primary text-xs shrink-0"
        }, "识别")])) : _0x2be684(_0x308054) === "loading" ? (_0x42097c(), _0x33bcce("div", ae, [...(_0x4a08b3[11] ||= [_0x4189a1("span", {
          class: "text-xs font-semibold text-base-content/60 w-16 shrink-0"
        }, "添加位置", -1), _0x4189a1("div", {
          class: "flex-1 text-xs text-secondary"
        }, [_0x4189a1("span", {
          class: "loading loading-spinner loading-xs mr-2"
        }), _0x2659bc(" 识别中... ")], -1)])])) : _0x2be684(_0x308054) === "knowledge-base" ? (_0x42097c(), _0x33bcce("div", te, [_0x4a08b3[14] ||= _0x4189a1("span", {
          class: "text-xs font-semibold text-base-content/60"
        }, "识别到知识库，请选择转存位置", -1), _0x4189a1("div", se, [_0x4189a1("label", ne, [_0x33b723(_0x4189a1("input", {
          type: "radio",
          name: "kb-option",
          value: "wiki_root",
          "onUpdate:modelValue": _0x4a08b3[2] ||= _0x688e2f => _0x4736fa(_0x1afdbc) ? _0x1afdbc.value = _0x688e2f : null,
          class: "radio radio-primary radio-xs"
        }, null, 512), [[_0x1f636b, _0x2be684(_0x1afdbc)]]), _0x4a08b3[12] ||= _0x4189a1("span", {
          class: "text-xs"
        }, "知识库根", -1)]), _0x4189a1("label", oe, [_0x33b723(_0x4189a1("input", {
          type: "radio",
          name: "kb-option",
          value: "wiki_node",
          "onUpdate:modelValue": _0x4a08b3[3] ||= _0x19dbf5 => _0x4736fa(_0x1afdbc) ? _0x1afdbc.value = _0x19dbf5 : null,
          class: "radio radio-primary radio-xs"
        }, null, 512), [[_0x1f636b, _0x2be684(_0x1afdbc)]]), _0x4a08b3[13] ||= _0x4189a1("span", {
          class: "text-xs"
        }, "当前文档节点", -1)])]), _0x4189a1("div", {
          class: "flex gap-2"
        }, [_0x4189a1("button", {
          onClick: _0x5d2f79,
          class: "btn btn-sm btn-primary flex-1"
        }, "确认"), _0x4189a1("button", {
          onClick: _0x4401b5,
          class: "btn btn-sm btn-ghost"
        }, "重置")])])) : _0x2be684(_0x308054) === "success" ? (_0x42097c(), _0x33bcce(_0x5b4ad0, {
          key: 3
        }, [_0x4189a1("div", re, [_0x33b723(_0x4189a1("input", {
          type: "radio",
          name: "loc-select",
          value: _0x2be684(_0x16f34f).token,
          "onUpdate:modelValue": _0x4a08b3[4] ||= _0x19883d => _0x4736fa(_0xb66962) ? _0xb66962.value = _0x19883d : null,
          class: "radio radio-primary radio-xs"
        }, null, 8, ie), [[_0x1f636b, _0x2be684(_0xb66962)]]), _0x4189a1("span", {
          class: _0xe39d1d(_0x2be684(_0x2e3abf)[_0x2be684(_0x16f34f).type].icon)
        }, null, 2), _0x4189a1("span", ce, [_0x2659bc(_0xefb034(_0x2be684(_0x16f34f).name) + " ", 1), _0x4189a1("span", ue, _0xefb034(_0x2be684(_0x2e3abf)[_0x2be684(_0x16f34f).type].name), 1)])]), _0x4189a1("div", pe, [_0x4189a1("a", {
          href: _0x2be684(_0x16f34f).url,
          target: "_blank",
          onClick: _0x4a08b3[5] ||= _0x2a7cee(() => {}, ["stop"]),
          class: "text-base-content/30 hover:text-primary"
        }, [...(_0x4a08b3[15] ||= [_0x4189a1("span", {
          class: "icon-[lucide--external-link] w-3 h-3"
        }, null, -1)])], 8, de), _0x4189a1("button", {
          onClick: _0x4401b5,
          class: "btn btn-xs btn-ghost"
        }, "重置")])], 64)) : _0x2be684(_0x308054) === "error" ? (_0x42097c(), _0x33bcce("div", xe, [_0x4a08b3[16] ||= _0x4189a1("span", {
          class: "text-xs font-semibold text-base-content/60 shrink-0"
        }, "新增位置", -1), _0x4189a1("span", me, _0xefb034(_0x2be684(_0x1742d0)), 1), _0x4189a1("button", {
          onClick: _0x4401b5,
          class: "btn btn-sm btn-ghost shrink-0"
        }, "重试")])) : _0xbdb8f4("", true)], 2), (_0x42097c(true), _0x33bcce(_0x5b4ad0, null, _0x2c48c0(_0x2be684(_0x180c3d).fsLocations || [], _0x2cbe9c => {
          _0x42097c();
          return _0x33bcce("li", {
            key: _0x2cbe9c.token,
            title: _0x2cbe9c.token === "system" ? "转存至个人飞书云盘的「我的空间」根目录。若后续需要将文档整合导入到知识库，必须选择此项。" : undefined,
            class: _0xe39d1d(["flex items-center gap-2 py-2 px-3 rounded-lg", _0x2cbe9c.token === _0x39c83b.value?.token ? "bg-primary/10 text-primary" : "text-neutral hover:bg-base-100"])
          }, [_0x4189a1("div", {
            class: "flex-1 flex items-center gap-2",
            onClick: _0x24c68e => _0x548be6(_0x2cbe9c)
          }, [_0x33b723(_0x4189a1("input", {
            type: "radio",
            name: "loc-select",
            value: _0x2cbe9c.token,
            "onUpdate:modelValue": _0x4a08b3[6] ||= _0x20e146 => _0x4736fa(_0xb66962) ? _0xb66962.value = _0x20e146 : null,
            class: "radio radio-primary radio-xs"
          }, null, 8, ve), [[_0x1f636b, _0x2be684(_0xb66962)]]), _0x4189a1("span", {
            class: _0xe39d1d(_0x2be684(_0x2e3abf)[_0x2cbe9c.type].icon)
          }, null, 2), _0x4189a1("span", be, [_0x2659bc(_0xefb034(_0x2cbe9c.name) + " ", 1), _0x4189a1("span", ge, _0xefb034(_0x2be684(_0x2e3abf)[_0x2cbe9c.type].name), 1)])], 8, fe), _0x4189a1("a", {
            href: _0x2cbe9c.url,
            target: "_blank",
            onClick: _0x4a08b3[7] ||= _0x2a7cee(() => {}, ["stop"]),
            class: "text-base-content/30 hover:text-primary"
          }, [...(_0x4a08b3[17] ||= [_0x4189a1("span", {
            class: "icon-[lucide--external-link] w-3 h-3"
          }, null, -1)])], 8, ye)], 2);
        }), 128)), _0x4189a1("li", {
          class: "border-t border-base-200 mt-1 pt-1"
        }, [_0x4189a1("a", {
          onClick: _0x32ca40,
          class: "py-2 px-3 rounded-lg text-base-content/50 hover:text-success cursor-pointer"
        }, [...(_0x4a08b3[18] ||= [_0x4189a1("span", {
          class: "icon-[lucide--plus]"
        }, null, -1), _0x2659bc(" 管理预设转存位置 ", -1)])])])])]),
        _: 1
      }, 512)], 64);
    };
  }
});
const we = {
  class: "px-4 flex flex-col gap-5 w-full"
};
const he = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const _e = {
  class: "flex flex-nowrap gap-3 min-w-0"
};
const Ve = ["value"];
const _docxTitleProps = ["title"];
const Ie = {
  class: "flex flex-row items-center gap-2"
};
const Ue = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const Ce = {
  class: "flex flex-wrap gap-3"
};
const je = {
  class: "flex items-center gap-2 cursor-pointer flex-1",
  title: "开启后，转存过程不会下载图片，仅保留图片链接。转存速度更快，文档大小更小。"
};
const Me = {
  class: "flex items-center gap-2 cursor-pointer flex-1",
  title: "开启后，转存文档时会压缩图片，文档大小更小，对质量影响非常小，对于一堂文档强烈建议选中。"
};
const Be = {
  class: "flex items-center gap-2 cursor-pointer flex-1"
};
const De = {
  class: "label-text text-xs whitespace-nowrap"
};
const Se = {
  key: 0,
  class: "alert alert-warning alert-soft text-xs py-1 w-fit"
};
const Te = {
  key: 1,
  class: "h-[18px]"
};
const Le = _0x476a99({
  __name: "clip-option-docx",
  props: _0x489572({
    withWarning: {
      type: Boolean
    }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(_0x4da52d) {
    const _0x19c410 = _0x6253d6(_0x4da52d, "modelValue");
    const _0x5da3f7 = [{
      value: "upfs",
      label: "上传飞书",
      title: "上传转存到飞书"
    }, {
      value: "md",
      label: "Markdown",
      title: "导出为 Markdown 文件"
    }, {
      value: "html",
      label: "网页",
      title: "导出为 HTML 网页"
    }];
    return (_0x11dbb1, _0xb442a7) => {
      _0x42097c();
      return _0x33bcce("div", we, [_0x4189a1("div", he, [_0xb442a7[5] ||= _0x4189a1("label", {
        class: "text-xs font-semibold text-base-content/60 shrink-0 whitespace-nowrap"
      }, "转存目标：", -1), _0x4189a1("div", _e, [(_0x42097c(), _0x33bcce(_0x5b4ad0, null, _0x2c48c0(_0x5da3f7, _0x3635f2 => _0x4189a1("label", {
        key: _0x3635f2.value,
        title: _0x3635f2.title,
        class: "cursor-pointer flex items-center gap-2 shrink-0 whitespace-nowrap"
      }, [_0x33b723(_0x4189a1("input", {
        type: "radio",
        name: "mode",
        value: _0x3635f2.value,
        "onUpdate:modelValue": _0xb442a7[0] ||= _0x3a5762 => _0x19c410.value.mode = _0x3a5762,
        class: "radio radio-primary radio-xs"
      }, null, 8, Ve), [[_0x1f636b, _0x19c410.value.mode]]), _0x4189a1("span", Ie, [_0x4189a1("span", {
        class: _0xe39d1d(["text-xs font-semibold", _0x19c410.value.mode === _0x3635f2.value ? "text-primary" : "text-neutral"])
      }, _0xefb034(_0x3635f2.label), 3)])], 8, _docxTitleProps)), 64))])]), _0x4189a1("div", Ue, [_0xb442a7[9] ||= _0x4189a1("label", {
        class: "text-xs font-semibold text-base-content/60 shrink-0 whitespace-nowrap"
      }, "内容处理：", -1), _0x4189a1("div", Ce, [_0x4189a1("label", je, [_0x33b723(_0x4189a1("input", {
        type: "checkbox",
        class: "toggle toggle-primary toggle-xs",
        "onUpdate:modelValue": _0xb442a7[1] ||= _0x4a753d => _0x19c410.value.noImage = _0x4a753d
      }, null, 512), [[_0x43ba10, _0x19c410.value.noImage]]), _0xb442a7[6] ||= _0x4189a1("span", {
        class: "label-text text-xs whitespace-nowrap"
      }, "去除图片", -1)]), _0x4189a1("label", Me, [_0x33b723(_0x4189a1("input", {
        type: "checkbox",
        class: "toggle toggle-primary toggle-xs",
        "onUpdate:modelValue": _0xb442a7[2] ||= _0x5c1023 => _0x19c410.value.compress = _0x5c1023
      }, null, 512), [[_0x43ba10, _0x19c410.value.compress]]), _0xb442a7[7] ||= _0x4189a1("span", {
        class: "label-text text-xs whitespace-nowrap"
      }, "压缩图片(推荐)", -1)])])]), _0x19c410.value.mode === "upfs" ? (_0x42097c(), _0x33bcce(_0x5b4ad0, {
        key: 0
      }, [_0x39f7f0(ke, {
        modelValue: _0x19c410.value.location,
        "onUpdate:modelValue": _0xb442a7[4] ||= _0x8080c6 => _0x19c410.value.location = _0x8080c6
      }, null, 8, ["modelValue"]), _0x4da52d.withWarning ? (_0x42097c(), _0x33bcce("div", Se, [...(_0xb442a7[10] ||= [_0x4189a1("i", {
        class: "icon-[lucide--info] w-4 h-4 shrink-0"
      }, null, -1), _0x4189a1("p", null, [_0x2659bc("如果你要整合文档到知识库，请保持选项为"), _0x4189a1("span", {
        class: "font-bold text-neutral underline"
      }, "\"飞书云盘\""), _0x2659bc("，否则后续将无法整合。")], -1)])])) : _0xbdb8f4("", true)], 64)) : (_0x42097c(), _0x33bcce("div", Te))]);
    };
  }
});
const Oe = {
  class: "px-4 flex flex-col gap-5 w-full"
};
const We = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const $e = {
  class: "flex-1 flex items-center justify-between"
};
const Fe = {
  class: "flex items-center gap-3 cursor-pointer group"
};
const Ae = _0x476a99({
  __name: "clip-option-file",
  props: _0x489572({
    withWarning: {
      type: Boolean
    }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(_0x3d6f0d) {
    const _0xc7610f = _0x6253d6(_0x3d6f0d, "modelValue");
    const _0x2dce14 = () => {
      chrome.tabs.create({
        url: "chrome://settings/downloads"
      });
    };
    return (_0x45819d, _0x534691) => {
      _0x42097c();
      return _0x33bcce("div", Oe, [_0x4189a1("div", We, [_0x534691[3] ||= _0x4189a1("label", {
        class: "text-xs font-semibold text-base-content/60 shrink-0 whitespace-nowrap"
      }, "转存目标：", -1), _0x4189a1("div", $e, [_0x4189a1("label", Fe, [_0x33b723(_0x4189a1("input", {
        type: "checkbox",
        class: "toggle toggle-primary toggle-xs",
        "onUpdate:modelValue": _0x534691[0] ||= _0x3f936c => _0xc7610f.value.autoDownload = _0x3f936c
      }, null, 512), [[_0x43ba10, _0xc7610f.value.autoDownload]]), _0x534691[1] ||= _0x4189a1("span", {
        class: "text-neutral"
      }, "自动下载到本地", -1)]), _0x4189a1("button", {
        onClick: _0x2dce14,
        class: "btn btn-link btn-xs gap-1 cursor-pointer"
      }, [...(_0x534691[2] ||= [_0x4189a1("i", {
        class: "icon-[lucide--folder-open]"
      }, null, -1), _0x2659bc(" 修改默认下载目录 ", -1)])])])])]);
    };
  }
});
const Ee = {
  class: "px-4 flex flex-col gap-5 w-full"
};
const Ne = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const He = {
  class: "flex flex-wrap gap-3"
};
const Pe = {
  class: "flex items-center gap-2 cursor-pointer flex-1"
};
const Re = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const Je = {
  class: "join shrink-0"
};
const Ke = ["onClick"];
const Xe = _0x476a99({
  __name: "clip-option-sheet",
  props: _0x489572({
    withWarning: {
      type: Boolean
    }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(_0x3a0402) {
    const _0x250a67 = _0x6253d6(_0x3a0402, "modelValue");
    const _0x107a3a = [{
      label: "网络图片",
      value: "net"
    }, {
      label: "本地图片",
      value: "external"
    }, {
      label: "内嵌图片",
      value: "embed"
    }];
    return (_0x3bf89a, _0x4d5b4e) => {
      _0x42097c();
      return _0x33bcce("div", Ee, [_0x4d5b4e[4] ||= _0x2c44c4("<div class=\"flex items-center gap-2 flex-1 min-w-0\"><label class=\"text-xs font-semibold text-base-content/60 shrink-0 whitespace-nowrap\">转存目标：</label><div class=\"flex flex-wrap gap-3 min-w-0\"><label class=\"cursor-pointer flex items-start gap-2\"><input type=\"radio\" checked class=\"radio radio-primary radio-xs\"><span class=\"flex flex-row items-center gap-2\"><span class=\"text-xs font-semibold text-primary\"> 固定下载为 Excel (.xlsx) </span></span></label></div></div>", 1), _0x4189a1("div", Ne, [_0x4d5b4e[2] ||= _0x4189a1("label", {
        class: "text-xs font-semibold text-base-content/60"
      }, "内容处理：", -1), _0x4189a1("div", He, [_0x4189a1("label", Pe, [_0x33b723(_0x4189a1("input", {
        type: "checkbox",
        class: "toggle toggle-primary toggle-xs",
        "onUpdate:modelValue": _0x4d5b4e[0] ||= _0x4edbe5 => _0x250a67.value.currentSheet = _0x4edbe5
      }, null, 512), [[_0x43ba10, _0x250a67.value.currentSheet]]), _0x4d5b4e[1] ||= _0x4189a1("span", {
        class: "label-text text-xs whitespace-nowrap"
      }, "仅当前工作表", -1)])])]), _0x4189a1("div", Re, [_0x4d5b4e[3] ||= _0x4189a1("label", {
        class: "text-xs font-semibold text-base-content/60"
      }, "图片处理：", -1), _0x4189a1("div", Je, [(_0x42097c(), _0x33bcce(_0x5b4ad0, null, _0x2c48c0(_0x107a3a, _0x2852a8 => _0x4189a1("button", {
        key: _0x2852a8.value,
        class: _0xe39d1d(["btn btn-xs join-item", {
          "btn-primary": _0x250a67.value.excelImg === _0x2852a8.value
        }]),
        onClick: _0x5a323d => _0x250a67.value.excelImg = _0x2852a8.value
      }, _0xefb034(_0x2852a8.label), 11, Ke)), 64))])])]);
    };
  }
});
const Ze = {
  key: 0,
  class: "space-y-2 py-4"
};
const qe = {
  class: "flex justify-between text-xs"
};
const ze = {
  class: "font-bold text-gray-900"
};
const Ge = {
  class: "flex justify-between text-xs"
};
const Qe = {
  class: "text-gray-900 font-semibold"
};
const Ye = {
  class: "flex justify-between items-center mb-1"
};
const el = {
  class: "text-gray-600"
};
const ll = {
  key: 0,
  class: "flex justify-between items-center text-emerald-600 bg-emerald-50/80 ml-2 px-1.5 py-0.5 rounded-md text-[10px]"
};
const al = {
  class: "flex items-center gap-1"
};
const tl = {
  class: "font-bold font-mono"
};
const sl = _0x476a99({
  __name: "price-detail",
  props: {
    priceInfo: {}
  },
  setup: _0x2f8a9a => (_0x393707, _0x8564fb) => {
    _0x42097c();
    return _0x33bcce(_0x5b4ad0, null, [_0x2f8a9a.priceInfo.count ? (_0x42097c(), _0x33bcce("div", Ze, [_0x4189a1("div", qe, [_0x8564fb[0] ||= _0x4189a1("span", {
      class: "text-gray-500 font-medium"
    }, "批量操作文档总数", -1), _0x4189a1("span", ze, _0xefb034(_0x2f8a9a.priceInfo.count) + " 篇", 1)]), _0x4189a1("div", Ge, [_0x8564fb[1] ||= _0x4189a1("span", {
      class: "text-gray-500 font-medium"
    }, "总计应消耗积分", -1), _0x4189a1("span", Qe, _0xefb034(_0x2f8a9a.priceInfo.count * 2) + " 积分", 1)])])) : _0xbdb8f4("", true), _0x2f8a9a.priceInfo ? (_0x42097c(true), _0x33bcce(_0x5b4ad0, {
      key: 1
    }, _0x2c48c0(_0x2f8a9a.priceInfo.items, (_0x1587ec, _0x2be28e) => {
      _0x42097c();
      return _0x33bcce("div", {
        key: _0x2be28e,
        class: "ml-4 mb-2.5 last:mb-0"
      }, [_0x4189a1("div", Ye, [_0x4189a1("span", el, _0xefb034(_0x1587ec.name), 1), _0x4189a1("span", {
        class: _0xe39d1d(["text-gray-400 font-mono", {
          "line-through decoration-gray-400": _0x1587ec.actualFee === 0
        }])
      }, _0xefb034(_0x1587ec.fee) + " 积分", 3)]), _0x1587ec.discountFee > 0 ? (_0x42097c(), _0x33bcce("div", ll, [_0x4189a1("span", al, [_0x8564fb[2] ||= _0x4189a1("span", {
        class: "icon-[lucide--corner-down-right] w-3 h-3 text-emerald-400"
      }, null, -1), _0x2659bc(" " + _0xefb034(_0x1587ec.discountName), 1)]), _0x4189a1("span", tl, "-" + _0xefb034(_0x1587ec.discountFee) + " 积分", 1)])) : _0xbdb8f4("", true)]);
    }), 128)) : _0xbdb8f4("", true)], 64);
  }
});
const nl = {
  class: "mt-auto pt-2"
};
const ol = {
  key: 0,
  class: "bg-red-50 border border-red-100 rounded-xl px-3 py-2 flex items-center gap-2 text-[10px] text-red-600"
};
const rl = {
  class: "flex items-center gap-1.5"
};
const il = {
  class: "font-bold text-amber-600 text-[12px] font-mono"
};
const cl = {
  class: "bill-details bg-slate-50 border-gray-100 px-3 text-[10px] rounded-b-xl"
};
const ul = _0x2f8085(_0x476a99({
  __name: "price",
  props: {
    priceInfo: {},
    billOpen: {
      type: Boolean
    }
  },
  setup(_0x2006be) {
    const _0x2cff77 = _0x51c3e0(_0x2006be.billOpen || false);
    return (_0x104b53, _0x582e6d) => {
      _0x42097c();
      return _0x33bcce("div", nl, [_0x2006be.priceInfo.error ? (_0x42097c(), _0x33bcce("div", ol, [_0x582e6d[1] ||= _0x4189a1("span", {
        class: "icon-[lucide--alert-circle] w-3.5 h-3.5"
      }, null, -1), _0x4189a1("span", null, "预计消耗积分：" + _0xefb034(_0x2006be.priceInfo.error), 1)])) : (_0x42097c(), _0x33bcce("div", {
        key: 1,
        class: _0xe39d1d(["bg-white rounded-xl border border-gray-200 flex flex-col bill-card bill-slide-in", {
          open: _0x2be684(_0x2cff77)
        }])
      }, [_0x4189a1("div", {
        class: "flex justify-between items-center p-2 cursor-pointer hover:bg-slate-50 transition-colors rounded-xl",
        onClick: _0x582e6d[0] ||= _0x3c3260 => _0x2cff77.value = !_0x2be684(_0x2cff77)
      }, [_0x582e6d[4] ||= _0x4189a1("span", {
        class: "font-bold text-gray-800 text-[10px] flex items-center gap-1.5"
      }, [_0x4189a1("span", {
        class: "icon-[lucide--coins] w-3.5 h-3.5 text-gray-400"
      }), _0x2659bc(" 预计消耗积分 ")], -1), _0x4189a1("div", rl, [_0x4189a1("span", il, [_0x2659bc(_0xefb034(_0x2006be.priceInfo.total || 0) + " ", 1), _0x582e6d[2] ||= _0x4189a1("span", {
        class: "text-[9px] font-normal text-gray-500"
      }, "积分", -1)]), _0x582e6d[3] ||= _0x4189a1("span", {
        class: "icon-[lucide--chevron-up] w-4 h-4 text-gray-300"
      }, null, -1)])]), _0x4189a1("div", cl, [_0x39f7f0(sl, {
        priceInfo: _0x2006be.priceInfo
      }, null, 8, ["priceInfo"])])], 2))]);
    };
  }
}), [["__scopeId", "data-v-0d2801a1"]]);
export { ul as P, Z as _, Le as a, Xe as b, Ae as c, sl as d, E as e, F as f, A as v };
