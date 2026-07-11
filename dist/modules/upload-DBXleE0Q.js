import { k as _0x1376f1, A as _0x1a5a16 } from "./server-1qW-4ieX.js";
import { n as _0x1e179b, E as _0x290693, i as _0x15e79a, m as _0x3be0a4, f as _0x2ccfd5, k as _0x100194, a3 as _0x56ff66, y as _0xa2025d, S as _0x3e5319, l as _0x21b180, O as _0x170034, h as _0x36fd7e, F as _0x35d1a2, I as _0x1305ad, z as _0x91def7, H as _0x316d3b, d as _0x5b2ab8, e as _0x236b35 } from "./vendor-modules-Bfm1VIhr.js";
import { _ as _0x117a6c, b as _0x325aee } from "./header.vue_vue_type_script_setup_true_lang-BFdbaZ_s.js";
import { L as _0x2db2d4, o as _0x30d80b } from "./opfs-meta-helper-B6XikwQh.js";
import { a as _0x248bd8 } from "./task-Bqnnoby-.js";
import { _ as _0x33dd13 } from "./main-Cldc3oo0.js";
import "./logo-CHS6UP4E.js";
const B = {
  class: "min-h-screen flex flex-col bg-[#f8fafc] text-[#334155] font-sans"
};
const _ = {
  class: "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6"
};
const z = {
  class: "flex items-end justify-between mb-3"
};
const A = {
  class: "text-base font-bold text-gray-800 flex items-center gap-2"
};
const H = {
  class: "bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs font-mono"
};
const D = {
  class: "flex items-center gap-2"
};
const I = ["disabled"];
const L = ["disabled"];
const F = ["disabled"];
const E = {
  class: "bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-[300px]"
};
const S = {
  class: "overflow-x-auto flex-1"
};
const T = {
  class: "w-full text-left text-sm table-fixed min-w-[700px]"
};
const V = {
  class: "divide-y divide-gray-100 text-gray-700"
};
const O = {
  key: 0
};
const U = {
  class: "px-6 py-4 text-center text-gray-400 font-mono text-xs"
};
const P = {
  class: "px-6 py-4"
};
const W = {
  class: "flex items-center gap-3 w-full"
};
const G = {
  class: "flex flex-col min-w-0 flex-1"
};
const J = ["title"];
const K = {
  class: "text-xs text-gray-400"
};
const N = {
  class: "px-6 py-4"
};
const q = {
  key: 0,
  class: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 shrink-0"
};
const Q = {
  key: 1,
  class: "w-full xl:w-5/6"
};
const R = {
  class: "flex justify-between items-end mb-1.5"
};
const X = {
  class: "text-xs font-mono text-blue-600 shrink-0 ml-2"
};
const Y = {
  class: "w-full bg-blue-100 rounded-full h-1.5 overflow-hidden"
};
const Z = {
  key: 2,
  class: "flex items-center gap-3 w-full min-w-0"
};
const $ = ["href"];
const ee = {
  key: 3,
  class: "flex items-center gap-2 w-full min-w-0"
};
const te = ["title"];
const se = {
  class: "px-6 py-4 text-right"
};
const ae = {
  class: "flex items-center justify-end gap-1"
};
const re = ["onClick"];
const le = ["data-tip"];
const oe = ["onClick", "disabled"];
_0x236b35(_0x33dd13(_0x1e179b({
  __name: "App",
  setup(_0x55202c) {
    const _0x505ddd = _0x316d3b([]);
    const _0x1d4f8a = _0x316d3b(false);
    const _0x4d5fa4 = _0x316d3b(false);
    const _0x5d20d2 = _0x5b2ab8(() => !_0x4d5fa4.value && _0x505ddd.value.some(_0x5b3078 => _0x5b3078.status === "waiting" || _0x5b3078.status === "error"));
    const _0x8fb41b = _0xfed6e8 => {
      _0x16e9c4(_0xfed6e8.target.files);
      _0xfed6e8.target.value = "";
    };
    const _0x282c68 = _0x370a86 => {
      _0x1d4f8a.value = false;
      _0x16e9c4(_0x370a86.dataTransfer.files);
    };
    const _0x16e9c4 = _0x217e40 => {
      if (!_0x217e40 || _0x217e40.length === 0) {
        return;
      }
      const _0x84b8af = Array.from(_0x217e40).filter(_0x4591f0 => _0x4591f0.name.endsWith(".html")).map(_0x12c095 => ({
        id: Math.random().toString(36).substr(2, 9) + Date.now(),
        file: _0x12c095,
        name: _0x12c095.name,
        size: _0x12c095.size,
        status: "waiting",
        progress: 0
      }));
      _0x505ddd.value.push(..._0x84b8af);
      if (_0x4d5fa4.value) {
        _0x53aaf2();
      }
    };
    const _0x4ee34c = () => {
      if (_0x505ddd.value.length !== 0) {
        _0x4d5fa4.value = true;
        _0x505ddd.value.forEach(_0x33caf7 => {
          if (_0x33caf7.status === "error") {
            _0x33caf7.status = "waiting";
            _0x33caf7.progress = 0;
          }
        });
        _0x53aaf2();
      }
    };
    const _0x2d9795 = () => {
      _0x4d5fa4.value = false;
    };
    const _0x53aaf2 = () => {
      if (!_0x4d5fa4.value) {
        return;
      }
      const _0x14ab18 = 5 - _0x505ddd.value.filter(_0x1cc0e6 => _0x1cc0e6.status === "uploading").length;
      if (_0x14ab18 <= 0) {
        return;
      }
      _0x505ddd.value.filter(_0x409f05 => _0x409f05.status === "waiting").slice(0, _0x14ab18).forEach(_0x160865 => {
        _0x5ec204(_0x160865);
      });
      _0x79d1b9();
    };
    async function _0x5e5126(_0x56c01c) {
      const _0x43720c = await _0x30d80b.readDocChunkMeta(_0x56c01c);
      if (_0x43720c) {
        return _0x43720c;
      }
      return function (_0x370e70) {
        const _0xc7562f = new _0x1a5a16("格式有误：仅支持高于2026/3/5版本转存的HTML文件");
        const _0x2aded1 = new DOMParser().parseFromString(_0x370e70, "text/html");
        const _0x5b1079 = _0x2aded1.body.getAttribute("data-meta");
        if (!_0x5b1079) {
          throw _0xc7562f;
        }
        let _0x487319;
        try {
          _0x487319 = JSON.parse(_0x5b1079);
        } catch (_0x450498) {
          throw _0xc7562f;
        }
        if (!_0x2aded1.getElementById("content")) {
          throw _0xc7562f;
        }
        return {
          ..._0x487319
        };
      }(await _0x56c01c.text());
    }
    const _0x5ec204 = async _0xffbde0 => {
      _0xffbde0.status = "uploading";
      try {
        const _0x418dc5 = await _0x5e5126(_0xffbde0.file);
        const _0x4905da = await _0x1376f1.currentUser();
        if (!_0x4905da) {
          throw new _0x1a5a16("用户未登录飞书");
        }
        _0x418dc5.opfsPath = _0xffbde0.file;
        const _0x326360 = new _0x248bd8({});
        _0x326360.onUpdated(async (_0xbdb6f1, _0x453bc8) => {
          const _0xd3324 = _0x453bc8.segments[0];
          if (_0xd3324) {
            _0xffbde0.progress = _0xd3324.progress;
          }
        }, 0);
        const _0xb4d4ae = new _0x2db2d4(_0x326360);
        await _0xb4d4ae.processChunk(_0x418dc5);
        const _0x35e113 = _0x326360.state.segments[0];
        if (_0x35e113 && _0x35e113.result) {
          if (_0x35e113.isFailed) {
            _0xffbde0.status = "error";
            _0xffbde0.error = _0x35e113.message;
            _0xffbde0.progress = 0;
          } else if (_0x35e113.result) {
            _0xffbde0.status = "success";
            _0xffbde0.result = _0x35e113.result;
            _0xffbde0.progress = 100;
            await _0x25c860(_0x418dc5.docId, _0x35e113, _0x4905da.id);
          }
        }
        _0x326360.stopWatch();
      } catch (_0x4262cd) {
        _0xffbde0.status = "error";
        _0xffbde0.error = _0x4262cd.message;
        _0xffbde0.progress = 0;
      } finally {
        _0x53aaf2();
        _0x79d1b9();
      }
    };
    const _0x25c860 = async (_0x264346, _0x1fc52e, _0x1d68aa) => {
      try {
        if (!_0x1fc52e || !_0x1fc52e.exts) {
          return;
        }
        const _0xd397b8 = await _0x325aee.getDocById(_0x264346);
        if (!_0xd397b8) {
          return;
        }
        const _0x2705a2 = _0xd397b8.uploads || [];
        const _0x4bb761 = _0x2705a2.findIndex(_0x381deb => _0x381deb.index === _0x1fc52e.index);
        const _0x1a4876 = {
          index: _0x1fc52e.index,
          ..._0x1fc52e.exts
        };
        if (_0x4bb761 > -1) {
          _0x2705a2[_0x4bb761] = _0x1a4876;
        } else {
          _0x2705a2.push(_0x1a4876);
        }
        await _0x325aee.updateDoc(_0x264346, {
          status: "completed",
          uploads: _0x2705a2,
          fsUserId: _0x1d68aa
        });
      } catch (_0x24610c) {}
    };
    const _0x79d1b9 = () => {
      if (_0x505ddd.value.every(_0x323b72 => _0x323b72.status === "success" || _0x323b72.status === "error") && _0x4d5fa4.value) {
        _0x4d5fa4.value = false;
      }
    };
    const _0x21e44c = () => {
      _0x505ddd.value = _0x505ddd.value.filter(_0x57a071 => _0x57a071.status === "uploading");
    };
    const _0x593c30 = _0xbe6129 => {
      if (_0xbe6129 === 0) {
        return "0 B";
      }
      const _0x361395 = Math.floor(Math.log(_0xbe6129) / Math.log(1024));
      return parseFloat((_0xbe6129 / Math.pow(1024, _0x361395)).toFixed(1)) + " " + ["B", "KB", "MB", "GB"][_0x361395];
    };
    return (_0x551166, _0x56fcd1) => {
      _0x290693();
      return _0x15e79a("div", B, [_0x3be0a4(_0x117a6c, {
        desc: "跨账号HTML文档上传中心"
      }), _0x2ccfd5("main", _, [_0x56fcd1[14] ||= _0x100194("<div class=\"bg-blue-50 border border-blue-100 rounded-lg p-3 mb-4 flex items-start gap-2.5 text-sm text-blue-800\" data-v-b387e246><svg class=\"w-5 h-5 text-blue-500 shrink-0 mt-0.5\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\" data-v-b387e246><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z\" data-v-b387e246></path></svg><div data-v-b387e246><p class=\"font-bold\" data-v-b387e246>功能说明</p><p class=\"text-xs text-blue-700/80 mt-1 leading-relaxed\" data-v-b387e246> 此功能主要用于跨账号转存，将转存的HTML文档上传至当前登录的飞书账号。最大并发上传数：<span class=\"font-bold\" data-v-b387e246>5</span>。上传过程中可随时追加新文件至队列。 </p></div></div>", 1), _0x2ccfd5("div", {
        class: _0xa2025d(["relative group border-2 border-dashed rounded-xl py-6 px-4 flex flex-col items-center justify-center transition-colors cursor-pointer mb-6 shadow-sm", _0x3e5319(_0x1d4f8a) ? "bg-emerald-50 border-emerald-500" : "bg-emerald-50/40 border-emerald-300 hover:bg-emerald-50/80"]),
        onDragover: _0x56fcd1[0] ||= _0x56ff66(_0x54e203 => _0x1d4f8a.value = true, ["prevent"]),
        onDragleave: _0x56fcd1[1] ||= _0x56ff66(_0x973b82 => _0x1d4f8a.value = false, ["prevent"]),
        onDrop: _0x56ff66(_0x282c68, ["prevent"])
      }, [_0x2ccfd5("input", {
        type: "file",
        multiple: "",
        accept: ".html",
        class: "absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10",
        title: "点击或拖拽文件到此处",
        onChange: _0x8fb41b
      }, null, 32), _0x56fcd1[2] ||= _0x100194("<div class=\"flex items-center gap-4\" data-v-b387e246><div class=\"w-12 h-12 bg-white rounded-full shadow-sm border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0\" data-v-b387e246><svg class=\"w-6 h-6 text-emerald-500\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" data-v-b387e246><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z\" data-v-b387e246></path></svg></div><div data-v-b387e246><h3 class=\"text-base font-bold text-gray-800\" data-v-b387e246>点击选择文件，或将文件拖拽到此处</h3><p class=\"text-xs text-gray-500 mt-1\" data-v-b387e246>仅支持 <span class=\"font-mono text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded\" data-v-b387e246>.html</span> 格式文件 </p></div></div>", 1)], 34), _0x2ccfd5("div", z, [_0x2ccfd5("h2", A, [_0x56fcd1[3] ||= _0x21b180(" 上传队列 ", -1), _0x2ccfd5("span", H, "共 " + _0x170034(_0x3e5319(_0x505ddd).length) + " 项", 1)]), _0x2ccfd5("div", D, [_0x2ccfd5("button", {
        onClick: _0x21e44c,
        disabled: _0x3e5319(_0x505ddd).length === 0,
        class: "btn btn-sm bg-white border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:bg-gray-100 transition-colors shadow-sm font-normal"
      }, " 清空列表 ", 8, I), _0x2ccfd5("button", {
        onClick: _0x2d9795,
        disabled: !_0x3e5319(_0x4d5fa4),
        class: _0xa2025d(["btn btn-sm shadow-sm transition-colors", _0x3e5319(_0x4d5fa4) ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100" : "bg-gray-100 text-gray-400 border-gray-200"])
      }, [...(_0x56fcd1[4] ||= [_0x2ccfd5("svg", {
        class: "w-4 h-4",
        fill: "currentColor",
        viewBox: "0 0 20 20"
      }, [_0x2ccfd5("path", {
        "fill-rule": "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z",
        "clip-rule": "evenodd"
      })], -1), _0x21b180(" 停止上传 ", -1)])], 10, L), _0x2ccfd5("button", {
        onClick: _0x4ee34c,
        disabled: !_0x3e5319(_0x5d20d2),
        class: _0xa2025d(["btn btn-sm shadow-md transition-colors border-none", _0x3e5319(_0x5d20d2) ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-emerald-600/50 text-white cursor-not-allowed"])
      }, [_0x56fcd1[5] ||= _0x2ccfd5("svg", {
        class: "w-4 h-4",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        "stroke-width": "2"
      }, [_0x2ccfd5("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
      })], -1), _0x21b180(" " + _0x170034(_0x3e5319(_0x4d5fa4) ? "上传进行中..." : "开始批量上传"), 1)], 10, F)])]), _0x2ccfd5("div", E, [_0x2ccfd5("div", S, [_0x2ccfd5("table", T, [_0x56fcd1[13] ||= _0x2ccfd5("thead", {
        class: "bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider sticky top-0 z-10"
      }, [_0x2ccfd5("tr", null, [_0x2ccfd5("th", {
        class: "px-3 py-3 w-8 text-center"
      }, "序号"), _0x2ccfd5("th", {
        class: "px-6 py-3 w-5/12"
      }, "文件名称"), _0x2ccfd5("th", {
        class: "px-6 py-3 w-5/12"
      }, "当前状态与进度"), _0x2ccfd5("th", {
        class: "px-6 py-3 w-4 text-right"
      }, "操作")])], -1), _0x2ccfd5("tbody", V, [_0x3e5319(_0x505ddd).length === 0 ? (_0x290693(), _0x15e79a("tr", O, [...(_0x56fcd1[6] ||= [_0x2ccfd5("td", {
        colspan: "4",
        class: "px-6 py-12 text-center text-gray-400"
      }, " 队列为空，请先添加文件 ", -1)])])) : _0x36fd7e("", true), (_0x290693(true), _0x15e79a(_0x35d1a2, null, _0x1305ad(_0x3e5319(_0x505ddd), (_0xd26397, _0x597634) => {
        _0x290693();
        return _0x15e79a("tr", {
          key: _0xd26397.id,
          class: _0xa2025d(["group transition-colors", {
            "hover:bg-slate-50": _0xd26397.status !== "uploading" && _0xd26397.status !== "error",
            "bg-blue-50/20": _0xd26397.status === "uploading",
            "bg-red-50/20 hover:bg-red-50/50": _0xd26397.status === "error"
          }])
        }, [_0x2ccfd5("td", U, _0x170034(_0x597634 + 1), 1), _0x2ccfd5("td", P, [_0x2ccfd5("div", W, [_0x56fcd1[7] ||= _0x2ccfd5("div", {
          class: "w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0"
        }, [_0x2ccfd5("svg", {
          class: "w-4 h-4 text-orange-500",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "2"
        }, [_0x2ccfd5("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        })])], -1), _0x2ccfd5("div", G, [_0x2ccfd5("span", {
          class: "font-medium text-gray-800 truncate",
          title: _0xd26397.name
        }, _0x170034(_0xd26397.name), 9, J), _0x2ccfd5("span", K, _0x170034(_0x593c30(_0xd26397.size)), 1)])])]), _0x2ccfd5("td", N, [_0xd26397.status === "waiting" ? (_0x290693(), _0x15e79a("span", q, [...(_0x56fcd1[8] ||= [_0x2ccfd5("span", {
          class: "w-1.5 h-1.5 rounded-full bg-gray-400"
        }, null, -1), _0x21b180(" 等待上传 ", -1)])])) : _0xd26397.status === "uploading" ? (_0x290693(), _0x15e79a("div", Q, [_0x2ccfd5("div", R, [_0x56fcd1[9] ||= _0x2ccfd5("span", {
          class: "text-xs font-bold text-blue-600 flex items-center gap-1.5 truncate"
        }, [_0x2ccfd5("svg", {
          class: "w-3 h-3 animate-spin shrink-0",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "2"
        }, [_0x2ccfd5("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        })]), _0x2ccfd5("span", {
          class: "truncate"
        }, "解析上传中...")], -1), _0x2ccfd5("span", X, _0x170034(Math.floor(_0xd26397.progress)) + "%", 1)]), _0x2ccfd5("div", Y, [_0x2ccfd5("div", {
          class: "bg-blue-500 h-1.5 rounded-full progress-bar-striped transition-all duration-200",
          style: _0x91def7({
            width: _0xd26397.progress + "%"
          })
        }, null, 4)])])) : _0xd26397.status === "success" ? (_0x290693(), _0x15e79a("div", Z, [_0x56fcd1[10] ||= _0x2ccfd5("span", {
          class: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 shrink-0"
        }, [_0x2ccfd5("svg", {
          class: "w-3 h-3",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "3"
        }, [_0x2ccfd5("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M5 13l4 4L19 7"
        })]), _0x21b180(" 上传完成 ")], -1), _0xd26397?.result && typeof _0xd26397.result == "string" ? (_0x290693(), _0x15e79a("a", {
          key: 0,
          href: _0xd26397?.result,
          target: "_blank",
          class: "text-xs text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1 font-medium truncate"
        }, "🔗 打开结果", 8, $)) : _0x36fd7e("", true)])) : _0xd26397.status === "error" ? (_0x290693(), _0x15e79a("div", ee, [_0x56fcd1[11] ||= _0x2ccfd5("span", {
          class: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 shrink-0"
        }, [_0x2ccfd5("svg", {
          class: "w-3 h-3",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "2"
        }, [_0x2ccfd5("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M6 18L18 6M6 6l12 12"
        })]), _0x21b180(" 失败 ")], -1), _0x2ccfd5("span", {
          class: "text-xs text-red-500 truncate flex-1",
          title: _0xd26397.error
        }, _0x170034(_0xd26397.error), 9, te)])) : _0x36fd7e("", true)]), _0x2ccfd5("td", se, [_0x2ccfd5("div", ae, [_0xd26397.status === "error" ? (_0x290693(), _0x15e79a("button", {
          key: 0,
          onClick: _0x24f1f1 => (_0x44d546 => {
            _0x44d546.status = "waiting";
            _0x44d546.progress = 0;
            _0x44d546.errorMsg = "";
            if (_0x4d5fa4.value) {
              _0x53aaf2();
            }
          })(_0xd26397),
          class: "text-xs text-orange-500 hover:text-orange-600 font-medium px-2 py-1 rounded hover:bg-orange-50 transition shrink-0"
        }, " 重试 ", 8, re)) : _0x36fd7e("", true), _0x2ccfd5("div", {
          class: "tooltip tooltip-left",
          "data-tip": _0xd26397.status === "uploading" ? "上传中不可删除" : "删除"
        }, [_0x2ccfd5("button", {
          onClick: _0x451252 => (_0x202ea9 => {
            const _0xc34b73 = _0x505ddd.value.findIndex(_0x218bad => _0x218bad.id === _0x202ea9);
            if (_0xc34b73 > -1 && _0x505ddd.value[_0xc34b73].status !== "uploading") {
              _0x505ddd.value.splice(_0xc34b73, 1);
            }
          })(_0xd26397.id),
          disabled: _0xd26397.status === "uploading",
          class: _0xa2025d(["p-1.5 rounded-md transition-colors shrink-0", _0xd26397.status === "uploading" ? "text-gray-300 cursor-not-allowed" : "text-gray-400 hover:text-red-500 hover:bg-red-50"])
        }, [...(_0x56fcd1[12] ||= [_0x2ccfd5("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "2"
        }, [_0x2ccfd5("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        })], -1)])], 10, oe)], 8, le)])])], 2);
      }), 128))])])])])])]);
    };
  }
}), [["__scopeId", "data-v-b387e246"]])).mount("#app");