import { t as _0x5da8ab, f as _0x139d8d, k as _0x12b68b, L as _0x13ea34, x as _0x47a63e } from "./server-1qW-4ieX.js";
import { n, A as _0x4a4797, D as _0x5cacf5, E as _0x3cd89f, i as _0x1f3b06, f as _0x442649, O as _0x1109cf, S as _0x3c5f5a, y as _0x2269d5, a3 as _0x2f08a8, l as _0x2bfbb3, a1 as _0x4c80a1, V as _0x5bd812, m as _0x8c429e, F as _0x48244b, I as _0x248353, Z as _0x48c72b, h as _0x254fd8, a0 as _0x2aeb40, a as _0x2511a7, d as _0x3c6460, H as _0x60250b, j as _0x344b91, e as _0x5acada } from "./vendor-modules-Bfm1VIhr.js";
import { u as _0x37cceb, P as _0x1b2d67 } from "./pro-Dc6CYB7U.js";
import { u as _0x3352b1 } from "./use-site-CUCsV7uU.js";
import { _ as _0x599ffa } from "./main-Cldc3oo0.js";
const A = {
  class: "min-h-screen bg-base-100 font-sans"
};
const T = {
  class: "bg-base-100 border-b border-base-200 shadow-sm sticky top-0 z-20"
};
const $ = {
  class: "max-w-6xl mx-auto px-4 py-4 flex items-center justify-between"
};
const B = {
  class: "flex items-center gap-3"
};
const N = {
  class: "text-lg font-bold text-neutral"
};
const z = ["href"];
const H = {
  class: "max-w-6xl mx-auto px-4 py-6"
};
const P = {
  class: "flex gap-6"
};
const F = {
  class: "w-56 shrink-0 hidden sm:block"
};
const O = {
  class: "sticky top-24 bg-base-100 rounded-2xl border border-base-200 shadow-sm overflow-hidden"
};
const W = {
  class: "menu p-2"
};
const Y = {
  class: "flex-1 space-y-6",
  ref: "settingsContainer"
};
const Z = {
  id: "transfer-settings",
  class: "card bg-base-100 border border-base-200 shadow-sm scroll-mt-28"
};
const q = {
  class: "card-body"
};
const G = {
  class: "flex flex-col gap-4"
};
const J = {
  class: "fieldset border border-base-200 p-4"
};
const K = {
  class: "flex items-center justify-between py-2"
};
const M = {
  class: "flex items-center justify-between py-2"
};
const Q = {
  class: "flex items-center justify-between py-2"
};
const R = {
  class: "font-bold text-neutral"
};
const X = {
  class: "fieldset border border-base-200 p-4"
};
const ee = {
  class: "flex items-center justify-between py-2"
};
const se = {
  class: "join shrink-0"
};
const te = ["onClick"];
const le = {
  class: "flex items-center justify-between py-2"
};
const ae = {
  class: "fieldset border border-base-200 p-4"
};
const ne = {
  class: "flex items-center justify-between py-2"
};
const oe = {
  class: "fieldset border border-base-200 p-4"
};
const ie = {
  class: "flex items-center justify-between py-2"
};
const ce = {
  id: "transfer-location",
  class: "card bg-base-100 border border-base-200 shadow-sm scroll-mt-28"
};
const re = {
  class: "card-body"
};
const de = {
  class: "space-y-2 divide-y divide-base-200"
};
const ue = {
  class: "flex items-center gap-3"
};
const xe = {
  class: "flex items-center gap-2"
};
const be = {
  class: "text-sm font-bold text-neutral"
};
const pe = ["href"];
const fe = {
  key: 0,
  class: "badge badge-success badge-sm"
};
const ve = {
  class: "text-xs text-base-content/60 mt-0.5"
};
const me = {
  class: "flex items-center gap-1"
};
const ge = ["onClick"];
const he = ["onClick"];
const ye = {
  class: "mt-4"
};
const ke = {
  key: 1,
  class: "bg-base-200/30 rounded-xl p-4 space-y-4"
};
const we = {
  class: "flex justify-between items-center"
};
const Ce = {
  class: "flex p-1 bg-base-300 rounded-lg",
  style: "display: none !important;"
};
const je = ["onClick"];
const _e = {
  class: "space-y-2"
};
const Ie = {
  class: "flex gap-2"
};
const De = ["placeholder"];
const Ue = ["disabled"];
const Ve = {
  key: 0
};
const Ee = {
  key: 1
};
const Le = {
  key: 0,
  class: "text-xs text-error flex items-center gap-1"
};
const Se = {
  key: 0,
  class: "toast toast-top toast-center z-50"
};
const Ae = {
  class: "alert alert-success flex items-center gap-2"
};
const Te = _0x599ffa(n({
  __name: "App",
  setup(_0x230f09) {
    const _0x4fef24 = _0x3352b1();
    const _0x371123 = _0x37cceb();
    const _0x5c3535 = _0x3c6460(() => _0x371123.setting);
    const _0xa54dad = _0x3c6460(() => _0x371123.userSetting);
    const _0x5f2d95 = [{
      label: "网络图片",
      value: "net"
    }, {
      label: "本地图片",
      value: "external"
    }, {
      label: "内嵌图片",
      value: "embed"
    }];
    const _0x1c19eb = [{
      label: "文件夹",
      val: "folder",
      url: "",
      placeholder: "https://xxx.feishu.cn/drive/folder/xxxx"
    }];
    const _0x33707f = _0x60250b(false);
    const _0x11bb6a = _0x60250b();
    const _0x1fe504 = _0x60250b({
      ..._0x1c19eb[0]
    });
    const _0x45e2de = _0x60250b(false);
    const _0x34a337 = async () => {
      if (!_0x45e2de.value) {
        _0x45e2de.value = true;
        try {
          if (!_0x1fe504.value.url) {
            _0x11bb6a.value = "请输入正确的[" + _0x1fe504.value.label + "]识别链接";
            return;
          }
          const _0x72ed36 = _0x139d8d.matchSite(_0x1fe504.value.url, "fs");
          if (!_0x72ed36.success) {
            _0x11bb6a.value = "请输入正确的[" + _0x1fe504.value.label + "]识别链接";
            return;
          }
          const _0x1af450 = await _0x12b68b.currentUser();
          if (!_0x1af450) {
            _0x11bb6a.value = "请先登录飞书账号再配置";
            return;
          }
          let _0x3bec9a;
          if (_0x1fe504.value.val === "folder") {
            const _0x135c6a = await _0x12b68b.getNodeInfo(_0x72ed36.data.id, 0);
            _0x3bec9a = {
              token: _0x135c6a.token,
              name: _0x135c6a.name,
              type: _0x1fe504.value.val,
              owner_id: _0x135c6a.ownerId,
              url: _0x1fe504.value.url,
              isDefault: false
            };
          }
          const _0x140a9c = await _0x12b68b.getSpaceByWikiUrl(_0x1fe504.value.url);
          if (_0x1fe504.value.val === "wiki_root") {
            _0x3bec9a = {
              token: _0x140a9c.rootToken,
              name: _0x140a9c.name,
              type: _0x1fe504.value.val,
              owner_id: _0x140a9c.createUid,
              spaceId: _0x140a9c.id,
              url: _0x1fe504.value.url,
              isDefault: false
            };
          } else if (_0x1fe504.value.val === "wiki_node") {
            _0x3bec9a = {
              token: _0x140a9c.wiki.wikiToken,
              name: _0x140a9c.wiki.title,
              type: _0x1fe504.value.val,
              owner_id: _0x140a9c.createUid,
              spaceId: _0x140a9c.id,
              url: _0x1fe504.value.url,
              isDefault: false
            };
          }
          if (_0x3bec9a.owner_id !== _0x1af450.id) {
            _0x11bb6a.value = "您输入的链接不属于您当前飞书账号，无法配置";
            return;
          }
          if (_0x5c3535.value.fsLocations.some(_0x53017e => _0x53017e.token === _0x3bec9a.token)) {
            _0x11bb6a.value = "您输入的链接已配置，无需重复添加";
            return;
          }
          _0x5c3535.value.fsLocations.push(_0x3bec9a);
          _0x33707f.value = false;
          _0x1fe504.value.url = "";
          _0x11bb6a.value = "";
        } catch (_0x46db15) {
          _0x11bb6a.value = "请确保您已登录飞书账号，且输入正确的[" + _0x1fe504.value.label + "]识别链接";
        } finally {
          _0x45e2de.value = false;
        }
      }
    };
    const _0xbd4844 = _0x60250b(false);
    const _0x1b1480 = _0x60250b("");
    let _0x5983a9 = null;
    const _0xd4554b = (_0x9f6646, _0xa01e56) => {
      _0x1b1480.value = _0x9f6646 + "已修改为" + _0xa01e56;
      _0xbd4844.value = true;
      if (_0x5983a9) {
        clearTimeout(_0x5983a9);
      }
      _0x5983a9 = setTimeout(() => {
        _0xbd4844.value = false;
        _0x5983a9 = null;
      }, 2000);
    };
    const _0x58e800 = _0x60250b("transfer-settings");
    const _0x18e43b = _0x45c8dd => {
      const _0x4c0f5c = document.getElementById(_0x45c8dd);
      if (_0x4c0f5c) {
        _0x4c0f5c.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
        _0x58e800.value = _0x45c8dd;
      }
    };
    const _0x14f6ad = () => {
      const _0x3f32a1 = ["transfer-settings", "transfer-location"];
      const _0x16fcc4 = window.scrollY + 150;
      for (const _0x59ea0e of _0x3f32a1) {
        const _0x126531 = document.getElementById(_0x59ea0e);
        if (_0x126531) {
          const {
            offsetTop: _0x2a74cb,
            offsetHeight: _0x3179d5
          } = _0x126531;
          if (_0x16fcc4 >= _0x2a74cb && _0x16fcc4 < _0x2a74cb + _0x3179d5) {
            _0x58e800.value = _0x59ea0e;
            break;
          }
        }
      }
    };
    _0x4a4797(() => {
      window.addEventListener("scroll", _0x14f6ad);
    });
    _0x5cacf5(() => {
      window.removeEventListener("scroll", _0x14f6ad);
    });
    return (_0x43db79, _0x2e9548) => {
      _0x3cd89f();
      return _0x1f3b06("div", A, [_0x442649("div", T, [_0x442649("div", $, [_0x442649("div", B, [_0x2e9548[18] ||= _0x442649("div", {
        class: "w-10 h-10 rounded-xl bg-linear-to-br from-primary to-secondary flex items-center justify-center"
      }, [_0x442649("i", {
        class: "icon-[lucide--settings] text-white w-5 h-5"
      })], -1), _0x442649("div", null, [_0x442649("h1", N, _0x1109cf(_0x3c5f5a(_0x4fef24).site.name) + "-偏好设置", 1), _0x2e9548[17] ||= _0x442649("p", {
        class: "text-xs text-base-content/70"
      }, "管理您的偏好设置", -1)])]), _0x442649("a", {
        href: ("helps" in _0x43db79 ? _0x43db79.helps : _0x3c5f5a(_0x5da8ab)).setting,
        target: "_blank",
        class: "text-error hover:underline"
      }, "查看使用教程", 8, z)])]), _0x442649("div", H, [_0x442649("div", P, [_0x442649("aside", F, [_0x442649("nav", O, [_0x2e9548[21] ||= _0x442649("div", {
        class: "px-4 py-3 border-b border-base-200"
      }, [_0x442649("h3", {
        class: "text-sm font-semibold text-neutral"
      }, "导航")], -1), _0x442649("ul", W, [_0x442649("li", null, [_0x442649("a", {
        onClick: _0x2e9548[0] ||= _0x2f08a8(_0x41a84b => _0x18e43b("transfer-settings"), ["prevent"]),
        class: _0x2269d5([{
          active: _0x3c5f5a(_0x58e800) === "transfer-settings"
        }, "gap-3"])
      }, [...(_0x2e9548[19] ||= [_0x442649("i", {
        class: "icon-[lucide--folder-cog] w-4 h-4"
      }, null, -1), _0x2bfbb3(" 转存默认值设置 ", -1)])], 2)]), _0x442649("li", null, [_0x442649("a", {
        onClick: _0x2e9548[1] ||= _0x2f08a8(_0x55882a => _0x18e43b("transfer-location"), ["prevent"]),
        class: _0x2269d5([{
          active: _0x3c5f5a(_0x58e800) === "transfer-location"
        }, "gap-3"])
      }, [...(_0x2e9548[20] ||= [_0x442649("i", {
        class: "icon-[lucide--folder-input] w-4 h-4"
      }, null, -1), _0x2bfbb3(" 转存预设位置管理 ", -1)])], 2)])])])]), _0x442649("div", Y, [_0x442649("section", Z, [_0x442649("div", q, [_0x2e9548[34] ||= _0x442649("div", {
        class: "card-title flex flex-col items-start gap-2 mb-4"
      }, [_0x442649("div", {
        class: "flex items-center gap-2"
      }, [_0x442649("i", {
        class: "icon-[lucide--folder-cog] w-4 h-4 text-primary"
      }), _0x2bfbb3(" 转存默认值设置 ")]), _0x442649("p", {
        class: "text-xs text-base-content/70 mt-1"
      }, "设置后，在转存时，其默认值会使用在这里的设置。")], -1), _0x442649("div", G, [_0x442649("fieldset", J, [_0x2e9548[26] ||= _0x442649("legend", {
        class: "fieldset-legend"
      }, "图文文档相关", -1), _0x442649("div", K, [_0x2e9548[22] ||= _0x442649("div", null, [_0x442649("h3", {
        class: "font-bold text-neutral"
      }, "转存不包含图片"), _0x442649("p", {
        class: "text-xs text-base-content/70 mt-1"
      }, "开启后，转存过程不会下载图片，仅保留图片链接。转存速度更快，文档大小更小（避免拆分成多个文档）。")], -1), _0x4c80a1(_0x442649("input", {
        type: "checkbox",
        class: "toggle toggle-success",
        "onUpdate:modelValue": _0x2e9548[2] ||= _0x1efe64 => _0x3c5f5a(_0x5c3535).noImage = _0x1efe64,
        onChange: _0x2e9548[3] ||= _0x1c6c80 => _0xd4554b("转存不包含图片", _0x3c5f5a(_0x5c3535).noImage ? "开启" : "关闭")
      }, null, 544), [[_0x5bd812, _0x3c5f5a(_0x5c3535).noImage]])]), _0x442649("div", M, [_0x2e9548[23] ||= _0x442649("div", null, [_0x442649("h3", {
        class: "font-bold text-neutral"
      }, "图片压缩"), _0x442649("p", {
        class: "text-xs text-base-content/70 mt-1"
      }, "开启后，转存文档时会压缩图片，文档大小更小，对质量影响非常小，对于一堂文档强烈建议选中。")], -1), _0x4c80a1(_0x442649("input", {
        type: "checkbox",
        class: "toggle toggle-success",
        "onUpdate:modelValue": _0x2e9548[4] ||= _0x49c81a => _0x3c5f5a(_0x5c3535).compress = _0x49c81a,
        onChange: _0x2e9548[5] ||= _0x4543d7 => _0xd4554b("图片压缩", _0x3c5f5a(_0x5c3535).compress ? "开启" : "关闭")
      }, null, 544), [[_0x5bd812, _0x3c5f5a(_0x5c3535).compress]])])]), _0x442649("fieldset", X, [_0x2e9548[29] ||= _0x442649("legend", {
        class: "fieldset-legend"
      }, "表格文档相关", -1), _0x442649("div", ee, [_0x2e9548[27] ||= _0x442649("div", {
        class: "flex-1 min-w-0 pr-4"
      }, [_0x442649("h3", {
        class: "font-bold text-neutral"
      }, "Excel 图片处理"), _0x442649("p", {
        class: "text-xs text-base-content/70 mt-1"
      }, "设置 Excel 中图片的处理方式：网络图片（保持链接不下载，速度极快）、本地图片（下载到本地，强烈推荐，速度更快，表格文档更小不拆分）、内嵌图片（嵌入文档，还原图片在表格中，非常慢，文档非常大）。")], -1), _0x442649("div", se, [(_0x3cd89f(), _0x1f3b06(_0x48244b, null, _0x248353(_0x5f2d95, _0x5c6004 => _0x442649("button", {
        key: _0x5c6004.value,
        class: _0x2269d5(["btn btn-sm join-item", {
          "btn-primary": _0x3c5f5a(_0x5c3535).excelImg === _0x5c6004.value
        }]),
        onClick: _0x240d42 => {
          _0x3c5f5a(_0x5c3535).excelImg = _0x5c6004.value;
          _0xd4554b("Excel图片处理", _0x5c6004.label);
        }
      }, _0x1109cf(_0x5c6004.label), 11, te)), 64))])]), _0x442649("div", le, [_0x2e9548[28] ||= _0x442649("div", null, [_0x442649("h3", {
        class: "font-bold text-neutral"
      }, "表格仅转存当前sheet"), _0x442649("p", {
        class: "text-xs text-base-content/70 mt-1"
      }, "默认包含所有sheet的内容，开启后，转存过程仅包含当前sheet的数据。")], -1), _0x4c80a1(_0x442649("input", {
        type: "checkbox",
        class: "toggle toggle-success",
        "onUpdate:modelValue": _0x2e9548[8] ||= _0x162cc1 => _0x3c5f5a(_0x5c3535).currentSheet = _0x162cc1,
        onChange: _0x2e9548[9] ||= _0x5a7b1e => _0xd4554b("转存仅当前sheet", _0x3c5f5a(_0x5c3535).currentSheet ? "开启" : "关闭")
      }, null, 544), [[_0x5bd812, _0x3c5f5a(_0x5c3535).currentSheet]])])]), _0x442649("fieldset", ae, [_0x2e9548[31] ||= _0x442649("legend", {
        class: "fieldset-legend"
      }, "文件文档相关", -1), _0x442649("div", ne, [_0x2e9548[30] ||= _0x442649("div", null, [_0x442649("h3", {
        class: "font-bold text-neutral"
      }, "是否自动下载"), _0x442649("p", {
        class: "text-xs text-base-content/70 mt-1"
      }, "开启后，自动下载文件型文档。不开启则在附件列表后，后续自行下载")], -1), _0x4c80a1(_0x442649("input", {
        type: "checkbox",
        class: "toggle toggle-success",
        "onUpdate:modelValue": _0x2e9548[10] ||= _0x228618 => _0x3c5f5a(_0x5c3535).autoDownload = _0x228618,
        onChange: _0x2e9548[11] ||= _0x1653d3 => _0xd4554b("文件型文档是否自动下载", _0x3c5f5a(_0x5c3535).autoDownload ? "开启" : "关闭")
      }, null, 544), [[_0x5bd812, _0x3c5f5a(_0x5c3535).autoDownload]])])])])])]), _0x442649("section", ce, [_0x442649("div", re, [_0x2e9548[41] ||= _0x442649("div", {
        class: "card-title flex items-center gap-2 mb-4"
      }, [_0x442649("i", {
        class: "icon-[lucide--folder-input] text-primary"
      }), _0x2bfbb3(" 转存预设位置管理 ")], -1), _0x2e9548[42] ||= _0x442649("p", {
        class: "text-xs text-base-content/70 mb-4"
      }, "只包含你当前登录的飞书账号的转存位置，如你换飞书账号登录，当前设置会消失", -1), _0x442649("div", de, [(_0x3cd89f(true), _0x1f3b06(_0x48244b, null, _0x248353(_0x3c5f5a(_0xa54dad).fsLocations, _0x52b1d5 => {
        _0x3cd89f();
        return _0x1f3b06("div", {
          key: _0x52b1d5.token,
          class: "flex items-center justify-between p-3 group transition-colors"
        }, [_0x442649("div", ue, [_0x442649("div", {
          class: _0x2269d5(["w-10 h-10 rounded-lg flex items-center justify-center transition-colors", _0x52b1d5.isDefault ? "bg-success/20 text-success" : "bg-base-300 text-base-content/50"])
        }, [_0x442649("i", {
          class: _0x2269d5([_0x3c5f5a(_0x13ea34)[_0x52b1d5.type].icon, "w-5 h-5"])
        }, null, 2)], 2), _0x442649("div", null, [_0x442649("div", xe, [_0x442649("span", be, _0x1109cf(_0x52b1d5.name), 1), _0x442649("a", {
          href: _0x52b1d5.url,
          target: "_blank",
          class: "text-base-content/30 hover:text-primary transition-colors",
          title: "打开转存位置"
        }, [...(_0x2e9548[35] ||= [_0x442649("i", {
          class: "icon-[lucide--external-link] w-3 h-3"
        }, null, -1)])], 8, pe), _0x52b1d5.isDefault ? (_0x3cd89f(), _0x1f3b06("span", fe, "默认")) : _0x254fd8("", true)]), _0x442649("p", ve, _0x1109cf(_0x3c5f5a(_0x13ea34)[_0x52b1d5.type].name), 1)])]), _0x442649("div", me, [_0x52b1d5.isDefault ? _0x254fd8("", true) : (_0x3cd89f(), _0x1f3b06("button", {
          key: 0,
          onClick: _0x31a3b5 => (_0x4e2550 => {
            _0x5c3535.value.fsLocations.forEach(_0x30b83d => _0x30b83d.isDefault = false);
            _0x4e2550.isDefault = true;
          })(_0x52b1d5),
          class: "btn btn-link btn-xs opacity-0 group-hover:opacity-100"
        }, " 设为默认 ", 8, ge)), _0x52b1d5.type !== "system" ? (_0x3cd89f(), _0x1f3b06("button", {
          key: 1,
          onClick: _0x2f08a8(_0x229f24 => (_0x49725b => {
            _0x5c3535.value.fsLocations = _0x5c3535.value.fsLocations.filter(_0x4921e3 => _0x4921e3 !== _0x49725b);
          })(_0x52b1d5), ["stop"]),
          class: "btn btn-link btn-xs text-error opacity-0 group-hover:opacity-100"
        }, [...(_0x2e9548[36] ||= [_0x442649("i", {
          class: "icon-[lucide--trash-2] w-4 h-4"
        }, null, -1)])], 8, he)) : _0x254fd8("", true)])]);
      }), 128))]), _0x442649("div", ye, [_0x3c5f5a(_0x33707f) ? (_0x3cd89f(), _0x1f3b06("div", ke, [_0x442649("div", we, [_0x2e9548[39] ||= _0x442649("div", null, [_0x442649("span", {
        class: "text-sm font-bold text-neutral"
      }, "配置新节点"), _0x442649("p", {
        class: "text-xs text-base-content/60 mt-0.5"
      }, "请输入你当前登录的飞书账号创建的文件夹或文档链接")], -1), _0x442649("button", {
        onClick: _0x2e9548[15] ||= _0x5bae0d => _0x33707f.value = false,
        class: "btn btn-ghost btn-sm btn-circle"
      }, [...(_0x2e9548[38] ||= [_0x442649("i", {
        class: "icon-[lucide--x] w-4 h-4"
      }, null, -1)])])]), _0x442649("div", Ce, [(_0x3cd89f(), _0x1f3b06(_0x48244b, null, _0x248353(_0x1c19eb, _0x4c812f => _0x442649("button", {
        key: _0x4c812f.val,
        onClick: _0x3c3579 => _0x1fe504.value = _0x4c812f,
        class: _0x2269d5(["flex-1 py-2 text-xs font-bold rounded-lg transition-all", _0x3c5f5a(_0x1fe504).val === _0x4c812f.val ? "bg-base-100 text-primary shadow-sm" : "text-base-content/60"])
      }, _0x1109cf(_0x4c812f.label), 11, je)), 64))]), _0x442649("div", _e, [_0x442649("div", Ie, [_0x4c80a1(_0x442649("input", {
        "onUpdate:modelValue": _0x2e9548[16] ||= _0x303034 => _0x3c5f5a(_0x1fe504).url = _0x303034,
        type: "text",
        class: _0x2269d5(["input input-bordered flex-1", {
          "input-error": _0x3c5f5a(_0x11bb6a),
          "input-primary": !_0x3c5f5a(_0x11bb6a)
        }]),
        placeholder: _0x3c5f5a(_0x1fe504).placeholder
      }, null, 10, De), [[_0x48c72b, _0x3c5f5a(_0x1fe504).url]]), _0x442649("button", {
        onClick: _0x34a337,
        disabled: _0x3c5f5a(_0x45e2de),
        class: "btn btn-primary"
      }, [_0x3c5f5a(_0x45e2de) ? (_0x3cd89f(), _0x1f3b06("span", Ve, "识别中...")) : (_0x3cd89f(), _0x1f3b06("span", Ee, "识别"))], 8, Ue)]), _0x3c5f5a(_0x11bb6a) ? (_0x3cd89f(), _0x1f3b06("p", Le, [_0x2e9548[40] ||= _0x442649("i", {
        class: "icon-[lucide--alert-circle] w-3 h-3"
      }, null, -1), _0x2bfbb3(" " + _0x1109cf(_0x3c5f5a(_0x11bb6a)), 1)])) : _0x254fd8("", true)])])) : (_0x3cd89f(), _0x1f3b06("button", {
        key: 0,
        onClick: _0x2e9548[14] ||= _0xd09809 => _0x33707f.value = true,
        class: "btn btn-outline btn-success btn-block gap-2"
      }, [...(_0x2e9548[37] ||= [_0x442649("i", {
        class: "icon-[lucide--plus] w-4 h-4"
      }, null, -1), _0x2bfbb3(" 新增转存位置 ", -1)])]))])])])], 512)])]), _0x8c429e(_0x2511a7, {
        name: "slide-down"
      }, {
        default: _0x2aeb40(() => [_0x3c5f5a(_0xbd4844) ? (_0x3cd89f(), _0x1f3b06("div", Se, [_0x442649("div", Ae, [_0x2e9548[43] ||= _0x442649("i", {
          class: "icon-[lucide--check-circle] w-5 h-5"
        }, null, -1), _0x2bfbb3(" " + _0x1109cf(_0x3c5f5a(_0x1b1480)), 1)])])) : _0x254fd8("", true)]),
        _: 1
      })]);
    };
  }
}), [["__scopeId", "data-v-9a11c3c9"]]);
_0x47a63e.addBgService();
const $e = _0x344b91();
_0x5acada(Te).use($e).mount("#app");