import { x as _0x162f0a, D as _0x461780, A as _0x548513, t as _0x32aec1, w as _0x24ea20, b as _0x2b56ca, k as _0x3abbc3, d as _0x4c1f18, c as _0x32ce11, i as _0x2e785c, S as _0x21f2fb, g as _0x2e3c5f, v as _0x22be20, I as _0x433f6f } from "./server-1qW-4ieX.js";
import { c as _0x463bdb, H as _0x30a483, n as _0x5120bf, E as _0x4f843f, i as _0x28f7f5, y as _0x2faa76, f as _0x3a506c, h as _0x446193, F as _0xded01d, l as _0x5f26fa, g as _0x1e1fd9, S as _0x292cbf, d as _0x3bb9a6, k as _0x397ad5, K as _0xe41168, L as _0x35a7fa, O as _0x2d2aa1, a3 as _0x1523b0, m as _0x5209f3, a1 as _0x5eeb9f, _ as _0xaf5b50, I as _0x14e97a, $ as _0x413f2b, z as _0x2e8cc6, Y as _0x2aeba2, s as _0x185acd, a0 as _0x3a56f6, N, A as _0x49afdb, a2 as _0xd6445d, Z as _0x39a783, Q as _0x41cabf, x as _0x1b0b88, j as _0x57f6a3, e as _0xd6fcde } from "./vendor-modules-Bfm1VIhr.js";
import { _ as _0x588c65 } from "./main-Cldc3oo0.js";
import { b as _0x3e7f6e, _ as _0x1e8048 } from "./header.vue_vue_type_script_setup_true_lang-BFdbaZ_s.js";
import { T as _0x39b6b2, a as _0x529c12 } from "./task-Bqnnoby-.js";
import { c as _0x53081f, u as _0x56b539 } from "./pro-Dc6CYB7U.js";
import { p as _0x15b130 } from "./processor-factory-CFMQmpqK.js";
import { v as _0xc8f8f7, f as _0x19008c, e as _0x1ff734, _ as _0x3e349c, a as _0x31412a, b as _0xf52a6d, c as _0x169a3, P as _0x278bba, d as _0xca3882 } from "./price-CQlYQ-AW.js";
import "./logo-CHS6UP4E.js";
import "./adapter-factory-C_YhyefJ.js";
import "./opfs-meta-helper-B6XikwQh.js";
const pe = _0x30a483("hide");
const he = _0x30a483(null);
const fe = _0x30a483(null);
let ge = "";
let me = "";
const xe = _0x2a00b2 => {
  for (let [_0x2d6d52, {
    oldValue: _0x4782d7,
    newValue: _0x4634b9
  }] of Object.entries(_0x2a00b2)) {
    if (_0x2d6d52 === ge) {
      be(_0x4634b9 || _0x4782d7);
      we();
      if (_0x4782d7 && !_0x4634b9) {
        _0x463bdb.storage.session.onChanged.removeListener(xe);
      }
    }
  }
};
const ve = async _0x742ae2 => {
  me = _0x742ae2;
  ge = "task-" + me;
  await async function () {
    try {
      const _0x10e758 = await _0x463bdb.storage.session.get(ge);
      be(_0x10e758[ge]);
      we();
    } catch (_0x21f21c) {}
  }();
  _0x463bdb.storage.session.onChanged.addListener(xe);
};
const be = _0x386aa9 => {
  _0x386aa9 = _0x386aa9 || he.value || {
    status: "RUNNING",
    progress: 0,
    message: "正在分析页面...",
    showAtt: false,
    segments: []
  };
  he.value = _0x386aa9;
};
const we = async () => {
  if (he.value?.showAtt && he.value.attachmentCnt !== fe.value?.length) {
    fe.value = await _0x162f0a.offscreenProxy.getAtts({
      id: me
    });
  }
};
const ye = () => ({
  panel: pe,
  state: he,
  atts: fe,
  startListen: ve,
  updateState: be
});
const ke = _0x5120bf({
  __name: "arrow",
  props: {
    open: {
      type: Boolean,
      default: false
    }
  },
  setup: _0x54c638 => (_0x3033bf, _0xcd0895) => {
    _0x4f843f();
    return _0x28f7f5("svg", {
      class: _0x2faa76([{
        "rotate-90": _0x54c638.open
      }, "w-4 h-4 text-gray-400 transform transition-transform"]),
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, [...(_0xcd0895[0] ||= [_0x3a506c("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "2",
      d: "M9 5l7 7-7 7"
    }, null, -1)])], 2);
  }
});
const Ce = {
  class: "w-3.5 h-3.5",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};
const Ie = _0x588c65({}, [["render", function (_0x329f93, _0x539ffe) {
  _0x4f843f();
  return _0x28f7f5("svg", Ce, [...(_0x539ffe[0] ||= [_0x3a506c("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-width": "2",
    d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
  }, null, -1)])]);
}]]);
const _e = {
  class: "w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0"
};
const Me = _0x588c65({}, [["render", function (_0x23bfa5, _0x75240e) {
  _0x4f843f();
  return _0x28f7f5("div", _e, [...(_0x75240e[0] ||= [_0x3a506c("svg", {
    class: "w-5 h-5 text-blue-600",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5"
  }, [_0x3a506c("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
  })], -1)])]);
}]]);
const Se = {
  title: "不支持的文档",
  class: "w-8 h-8 rounded-lg bg-slate-50 border border-dashed border-slate-300 flex items-center justify-center shrink-0"
};
const je = _0x588c65({}, [["render", function (_0x58afc9, _0x3c7422) {
  _0x4f843f();
  return _0x28f7f5("div", Se, [...(_0x3c7422[0] ||= [_0x3a506c("svg", {
    class: "w-5 h-5 text-slate-400",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5"
  }, [_0x3a506c("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  })], -1)])]);
}]]);
const Te = {
  key: 0,
  class: "w-3 h-3 text-gray-400",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};
const Le = {
  key: 1,
  class: "w-3 h-3 animate-spin",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};
const Ue = {
  key: 2,
  class: "w-3 h-3",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};
const Ae = {
  key: 3,
  class: "w-3 h-3",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
};
const Fe = _0x5120bf({
  __name: "status-badge",
  props: {
    node: {}
  },
  setup(_0x58e5b2) {
    const _0x2485fd = _0x58e5b2;
    const _0x3c003b = _0x3bb9a6(() => _0x2485fd.node.status);
    const _0x4e94a9 = _0x3bb9a6(() => {
      const _0x568b5e = _0x2485fd.node.uploads ? "cursor-pointer" : "";
      switch (_0x3c003b.value) {
        case "waiting":
        default:
          return _0x568b5e + " bg-gray-100 text-gray-600";
        case "processing":
          return _0x568b5e + " bg-blue-100 text-blue-700";
        case "completed":
        case "wikicompleted":
          return _0x568b5e + " bg-emerald-100 text-emerald-700";
        case "failed":
        case "wikierror":
          return _0x568b5e + " bg-red-100 text-red-700";
      }
    });
    const _0x14058f = () => {
      if (_0x2485fd.node.uploads) {
        _0x2485fd.node.uploads.forEach(_0x14541f => {
          _0x463bdb.tabs.create({
            url: _0x14541f.url,
            active: true
          });
        });
      }
    };
    return (_0x756df7, _0x4bd4c9) => {
      _0x4f843f();
      return _0x28f7f5("span", {
        class: _0x2faa76(["inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium", _0x4e94a9.value]),
        onClick: _0x14058f
      }, [_0x3c003b.value === "waiting" ? (_0x4f843f(), _0x28f7f5("svg", Te, [...(_0x4bd4c9[0] ||= [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      }, null, -1)])])) : _0x3c003b.value === "processing" ? (_0x4f843f(), _0x28f7f5("svg", Le, [...(_0x4bd4c9[1] ||= [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      }, null, -1)])])) : _0x3c003b.value === "completed" || _0x3c003b.value === "wikicompleted" ? (_0x4f843f(), _0x28f7f5("svg", Ue, [...(_0x4bd4c9[2] ||= [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "3",
        d: "M5 13l4 4L19 7"
      }, null, -1)])])) : _0x3c003b.value === "failed" || _0x3c003b.value === "wikierror" ? (_0x4f843f(), _0x28f7f5("svg", Ae, [...(_0x4bd4c9[3] ||= [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M6 18L18 6M6 6l12 12"
      }, null, -1)])])) : _0x446193("", true), _0x3c003b.value === "waiting" ? (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 4
      }, [_0x5f26fa("待处理")], 64)) : _0x3c003b.value === "processing" ? (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 5
      }, [_0x5f26fa("处理中")], 64)) : _0x3c003b.value === "completed" ? (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 6
      }, [_0x5f26fa("已完成")], 64)) : _0x3c003b.value === "failed" ? (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 7
      }, [_0x5f26fa("已失败")], 64)) : _0x3c003b.value === "wikierror" ? (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 8
      }, [_0x5f26fa("整合失败")], 64)) : _0x3c003b.value === "wikicompleted" ? (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 9
      }, [_0x5f26fa("已整合")], 64)) : _0x446193("", true), _0x58e5b2.node.uploads && _0x58e5b2.node.uploads.length > 0 ? (_0x4f843f(), _0x1e1fd9(_0x292cbf(Ie), {
        key: 10,
        class: "w-3.5 h-3.5"
      })) : _0x446193("", true)], 2);
    };
  }
});
const De = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "data-icon": "LarkLogoColorful"
};
const Ve = _0x588c65({}, [["render", function (_0x49a5b5, _0x3382ce) {
  _0x4f843f();
  return _0x28f7f5("svg", De, [...(_0x3382ce[0] ||= [_0x3a506c("path", {
    d: "m12.924 12.803.056-.054c.038-.034.076-.072.11-.11l.077-.076.23-.227 1.334-1.319.335-.331c.063-.063.13-.123.195-.183a7.777 7.777 0 0 1 1.823-1.24 7.607 7.607 0 0 1 1.014-.4 13.177 13.177 0 0 0-2.5-5.013 1.203 1.203 0 0 0-.94-.448h-9.65c-.173 0-.246.224-.107.325a28.23 28.23 0 0 1 8 9.098c.007-.006.016-.013.023-.022Z",
    fill: "#00D6B9"
  }, null, -1), _0x3a506c("path", {
    d: "M9.097 21.299a13.258 13.258 0 0 0 11.82-7.247 5.576 5.576 0 0 1-.731 1.076 5.315 5.315 0 0 1-.745.7 5.117 5.117 0 0 1-.615.404 4.626 4.626 0 0 1-.726.331 5.312 5.312 0 0 1-1.883.312 5.892 5.892 0 0 1-.524-.031 6.509 6.509 0 0 1-.729-.126c-.06-.016-.12-.029-.18-.044-.166-.044-.33-.092-.494-.14-.082-.024-.164-.046-.246-.072-.123-.038-.247-.072-.366-.11l-.3-.095-.284-.094-.192-.067c-.08-.025-.155-.053-.234-.082a3.49 3.49 0 0 1-.167-.06c-.11-.04-.221-.079-.328-.12-.063-.025-.126-.047-.19-.072l-.252-.098c-.088-.035-.18-.07-.268-.107l-.174-.07c-.072-.028-.141-.06-.214-.088l-.164-.07c-.057-.024-.114-.05-.17-.075l-.149-.066-.135-.06-.14-.063a90.183 90.183 0 0 1-.141-.066 4.808 4.808 0 0 0-.18-.083c-.063-.028-.123-.06-.186-.088a5.697 5.697 0 0 1-.199-.098 27.762 27.762 0 0 1-8.067-5.969.18.18 0 0 0-.312.123l.006 9.21c0 .4.199.779.533 1a13.177 13.177 0 0 0 7.326 2.205Z",
    fill: "#3370FF"
  }, null, -1), _0x3a506c("path", {
    d: "M23.732 9.295a7.55 7.55 0 0 0-3.35-.776 7.521 7.521 0 0 0-2.284.35c-.054.016-.107.035-.158.05a8.297 8.297 0 0 0-.855.35 7.14 7.14 0 0 0-.552.297 6.716 6.716 0 0 0-.533.347c-.123.089-.243.18-.363.275-.13.104-.252.211-.375.321-.067.06-.13.123-.196.184l-.334.328-1.338 1.321-.23.228-.076.075c-.038.038-.076.073-.11.11l-.057.054a1.914 1.914 0 0 1-.085.08c-.032.028-.063.06-.095.088a13.286 13.286 0 0 1-2.748 1.946c.06.028.12.057.18.082l.142.066c.044.022.091.041.139.063l.135.06.149.067.17.075.164.07c.073.031.142.06.215.088.056.025.116.047.173.07.088.034.177.072.268.107.085.031.168.066.253.098l.189.072c.11.041.218.082.328.12.057.019.11.041.167.06.08.028.155.053.234.082l.192.066.284.095.3.095c.123.037.243.075.366.11l.246.072c.164.048.331.095.495.14.06.015.12.03.18.043.114.029.227.05.34.07.13.022.26.04.389.057a5.815 5.815 0 0 0 .994.019 5.172 5.172 0 0 0 1.413-.3 5.405 5.405 0 0 0 .726-.334c.06-.035.122-.07.182-.108a7.96 7.96 0 0 0 .432-.297 5.362 5.362 0 0 0 .577-.517 5.285 5.285 0 0 0 .37-.429 5.797 5.797 0 0 0 .527-.827l.13-.258 1.166-2.325-.003.006a7.391 7.391 0 0 1 1.527-2.186Z",
    fill: "#133C9A"
  }, null, -1)])]);
}]]);
const Be = {
  width: "200",
  height: "200",
  viewBox: "0 0 200 200",
  xmlns: "http://www.w3.org/2000/svg"
};
const Ee = _0x588c65({}, [["render", function (_0x5f0431, _0x59baf8) {
  _0x4f843f();
  return _0x28f7f5("svg", Be, [...(_0x59baf8[0] ||= [_0x3a506c("rect", {
    width: "200",
    height: "200",
    rx: "55",
    fill: "#FFD100"
  }, null, -1), _0x3a506c("g", {
    "font-family": "system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif",
    "font-weight": "900",
    fill: "#000000",
    "text-anchor": "middle"
  }, [_0x3a506c("text", {
    x: "100",
    y: "65",
    "font-size": "95"
  }, "一"), _0x3a506c("text", {
    x: "100",
    y: "155",
    "font-size": "95"
  }, "堂")], -1)])]);
}]]);
const $e = {
  width: "180",
  height: "24"
};
const He = _0x588c65({}, [["render", function (_0x389fac, _0x38c619) {
  _0x4f843f();
  return _0x28f7f5("svg", $e, [...(_0x38c619[0] ||= [_0x3a506c("path", {
    fill: "#2A65F5",
    d: "M21.93 0H4.523a.495.495 0 0 0-.487.408L.008 23.19a.494.494 0 0 0 .487.579h9.596l.76-.235h4.457l.623.235h7.392c.24 0 .445-.172.487-.408l3.313-18.74L21.93 0Z"
  }, null, -1), _0x3a506c("path", {
    fill: "#00DCFF",
    d: "M21.703 4.622h5.42L21.93 0l-.715 4.043c-.053.302.18.58.488.58"
  }, null, -1), _0x3a506c("path", {
    fill: "#FFF",
    d: "m14.125.976-.974 5.525-9.497.016 4.126 4.452h4.579L10.091 23.77h5.84l2.271-12.801h6.894l.24-.005z"
  }, null, -1), _0x3a506c("path", {
    class: "desktop-logo-text",
    d: "M66.707 4.107v14.744h1.357v1.54H65.18v-8.254h-3.653v8.434H60v-8.434h-3.311v-1.526h3.31V5.648h-2.888v-1.54h9.596Zm24.463-.594v3.268h2.19v1.4h-2.19v2.262h.811l.024.056 1.395 3.297a.088.088 0 0 1-.044.117l-.033.007h-1.381l-.772-1.83v8.462h-1.528v-7.504c-.577 1.623-1.495 3.28-2.553 4.734a.086.086 0 0 1-.148-.012l-.008-.036v-2.482c1.4-2.314 2.272-4.422 2.582-6.651l.052-.42H87.35v-1.4h2.292V3.513h1.528ZM55.503 8.55v9.101l2.576-1.967a.085.085 0 0 1 .128.025l.01.04v1.586l-4.214 3.218-.838-1.116.702-.536.119-.09v-8.72h-2.051V8.548h3.568Zm22.863-4.996v2.605h7.165v1.563h-2.44c-.665 3.138-2.104 5.858-4.28 8.02 1.719 1.313 3.807 2.311 6.228 2.957l.489.125.003.003-.003.002v1.634l-.007.034a.087.087 0 0 1-.046.046l-.034.007-.02-.002c-2.959-.681-5.504-1.83-7.596-3.425a11.27 11.27 0 0 1-.304-.233c-.136.108-.27.21-.404.308-2.074 1.556-4.587 2.68-7.5 3.35a.086.086 0 0 1-.099-.051l-.007-.034v-1.639c2.63-.64 4.885-1.682 6.719-3.084a15.24 15.24 0 0 1-2.997-4.197 16.548 16.548 0 0 1-1.169-3.319l-.113-.502h-2.44V6.158h7.163V3.553h1.692Zm-38.72.59V20.49h-2.47l-.381-1.26c-.029-.077-.001-.12.046-.135l.038-.005h1.382v-4.353h-1.946c-.008 1.327-.062 3.126-.451 5.283l-.083.437h-1.393c-.082 0-.13-.043-.085-.201.392-1.598.596-3.389.622-5.69l.002-.5V4.141h4.72Zm6.042-.714c.068 0 .125.021.11.126-.103.754-.214 1.44-.338 2.07l-.077.37h1.671l.548-1.88h1.183c.06 0 .108.036.081.13l-.464 1.593-.045.157h1.36v1.26h-4.645c-.101.35-.21.682-.326.995l-.12.307h5.432v1.26h-1.864c.834 1.193 1.72 1.782 2.137 2.041l.072.045v1.442c0 .072-.056.15-.282.02a10.118 10.118 0 0 1-1.618-1.145l-.277-.25-.056 2.45h1.724v6.067h-4.406l-.38-1.259c-.029-.077 0-.121.046-.135l.037-.006h3.176V15.68h-7.045a.082.082 0 0 1-.079-.051l-.006-.034.131-2.389h1.306c.038 0 .067.021.079.052l.006.034-.062 1.128h4.083l.044-1.887h-5.172c-.445.331-.883.597-1.294.832-.198.113-.266.068-.28.007l-.003-.027v-1.442a7.103 7.103 0 0 0 2.055-1.869l.157-.217h-2.199v-1.26h2.927c.158-.348.309-.717.427-1.055l.082-.247h-3.095v-1.26h1.326l-.51-1.75c-.022-.075.005-.113.047-.125l.034-.005h1.182l.548 1.88h.82c.153-.646.28-1.33.396-2.096l.07-.47h1.346Zm53.205.084v6.56h3.838v10.024H93.22v-1.484h7.846v-2.898H93.83V14.23h7.235v-2.675h-7.651v-1.484h3.812V3.513h1.667ZM47.658 16.656v1.4h-7.572v-1.4h7.572Zm33.698-8.935h-7.67c.517 2.184 1.461 4.146 2.793 5.772.327.395.673.776 1.04 1.133.14-.135.278-.275.416-.42 1.667-1.767 2.826-3.973 3.42-6.485ZM38.26 10.126h-1.945v3.35h1.945v-3.35Zm8.233-.309H44.02c-.254.453-.524.85-.802 1.202l-.21.254h4.545c-.37-.423-.728-.904-1.06-1.456ZM65.18 5.648h-3.653v4.963h3.653V5.648Zm-26.92-.106h-1.944v3.324h1.945V5.542Zm56.723-.78 1.259 3.83a.088.088 0 0 1-.05.107l-.032.007h-1.636l-1.258-3.827a.09.09 0 0 1 .05-.11l.034-.007h1.633Zm7.786 0c.048 0 .085.038.088.083l-.004.034-1.258 3.827h-1.636a.087.087 0 0 1-.086-.081l.004-.034 1.259-3.829h1.633Zm-48.947-.965 2.106 3.242c.026.04.012.1-.032.123l-.039.008h-1.67L52.08 3.924c-.028-.043-.004-.098.039-.119l.035-.008h1.67Z"
  }, null, -1)])]);
}]]);
const Ze = {
  xmlns: "http://www.w3.org/2000/svg",
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none"
};
const Ne = _0x588c65({}, [["render", function (_0x4e9f31, _0x3bc4be) {
  _0x4f843f();
  return _0x28f7f5("svg", Ze, [...(_0x3bc4be[0] ||= [_0x397ad5("<path d=\"M5.97553 12.2994L9.92248 14.6052V19.9916L1.6435 15.0952C1.58595 15.061 1.55092 14.9988 1.55152 14.9318C1.55214 14.8649 1.58829 14.8034 1.64646 14.7702L5.97553 12.2994Z\" fill=\"#0062FF\"></path><path opacity=\"0.6\" d=\"M9.92454 19.9879V14.6015L6.22047 12.1432L1.39526 14.9405L9.92454 19.9879Z\" fill=\"url(#paint0_linear_2_97)\"></path><path d=\"M9.92723 19.9928L9.86206 14.6634L10.2027 14.6227L9.92723 19.9928Z\" fill=\"#144DD4\"></path><path d=\"M18.5178 9.9762L18.6451 15.276L9.92554 20V14.6535L18.5178 9.9762Z\" fill=\"url(#paint1_linear_2_97)\"></path><path d=\"M18.6485 15.2716V4.82216L14.6423 6.96282V12.0584L18.6485 15.2716Z\" fill=\"url(#paint2_linear_2_97)\"></path><path d=\"M5.71476 7.30157L9.9283 9.42964V14.6895L1.43679 9.93002C1.3774 9.89632 1.34095 9.83309 1.34156 9.76482C1.34218 9.69656 1.37977 9.634 1.43976 9.60137L5.71476 7.30157Z\" fill=\"#0082FF\"></path><path opacity=\"0.601\" d=\"M9.92463 14.9293L9.92093 9.69982L5.5578 7.30157L1.56419 9.53475C1.47592 9.58388 1.42078 9.67654 1.41969 9.77751C1.41864 9.87849 1.4718 9.9723 1.55901 10.0233L9.92463 14.9293Z\" fill=\"url(#paint3_linear_2_97)\"></path><path d=\"M9.72538 0.0482243L1.29533 4.79217C1.23638 4.82555 1.19995 4.88804 1.19995 4.95576C1.19995 5.02347 1.23638 5.08596 1.29533 5.11934L9.92606 9.99578L18.6464 4.81808L10.0934 0.0474841C9.97917 -0.0160905 9.8401 -0.0158103 9.72612 0.0482243H9.72538Z\" fill=\"url(#paint4_linear_2_97)\"></path><defs><linearGradient id=\"paint0_linear_2_97\" x1=\"9.91252\" y1=\"14.9664\" x2=\"7.74308\" y2=\"18.2699\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0044B1\"></stop><stop offset=\"1\" stop-color=\"#0062FF\" stop-opacity=\"0\"></stop></linearGradient><linearGradient id=\"paint1_linear_2_97\" x1=\"10.9887\" y1=\"17.4055\" x2=\"15.758\" y2=\"14.4077\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#1A4ACC\"></stop><stop offset=\"1\" stop-color=\"#0854E4\"></stop></linearGradient><linearGradient id=\"paint2_linear_2_97\" x1=\"16.6454\" y1=\"13.826\" x2=\"16.6454\" y2=\"6.12217\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0A5DF6\"></stop><stop offset=\"1\" stop-color=\"#124CDC\"></stop></linearGradient><linearGradient id=\"paint3_linear_2_97\" x1=\"9.92463\" y1=\"10.1504\" x2=\"7.80251\" y2=\"13.1009\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0044B1\"></stop><stop offset=\"1\" stop-color=\"#0062FF\" stop-opacity=\"0\"></stop></linearGradient><linearGradient id=\"paint4_linear_2_97\" x1=\"9.92317\" y1=\"0\" x2=\"9.92317\" y2=\"9.99578\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#4AC3FF\"></stop><stop offset=\"1\" stop-color=\"#0E93F8\"></stop></linearGradient></defs>", 9)])]);
}]]);
const Pe = {
  width: "200",
  height: "200",
  viewBox: "0 0 200 200",
  xmlns: "http://www.w3.org/2000/svg"
};
const ze = _0x588c65({}, [["render", function (_0x36ee42, _0x35d9bb) {
  _0x4f843f();
  return _0x28f7f5("svg", Pe, [...(_0x35d9bb[0] ||= [_0x3a506c("circle", {
    cx: "100",
    cy: "100",
    r: "88",
    fill: "none",
    stroke: "#006654",
    "stroke-width": "18"
  }, null, -1), _0x3a506c("line", {
    x1: "100",
    y1: "46",
    x2: "100",
    y2: "154",
    stroke: "#006654",
    "stroke-width": "16",
    "stroke-linecap": "round"
  }, null, -1), _0x3a506c("path", {
    d: "M65 74 H135 L65 126 H135",
    fill: "none",
    stroke: "#006654",
    "stroke-width": "16",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  }, null, -1), _0x3a506c("rect", {
    x: "122",
    y: "46",
    width: "15",
    height: "15",
    rx: "4",
    fill: "#006654"
  }, null, -1)])]);
}]]);
const Re = {
  class: "tree-node-wrapper"
};
const qe = {
  class: "w-10 flex items-center pl-2.5"
};
const Ge = ["checked", "indeterminate", "disabled"];
const Oe = {
  key: 1,
  style: {
    width: "16px"
  }
};
const We = {
  key: 2,
  class: "text-[10px] bg-red-100 text-red-600 px-1 rounded"
};
const Ke = {
  key: 3,
  class: "text-[10px] bg-red-100 text-red-600 px-1 rounded"
};
const Ye = ["href"];
const Je = {
  class: "w-32 shrink-0"
};
const Qe = {
  class: "w-24 text-right pr-2 shrink-0"
};
const Xe = {
  class: "flex items-center justify-end gap-1"
};
const et = {
  key: 0,
  class: "tree-indent hover:bg-slate-50"
};
const tt = _0x588c65(_0x5120bf({
  __name: "tree-node",
  props: {
    node: {},
    depth: {},
    expandedIds: {},
    selectedIds: {},
    indeterminateIds: {},
    running: {
      type: Boolean
    }
  },
  emits: ["toggle-expand", "toggle-select", "delete", "download"],
  setup(_0xfd1981, {
    emit: _0x13a5a1
  }) {
    const _0x25029c = {
      fs: Ve,
      yt: Ee,
      sc: ze,
      qq: He,
      ks: Ne,
      unknown: je
    };
    const _0x1e3d03 = _0xfd1981;
    const _0x80dd3c = _0x13a5a1;
    const _0x461dcf = _0x3bb9a6(() => _0x1e3d03.selectedIds.has(_0x1e3d03.node.id));
    const _0x55029e = _0x3bb9a6(() => _0x1e3d03.indeterminateIds.has(_0x1e3d03.node.id));
    function _0x42c09e() {
      _0x80dd3c("toggle-select", _0x1e3d03.node.id);
    }
    function _0x37c927(_0x4dff46) {
      if (_0x1e3d03.node.hasChildren) {
        _0x80dd3c("toggle-expand", _0x1e3d03.node.id);
      }
    }
    function _0x3c975b(_0x44e034) {
      _0x80dd3c("download", _0x44e034);
    }
    return (_0x5b22ee, _0x451523) => {
      const _0x2a0429 = _0xe41168("tree-node", true);
      _0x4f843f();
      return _0x28f7f5("div", Re, [_0x3a506c("div", {
        class: _0x2faa76(["group hover:bg-slate-50 transition-colors flex items-center px-4 py-2", {
          "bg-blue-50/20": _0xfd1981.node.status === "processing",
          "bg-red-50/10": _0xfd1981.node.status === "failed"
        }])
      }, [_0x3a506c("div", qe, [_0x3a506c("input", {
        type: "checkbox",
        checked: _0x461dcf.value,
        indeterminate: _0x55029e.value,
        disabled: _0xfd1981.running,
        class: "w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer",
        onChange: _0x42c09e
      }, null, 40, Ge)]), _0x3a506c("div", {
        class: "flex-1 flex items-center gap-2 overflow-hidden cursor-pointer select-none pl-2.5",
        onClick: _0x37c927
      }, [_0xfd1981.node.hasChildren ? (_0x4f843f(), _0x1e1fd9(_0x292cbf(ke), {
        key: 0,
        open: _0xfd1981.node.expanded
      }, null, 8, ["open"])) : (_0x4f843f(), _0x28f7f5("span", Oe)), _0x3a506c("div", {
        class: _0x2faa76(["w-5 h-5 rounded-lg flex items-center justify-center shrink-0", _0x292cbf(_0x461780)[_0xfd1981.node.docType].color])
      }, [_0x3a506c("span", {
        class: _0x2faa76(_0x292cbf(_0x461780)[_0xfd1981.node.docType].icon)
      }, null, 2)], 2), (_0x4f843f(), _0x1e1fd9(_0x35a7fa(_0x25029c[_0xfd1981.node.docFrom] || _0x25029c.unknown), {
        class: "inline-block w-4 h-4 mr-0.5"
      })), _0x3a506c("span", {
        class: _0x2faa76(["truncate", _0xfd1981.node.hasChildren ? "font-bold text-gray-800" : "text-gray-700"])
      }, _0x2d2aa1(_0xfd1981.node.title), 3), _0xfd1981.node.status === "failed" && _0xfd1981.node.errorMsg ? (_0x4f843f(), _0x28f7f5("span", We, _0x2d2aa1(_0xfd1981.node.errorMsg), 1)) : _0x446193("", true), _0xfd1981.node.status === "wikierror" && _0xfd1981.node.wikiErrorMsg ? (_0x4f843f(), _0x28f7f5("span", Ke, " 整合错误：" + _0x2d2aa1(_0xfd1981.node.wikiErrorMsg), 1)) : _0x446193("", true), _0xfd1981.node.url ? (_0x4f843f(), _0x28f7f5("a", {
        key: 4,
        href: _0xfd1981.node.topUrl || _0xfd1981.node.url,
        target: "_blank",
        class: "text-gray-300 hover:text-blue-500 ml-1 shrink-0",
        title: "查看原文",
        onClick: _0x451523[0] ||= _0x1523b0(() => {}, ["stop"])
      }, [...(_0x451523[9] ||= [_0x3a506c("span", {
        class: "w-3.5 h-3.5 icon-[lucide--external-link]"
      }, null, -1)])], 8, Ye)) : _0x446193("", true)]), _0x3a506c("div", Je, [_0x5209f3(Fe, {
        node: _0xfd1981.node
      }, null, 8, ["node"])]), _0x3a506c("div", Qe, [_0x3a506c("div", Xe, [_0xfd1981.node.files.length > 0 ? (_0x4f843f(), _0x28f7f5("button", {
        key: 0,
        class: "text-gray-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 transition-colors",
        title: "查看文档中的附件",
        onClick: _0x451523[1] ||= _0x54a75d => _0x3c975b(_0xfd1981.node.id)
      }, [...(_0x451523[10] ||= [_0x3a506c("span", {
        class: "icon-[lucide--download]"
      }, null, -1)])])) : _0x446193("", true), _0xfd1981.running ? _0x446193("", true) : (_0x4f843f(), _0x28f7f5(_0xded01d, {
        key: 1
      }, [_0x3a506c("button", {
        class: "text-gray-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 transition-colors",
        title: "删除此项",
        onClick: _0x451523[2] ||= _0x3eb820 => _0x5b22ee.$emit("delete", {
          nodeId: _0xfd1981.node.id,
          mode: "self"
        })
      }, [...(_0x451523[11] ||= [_0x3a506c("span", {
        class: "icon-[lucide--trash-2]"
      }, null, -1)])]), _0x446193("", true)], 64))])])], 2), _0xfd1981.node.hasChildren ? _0x5eeb9f((_0x4f843f(), _0x28f7f5("div", et, [(_0x4f843f(true), _0x28f7f5(_0xded01d, null, _0x14e97a(_0xfd1981.node.children, _0x142047 => {
        _0x4f843f();
        return _0x1e1fd9(_0x2a0429, {
          running: _0xfd1981.running,
          key: _0x142047.id,
          node: _0x142047,
          depth: _0xfd1981.depth + 1,
          "expanded-ids": _0xfd1981.expandedIds,
          "selected-ids": _0xfd1981.selectedIds,
          "indeterminate-ids": _0xfd1981.indeterminateIds,
          onToggleExpand: _0x451523[6] ||= _0xd60fce => _0x5b22ee.$emit("toggle-expand", _0xd60fce),
          onToggleSelect: _0x451523[7] ||= _0x363196 => _0x5b22ee.$emit("toggle-select", _0x363196),
          onDelete: _0x451523[8] ||= _0x51aa61 => _0x5b22ee.$emit("delete", _0x51aa61),
          onDownload: _0x4db88c => _0x3c975b(_0x142047.id)
        }, null, 8, ["running", "node", "depth", "expanded-ids", "selected-ids", "indeterminate-ids", "onDownload"]);
      }), 128))], 512)), [[_0xaf5b50, _0xfd1981.node.expanded]]) : _0x446193("", true)]);
    };
  }
}), [["__scopeId", "data-v-55fa5dbd"]]);
const st = {
  class: "tree-view bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col"
};
const lt = {
  class: "divide-y divide-gray-100 text-sm"
};
const at = {
  key: 0,
  class: "py-12 text-center"
};
const nt = _0x5120bf({
  __name: "tree-view",
  props: {
    rootNodes: {},
    expandedIds: {},
    selectedIds: {},
    indeterminateIds: {},
    running: {
      type: Boolean
    }
  },
  emits: ["toggle-expand", "toggle-select", "delete", "download"],
  setup(_0xaa03e, {
    emit: _0x69b2cc
  }) {
    const _0x3220a4 = _0x69b2cc;
    function _0x1a7a86(_0x4eb907) {
      _0x3220a4("toggle-expand", _0x4eb907);
    }
    function _0xd5cff6(_0x2e0a11) {
      _0x3220a4("toggle-select", _0x2e0a11);
    }
    function _0x357146(_0x11acd5) {
      _0x3220a4("delete", _0x11acd5);
    }
    function _0x4003bb(_0x2123ba) {
      _0x3220a4("download", _0x2123ba);
    }
    return (_0x4491d9, _0x464893) => {
      _0x4f843f();
      return _0x28f7f5("div", st, [_0x464893[2] ||= _0x397ad5("<div class=\"flex items-center px-4 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider\"><div class=\"w-10\">选择</div><div class=\"flex-1 pl-2\">文档标题</div><div class=\"w-32\">转存状态</div><div class=\"w-24 text-right pr-2\">操作</div></div>", 1), _0x3a506c("div", lt, [(_0x4f843f(true), _0x28f7f5(_0xded01d, null, _0x14e97a(_0xaa03e.rootNodes, _0x769fba => {
        _0x4f843f();
        return _0x1e1fd9(tt, {
          running: _0xaa03e.running,
          key: _0x769fba.id,
          node: _0x769fba,
          depth: 0,
          "expanded-ids": _0xaa03e.expandedIds,
          "selected-ids": _0xaa03e.selectedIds,
          "indeterminate-ids": _0xaa03e.indeterminateIds,
          onToggleExpand: _0x1a7a86,
          onToggleSelect: _0xd5cff6,
          onDelete: _0x357146,
          onDownload: _0x4003bb
        }, null, 8, ["running", "node", "expanded-ids", "selected-ids", "indeterminate-ids"]);
      }), 128))]), _0xaa03e.rootNodes && _0xaa03e.rootNodes.length !== 0 ? _0x446193("", true) : (_0x4f843f(), _0x28f7f5("div", at, [_0x5209f3(_0x292cbf(Me), {
        class: "w-12 h-12 mx-auto text-gray-300 mb-3"
      }), _0x464893[0] ||= _0x3a506c("p", {
        class: "text-gray-500"
      }, "暂无文档", -1), _0x464893[1] ||= _0x3a506c("p", {
        class: "text-sm text-gray-400 mt-1"
      }, "请在插件面板中点击【批量转存】添加文档", -1)]))]);
    };
  }
});
function ot(_0x5a585b, _0x4abf7f = 0) {
  const {
    children: _0xdae712,
    files: _0x21cfdd,
    ..._0x18fe58
  } = _0x5a585b;
  const _0x10115c = {
    ..._0x18fe58,
    files: _0x21cfdd || [],
    hasChildren: _0xdae712 && _0xdae712.length > 0,
    expanded: false,
    selected: false
  };
  if (_0xdae712) {
    _0x10115c.children = _0xdae712.map(_0x5517d7 => ot(_0x5517d7, _0x4abf7f + 1));
  }
  return _0x10115c;
}
function it(_0x4f873e, _0x4e0071 = {}) {
  const {
    defaultExpandedIds: _0x1fb0a0 = [],
    defaultSelectedIds: _0x105133 = [],
    defaultSelectedTokens: _0x493b59 = [],
    enableCascadeSelect: _0x27f12b = true,
    defaultStatusFilter: _0xa9e459 = new Set(["waiting", "processing", "completed", "failed", "wikierror", "wikicompleted"])
  } = _0x4e0071;
  const _0x433897 = _0x30a483(_0x4f873e.map(_0x41f955 => ot(_0x41f955)));
  const _0x53d21b = _0x30a483(new Set(_0x1fb0a0));
  const _0x440e1a = _0x30a483(new Set(_0x105133));
  const _0x5bd0b9 = _0x30a483(new Set(_0x493b59));
  const _0x4d7a73 = _0x30a483(new Set());
  const _0x29a9b2 = _0x30a483(new Set(_0xa9e459));
  function _0x50583c(_0x8ea403, _0x4459b8, _0x37e258 = 0) {
    for (const _0x3b98d9 of _0x8ea403) {
      _0x4459b8(_0x3b98d9, _0x37e258);
      if (_0x3b98d9.children && _0x3b98d9.children.length > 0) {
        _0x50583c(_0x3b98d9.children, _0x4459b8, _0x37e258 + 1);
      }
    }
  }
  function _0x38b933(_0xe23d2f, _0x20725b) {
    const _0x1fb23f = [];
    for (const _0x598bd5 of _0xe23d2f) {
      let _0x36da51 = [];
      if (_0x598bd5.children && _0x598bd5.children.length > 0) {
        _0x36da51 = _0x38b933(_0x598bd5.children, _0x20725b);
      }
      const _0x54a4d4 = _0x20725b.has(_0x598bd5.status);
      const _0x1e29f4 = _0x36da51.length > 0;
      if (_0x54a4d4) {
        const _0x32317f = {
          ..._0x598bd5,
          children: _0x36da51.length > 0 ? _0x36da51 : undefined,
          hasChildren: _0x36da51.length > 0
        };
        _0x1fb23f.push(_0x32317f);
      } else if (_0x1e29f4) {
        _0x1fb23f.push(..._0x36da51);
      }
    }
    return _0x1fb23f;
  }
  const _0xa66176 = _0x3bb9a6(() => {
    let _0x402383 = 0;
    let _0x1bb92b = 0;
    let _0x2186f0 = 0;
    let _0x357590 = 0;
    let _0x287086 = 0;
    let _0x1e90ce = 0;
    let _0x2e12fd = 0;
    let _0x17ed78 = 0;
    let _0x355ff5 = 0;
    _0x50583c(_0x433897.value, _0x11abb4 => {
      _0x402383 += 1;
      if (_0x440e1a.value.has(_0x11abb4.id)) {
        _0x1bb92b += 1;
      }
      if (_0x29a9b2.value.has(_0x11abb4.status)) {
        _0x2186f0 += 1;
      }
      if (_0x11abb4.status === "waiting") {
        _0x357590 += 1;
      }
      if (_0x11abb4.status === "completed") {
        _0x287086 += 1;
      }
      if (_0x11abb4.status === "failed") {
        _0x1e90ce += 1;
      }
      if (_0x11abb4.status === "processing") {
        _0x355ff5 += 1;
      }
      if (_0x11abb4.status === "wikierror") {
        _0x2e12fd += 1;
      }
      if (_0x11abb4.status === "wikicompleted") {
        _0x17ed78 += 1;
      }
    });
    return {
      total: _0x402383,
      visibleCount: _0x2186f0,
      selected: _0x1bb92b,
      waiting: _0x357590,
      completed: _0x287086,
      failed: _0x1e90ce,
      wikierror: _0x2e12fd,
      wikicompleted: _0x17ed78,
      processing: _0x355ff5
    };
  });
  const _0x47455b = _0x3bb9a6(() => _0x38b933(_0x433897.value, _0x29a9b2.value));
  function _0xa2cb5b() {
    function _0x5817c9(_0x406550) {
      if (!_0x406550.children || _0x406550.children.length === 0) {
        return;
      }
      const _0x408aee = _0x406550.children.every(_0x5c50b6 => _0x440e1a.value.has(_0x5c50b6.id));
      if (_0x406550.children.some(_0x1c396b => _0x440e1a.value.has(_0x1c396b.id) || _0x4d7a73.value.has(_0x1c396b.id)) && !_0x408aee) {
        _0x4d7a73.value.add(_0x406550.id);
      }
      for (const _0x15d0bc of _0x406550.children) {
        _0x5817c9(_0x15d0bc);
      }
    }
    _0x4d7a73.value.clear();
    for (const _0x38ee3e of _0x433897.value) {
      _0x5817c9(_0x38ee3e);
    }
  }
  function _0x361dca(_0x5e9694) {
    const _0x128c18 = [];
    function _0x3b402b(_0x27daa3) {
      _0x128c18.push({
        id: _0x27daa3.id,
        docId: _0x27daa3.docId
      });
      if (_0x27daa3.children) {
        for (const _0x2cc62e of _0x27daa3.children) {
          _0x3b402b(_0x2cc62e);
        }
      }
    }
    if (_0x5e9694.children) {
      for (const _0x1a3141 of _0x5e9694.children) {
        _0x3b402b(_0x1a3141);
      }
    }
    return _0x128c18;
  }
  function _0x4eef83(_0x53eb6b, _0x359fe7) {
    for (const _0x2c4530 of _0x53eb6b) {
      if (_0x2c4530.id === _0x359fe7) {
        return _0x2c4530;
      }
      if (_0x2c4530.children && _0x2c4530.children.length > 0) {
        const _0x31236f = _0x4eef83(_0x2c4530.children, _0x359fe7);
        if (_0x31236f) {
          return _0x31236f;
        }
      }
    }
    return null;
  }
  function _0x420136(_0x303168) {
    const _0x111e2b = _0x4eef83(_0x433897.value, _0x303168);
    if (_0x111e2b) {
      _0x440e1a.value.add(_0x303168);
      _0x5bd0b9.value.add(_0x111e2b.docId);
      if (_0x27f12b && _0x111e2b.hasChildren) {
        const _0x579091 = _0x361dca(_0x111e2b);
        for (const _0x19d8de of _0x579091) {
          _0x440e1a.value.add(_0x19d8de.id);
          _0x5bd0b9.value.add(_0x19d8de.docId);
        }
      }
      _0xa2cb5b();
    }
  }
  function _0x122c0d(_0x643da6) {
    const _0x355c08 = _0x4eef83(_0x433897.value, _0x643da6);
    if (_0x355c08) {
      _0x440e1a.value.delete(_0x643da6);
      _0x5bd0b9.value.delete(_0x355c08.docId);
      if (_0x27f12b && _0x355c08.hasChildren) {
        const _0xf9ba4e = _0x361dca(_0x355c08);
        for (const _0x455524 of _0xf9ba4e) {
          _0x440e1a.value.delete(_0x455524.id);
          _0x5bd0b9.value.delete(_0x455524.docId);
        }
      }
      _0xa2cb5b();
    }
  }
  function _0x76a339() {
    _0x50583c(_0x47455b.value, _0x32d0be => {
      _0x440e1a.value.add(_0x32d0be.id);
      _0x5bd0b9.value.add(_0x32d0be.docId);
    });
    _0x4d7a73.value.clear();
  }
  function _0x8e6855() {
    _0x440e1a.value.clear();
    _0x5bd0b9.value.clear();
    _0x4d7a73.value.clear();
  }
  _0x413f2b(_0x440e1a, () => {
    _0xa2cb5b();
  }, {
    deep: true
  });
  return {
    rootNodes: _0x433897,
    filteredRootNodes: _0x47455b,
    statusFilter: _0x29a9b2,
    expandedIds: _0x53d21b,
    selectedIds: _0x440e1a,
    selectedTokens: _0x5bd0b9,
    indeterminateIds: _0x4d7a73,
    stats: _0xa66176,
    toggleExpand: function (_0x2d0a1c) {
      const _0x436848 = _0x4eef83(_0x433897.value, _0x2d0a1c);
      if (_0x436848 && _0x436848.hasChildren) {
        _0x436848.expanded = !_0x436848.expanded;
        if (_0x436848.expanded) {
          _0x53d21b.value.add(_0x2d0a1c);
        } else {
          _0x53d21b.value.delete(_0x2d0a1c);
        }
      }
    },
    toggleSelect: function (_0x3df776) {
      if (_0x440e1a.value.has(_0x3df776)) {
        _0x122c0d(_0x3df776);
      } else {
        _0x420136(_0x3df776);
      }
    },
    expandNode: function (_0x1c315f) {
      const _0x1f5f6e = _0x4eef83(_0x433897.value, _0x1c315f);
      if (_0x1f5f6e && _0x1f5f6e.hasChildren) {
        _0x1f5f6e.expanded = true;
        _0x53d21b.value.add(_0x1c315f);
      }
    },
    collapseNode: function (_0x560329) {
      const _0x2f61cf = _0x4eef83(_0x433897.value, _0x560329);
      if (_0x2f61cf) {
        _0x2f61cf.expanded = false;
        _0x53d21b.value.delete(_0x560329);
      }
    },
    selectNode: _0x420136,
    deselectNode: _0x122c0d,
    selectAll: _0x76a339,
    deselectAll: _0x8e6855,
    toggleSelectAll: function () {
      if (_0xa66176.value.selected === _0xa66176.value.total) {
        _0x8e6855();
      } else {
        _0x76a339();
      }
    },
    getNodeById: function (_0x3a4ad2) {
      return _0x4eef83(_0x433897.value, _0x3a4ad2) || undefined;
    },
    traverse: function (_0x2d0340) {
      _0x50583c(_0x433897.value, _0x2d0340);
    },
    setDocs: function (_0xdce34c) {
      _0x433897.value = _0xdce34c.map(_0x2d5069 => ot(_0x2d5069));
      _0x440e1a.value.clear();
      _0x5bd0b9.value.clear();
      _0x4d7a73.value.clear();
    },
    setStatusFilter: function (_0x745fda) {
      _0x29a9b2.value = new Set(_0x745fda);
    }
  };
}
const rt = new class {
  queue = [];
  currentTask = null;
  running = false;
  events = {};
  session;
  summary;
  bindEvents(_0x32bb5d) {
    this.events = _0x32bb5d || {};
  }
  reset() {
    this.queue = [];
    this.running = false;
    this.currentTask = null;
    this.summary = {
      total: 0,
      completed: 0,
      failed: 0,
      skipped: 0
    };
    this.session?.dispose();
    this.session = null;
  }
  async start(_0xc8b624, _0x4c7941) {
    try {
      if (this.running) {
        return;
      }
      let _0x2f3e34;
      this.reset();
      this.running = true;
      if (_0x4c7941.docx.mode == "upfs") {
        _0x2f3e34 = await _0xc8f8f7();
      }
      const _0x469741 = await _0x19008c();
      await _0x1ff734();
      await this.addTasks(_0xc8b624);
      if (this.queue.length == 0) {
        throw new _0x548513("请至少选择一个文档再进行批量处理");
      }
      while (this.queue.length > 0) {
        const _0x1fb5b3 = this.queue.shift();
        this.currentTask = _0x1fb5b3;
        if (this.running) {
          await this.clipTask(_0x1fb5b3, _0x4c7941, _0x469741);
        } else {
          this.summary.skipped++;
        }
      }
      this.events.onAllComplete(this.summary);
    } catch (_0xe3690d) {
      this.events.onFail(_0xe3690d.message);
    } finally {
      _0x53081f.store.status = "idle";
      this.reset();
    }
  }
  stop() {
    this.running = false;
  }
  async addTasks(_0x314006) {
    for (const _0x11b491 of _0x314006) {
      const _0x1f4d6e = await _0x3e7f6e.getDocById(_0x11b491);
      if (!_0x1f4d6e) {
        this.summary.skipped++;
        continue;
      }
      if (_0x1f4d6e.docType === "folder") {
        continue;
      }
      const _0x51dd06 = {
        id: _0x11b491,
        docId: _0x1f4d6e.docId,
        docType: _0x1f4d6e.docType,
        url: _0x1f4d6e.url,
        topUrl: _0x1f4d6e.topUrl,
        title: _0x1f4d6e.title,
        status: "waiting",
        files: _0x1f4d6e.files || []
      };
      this.queue.push(_0x51dd06);
    }
    this.summary.total = this.queue.length;
  }
  async clipTask(_0xbde30a, _0x50bb5c, _0x4e9e6d) {
    let _0x113f7c;
    let _0x1bb1ee;
    try {
      if (_0xbde30a.status != "waiting") {
        await _0x3e7f6e.updateDoc(_0xbde30a.id, {
          status: "waiting",
          errorMsg: ""
        });
      }
      this.events.onTaskStart(_0xbde30a);
      _0x53081f.store.title = _0xbde30a.title;
      _0x1bb1ee = await _0x39b6b2.createWithUri(_0xbde30a.url, _0xbde30a.topUrl);
      const _0x44be66 = _0x1bb1ee.tab;
      const _0x1aa8f4 = _0x461780[_0xbde30a.docType];
      const _0x42b84a = {
        ...(_0x50bb5c[_0x1aa8f4.category] || {}),
        type: "clip",
        tab: _0x44be66,
        useBatch: true,
        version: _0x4e9e6d
      };
      _0x113f7c = new _0x529c12(_0x42b84a, _0x1bb1ee);
      _0x113f7c.onUpdated(async (_0x40f862, _0x4c3e17) => {
        await this.updateState(_0x4c3e17);
      });
      const _0x59bdd4 = _0x15b130.getProcessor(_0x113f7c);
      await _0x59bdd4.start();
      const _0x834837 = _0x113f7c.state.segments.map(_0x53408c => _0x53408c.exts ? {
        index: _0x53408c.index,
        ..._0x53408c.exts
      } : null).filter(Boolean);
      if (_0x113f7c.state.status === "FAILED") {
        _0xbde30a.status = "failed";
        _0xbde30a.errorMsg = _0x113f7c.state.message || "未知错误";
      } else if (_0x113f7c.state.status === "SUCCESS") {
        _0xbde30a.status = "completed";
        _0xbde30a.errorMsg = undefined;
        _0xbde30a.uploads = _0x834837 || [];
        _0xbde30a.files = _0x113f7c.data.atts || [];
      }
      _0xbde30a.fsUserId = _0x113f7c.data.fsUser?.id;
      _0x3e7f6e.updateDoc(_0xbde30a.id, {
        status: _0xbde30a.status,
        errorMsg: _0xbde30a.errorMsg,
        files: _0xbde30a.files,
        uploads: _0xbde30a.uploads,
        fsUserId: _0xbde30a.fsUserId
      });
      if (_0xbde30a.status == "completed") {
        this.summary.completed++;
      } else if (_0xbde30a.status == "failed") {
        this.summary.failed++;
      }
      this.events.onTaskComplete(_0xbde30a);
    } catch (_0x443fe6) {
      let _0x4739f3 = _0x443fe6?.message || _0x443fe6 || "未知错误";
      _0x3e7f6e.updateDoc(_0xbde30a.id, {
        status: "failed",
        errorMsg: _0x4739f3
      });
      this.summary.failed++;
      _0xbde30a.status = "failed";
      _0xbde30a.errorMsg = _0x4739f3;
      this.events.onTaskComplete(_0xbde30a);
    } finally {
      await _0x1bb1ee?.closeWin();
      _0x113f7c?.stopWatch();
      this.events.onProgress(this.summary.completed + this.summary.skipped + this.summary.failed, this.summary.total);
    }
  }
  async updateState(_0xea0322) {
    const {
      updateState: _0x15738d
    } = ye();
    _0xea0322.showAtt = true;
    _0x15738d(_0xea0322);
  }
}();
const dt = {
  key: 0,
  class: "p-6 bg-white border-b border-gray-100 shrink-0"
};
const ct = {
  class: "flex justify-between items-end mb-3 gap-3"
};
const ut = {
  class: "flex-1"
};
const pt = ["innerHTML"];
const ht = {
  key: 0
};
const ft = ["href"];
const gt = {
  key: 1,
  class: "flex gap-2"
};
const mt = {
  key: 1
};
const xt = ["href"];
const vt = {
  key: 0,
  class: "text-2xl font-black text-green-500 italic"
};
const bt = {
  key: 0,
  class: "w-full text-green-600 rounded-full h-3 overflow-hidden mb-5"
};
const wt = {
  key: 1,
  class: "transition-all duration-500"
};
const yt = {
  class: "flex justify-between text-[11px] font-bold text-gray-400 mb-2 uppercase tracking-tight"
};
const kt = {
  class: "grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto scrollbar-thin pr-1"
};
const Ct = {
  class: "flex justify-between text-[11px] font-bold"
};
const It = {
  key: 0
};
const _t = ["href"];
const Mt = {
  key: 1,
  class: "flex gap-2"
};
const St = ["onClick"];
const jt = {
  key: 1,
  class: "text-blue-500 prog-text"
};
const Tt = {
  class: "h-1 bg-gray-100 rounded-full overflow-hidden bar-container"
};
const Lt = _0x5120bf({
  __name: "clip",
  setup(_0x254411) {
    const {
      state: _0x3ed741
    } = ye();
    const _0x5ced15 = _0x3bb9a6(() => _0x3ed741.value.segments.find(_0x11fbf1 => _0x11fbf1.index === 0));
    const _0x4c793c = _0x3229da => {
      _0x162f0a.pageProxy.openDir({
        id: _0x3229da
      });
    };
    const _0x50a2b4 = _0x3bb9a6(() => _0x3ed741.value.segments.filter(_0x3351ff => _0x3351ff.index !== 0).sort((_0x1deb07, _0x3ae400) => _0x1deb07.index - _0x3ae400.index));
    const _0x4ba79e = _0x3bb9a6(() => _0x50a2b4.value.length > 0);
    return (_0x3cb4a5, _0x1c4ef9) => _0x292cbf(_0x3ed741) ? (_0x4f843f(), _0x28f7f5("div", dt, [_0x3a506c("div", ct, [_0x3a506c("div", ut, [_0x3a506c("p", {
      class: _0x2faa76(["text-sm mt-1 flex justify-between items-center", {
        "text-red-600": _0x292cbf(_0x3ed741).status === "FAILED",
        "text-green-600": _0x292cbf(_0x3ed741).status === "SUCCESS",
        "text-blue-600": _0x292cbf(_0x3ed741).status === "RUNNING"
      }])
    }, [_0x3a506c("span", {
      innerHTML: _0x292cbf(_0x3ed741).message
    }, null, 8, pt), _0x292cbf(_0x5ced15)?.result ? (_0x4f843f(), _0x28f7f5("span", ht, [typeof _0x292cbf(_0x5ced15).result == "string" ? (_0x4f843f(), _0x28f7f5("a", {
      key: 0,
      href: _0x292cbf(_0x5ced15)?.result,
      target: "_blank",
      class: "text-[10px] text-green-600 font-bold hover:underline italic"
    }, "🔗 打开结果", 8, ft)) : (_0x4f843f(), _0x28f7f5("span", gt, [_0x3a506c("a", {
      onClick: _0x1c4ef9[0] ||= _0x53bc60 => {
        _0x981a92 = _0x292cbf(_0x5ced15).result;
        _0x162f0a.pageProxy.openFile({
          id: _0x981a92
        });
        return;
        var _0x981a92;
      },
      href: "#",
      class: "text-[10px] text-green-600 font-bold hover:underline italic"
    }, "🔗 打开文件"), _0x3a506c("a", {
      onClick: _0x1c4ef9[1] ||= _0x4e275d => _0x4c793c(_0x292cbf(_0x5ced15).result),
      href: "#",
      class: "text-[10px] text-green-600 font-bold hover:underline italic"
    }, "🔗 打开目录")]))])) : _0x446193("", true), _0x292cbf(_0x3ed741).status === "FAILED" ? (_0x4f843f(), _0x28f7f5("span", mt, [_0x3a506c("a", {
      class: "text-blue-700 px-2",
      target: "_blank",
      href: ("helps" in _0x3cb4a5 ? _0x3cb4a5.helps : _0x292cbf(_0x32aec1)).qa
    }, "寻求帮助?", 8, xt)])) : _0x446193("", true)], 2)]), _0x292cbf(_0x3ed741).progress ? (_0x4f843f(), _0x28f7f5("div", vt, _0x2d2aa1(_0x292cbf(_0x3ed741).progress) + "% ", 1)) : _0x446193("", true)]), _0x292cbf(_0x3ed741).progress ? (_0x4f843f(), _0x28f7f5("div", bt, [_0x3a506c("div", {
      class: "bg-blue-500 h-full w-0 transition-all duration-300 ease-out",
      style: _0x2e8cc6({
        width: _0x292cbf(_0x3ed741).progress + "%"
      })
    }, null, 4)])) : _0x446193("", true), _0x292cbf(_0x4ba79e) ? (_0x4f843f(), _0x28f7f5("div", wt, [_0x3a506c("div", yt, [_0x3a506c("span", null, "大文档拆分为 " + _0x2d2aa1(_0x292cbf(_0x50a2b4).length) + " 个分段", 1)]), _0x3a506c("div", kt, [(_0x4f843f(true), _0x28f7f5(_0xded01d, null, _0x14e97a(_0x292cbf(_0x50a2b4), _0x4898f0 => {
      _0x4f843f();
      return _0x28f7f5("div", {
        key: _0x4898f0.index,
        class: "bg-white border border-gray-200 p-3 rounded-lg shadow-sm flex flex-col gap-2"
      }, [_0x3a506c("div", Ct, [_0x3a506c("span", {
        class: _0x2faa76(["text-blue-600", {
          "text-red-600": _0x4898f0.isFailed,
          "text-green-600": !_0x4898f0.isFailed
        }])
      }, "Part #" + _0x2d2aa1(_0x4898f0.index) + " " + _0x2d2aa1(_0x4898f0.message), 3), _0x4898f0.result ? (_0x4f843f(), _0x28f7f5("span", It, [typeof _0x4898f0.result == "string" ? (_0x4f843f(), _0x28f7f5("a", {
        key: 0,
        href: _0x4898f0.result,
        target: "_blank",
        class: "text-[10px] text-green-600 font-bold hover:underline italic"
      }, "🔗 打开结果", 8, _t)) : (_0x4f843f(), _0x28f7f5("span", Mt, [_0x3a506c("a", {
        onClick: _0x43b0ed => _0x4c793c(_0x4898f0.result),
        href: "#",
        class: "text-[10px] text-green-600 font-bold hover:underline italic"
      }, "🔗 打开目录", 8, St)]))])) : (_0x4f843f(), _0x28f7f5("span", jt, _0x2d2aa1(_0x4898f0.progress) + "%", 1))]), _0x3a506c("div", Tt, [_0x3a506c("div", {
        class: "bg-blue-500 h-full w-0 bar-fill transition-all",
        style: _0x2e8cc6({
          width: _0x4898f0.progress + "%"
        })
      }, null, 4)])]);
    }), 128))])])) : _0x446193("", true)])) : _0x446193("", true);
  }
});
const Ut = {
  key: 0,
  class: "fixed inset-0 z-100",
  "aria-labelledby": "modal-title",
  role: "dialog",
  "aria-modal": "true"
};
const At = {
  class: "fixed inset-0 z-10 w-screen overflow-y-auto"
};
const Ft = {
  class: "flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0"
};
const Dt = {
  class: "relative transform overflow-hidden rounded-lg bg-white text-left shadow-2xl transition-all sm:my-8 w-[650px] max-h-[80vh] opacity-100 translate-y-4 sm:scale-100 ease-out duration-300"
};
const Vt = {
  class: "bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4 flex flex-col"
};
const Bt = {
  class: "sm:flex sm:items-start"
};
const Et = {
  key: 0,
  class: "mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 sm:mx-0 sm:h-10 sm:w-10"
};
const $t = {
  key: 1,
  class: "mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10"
};
const Ht = {
  class: "mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left"
};
const Zt = {
  class: "text-base font-semibold leading-6 text-gray-900"
};
const Nt = {
  class: "mt-2"
};
const Pt = ["innerHTML"];
const zt = {
  key: 0,
  class: "px-6 pt-4"
};
const Rt = {
  class: "text-md font-bold text-gray-800 mb-4"
};
const qt = {
  class: "bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6"
};
const Gt = ["disabled"];
const Ot = _0x5120bf({
  __name: "Modal",
  props: {
    model: {
      type: Object,
      default: () => ({
        visible: false,
        title: "",
        desc: "",
        isError: false
      })
    },
    current: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      default: 0
    },
    task: {
      type: Object,
      default: null
    }
  },
  emits: ["stop"],
  setup(_0x16daac, {
    emit: _0x8a01ba
  }) {
    const _0x230d63 = _0x16daac;
    const _0x4ba229 = _0x8a01ba;
    const _0x342490 = _0x30a483(false);
    function _0x5f41eb() {
      if (_0x230d63.task) {
        _0x342490.value = true;
        _0x4ba229("stop");
      } else {
        _0x230d63.model.visible = false;
        _0x342490.value = false;
      }
    }
    return (_0x57b8e8, _0x1c08c5) => _0x16daac.model.visible ? (_0x4f843f(), _0x28f7f5("div", Ut, [_0x1c08c5[2] ||= _0x3a506c("div", {
      class: "fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity ease-out duration-300"
    }, null, -1), _0x3a506c("div", At, [_0x3a506c("div", Ft, [_0x3a506c("div", Dt, [_0x3a506c("div", Vt, [_0x3a506c("div", Bt, [_0x16daac.model.isError ? _0x446193("", true) : (_0x4f843f(), _0x28f7f5("div", Et, [...(_0x1c08c5[0] ||= [_0x3a506c("svg", {
      class: "h-6 w-6 text-emerald-600",
      fill: "none",
      viewBox: "0 0 24 24",
      "stroke-width": "1.5",
      stroke: "currentColor"
    }, [_0x3a506c("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      d: "M4.5 12.75l6 6 9-13.5"
    })], -1)])])), _0x16daac.model.isError ? (_0x4f843f(), _0x28f7f5("div", $t, [...(_0x1c08c5[1] ||= [_0x3a506c("svg", {
      class: "h-6 w-6 text-red-600",
      fill: "none",
      viewBox: "0 0 24 24",
      "stroke-width": "1.5",
      stroke: "currentColor"
    }, [_0x3a506c("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.008v.008H12v-.008z"
    })], -1)])])) : _0x446193("", true), _0x3a506c("div", Ht, [_0x3a506c("h3", Zt, _0x2d2aa1(_0x16daac.model.title), 1), _0x3a506c("div", Nt, [_0x3a506c("p", {
      class: "text-sm text-blue-500",
      innerHTML: _0x16daac.model.desc
    }, null, 8, Pt)])])]), _0x16daac.task ? (_0x4f843f(), _0x28f7f5("div", zt, [_0x3a506c("p", Rt, " 正在转存：" + _0x2d2aa1(_0x16daac.task?.title) + " 【第" + _0x2d2aa1(_0x16daac.current + 1) + "个，共" + _0x2d2aa1(_0x16daac.total) + "个】 ", 1)])) : _0x446193("", true), _0x5209f3(Lt)]), _0x3a506c("div", qt, [_0x3a506c("button", {
      type: "button",
      disabled: _0x16daac.task && _0x292cbf(_0x342490),
      class: "btn-hover inline-flex w-full justify-center rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 sm:ml-3 sm:w-auto",
      onClick: _0x5f41eb
    }, _0x2d2aa1(_0x16daac.task ? _0x292cbf(_0x342490) ? "正在停止..." : "停止任务" : "确定"), 9, Gt)])])])])])) : _0x446193("", true);
  }
});
const Wt = new class {
  ensureFileExtension = (_0x19fba4, _0x427fe6) => {
    if ((_0x19fba4 = _0x19fba4.replace(" - 飞书云文档", "")).includes(".")) {
      return _0x19fba4;
    }
    const _0x14c803 = _0x427fe6.split(/[#?]/)[0].split(".");
    if (_0x14c803.length > 1) {
      const _0x1e7526 = _0x14c803.pop()?.toLowerCase();
      if (_0x1e7526 && _0x1e7526.length <= 5) {
        return _0x19fba4 + "." + _0x1e7526;
      }
    }
    return _0x19fba4;
  };
  itemToTask(_0x50fd46) {
    const _0x4e393b = _0x50fd46.index ? _0x50fd46.index + "-" : "";
    const _0x2467e8 = _0x24ea20("" + _0x4e393b + this.ensureFileExtension(_0x50fd46.name, _0x50fd46.url));
    return {
      id: _0x50fd46.id,
      options: {
        url: _0x50fd46.url,
        filename: "MyClipDocs/attachments/" + _0x2467e8,
        saveAs: false,
        headers: _0x50fd46.jssdkSession ? [{
          name: "jssdk-session",
          value: _0x50fd46.jssdkSession
        }] : []
      }
    };
  }
  async download(_0x215de5) {
    const _0x479d0f = _0x215de5.map(_0x9b6fb5 => this.itemToTask(_0x9b6fb5));
    _0x162f0a.pageProxy.addDownloadTasks({
      tasks: _0x479d0f
    });
  }
  async downloadSync(_0x48d1a0) {
    const _0x871481 = this.itemToTask(_0x48d1a0);
    return await _0x162f0a.pageProxy.download({
      src: _0x871481.options.url,
      filename: _0x871481.options.filename,
      headers: _0x871481.options.headers
    });
  }
}();
const Kt = {
  key: 0,
  class: "flex-1 flex flex-col min-h-0 bg-base-100"
};
const Yt = {
  class: "px-5 py-3 flex justify-between items-center border-b border-base-200 bg-base-200/30"
};
const Jt = {
  class: "flex items-center gap-3"
};
const Qt = {
  class: "flex items-center gap-2"
};
const Xt = {
  key: 0,
  class: "badge badge-success"
};
const es = {
  key: 0,
  class: "px-5 gap-2 flex items-center justify-between"
};
const ts = {
  class: "flex items-center w-fit flex-none gap-2"
};
const ss = {
  class: "shrink-0"
};
const ls = {
  value: "waiting"
};
const as = {
  value: "downloading"
};
const ns = {
  value: "success"
};
const os = {
  value: "failed"
};
const is = {
  key: 0,
  class: "flex items-center gap-3"
};
const rs = {
  class: "join border border-base-300 rounded-lg overflow-hidden bg-base-100 shadow-sm"
};
const ds = ["disabled"];
const cs = {
  class: "join-item btn btn-xs btn-ghost no-animation text-[10px] font-bold border-x border-base-200"
};
const us = ["disabled"];
const ps = ["disabled"];
const hs = {
  class: "flex-1 overflow-y-auto scrollbar-thin"
};
const fs = {
  class: "table table-xs w-full"
};
const gs = {
  key: 0,
  class: "bg-base-100 sticky top-0 z-10"
};
const ms = {
  class: "divide-y divide-base-100"
};
const xs = {
  class: "text-center font-mono text-[10px] opacity-30"
};
const vs = {
  class: "max-w-0"
};
const bs = {
  class: "flex items-center gap-2"
};
const ws = ["title"];
const ys = {
  class: "text-center"
};
const ks = {
  key: 0,
  class: "loading loading-infinity loading-xs text-primary"
};
const Cs = {
  key: 1,
  class: "text-success font-bold text-[10px]"
};
const Is = {
  key: 2,
  class: "text-error font-bold text-[10px]"
};
const _s = {
  key: 3,
  class: "opacity-80 text-[10px]"
};
const Ms = {
  class: "text-center"
};
const Ss = ["onClick", "disabled"];
const js = {
  key: 0,
  class: "flex flex-col items-center justify-center py-5 opacity-20"
};
const Ts = {
  class: "text-sm font-bold"
};
const Ls = _0x588c65(_0x5120bf({
  __name: "attachment",
  emits: ["att-update"],
  setup(_0x34181a, {
    emit: _0x5c26c2
  }) {
    const {
      atts: _0xa72f9c,
      state: _0x260445
    } = ye();
    const _0x221da2 = _0x3bb9a6(() => _0xa72f9c.value == null ? "正在提取文件列表..." : _0xa72f9c.value.length === 0 ? "文档中没有附件" : _0x107882.value.length === 0 ? "没有符合条件的附件" : "");
    const _0x396e1d = _0x30a483("all");
    const _0x107882 = _0x3bb9a6(() => _0xa72f9c.value ? _0x396e1d.value === "all" ? _0xa72f9c.value : _0xa72f9c.value.filter(_0x13e527 => (_0x13e527.status || "waiting") === _0x396e1d.value) : []);
    const _0x2cb2d0 = _0x30a483(1);
    const _0x588996 = _0x3bb9a6(() => Math.ceil(_0x107882.value.length / 15));
    const _0x1ca528 = _0x3bb9a6(() => {
      const _0x3334c2 = (_0x2cb2d0.value - 1) * 15;
      return _0x107882.value.slice(_0x3334c2, _0x3334c2 + 15);
    });
    _0x413f2b(_0x396e1d, () => _0x2cb2d0.value = 1);
    const _0x54cf33 = _0x3ae1d2 => (_0xa72f9c.value?.findIndex(_0x26561f => _0x26561f.id === _0x3ae1d2.id) ?? -1) + 1;
    const _0x8eb429 = () => {
      Wt.download(_0x107882.value);
    };
    return (_0x2dc8c3, _0x29e4bb) => _0x292cbf(_0x260445)?.showAtt ? (_0x4f843f(), _0x28f7f5("div", Kt, [_0x3a506c("div", Yt, [_0x3a506c("div", Jt, [_0x29e4bb[5] ||= _0x3a506c("div", {
      class: "p-2 bg-primary/10 rounded-xl"
    }, [_0x3a506c("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      class: "h-5 w-5 text-primary",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, [_0x3a506c("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "2",
      d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    })])], -1), _0x3a506c("div", Qt, [_0x29e4bb[3] ||= _0x3a506c("h3", {
      class: "text-sm font-black tracking-wide text-base-content/90"
    }, "附件中心", -1), _0x292cbf(_0xa72f9c)?.length ? (_0x4f843f(), _0x28f7f5("span", Xt, "共" + _0x2d2aa1(_0x292cbf(_0xa72f9c).length) + "条", 1)) : _0x446193("", true)]), _0x292cbf(_0xa72f9c)?.length > 0 ? (_0x4f843f(), _0x28f7f5("div", es, [_0x3a506c("div", ts, [_0x3a506c("div", ss, _0x2d2aa1(_0x292cbf(_0x107882).length) + "条", 1), _0x5eeb9f(_0x3a506c("select", {
      "onUpdate:modelValue": _0x29e4bb[0] ||= _0x4b3e3a => _0x185acd(_0x396e1d) ? _0x396e1d.value = _0x4b3e3a : null,
      class: "select select-ghost select-xs select-success"
    }, [_0x29e4bb[4] ||= _0x3a506c("option", {
      value: "all"
    }, "全部状态", -1), _0x3a506c("option", ls, _0x2d2aa1(_0x292cbf(_0x2b56ca).waiting), 1), _0x3a506c("option", as, _0x2d2aa1(_0x292cbf(_0x2b56ca).downloading), 1), _0x3a506c("option", ns, _0x2d2aa1(_0x292cbf(_0x2b56ca).success), 1), _0x3a506c("option", os, _0x2d2aa1(_0x292cbf(_0x2b56ca).failed), 1)], 512), [[_0x2aeba2, _0x292cbf(_0x396e1d)]])]), _0x292cbf(_0x588996) > 1 ? (_0x4f843f(), _0x28f7f5("div", is, [_0x3a506c("div", rs, [_0x3a506c("button", {
      class: "join-item btn btn-xs btn-ghost hover:bg-base-200 px-3",
      disabled: _0x292cbf(_0x2cb2d0) === 1,
      onClick: _0x29e4bb[1] ||= _0x2378fb => _0x2cb2d0.value--
    }, " < ", 8, ds), _0x3a506c("span", cs, _0x2d2aa1(_0x292cbf(_0x2cb2d0)) + " / " + _0x2d2aa1(_0x292cbf(_0x588996)), 1), _0x3a506c("button", {
      class: "join-item btn btn-xs btn-ghost hover:bg-base-200 px-3",
      disabled: _0x292cbf(_0x2cb2d0) === _0x292cbf(_0x588996),
      onClick: _0x29e4bb[2] ||= _0x236927 => _0x2cb2d0.value++
    }, " > ", 8, us)])])) : _0x446193("", true)])) : _0x446193("", true)]), _0x292cbf(_0xa72f9c)?.length > 0 ? (_0x4f843f(), _0x28f7f5("button", {
      key: 0,
      onClick: _0x8eb429,
      class: "btn btn-primary btn-sm shadow-lg shadow-primary/20 gap-2 text-xs",
      disabled: _0x292cbf(_0x107882).length === 0 || _0x292cbf(_0x396e1d) === "downloading"
    }, [_0x29e4bb[6] ||= _0x3a506c("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      class: "h-4 w-4",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, [_0x3a506c("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "2",
      d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
    })], -1), _0x5f26fa(" " + _0x2d2aa1(_0x292cbf(_0x396e1d) === "all" ? "下载全部" : "下载所有\"" + _0x292cbf(_0x2b56ca)[_0x292cbf(_0x396e1d)] + "\"附件"), 1)], 8, ps)) : _0x446193("", true)]), _0x3a506c("div", hs, [_0x3a506c("table", fs, [_0x292cbf(_0xa72f9c)?.length > 0 ? (_0x4f843f(), _0x28f7f5("thead", gs, [...(_0x29e4bb[7] ||= [_0x3a506c("tr", {
      class: "border-b border-base-200"
    }, [_0x3a506c("th", {
      class: "bg-base-100 text-center w-12 opacity-40"
    }, "#"), _0x3a506c("th", {
      class: "bg-base-100"
    }, "文件名"), _0x3a506c("th", {
      class: "bg-base-100 w-24 text-center"
    }, "状态"), _0x3a506c("th", {
      class: "bg-base-100 w-20 text-center"
    }, "操作")], -1)])])) : _0x446193("", true), _0x3a506c("tbody", ms, [(_0x4f843f(true), _0x28f7f5(_0xded01d, null, _0x14e97a(_0x292cbf(_0x1ca528), _0x5ebdda => {
      _0x4f843f();
      return _0x28f7f5("tr", {
        key: _0x5ebdda.id,
        class: "hover:bg-primary/5 transition-colors group"
      }, [_0x3a506c("td", xs, _0x2d2aa1(_0x54cf33(_0x5ebdda)), 1), _0x3a506c("td", vs, [_0x3a506c("div", bs, [_0x29e4bb[8] ||= _0x3a506c("span", {
        class: "text-base"
      }, "📄", -1), _0x3a506c("span", {
        class: "truncate font-semibold text-base-content/80",
        title: _0x5ebdda.name
      }, _0x2d2aa1(_0x5ebdda.name), 9, ws)])]), _0x3a506c("td", ys, [_0x5ebdda.status === "downloading" ? (_0x4f843f(), _0x28f7f5("span", ks)) : _0x5ebdda.status === "success" ? (_0x4f843f(), _0x28f7f5("div", Cs, _0x2d2aa1(_0x292cbf(_0x2b56ca).success), 1)) : _0x5ebdda.status === "failed" ? (_0x4f843f(), _0x28f7f5("div", Is, _0x2d2aa1(_0x292cbf(_0x2b56ca).failed), 1)) : (_0x4f843f(), _0x28f7f5("div", _s, _0x2d2aa1(_0x292cbf(_0x2b56ca).waiting), 1))]), _0x3a506c("td", Ms, [_0x3a506c("button", {
        class: "btn btn-ghost btn-xs text-primary font-bold",
        onClick: _0x294b8e => (async _0x4fc0cd => {
          Wt.download([_0x4fc0cd]);
        })(_0x5ebdda),
        disabled: _0x5ebdda.status === "downloading"
      }, _0x2d2aa1(_0x5ebdda.status === "success" ? "重下" : "下载"), 9, Ss)])]);
    }), 128))])]), _0x292cbf(_0x107882).length === 0 ? (_0x4f843f(), _0x28f7f5("div", js, [_0x29e4bb[9] ||= _0x3a506c("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      class: "h-12 w-12 mb-2",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor"
    }, [_0x3a506c("path", {
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "1",
      d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
    })], -1), _0x3a506c("p", Ts, _0x2d2aa1(_0x292cbf(_0x221da2)), 1)])) : _0x446193("", true)])])) : _0x446193("", true);
  }
}), [["__scopeId", "data-v-23c8a850"]]);
const Us = _0x5120bf({
  __name: "att-modal",
  setup(_0x5f2dec, {
    expose: _0x74c8da
  }) {
    const _0x5bf1e1 = _0x30a483(null);
    _0x74c8da({
      open: () => {
        _0x5bf1e1.value?.open();
      }
    });
    return (_0x9f40d2, _0x51d907) => {
      _0x4f843f();
      return _0x1e1fd9(_0x3e349c, {
        ref_key: "modal",
        ref: _0x5bf1e1
      }, {
        title: _0x3a56f6(() => [...(_0x51d907[1] ||= [_0x3a506c("span", {
          class: "font-bold text-lg my-2 text-neutral flex items-center gap-2"
        }, [_0x3a506c("span", {
          class: "icon-[lucide--download]"
        }), _0x5f26fa(" 附件下载 ")], -1)])]),
        default: _0x3a56f6(() => [_0x5209f3(Ls, {
          onAttUpdate: _0x51d907[0] ||= (_0x416900, _0x51af96, _0x3e92f2) => _0x9f40d2.$emit("att-update", _0x416900, _0x51af96, _0x3e92f2)
        })]),
        _: 1
      }, 512);
    };
  }
});
class As {
  manager;
  constructor() {
    this.manager = N.defineItem("local:last-wiki", {
      fallback: null
    });
  }
  static wikiStore = null;
  static getInstance() {
    this.wikiStore ||= new As();
    return this.wikiStore;
  }
  async getWiki() {
    return await this.manager.getValue();
  }
  async setWiki(_0x490826) {
    await this.manager.setValue(_0x490826);
  }
}
const Fs = {
  class: "p-6 flex flex-col h-full"
};
const Ds = {
  class: "bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6"
};
const Vs = {
  class: "flex items-center justify-between mb-2"
};
const Bs = {
  class: "text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold"
};
const Es = {
  role: "tablist",
  class: "tabs tabs-boxed bg-slate-100 p-1 mb-4"
};
const $s = {
  class: "min-h-[80px]"
};
const Hs = {
  key: 0,
  class: "form-control w-full py-2 animate-fade-in"
};
const Zs = {
  class: "flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-lg p-3"
};
const Ns = {
  class: "flex items-center gap-3 overflow-hidden"
};
const Ps = {
  class: "flex flex-col min-w-0"
};
const zs = ["title"];
const Rs = ["disabled"];
const qs = {
  class: "form-control w-full animate-fade-in"
};
const Gs = {
  class: "flex gap-2"
};
const Os = ["disabled"];
const Ws = {
  class: "label py-1"
};
const Ks = {
  key: 0,
  class: "label-text-alt text-red-500"
};
const Ys = {
  key: 1,
  class: "label-text-alt text-gray-400"
};
const Js = {
  class: "form-control w-full animate-fade-in"
};
const Qs = {
  class: "flex gap-2"
};
const Xs = ["disabled"];
const el = {
  class: "label py-1"
};
const tl = {
  class: "label-text-alt text-red-500"
};
const sl = _0x588c65(_0x5120bf({
  __name: "wiki-config",
  props: {
    total: {}
  },
  emits: ["submit"],
  setup(_0x7ef16c, {
    emit: _0x12372c
  }) {
    const _0x527f1d = _0x12372c;
    const _0x261c33 = _0x30a483("exist");
    const _0x41a0f9 = _0x30a483("");
    const _0x204af = _0x30a483("");
    const _0xd82476 = _0x30a483();
    const _0x21750b = _0x30a483();
    const _0x49dc63 = _0x30a483(null);
    _0x49afdb(async () => {
      await (async () => {
        const _0x387e62 = await _0x3abbc3.refreshUser();
        let _0x472da8 = await As.getInstance().getWiki();
        if (_0x472da8) {
          _0x472da8 = await _0x3abbc3.validateSpacePerm(_0x472da8);
          if (_0x472da8 && _0x472da8.createUid === _0x387e62.id) {
            _0x49dc63.value = _0x472da8;
          }
        }
      })();
      if (_0x49dc63.value) {
        _0x261c33.value = "last";
      } else {
        _0x261c33.value = "exist";
      }
    });
    const _0x5f0f57 = _0x30a483(false);
    const _0x1d104c = async () => {
      _0x5f0f57.value = true;
      const _0x3a1966 = await _0x3abbc3.refreshUser();
      let _0x5cf3a1 = null;
      if (_0x261c33.value === "last" && _0x49dc63.value) {
        _0x5cf3a1 = _0x49dc63.value;
      } else if (_0x261c33.value === "new") {
        try {
          _0x5cf3a1 = await _0x3abbc3.createSpace(_0x41a0f9.value);
        } catch (_0x2d0212) {
          _0xd82476.value = _0x2d0212.message;
        }
      } else {
        if (!_0x204af.value.trim()) {
          _0x21750b.value = "知识库链接不能为空";
          return;
        }
        try {
          _0x5cf3a1 = await _0x3abbc3.getSpaceByWikiUrl(_0x204af.value.trim());
        } catch (_0x1f4a4d) {
          _0x21750b.value = "校验知识库链接失败，请确保已登录飞书账号且网络正常";
          return;
        }
        if (!_0x5cf3a1) {
          _0x21750b.value = "知识库链接无效，请输入你当前飞书账号创建的知识库任意文档的链接";
          return;
        }
        if (_0x5cf3a1.createUid !== _0x3a1966.id) {
          _0x21750b.value = "知识库链接无效，此链接不是你当前飞书账号创建的知识库文档";
          return;
        }
        _0x21750b.value = null;
      }
      if (_0x5cf3a1) {
        As.getInstance().setWiki(_0x5cf3a1);
        _0x527f1d("submit", _0x5cf3a1);
      }
      _0x5f0f57.value = false;
    };
    return (_0x88ab4a, _0x1f6e87) => {
      _0x4f843f();
      return _0x28f7f5("div", Fs, [_0x3a506c("div", Ds, [_0x3a506c("div", Vs, [_0x1f6e87[5] ||= _0x3a506c("span", {
        class: "text-sm font-bold text-blue-800 flex items-center gap-1.5"
      }, [_0x3a506c("svg", {
        class: "w-4 h-4",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24"
      }, [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      })]), _0x5f26fa(" 整合规则说明 ")], -1), _0x3a506c("span", Bs, " 可整合文档: " + _0x2d2aa1(_0x7ef16c.total || 0) + " 篇 ", 1)]), _0x1f6e87[6] ||= _0x3a506c("ul", {
        class: "text-xs text-blue-700/80 space-y-1.5 pl-5 list-disc leading-relaxed"
      }, [_0x3a506c("li", null, [_0x5f26fa("仅对 "), _0x3a506c("strong", {
        class: "text-blue-700 font-bold"
      }, "已转存至飞书"), _0x5f26fa(" 的文档进行知识库架构整合。")]), _0x3a506c("li", null, [_0x5f26fa("包含拆分文档时：分段将作为同级节点，其子文档自动挂载于 "), _0x3a506c("span", {
        class: "bg-blue-100 px-1 rounded font-mono text-[10px]"
      }, "#分段1"), _0x5f26fa(" 之下。")]), _0x3a506c("li", null, "原本无层级关系的独立文档，将存放至目标知识库的根目录。"), _0x3a506c("li", null, "如果整合过程中遇到问题，你可以重试整合。"), _0x3a506c("li", {
        class: "text-red-500"
      }, "警告，同一篇文档只能整合到一个知识库。如果你转存时登录的飞书账号与现在不一致，或者多次整合选择的知识库不同，整合过程将会失败（不可逆，谨慎操作）。")], -1)]), _0x3a506c("div", Es, [_0x292cbf(_0x49dc63) ? (_0x4f843f(), _0x28f7f5("button", {
        key: 0,
        role: "tab",
        class: _0x2faa76(["tab text-xs transition-colors flex-1", _0x292cbf(_0x261c33) === "last" ? "tab-active font-bold text-indigo-700" : "font-medium text-gray-500"]),
        onClick: _0x1f6e87[0] ||= _0x4975ae => _0x261c33.value = "last"
      }, "上次使用的知识库", 2)) : _0x446193("", true), _0x3a506c("button", {
        role: "tab",
        class: _0x2faa76(["tab text-xs transition-colors flex-1", _0x292cbf(_0x261c33) === "exist" ? "tab-active font-bold text-indigo-700" : "font-medium text-gray-500"]),
        onClick: _0x1f6e87[1] ||= _0x2dc3f4 => _0x261c33.value = "exist"
      }, "使用已有知识库", 2), _0x3a506c("button", {
        role: "tab",
        class: _0x2faa76(["tab text-xs transition-colors flex-1", _0x292cbf(_0x261c33) === "new" ? "tab-active font-bold text-indigo-700" : "font-medium text-gray-500"]),
        onClick: _0x1f6e87[2] ||= _0x4e51bd => _0x261c33.value = "new"
      }, "新建知识库", 2)]), _0x3a506c("div", $s, [_0x292cbf(_0x261c33) === "last" && _0x292cbf(_0x49dc63) ? (_0x4f843f(), _0x28f7f5("div", Hs, [_0x3a506c("div", Zs, [_0x3a506c("div", Ns, [_0x1f6e87[8] ||= _0x3a506c("div", {
        class: "w-8 h-8 rounded bg-indigo-100 text-indigo-500 flex items-center justify-center shrink-0"
      }, [_0x3a506c("svg", {
        class: "w-4 h-4",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        "stroke-width": "2"
      }, [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      })])], -1), _0x3a506c("div", Ps, [_0x1f6e87[7] ||= _0x3a506c("span", {
        class: "text-[10px] text-indigo-500 font-medium"
      }, "目标知识库：", -1), _0x3a506c("span", {
        class: "text-sm font-bold text-indigo-800 truncate",
        title: _0x292cbf(_0x49dc63).name
      }, _0x2d2aa1(_0x292cbf(_0x49dc63).name), 9, zs)])]), _0x3a506c("button", {
        type: "button",
        onClick: _0x1d104c,
        class: "btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none shadow-sm px-6 shrink-0",
        disabled: _0x292cbf(_0x5f0f57)
      }, "确定", 8, Rs)]), _0x1f6e87[9] ||= _0x3a506c("label", {
        class: "label py-1"
      }, [_0x3a506c("span", {
        class: "label-text-alt text-gray-400"
      }, "将直接整合至您上次使用的该知识库中")], -1)])) : _0x446193("", true), _0x5eeb9f(_0x3a506c("div", qs, [_0x1f6e87[10] ||= _0x3a506c("label", {
        class: "label py-1"
      }, [_0x3a506c("span", {
        class: "label-text text-xs font-medium text-gray-600"
      }, [_0x5f26fa("飞书知识库文档链接 "), _0x3a506c("span", {
        class: "text-red-500"
      }, "*")])], -1), _0x3a506c("div", Gs, [_0x5eeb9f(_0x3a506c("input", {
        type: "text",
        "onUpdate:modelValue": _0x1f6e87[3] ||= _0x5539e5 => _0x185acd(_0x204af) ? _0x204af.value = _0x5539e5 : null,
        placeholder: "https://xxx.feishu.cn/wiki/...",
        class: _0x2faa76(["input input-sm input-bordered flex-1 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors", {
          "input-error": _0x292cbf(_0x21750b)
        }]),
        onKeydown: _0xd6445d(_0x1d104c, ["enter"])
      }, null, 34), [[_0x39a783, _0x292cbf(_0x204af)]]), _0x3a506c("button", {
        type: "button",
        onClick: _0x1d104c,
        class: "btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none shadow-sm px-5 shrink-0",
        disabled: _0x292cbf(_0x5f0f57)
      }, "确定", 8, Os)]), _0x3a506c("label", Ws, [_0x292cbf(_0x21750b) ? (_0x4f843f(), _0x28f7f5("span", Ks, _0x2d2aa1(_0x292cbf(_0x21750b)), 1)) : (_0x4f843f(), _0x28f7f5("span", Ys, "请输入你当前飞书账号创建的知识库任意文档的链接"))])], 512), [[_0xaf5b50, _0x292cbf(_0x261c33) === "exist"]]), _0x5eeb9f(_0x3a506c("div", Js, [_0x1f6e87[11] ||= _0x3a506c("label", {
        class: "label py-1"
      }, [_0x3a506c("span", {
        class: "label-text text-xs font-medium text-gray-600"
      }, [_0x5f26fa("知识库名称 "), _0x3a506c("span", {
        class: "text-red-500"
      }, "*")])], -1), _0x3a506c("div", Qs, [_0x5eeb9f(_0x3a506c("input", {
        type: "text",
        "onUpdate:modelValue": _0x1f6e87[4] ||= _0x2df725 => _0x185acd(_0x41a0f9) ? _0x41a0f9.value = _0x2df725 : null,
        placeholder: "请输入要新建的知识库名称",
        class: _0x2faa76(["input input-sm input-bordered flex-1 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors", {
          "input-error": _0x292cbf(_0xd82476)
        }])
      }, null, 2), [[_0x39a783, _0x292cbf(_0x41a0f9)]]), _0x3a506c("button", {
        type: "button",
        onClick: _0x1d104c,
        class: "btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none shadow-sm px-5 shrink-0",
        disabled: _0x292cbf(_0x5f0f57)
      }, "确定", 8, Xs)]), _0x5eeb9f(_0x3a506c("label", el, [_0x3a506c("span", tl, _0x2d2aa1(_0x292cbf(_0xd82476)), 1)], 512), [[_0xaf5b50, _0x292cbf(_0xd82476)]])], 512), [[_0xaf5b50, _0x292cbf(_0x261c33) === "new"]])])]);
    };
  }
}), [["__scopeId", "data-v-4686e857"]]);
async function ll(_0x338841, _0x592807, _0x2ce6cc, _0x3c11a1, _0xb2012c) {
  if (_0x338841.totalUploads === 0) {
    _0x3c11a1(0, 0, "没有需要处理的文档");
    return;
  }
  let _0x1ae111 = 0;
  await async function _0x49a1ae(_0x455ea6, _0x3b44df) {
    if (!_0x455ea6 || _0x455ea6.length === 0) {
      return;
    }
    const _0x20ef5d = [];
    const _0x18e262 = [];
    const _0x3102b9 = new Set();
    const _0x5072f1 = new Set();
    for (const _0x5f517f of _0x455ea6) {
      if (_0x5f517f.uploads.some(_0x4b0a82 => _0x4b0a82.wikiToken && _0x4b0a82.spaceId && _0x4b0a82.spaceId !== _0x592807)) {
        _0x5f517f.status = "wikierror";
        _0x5f517f.wikiErrorMsg = "跨库移动受限：该文档已在其他知识库中";
        _0x5072f1.add(_0x5f517f);
        _0x3102b9.add(_0x5f517f);
      } else {
        for (let _0x2720ce = 0; _0x2720ce < _0x5f517f.uploads.length; _0x2720ce++) {
          const _0x2eb88c = _0x5f517f.uploads[_0x2720ce];
          if (!_0x2eb88c.wikiToken) {
            _0x20ef5d.push({
              token: _0x2eb88c.token,
              type: _0x2eb88c.type
            });
            _0x18e262.push({
              uploadRef: _0x2eb88c,
              nodeRef: _0x5f517f
            });
            _0x3102b9.add(_0x5f517f);
          }
        }
      }
    }
    if (_0x20ef5d.length > 0) {
      _0x3c11a1(_0x1ae111, _0x338841.totalUploads, "正在请求飞书接口处理 " + _0x20ef5d.length + " 个文档...");
      try {
        const _0x5f4b4d = await async function (_0x4e9311, _0x2e81f5, _0x3c14c7) {
          const _0x189121 = Math.ceil(_0x3c14c7.length / 50);
          const _0x563eb8 = [];
          for (let _0x1042c3 = 0; _0x1042c3 < _0x189121; _0x1042c3++) {
            const _0xfdd1a3 = _0x1042c3 * 50;
            const _0x5a1a64 = Math.min(_0xfdd1a3 + 50, _0x3c14c7.length);
            const _0x1c8931 = _0x3c14c7.slice(_0xfdd1a3, _0x5a1a64);
            const _0x46f453 = await _0x3abbc3.moveDocs2Wiki({
              spaceId: _0x4e9311,
              target: _0x2e81f5,
              docs: _0x1c8931
            });
            const _0x2fdfa7 = _0x1c8931.map(_0x104262 => _0x46f453.get(_0x104262.token) || {
              token: _0x104262.token,
              errorMsg: "移动文档失败",
              status: 8
            });
            _0x563eb8.push(..._0x2fdfa7);
          }
          return _0x563eb8;
        }(_0x592807, _0x3b44df, _0x20ef5d);
        _0x5f4b4d.forEach((_0x40a71b, _0x3dc3a2) => {
          const _0x285e32 = _0x18e262[_0x3dc3a2];
          if (_0x40a71b.wikiToken) {
            _0x285e32.uploadRef.wikiToken = _0x40a71b.wikiToken;
            _0x285e32.uploadRef.spaceId = _0x40a71b.spaceId || _0x592807;
            _0x285e32.uploadRef.target = _0x3b44df;
            _0x285e32.nodeRef.status = "wikicompleted";
            _0x1ae111++;
          } else {
            _0x285e32.nodeRef.status = "wikierror";
            _0x285e32.nodeRef.wikiErrorMsg = (_0x40a71b.errorMsg || "整合接口返回异常") + ":" + _0x40a71b.status;
            _0x5072f1.add(_0x285e32.nodeRef);
            _0x1ae111++;
          }
        });
      } catch (_0x5e93ea) {
        _0x18e262.forEach(_0x3ed775 => {
          _0x3ed775.nodeRef.status = "wikierror";
          _0x3ed775.nodeRef.wikiErrorMsg = _0x5e93ea.message || "网络请求异常，整合失败";
          _0x5072f1.add(_0x3ed775.nodeRef);
          _0x1ae111++;
        });
      }
      if (_0xb2012c && _0x3102b9.size > 0) {
        await _0xb2012c(Array.from(_0x3102b9));
      }
      _0x3c11a1(_0x1ae111, _0x338841.totalUploads, "已处理 " + _0x1ae111 + "/" + _0x338841.totalUploads);
    }
    for (const _0x3a8f7c of _0x455ea6) {
      if (!_0x5072f1.has(_0x3a8f7c) && _0x3a8f7c.children && _0x3a8f7c.children.length > 0 && _0x3a8f7c.uploads && _0x3a8f7c.uploads.length > 0) {
        const _0x40f89d = _0x3a8f7c.uploads.length === 1 ? _0x3a8f7c.uploads[0] : _0x3a8f7c.uploads.filter(_0xf92c8b => _0xf92c8b.wikiToken).reduce((_0x45b876, _0x221b96) => _0x221b96.index < _0x45b876.index ? _0x221b96 : _0x45b876);
        if (_0x40f89d && _0x40f89d.wikiToken) {
          await _0x49a1ae(_0x3a8f7c.children, _0x40f89d.wikiToken);
        }
      }
    }
  }(_0x338841.validTree, _0x2ce6cc);
  _0x3c11a1(_0x338841.totalUploads, _0x338841.totalUploads, "整合任务全部完成");
}
const al = {
  key: 0,
  class: "p-8 flex flex-col items-center justify-center min-h-[320px]"
};
const nl = {
  key: 2,
  class: "p-8 flex flex-col items-center justify-center min-h-[350px]"
};
const ol = {
  class: "text-base font-bold text-gray-800 mb-1 text-center truncate w-full max-w-sm"
};
const il = {
  class: "text-xs text-gray-500 mb-6 font-mono text-center h-4"
};
const rl = {
  class: "w-full max-w-sm bg-gray-100 rounded-full h-2 mb-2 overflow-hidden shadow-inner"
};
const dl = {
  class: "w-full max-w-sm flex justify-between text-xs text-gray-400 font-medium"
};
const cl = {
  class: "text-indigo-600 font-bold"
};
const ul = {
  key: 3,
  class: "p-8 flex flex-col items-center justify-center min-h-[350px]"
};
const pl = {
  class: "text-sm text-gray-500 mb-6 text-center leading-relaxed"
};
const hl = {
  class: "text-emerald-600"
};
const fl = {
  class: "flex gap-3"
};
const gl = ["href"];
const ml = _0x588c65(_0x5120bf({
  __name: "wiki-modal",
  emits: ["success"],
  setup(_0x3ba3b2, {
    expose: _0x4d55dc,
    emit: _0x59a5b7
  }) {
    const _0x2d6eb3 = _0x30a483();
    const _0x567b62 = _0x59a5b7;
    const _0x455a63 = _0x30a483(null);
    const _0x3ab8e4 = _0x30a483("config");
    const _0x1d02a8 = _0x30a483(0);
    const _0x504733 = _0x30a483("");
    const _0x225f67 = _0x30a483("");
    const _0x2feacc = _0x30a483("");
    const _0x57a38d = _0x30a483("#");
    const _0x2916a7 = _0x30a483(0);
    const _0x5816d3 = () => {
      _0x455a63.value?.close();
    };
    _0x4d55dc({
      open: _0x1bc857 => {
        _0x2d6eb3.value = _0x1bc857;
        if (!_0x1bc857 || _0x1bc857.totalDocs <= 0) {
          _0x3ab8e4.value = "empty";
        } else {
          _0x3ab8e4.value = "config";
        }
        _0x455a63.value?.open();
      },
      close: _0x5816d3
    });
    const _0x1d9460 = async _0x1778a3 => {
      const _0x4c009b = await _0x3abbc3.refreshUser();
      _0x2feacc.value = _0x1778a3.name;
      _0x3ab8e4.value = "running";
      _0x225f67.value = "准备就绪";
      try {
        await ll(_0x2d6eb3.value, _0x1778a3.id, _0x1778a3.rootToken, (_0x8b72e1, _0x3715ac, _0x467eed) => {
          _0x504733.value = _0x467eed;
          _0x2916a7.value = _0x8b72e1;
          _0x1d02a8.value = _0x3715ac === 0 ? 100 : _0x8b72e1 / _0x3715ac * 100;
        }, async _0x42a56a => {
          for (const _0x1d540f of _0x42a56a) {
            _0x3e7f6e.updateDoc(_0x1d540f.id, {
              status: _0x1d540f.status,
              wikiErrorMsg: _0x1d540f.wikiErrorMsg,
              uploads: _0x41cabf(_0x1d540f.uploads)
            });
          }
        });
        _0x57a38d.value = "https://" + _0x4c009b.domain + "/wiki/space/" + _0x1778a3.id;
        setTimeout(() => {
          _0x3ab8e4.value = "success";
          _0x567b62("success", _0x57a38d.value);
        }, 500);
      } catch (_0x578693) {
        _0x504733.value = "整理失败";
        _0x225f67.value = _0x578693.message;
      }
    };
    return (_0x1fdf4a, _0x263152) => {
      _0x4f843f();
      return _0x1e1fd9(_0x3e349c, {
        ref_key: "dialogRef",
        ref: _0x455a63,
        "no-close": _0x292cbf(_0x3ab8e4) === "running"
      }, {
        title: _0x3a56f6(() => [...(_0x263152[0] ||= [_0x3a506c("span", {
          class: "font-bold text-lg my-2 text-neutral flex items-center gap-2"
        }, [_0x3a506c("svg", {
          class: "w-5 h-5 text-indigo-600",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "2"
        }, [_0x3a506c("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        })]), _0x5f26fa(" 整合到飞书知识库 ")], -1)])]),
        default: _0x3a56f6(() => [_0x292cbf(_0x3ab8e4) === "empty" ? (_0x4f843f(), _0x28f7f5("div", al, [_0x263152[1] ||= _0x3a506c("div", {
          class: "w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6"
        }, [_0x3a506c("svg", {
          class: "w-8 h-8 text-red-500",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "1.5"
        }, [_0x3a506c("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        })])], -1), _0x263152[2] ||= _0x3a506c("h4", {
          class: "text-lg font-bold text-gray-800 mb-2"
        }, "无可整理的文档，请检查以下情况：", -1), _0x263152[3] ||= _0x3a506c("p", {
          class: "text-sm text-gray-500 mb-8 text-center leading-relaxed"
        }, [_0x5f26fa(" 当前未选中任何文档"), _0x3a506c("br"), _0x5f26fa(" 选中的文档尚未成功转存至飞书"), _0x3a506c("br"), _0x5f26fa(" 选中的文档已经整合到知识库"), _0x3a506c("br"), _0x5f26fa(" 选中的文档转存上传时登录的飞书账号和你当前登录的不一致 ")], -1), _0x3a506c("button", {
          onClick: _0x5816d3,
          class: "btn btn-sm btn-outline px-8"
        }, "关闭")])) : _0x446193("", true), _0x292cbf(_0x3ab8e4) === "config" ? (_0x4f843f(), _0x1e1fd9(sl, {
          key: 1,
          total: _0x292cbf(_0x2d6eb3)?.totalDocs || 0,
          onSubmit: _0x1d9460
        }, null, 8, ["total"])) : _0x446193("", true), _0x292cbf(_0x3ab8e4) === "running" ? (_0x4f843f(), _0x28f7f5("div", nl, [_0x263152[4] ||= _0x3a506c("div", {
          class: "w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-6 shadow-inner relative"
        }, [_0x3a506c("div", {
          class: "absolute inset-0 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"
        }), _0x3a506c("svg", {
          class: "w-8 h-8 text-indigo-600",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "1.5"
        }, [_0x3a506c("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        })])], -1), _0x3a506c("h4", ol, _0x2d2aa1(_0x292cbf(_0x504733)), 1), _0x3a506c("p", il, _0x2d2aa1(_0x292cbf(_0x225f67)), 1), _0x3a506c("div", rl, [_0x3a506c("div", {
          class: "bg-indigo-500 h-2 rounded-full progress-striped transition-all duration-300",
          style: _0x2e8cc6({
            width: _0x292cbf(_0x1d02a8) + "%"
          })
        }, null, 4)]), _0x3a506c("div", dl, [_0x3a506c("span", null, _0x2d2aa1(_0x292cbf(_0x2916a7)) + " / " + _0x2d2aa1(_0x292cbf(_0x2d6eb3)?.totalDocs || 0) + " 篇", 1), _0x3a506c("span", cl, _0x2d2aa1(Math.floor(_0x292cbf(_0x1d02a8))) + "%", 1)])])) : _0x446193("", true), _0x292cbf(_0x3ab8e4) === "success" ? (_0x4f843f(), _0x28f7f5("div", ul, [_0x263152[8] ||= _0x3a506c("div", {
          class: "w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4"
        }, [_0x3a506c("svg", {
          class: "w-8 h-8 text-emerald-600",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24",
          "stroke-width": "2"
        }, [_0x3a506c("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M5 13l4 4L19 7"
        })])], -1), _0x263152[9] ||= _0x3a506c("h4", {
          class: "text-lg font-bold text-gray-800 mb-2"
        }, "整理完成！", -1), _0x3a506c("p", pl, [_0x5f26fa(" 已成功将 " + _0x2d2aa1(_0x292cbf(_0x2d6eb3)?.totalDocs || 0) + " 篇文档整合至知识库: ", 1), _0x3a506c("strong", hl, "《" + _0x2d2aa1(_0x292cbf(_0x2feacc)) + "》", 1), _0x263152[5] ||= _0x5f26fa("。", -1), _0x263152[6] ||= _0x3a506c("br", null, null, -1), _0x263152[7] ||= _0x5f26fa("您可以点击下方链接直接在飞书内查看。 ", -1)]), _0x3a506c("div", fl, [_0x3a506c("button", {
          onClick: _0x5816d3,
          type: "button",
          class: "btn btn-sm btn-outline border-gray-300 text-gray-600 font-normal px-4"
        }, "关闭面板"), _0x3a506c("a", {
          href: _0x292cbf(_0x57a38d),
          target: "_blank",
          class: "btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow-md shadow-emerald-200 gap-1.5"
        }, " 🔗 打开飞书知识库 ", 8, gl)])])) : _0x446193("", true)]),
        _: 1
      }, 8, ["no-close"]);
    };
  }
}), [["__scopeId", "data-v-14e5b6ff"]]);
const xl = {
  key: 0,
  class: "p-5 space-y-1"
};
const vl = {
  class: "flex gap-6 py-3 border-b border-base-200"
};
const bl = {
  class: "flex gap-6 py-3 border-b border-base-200 items-center"
};
const wl = {
  class: "flex gap-6 py-3 items-center"
};
const yl = _0x5120bf({
  __name: "clip-modal",
  props: {
    priceInfo: {}
  },
  emits: ["submit"],
  setup(_0x21054c, {
    expose: _0x409661,
    emit: _0x5adea5
  }) {
    const _0x31a8dd = _0x30a483(null);
    _0x409661({
      open: async () => {
        await _0x478a87();
        _0x31a8dd.value?.open();
      }
    });
    const _0x492d07 = () => {
      _0x31a8dd.value?.close();
    };
    const _0x56301c = _0x56b539();
    const _0x291889 = _0x30a483(null);
    const _0x478a87 = async () => {
      await _0x56301c.load();
      const {
        system: _0x485457,
        setting: _0x2a1121
      } = _0x56301c;
      _0x291889.value = {
        docx: {
          mode: "upfs",
          noAd: _0x2a1121.noAd,
          location: _0x485457,
          noImage: _0x2a1121.noImage,
          compress: _0x2a1121.compress
        },
        file: {
          mode: "local",
          autoDownload: _0x2a1121.autoDownload
        },
        sheet: {
          mode: "excel",
          excelImg: _0x2a1121.excelImg,
          currentSheet: _0x2a1121.currentSheet
        }
      };
    };
    const _0x51cef0 = _0x5adea5;
    const _0x4942fd = () => {
      _0x51cef0("submit", _0x291889.value);
    };
    return (_0x1503ea, _0x17fffc) => {
      _0x4f843f();
      return _0x1e1fd9(_0x3e349c, {
        ref_key: "clipModal",
        ref: _0x31a8dd,
        "no-overlay": ""
      }, {
        title: _0x3a56f6(() => [...(_0x17fffc[3] ||= [_0x3a506c("span", {
          class: "font-bold text-lg my-2 text-neutral flex items-center gap-2"
        }, [_0x3a506c("i", {
          class: "icon-[lucide--sliders-horizontal] w-5 h-5"
        }), _0x5f26fa(" 高级转存参数 ")], -1)])]),
        footer: _0x3a56f6(() => [_0x3a506c("div", {
          class: "bg-base-200/30 px-5 py-4 flex justify-end gap-3 border-t border-base-200"
        }, [_0x3a506c("button", {
          class: "btn btn-ghost",
          onClick: _0x492d07
        }, "取消"), _0x3a506c("button", {
          class: "btn btn-primary px-10",
          onClick: _0x4942fd
        }, "开始执行")])]),
        default: _0x3a56f6(() => [_0x292cbf(_0x291889) ? (_0x4f843f(), _0x28f7f5("div", xl, [_0x3a506c("div", vl, [_0x17fffc[4] ||= _0x3a506c("div", {
          class: "w-1/4 shrink-0"
        }, [_0x3a506c("h4", {
          class: "text-sm font-bold text-neutral underline decoration-primary decoration-2 underline-offset-4"
        }, " 图文文档"), _0x3a506c("p", {
          class: "text-xs text-base-content/60 mt-2 leading-relaxed"
        }, "包含飞书/腾讯/金山/一堂/生财等普通图文文档，思维笔记")], -1), _0x5209f3(_0x31412a, {
          modelValue: _0x292cbf(_0x291889).docx,
          "onUpdate:modelValue": _0x17fffc[0] ||= _0x44a7bc => _0x292cbf(_0x291889).docx = _0x44a7bc,
          "with-warning": ""
        }, null, 8, ["modelValue"])]), _0x3a506c("div", bl, [_0x17fffc[5] ||= _0x3a506c("div", {
          class: "w-1/4 shrink-0"
        }, [_0x3a506c("h4", {
          class: "text-sm font-bold text-neutral"
        }, "表格文档"), _0x3a506c("p", {
          class: "text-xs text-base-content/60 mt-2 leading-relaxed"
        }, "包含飞书电子表格，多维表格")], -1), _0x5209f3(_0xf52a6d, {
          modelValue: _0x292cbf(_0x291889).sheet,
          "onUpdate:modelValue": _0x17fffc[1] ||= _0x2dc5f1 => _0x292cbf(_0x291889).sheet = _0x2dc5f1
        }, null, 8, ["modelValue"])]), _0x3a506c("div", wl, [_0x17fffc[6] ||= _0x3a506c("div", {
          class: "w-1/4 shrink-0"
        }, [_0x3a506c("h4", {
          class: "text-sm font-bold text-neutral"
        }, "文件文档"), _0x3a506c("p", {
          class: "text-xs text-base-content/60 mt-2 leading-relaxed"
        }, "包含飞书文件型文档，飞书妙记视频，一堂视频，腾讯PDF等")], -1), _0x5209f3(_0x169a3, {
          modelValue: _0x292cbf(_0x291889).file,
          "onUpdate:modelValue": _0x17fffc[2] ||= _0x166d42 => _0x292cbf(_0x291889).file = _0x166d42
        }, null, 8, ["modelValue"])]), _0x21054c.priceInfo ? (_0x4f843f(), _0x1e1fd9(_0x278bba, {
          key: 0,
          priceInfo: _0x21054c.priceInfo
        }, null, 8, ["priceInfo"])) : _0x446193("", true)])) : _0x446193("", true)]),
        _: 1
      }, 512);
    };
  }
});
const kl = {
  class: "px-6"
};
const Cl = {
  class: "bg-linear-to-r from-purple-500 to-blue-500 text-white rounded-lg p-5 mb-6 shadow-md flex justify-between items-center"
};
const Il = {
  class: "text-5xl font-extrabold"
};
const _l = {
  class: "text-right"
};
const Ml = {
  class: "text-4xl font-bold text-red-300"
};
const Sl = {
  class: "bg-slate-50 border-gray-100 p-3 m-3 text-xs rounded-b-xl"
};
const jl = {
  class: "p-4 bg-gray-50 border-t border-gray-100 shrink-0"
};
const Tl = {
  class: "grid grid-cols-2 gap-3 mb-3"
};
const Ll = ["href"];
const Ul = ["href"];
const Al = _0x5120bf({
  __name: "low-balance",
  props: {
    priceInfo: {}
  },
  setup(_0x4aa771, {
    expose: _0x745d2e
  }) {
    const _0x134bcf = _0x30a483(null);
    _0x745d2e({
      open: () => {
        _0x134bcf.value?.open();
      }
    });
    return (_0x2a9021, _0x438948) => {
      _0x4f843f();
      return _0x1e1fd9(_0x3e349c, {
        ref_key: "lowBalanceModal",
        ref: _0x134bcf,
        "no-overlay": ""
      }, {
        title: _0x3a56f6(() => [...(_0x438948[0] ||= [_0x3a506c("span", {
          class: "font-bold text-lg my-2 text-neutral flex items-center gap-2"
        }, [_0x3a506c("i", {
          class: "icon-[lucide--sliders-horizontal] w-5 h-5"
        }), _0x5f26fa(" 积分余额不足 ")], -1)])]),
        footer: _0x3a56f6(() => [_0x3a506c("div", jl, [_0x3a506c("div", Tl, [_0x3a506c("a", {
          href: _0x292cbf(_0x4c1f18).baseUrl + "pricing",
          target: "_blank",
          class: "btn btn-outline h-auto py-2"
        }, [...(_0x438948[5] ||= [_0x3a506c("i", {
          class: "icon-[lucide--coins] w-5 h-5"
        }, null, -1), _0x5f26fa(" 购买积分 ", -1)])], 8, Ll), _0x3a506c("a", {
          href: _0x292cbf(_0x4c1f18).baseUrl + "svip",
          target: "_blank",
          class: "btn btn-primary h-auto py-2"
        }, [...(_0x438948[6] ||= [_0x3a506c("i", {
          class: "icon-[lucide--crown] w-5 h-5"
        }, null, -1), _0x5f26fa(" 升级专业版 ", -1)])], 8, Ul)])])]),
        default: _0x3a56f6(() => [_0x3a506c("div", kl, [_0x3a506c("div", Cl, [_0x3a506c("div", null, [_0x438948[1] ||= _0x3a506c("p", {
          class: "text-sm font-medium opacity-70"
        }, "预估消耗积分", -1), _0x3a506c("p", Il, _0x2d2aa1(_0x4aa771.priceInfo.total), 1)]), _0x3a506c("div", _l, [_0x438948[2] ||= _0x3a506c("p", {
          class: "text-sm font-medium opacity-70"
        }, "您的积分余额", -1), _0x3a506c("p", Ml, _0x2d2aa1(_0x4aa771.priceInfo.points), 1)])]), _0x3a506c("div", Sl, [_0x438948[3] ||= _0x3a506c("h5", {
          class: "text-base font-extrabold"
        }, "积分结算详情", -1), _0x5209f3(_0xca3882, {
          priceInfo: _0x4aa771.priceInfo
        }, null, 8, ["priceInfo"])]), _0x438948[4] ||= _0x3a506c("div", {
          class: "mt-6 p-4 bg-secondary/10 border border-secondary/50 rounded-lg flex items-center space-x-3 m-3"
        }, [_0x3a506c("p", null, [_0x5f26fa("💡"), _0x3a506c("span", {
          class: "font-semibold"
        }, "批量转存是专业版功能"), _0x5f26fa("，每篇文档需要消耗基础转存积分和Pro增值积分共计2积分。"), _0x3a506c("span", {
          class: "text-red-500"
        }, "标准版会员免除基础转存积分，SVIP免除所有积分。"), _0x5f26fa("可联系 "), _0x3a506c("a", {
          href: "http://t.me/laiqm8679",
          class: "text-blue-600 font-semibold"
        }, "laiqm8679"), _0x5f26fa(" 补差价升级专业版。")])], -1)])]),
        _: 1
      }, 512);
    };
  }
});
const Fl = {
  class: "flex items-center gap-2 overflow-x-auto px-2 no-scrollbar"
};
const Dl = {
  class: "count-badge text-[10px] bg-white px-1.5 rounded-full border border-slate-200 ml-0.5 text-slate-500"
};
const Vl = {
  class: "count-badge text-[10px] bg-white px-1.5 rounded-full border border-blue-200 ml-0.5 text-blue-500"
};
const Bl = {
  class: "count-badge text-[10px] bg-white px-1.5 rounded-full border border-emerald-200 ml-0.5 text-emerald-500"
};
const El = {
  class: "count-badge text-[10px] bg-white px-1.5 rounded-full border border-red-200 ml-0.5 text-red-500"
};
const $l = {
  class: "count-badge text-[10px] bg-white px-1.5 rounded-full border border-red-200 ml-0.5 text-red-500"
};
const Hl = {
  class: "count-badge text-[10px] bg-white px-1.5 rounded-full border border-emerald-200 ml-0.5 text-emerald-500"
};
const Zl = {
  class: "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6"
};
const Nl = {
  class: "sticky top-20 z-40 mb-4 transition-all duration-300"
};
const Pl = {
  key: 0,
  class: "bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between"
};
const zl = {
  class: "flex items-center gap-3"
};
const Rl = {
  class: "flex items-center gap-2 px-2"
};
const ql = ["checked", "indeterminate"];
const Gl = {
  class: "text-xs text-gray-500"
};
const Ol = {
  class: "text-emerald-600"
};
const Wl = {
  class: "flex items-center gap-2"
};
const Kl = {
  class: "tooltip"
};
const Yl = ["disabled"];
const Jl = {
  class: "tooltip"
};
const Ql = ["disabled"];
const Xl = {
  class: "tooltip"
};
const ea = ["disabled"];
const ta = {
  class: "tooltip"
};
const sa = ["disabled"];
const la = {
  key: 1,
  class: "bg-blue-50 p-4 rounded-lg border border-blue-200 shadow-md flex items-center gap-4"
};
const aa = {
  class: "flex-1"
};
const na = {
  class: "flex justify-between items-end mb-2"
};
const oa = {
  class: "flex items-center gap-2"
};
const ia = {
  key: 0,
  class: "text-xs text-blue-600 font-mono bg-blue-100 px-2 py-0.5 rounded"
};
const ra = {
  key: 0,
  class: "text-xs text-blue-500 font-medium truncate max-w-[200px]"
};
const da = {
  key: 0,
  class: "w-full bg-blue-100 rounded-full h-2.5 overflow-hidden"
};
const ca = {
  class: "border-l border-blue-200 pl-4"
};
const ua = {
  key: 0,
  class: "flex items-center justify-center py-12 text-gray-500"
};
const pa = _0x588c65(_0x5120bf({
  __name: "App",
  setup(_0x57c73c) {
    const _0x4c4e2a = _0x30a483({
      visible: false,
      title: "",
      desc: "",
      isError: false
    });
    function _0x4acffc(_0x228582, _0x3ed11e) {
      _0x4c4e2a.value = {
        visible: true,
        title: _0x228582,
        desc: _0x3ed11e,
        isError: true
      };
    }
    function _0x244c6d(_0x4e81c4, _0x1b0b28) {
      _0x4c4e2a.value = {
        visible: true,
        title: _0x4e81c4,
        desc: _0x1b0b28,
        isError: false
      };
    }
    const _0x46e44a = _0x30a483(true);
    const _0x227d5a = it([], {
      enableCascadeSelect: true
    });
    async function _0x4c0caf() {
      _0x46e44a.value = true;
      try {
        const _0x4bb636 = await _0x3e7f6e.getTree();
        _0x227d5a.setDocs(_0x4bb636);
      } finally {
        _0x46e44a.value = false;
      }
    }
    function _0x6cf2f8(_0x1ebad1) {
      if (_0x43f890.value.has(_0x1ebad1)) {
        _0x43f890.value.delete(_0x1ebad1);
      } else {
        _0x43f890.value.add(_0x1ebad1);
      }
      _0x227d5a.setStatusFilter(_0x43f890.value);
      _0x227d5a.deselectAll();
    }
    const {
      rootNodes: _0x3d667e,
      filteredRootNodes: _0x36eaeb,
      statusFilter: _0x43f890,
      expandedIds: _0x3a1845,
      selectedIds: _0x12de6c,
      selectedTokens: _0x2b905d,
      indeterminateIds: _0x2b0d1d,
      stats: _0x3c922f,
      toggleExpand: _0x45ad8f,
      toggleSelect: _0x6f44c3
    } = _0x227d5a;
    const _0x53ff = _0x3bb9a6(() => _0x3c922f.value.visibleCount > 0 && _0x3c922f.value.selected >= _0x3c922f.value.visibleCount);
    const _0x51332d = _0x3bb9a6(() => _0x3c922f.value.selected > 0 && _0x3c922f.value.selected < _0x3c922f.value.visibleCount);
    function _0x112980() {
      if (_0x53ff.value) {
        _0x227d5a.deselectAll();
      } else {
        _0x227d5a.selectAll();
      }
    }
    async function _0x25a766({
      nodeId: _0x3cf6a1,
      mode: _0x1f6fd9
    }) {
      if (confirm("删除将不可恢复，确定删除吗？")) {
        await _0x3e7f6e.deleteDocs([_0x3cf6a1]);
        await _0x4c0caf();
      }
    }
    async function _0x59c8ec() {
      const _0x8c5126 = Array.from(_0x12de6c.value);
      if (_0x8c5126.length !== 0 && confirm("确定删除选中的 " + _0x8c5126.length + " 项吗？删除后将不可恢复。")) {
        await _0x3e7f6e.deleteDocs(_0x8c5126);
        await _0x4c0caf();
      }
    }
    async function _0x39c711() {
      _0x244c6d("清理快捷方式", "清理工作已经在后台执行...");
      await _0x3abbc3.deleteAllShortCut();
      _0x244c6d("清理快捷方式", "云盘中所有快捷方式已清理");
    }
    const _0x254cf6 = _0x30a483(null);
    function _0x1773df(_0x539558) {
      const _0x5531de = _0x227d5a.getNodeById(_0x539558.id);
      if (_0x5531de) {
        _0x5531de.status = "processing";
      }
      _0x254cf6.value = _0x539558;
    }
    function _0x197670(_0x8a3298) {
      const _0x2197b1 = _0x227d5a.getNodeById(_0x8a3298.id);
      if (_0x2197b1) {
        _0x2197b1.status = _0x8a3298.status;
        _0x2197b1.errorMsg = _0x8a3298.errorMsg || "";
        _0x2197b1.files = _0x8a3298.files;
        _0x2197b1.fsUserId = _0x8a3298.fsUserId;
        _0x2197b1.uploads = _0x8a3298.uploads;
      }
      _0x254cf6.value = null;
    }
    const _0x2d816c = _0x30a483(0);
    const _0xf6964b = _0x30a483(0);
    function _0x36f522(_0xf130a, _0x422d16) {
      _0x2d816c.value = _0xf130a;
      _0xf6964b.value = _0x422d16;
    }
    function _0x5d7d37(_0x5d5765) {
      _0x244c6d("批量任务执行完成", "成功数：" + _0x5d5765.completed + "，失败数：" + _0x5d5765.failed + ", 跳过数：" + _0x5d5765.skipped);
      _0x4f8195.value = false;
      _0x254cf6.value = null;
    }
    function _0x40c81a(_0x40afd5) {
      _0x4acffc("批量任务执行失败", _0x40afd5);
      _0x4f8195.value = false;
      _0x254cf6.value = null;
    }
    const _0x4f8195 = _0x30a483(false);
    function _0x21f699() {
      rt.stop();
      _0x4f8195.value = false;
    }
    function _0x5f244f() {
      const _0x4982c7 = Array.from(_0x12de6c.value);
      if (_0x4982c7.length !== 0) {
        _0x104cc5(_0x4982c7);
      } else {
        _0x4acffc("请选择要查看的文档", "请在文档列表中选择要查看附件的文档");
      }
    }
    function _0x2e6b3f(_0x390cc5) {
      _0x104cc5([_0x390cc5]);
    }
    const _0x11372f = _0x30a483(null);
    const _0x534322 = ye();
    function _0x104cc5(_0x38d51d) {
      _0x534322.atts.value = [];
      for (const _0x502c18 of _0x38d51d) {
        const _0x1aa3b7 = _0x227d5a.getNodeById(_0x502c18);
        if (_0x1aa3b7?.files) {
          _0x534322.atts.value = [..._0x534322.atts.value, ..._0x1aa3b7.files.map(_0x303e88 => ({
            ..._0x303e88,
            docId: _0x502c18
          }))];
        }
      }
      _0x534322.state.value = {
        ..._0x534322.state.value,
        showAtt: true
      };
      _0x11372f.value?.open();
    }
    const _0x2e4b01 = _0x30a483(null);
    const _0x570464 = _0x30a483(null);
    const _0xe44245 = _0x30a483();
    const _0x22cf04 = async () => {
      if (Array.from(_0x12de6c.value).length === 0) {
        _0x4acffc("请选择要剪存的文档", "请在文档列表中选择要剪存的文档");
        return;
      }
      const _0x294c5f = await async function (_0x5db828) {
        let _0xef460e = await _0x4c1f18.batchCheck(_0x5db828.length, _0x5db828);
        if (_0xef460e.isError()) {
          return {
            error: _0xef460e.message
          };
        }
        const _0x2d00e9 = _0xef460e.data;
        const _0x1494ae = {
          name: "基础转存费",
          fee: _0x5db828.length,
          discountName: _0x2d00e9.isSvip ? "SVIP用户减免" : _0x2d00e9.isMember ? "标准会员减免" : "已转/试用文档等减免",
          discountFee: _0x2d00e9.basicDiscount,
          actualFee: _0x5db828.length - _0x2d00e9.basicDiscount
        };
        const _0x48152f = {
          name: "Pro功能费",
          fee: _0x5db828.length,
          discountName: _0x2d00e9.isSvip ? "SVIP用户减免" : "曾扣Pro功能费/试用文档等减免",
          discountFee: _0x2d00e9.proDiscount,
          actualFee: _0x5db828.length - _0x2d00e9.proDiscount
        };
        return {
          count: _0x5db828.length,
          items: [_0x1494ae, _0x48152f],
          points: _0x2d00e9.points || 0,
          total: _0x1494ae.actualFee + _0x48152f.actualFee
        };
      }(Array.from(_0x2b905d.value));
      if (_0x294c5f.error) {
        _0x4acffc("预估价格失败", _0x294c5f.error);
        return;
      }
      _0xe44245.value = _0x294c5f;
      if (_0x294c5f.points < _0x294c5f.total) {
        _0x1b0b88(() => {
          _0x2e4b01.value?.open();
        });
      } else {
        _0x570464.value?.open();
      }
    };
    const _0x404ee9 = _0x2ce027 => {
      const _0x209494 = Array.from(_0x12de6c.value);
      if (_0x209494.length !== 0) {
        _0x244c6d("批量转存中", "执行过程中可能会弹出窗口，请不要干预，否则可能导致执行错误");
        _0x2d816c.value = 0;
        _0xf6964b.value = _0x209494.length;
        _0x4f8195.value = true;
        rt.start(_0x209494, _0x2ce027);
      } else {
        _0x4acffc("请选择要剪存的文档", "请在文档列表中选择要剪存的文档");
      }
    };
    const _0x5bcd03 = _0x30a483(null);
    const _0x46beab = async () => {
      try {
        await _0x19008c();
        const _0x5529f1 = await async function (_0x1c20dc, _0x11e356) {
          let _0x49b555 = 0;
          let _0x45ab6e = 0;
          const _0x2e5f0e = (await _0x3abbc3.currentUser()).id;
          const _0x2c6c6a = function _0x53970d(_0x5246fd) {
            const _0x5e61e9 = [];
            for (const _0x55778e of _0x5246fd) {
              if (_0x11e356.has(_0x55778e.id) && _0x55778e.fsUserId === _0x2e5f0e && _0x55778e.uploads && _0x55778e.uploads.length > 0) {
                const _0x526527 = {
                  ..._0x55778e
                };
                const _0x47e648 = _0x526527.uploads.filter(_0x53aeb4 => !_0x53aeb4.wikiToken);
                _0x49b555 += _0x47e648.length;
                if (_0x47e648.length > 0) {
                  _0x45ab6e++;
                }
                if (_0x55778e.children && _0x55778e.children.length > 0) {
                  _0x526527.children = _0x53970d(_0x55778e.children);
                  _0x526527.hasChildren = _0x526527.children.length > 0;
                } else {
                  _0x526527.children = undefined;
                  _0x526527.hasChildren = false;
                }
                _0x5e61e9.push(_0x526527);
              } else if (_0x55778e.children && _0x55778e.children.length > 0) {
                _0x5e61e9.push(..._0x53970d(_0x55778e.children));
              }
            }
            return _0x5e61e9;
          }(_0x1c20dc);
          return {
            totalUploads: _0x49b555,
            totalDocs: _0x45ab6e,
            validTree: _0x2c6c6a
          };
        }(_0x3d667e.value, _0x12de6c.value);
        _0x5bcd03.value?.open(_0x5529f1);
      } catch (_0x33c6bd) {
        _0x4acffc("整合文档", _0x33c6bd.message);
      }
    };
    const _0x2883a3 = _0x41cbc2 => {};
    _0x49afdb(() => {
      _0x4c0caf();
      rt.bindEvents({
        onTaskStart: _0x1773df,
        onTaskComplete: _0x197670,
        onAllComplete: _0x5d7d37,
        onProgress: _0x36f522,
        onFail: _0x40c81a
      });
    });
    return (_0x38ec39, _0x329a88) => {
      _0x4f843f();
      return _0x28f7f5(_0xded01d, null, [_0x5209f3(_0x1e8048, {
        desc: "批量处理中心"
      }, {
        default: _0x3a56f6(() => [_0x3a506c("div", Fl, [_0x3a506c("div", {
          title: "待处理",
          class: _0x2faa76(["filter-chip flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600 hover:border-slate-300", {
            active: _0x292cbf(_0x43f890).has("waiting"),
            disabled: !_0x292cbf(_0x43f890).has("waiting")
          }]),
          onClick: _0x329a88[0] ||= _0x5658be => _0x6cf2f8("waiting")
        }, [_0x329a88[7] ||= _0x3a506c("span", {
          class: "dot w-1.5 h-1.5 rounded-full bg-slate-400"
        }, null, -1), _0x329a88[8] ||= _0x3a506c("span", {
          class: "text-xs font-bold whitespace-nowrap"
        }, "待处理", -1), _0x3a506c("span", Dl, _0x2d2aa1(_0x292cbf(_0x3c922f).waiting), 1)], 2), _0x3a506c("div", {
          title: "处理中",
          class: _0x2faa76(["filter-chip flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 hover:border-blue-300", {
            active: _0x292cbf(_0x43f890).has("processing"),
            disabled: !_0x292cbf(_0x43f890).has("processing")
          }]),
          onClick: _0x329a88[1] ||= _0x26e441 => _0x6cf2f8("processing")
        }, [_0x329a88[9] ||= _0x3a506c("span", {
          class: "dot w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"
        }, null, -1), _0x329a88[10] ||= _0x3a506c("span", {
          class: "text-xs font-bold whitespace-nowrap"
        }, "处理中", -1), _0x3a506c("span", Vl, _0x2d2aa1(_0x292cbf(_0x3c922f).processing), 1)], 2), _0x3a506c("div", {
          title: "已完成",
          class: _0x2faa76(["filter-chip flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 hover:border-emerald-300", {
            active: _0x292cbf(_0x43f890).has("completed"),
            disabled: !_0x292cbf(_0x43f890).has("completed")
          }]),
          onClick: _0x329a88[2] ||= _0x3cfad8 => _0x6cf2f8("completed")
        }, [_0x329a88[11] ||= _0x3a506c("span", {
          class: "dot w-1.5 h-1.5 rounded-full bg-emerald-500"
        }, null, -1), _0x329a88[12] ||= _0x3a506c("span", {
          class: "text-xs font-bold whitespace-nowrap"
        }, "已完成", -1), _0x3a506c("span", Bl, _0x2d2aa1(_0x292cbf(_0x3c922f).completed), 1)], 2), _0x3a506c("div", {
          title: "失败",
          class: _0x2faa76(["filter-chip flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 hover:border-red-300", {
            active: _0x292cbf(_0x43f890).has("failed"),
            disabled: !_0x292cbf(_0x43f890).has("failed")
          }]),
          onClick: _0x329a88[3] ||= _0x2cf134 => _0x6cf2f8("failed")
        }, [_0x329a88[13] ||= _0x3a506c("span", {
          class: "dot w-1.5 h-1.5 rounded-full bg-red-500"
        }, null, -1), _0x329a88[14] ||= _0x3a506c("span", {
          class: "text-xs font-bold whitespace-nowrap"
        }, "失败", -1), _0x3a506c("span", El, _0x2d2aa1(_0x292cbf(_0x3c922f).failed), 1)], 2), _0x3a506c("div", {
          title: "整合失败",
          class: _0x2faa76(["filter-chip flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 hover:border-red-300", {
            active: _0x292cbf(_0x43f890).has("wikierror"),
            disabled: !_0x292cbf(_0x43f890).has("wikierror")
          }]),
          onClick: _0x329a88[4] ||= _0x58d179 => _0x6cf2f8("wikierror")
        }, [_0x329a88[15] ||= _0x3a506c("span", {
          class: "dot w-1.5 h-1.5 rounded-full bg-red-500"
        }, null, -1), _0x329a88[16] ||= _0x3a506c("span", {
          class: "text-xs font-bold whitespace-nowrap"
        }, "整合失败", -1), _0x3a506c("span", $l, _0x2d2aa1(_0x292cbf(_0x3c922f).wikierror), 1)], 2), _0x3a506c("div", {
          title: "整合成功",
          class: _0x2faa76(["filter-chip flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 hover:border-emerald-300", {
            active: _0x292cbf(_0x43f890).has("wikicompleted"),
            disabled: !_0x292cbf(_0x43f890).has("wikicompleted")
          }]),
          onClick: _0x329a88[5] ||= _0x4d43af => _0x6cf2f8("wikicompleted")
        }, [_0x329a88[17] ||= _0x3a506c("span", {
          class: "dot w-1.5 h-1.5 rounded-full bg-emerald-500"
        }, null, -1), _0x329a88[18] ||= _0x3a506c("span", {
          class: "text-xs font-bold whitespace-nowrap"
        }, "整合成功", -1), _0x3a506c("span", Hl, _0x2d2aa1(_0x292cbf(_0x3c922f).wikicompleted), 1)], 2)])]),
        _: 1
      }), _0x3a506c("main", Zl, [_0x3a506c("div", Nl, [_0x4f8195.value ? (_0x4f843f(), _0x28f7f5("div", la, [_0x329a88[35] ||= _0x3a506c("div", {
        class: "w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0"
      }, [_0x3a506c("svg", {
        class: "w-5 h-5 text-blue-600 animate-spin",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24"
      }, [_0x3a506c("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      })])], -1), _0x3a506c("div", aa, [_0x3a506c("div", na, [_0x3a506c("div", oa, [_0x329a88[33] ||= _0x3a506c("span", {
        class: "text-sm font-bold text-blue-900"
      }, "正在批量转存...", -1), _0xf6964b.value ? (_0x4f843f(), _0x28f7f5("span", ia, "第 " + _0x2d2aa1(_0x2d816c.value + 1) + " 篇 / 共 " + _0x2d2aa1(_0xf6964b.value) + " 篇", 1)) : _0x446193("", true)]), _0x254cf6.value ? (_0x4f843f(), _0x28f7f5("span", ra, "当前：" + _0x2d2aa1(_0x254cf6.value.title), 1)) : _0x446193("", true)]), _0xf6964b.value ? (_0x4f843f(), _0x28f7f5("div", da, [_0x3a506c("div", {
        id: "progress-bar",
        class: "bg-blue-500 h-2.5 rounded-full progress-bar-striped transition-all duration-300",
        style: _0x2e8cc6({
          width: _0x2d816c.value / _0xf6964b.value * 100 + "%"
        })
      }, null, 4)])) : _0x446193("", true)]), _0x3a506c("div", ca, [_0x3a506c("button", {
        onClick: _0x329a88[6] ||= _0x4f5693 => _0x21f699(),
        class: "btn-hover bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 shadow-sm transition-colors"
      }, [...(_0x329a88[34] ||= [_0x3a506c("svg", {
        class: "w-4 h-4",
        fill: "currentColor",
        viewBox: "0 0 20 20"
      }, [_0x3a506c("path", {
        "fill-rule": "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z",
        "clip-rule": "evenodd"
      })], -1), _0x5f26fa(" 停止任务 ", -1)])])])])) : (_0x4f843f(), _0x28f7f5("div", Pl, [_0x3a506c("div", zl, [_0x3a506c("div", Rl, [_0x3a506c("input", {
        type: "checkbox",
        id: "selectAll",
        class: "w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer",
        checked: _0x53ff.value,
        indeterminate: _0x51332d.value,
        onChange: _0x112980
      }, null, 40, ql), _0x329a88[19] ||= _0x3a506c("label", {
        for: "selectAll",
        class: "text-sm font-medium text-gray-700 cursor-pointer"
      }, "全选", -1)]), _0x329a88[22] ||= _0x3a506c("div", {
        class: "h-6 w-px bg-gray-200 mx-2"
      }, null, -1), _0x3a506c("span", Gl, [_0x329a88[20] ||= _0x5f26fa("已选: ", -1), _0x3a506c("b", Ol, _0x2d2aa1(_0x292cbf(_0x227d5a).stats.value.selected), 1), _0x329a88[21] ||= _0x5f26fa(" 篇", -1)])]), _0x3a506c("div", Wl, [_0x3a506c("div", Kl, [_0x329a88[24] ||= _0x3a506c("span", {
        class: "tooltip-content text-xs"
      }, "将选中项进行批量转存", -1), _0x3a506c("button", {
        onClick: _0x22cf04,
        disabled: _0x292cbf(_0x3c922f).selected === 0,
        class: "btn btn-primary"
      }, [...(_0x329a88[23] ||= [_0x3a506c("span", {
        class: "icon-[lucide--clipboard-paste]"
      }, null, -1), _0x5f26fa(" 批量转存 ", -1)])], 8, Yl)]), _0x5209f3(yl, {
        ref_key: "clipModal",
        ref: _0x570464,
        priceInfo: _0xe44245.value,
        onSubmit: _0x404ee9
      }, null, 8, ["priceInfo"]), _0xe44245.value ? (_0x4f843f(), _0x1e1fd9(Al, {
        key: 0,
        ref_key: "lowBalanceModal",
        ref: _0x2e4b01,
        priceInfo: _0xe44245.value
      }, null, 8, ["priceInfo"])) : _0x446193("", true), _0x3a506c("div", Jl, [_0x329a88[26] ||= _0x3a506c("span", {
        class: "tooltip-content text-xs"
      }, "查看下载选中项中的附件（仅转存成功后的文档才有）", -1), _0x3a506c("button", {
        onClick: _0x5f244f,
        disabled: _0x292cbf(_0x3c922f).selected === 0,
        class: "btn btn-secondary btn-outline"
      }, [...(_0x329a88[25] ||= [_0x3a506c("span", {
        class: "icon-[lucide--download]"
      }, null, -1), _0x5f26fa(" 下载附件 ", -1)])], 8, Ql)]), _0x3a506c("div", Xl, [_0x329a88[28] ||= _0x3a506c("span", {
        class: "tooltip-content text-xs"
      }, "整合选中项中已经转存到飞书完毕的到飞书知识库", -1), _0x3a506c("button", {
        onClick: _0x46beab,
        disabled: _0x292cbf(_0x3c922f).selected === 0,
        class: "btn btn-success btn-outline"
      }, [...(_0x329a88[27] ||= [_0x3a506c("span", {
        class: "icon-[lucide--book-open]"
      }, null, -1), _0x5f26fa(" 整合知识库 ", -1)])], 8, ea)]), _0x3a506c("div", ta, [_0x329a88[30] ||= _0x3a506c("span", {
        class: "tooltip-content text-xs"
      }, "从列表中移除选中项", -1), _0x3a506c("button", {
        class: "btn btn-outline btn-error",
        disabled: _0x292cbf(_0x3c922f).selected === 0,
        onClick: _0x59c8ec
      }, [...(_0x329a88[29] ||= [_0x3a506c("span", {
        class: "icon-[lucide--trash-2]"
      }, null, -1), _0x5f26fa(" 删除选中 ", -1)])], 8, sa)]), _0x3a506c("div", {
        class: "tooltip"
      }, [_0x329a88[32] ||= _0x3a506c("span", {
        class: "tooltip-content text-xs"
      }, "清理云盘中所有快捷方式，注意是所有", -1), _0x3a506c("button", {
        class: "btn btn-soft btn-warning",
        onClick: _0x39c711
      }, [...(_0x329a88[31] ||= [_0x3a506c("span", {
        class: "icon-[lucide--trash-2]"
      }, null, -1), _0x5f26fa(" 清理快捷方式 ", -1)])])])])]))]), _0x46e44a.value ? (_0x4f843f(), _0x28f7f5("div", ua, [...(_0x329a88[36] ||= [_0x3a506c("svg", {
        class: "animate-spin w-6 h-6 mr-2",
        fill: "none",
        viewBox: "0 0 24 24"
      }, [_0x3a506c("circle", {
        class: "opacity-25",
        cx: "12",
        cy: "12",
        r: "10",
        stroke: "currentColor",
        "stroke-width": "4"
      }), _0x3a506c("path", {
        class: "opacity-75",
        fill: "currentColor",
        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      })], -1), _0x5f26fa(" 加载中... ", -1)])])) : (_0x4f843f(), _0x1e1fd9(nt, {
        key: 1,
        running: _0x4f8195.value,
        "root-nodes": _0x292cbf(_0x36eaeb),
        "expanded-ids": _0x292cbf(_0x3a1845),
        "selected-ids": _0x292cbf(_0x12de6c),
        "indeterminate-ids": _0x292cbf(_0x2b0d1d),
        onToggleExpand: _0x292cbf(_0x227d5a).toggleExpand,
        onToggleSelect: _0x292cbf(_0x227d5a).toggleSelect,
        onDelete: _0x25a766,
        onDownload: _0x2e6b3f
      }, null, 8, ["running", "root-nodes", "expanded-ids", "selected-ids", "indeterminate-ids", "onToggleExpand", "onToggleSelect"]))]), _0x5209f3(Ot, {
        model: _0x4c4e2a.value,
        current: _0x2d816c.value,
        total: _0xf6964b.value,
        task: _0x254cf6.value,
        onStop: _0x21f699
      }, null, 8, ["model", "current", "total", "task"]), _0x5209f3(Us, {
        ref_key: "attModal",
        ref: _0x11372f
      }, null, 512), _0x5209f3(ml, {
        ref_key: "wikiModal",
        ref: _0x5bcd03,
        onSuccess: _0x2883a3
      }, null, 512)], 64);
    };
  }
}), [["__scopeId", "data-v-ef1335dd"]]);
const ha = new class extends _0x32ce11 {
  constructor(_0x5d16de) {
    super();
    this.manager = _0x5d16de;
  }
  manager;
  async updateAttStatus(_0x72bd16) {
    const {
      atts: _0x3233aa
    } = ye();
    const {
      id: _0x2e8378,
      status: _0x311f30
    } = _0x72bd16;
    const _0x3226cc = _0x3233aa.value?.find(_0x51aed2 => _0x51aed2.id === _0x2e8378);
    if (!_0x3226cc) {
      return;
    }
    _0x3226cc.status = _0x311f30;
    const _0x13842e = _0x3226cc.docId;
    if (!_0x13842e) {
      return;
    }
    const _0x169ab2 = await _0x3e7f6e.getDocById(_0x13842e);
    if (_0x169ab2) {
      await _0x3e7f6e.updateDoc(_0x13842e, {
        files: _0x169ab2.files?.map(_0x3c8665 => _0x3c8665.id === _0x2e8378 ? {
          ..._0x3c8665,
          status: _0x311f30
        } : _0x3c8665) || []
      });
    }
  }
}(rt);
const fa = new class {
  queue = [];
  activeCount = 0;
  maxConcurrency;
  processingIds = new Set();
  onStatusChange = null;
  constructor(_0x25ed6a = 3) {
    this.maxConcurrency = _0x25ed6a;
  }
  setConcurrency(_0x251ba5) {
    this.maxConcurrency = _0x251ba5;
    this.next();
  }
  addTasks(_0x219a0d) {
    for (const _0x4f4008 of _0x219a0d) {
      if (!this.processingIds.has(_0x4f4008.id)) {
        this.processingIds.add(_0x4f4008.id);
        this.queue.push(_0x4f4008);
        this.emit(_0x4f4008, "waiting");
      }
    }
    this.next();
  }
  next() {
    while (this.activeCount < this.maxConcurrency && this.queue.length > 0) {
      const _0x21a96b = this.queue.shift();
      this.execute(_0x21a96b);
    }
  }
  async execute(_0x28efa9) {
    this.activeCount++;
    this.emit(_0x28efa9, "downloading");
    try {
      const _0x3bdf33 = await _0x463bdb.downloads.download(_0x28efa9.options);
      const _0x594168 = _0x27b575 => {
        if (_0x27b575.id === _0x3bdf33) {
          if (_0x27b575.state?.current === "complete") {
            _0x48b7f7("success");
          } else if (_0x27b575.error) {
            _0x48b7f7("failed");
          }
        }
      };
      const _0x48b7f7 = _0x28ab59 => {
        _0x463bdb.downloads.onChanged.removeListener(_0x594168);
        this.finalizeTask(_0x28efa9, _0x28ab59);
      };
      _0x463bdb.downloads.onChanged.addListener(_0x594168);
    } catch (_0x33fee1) {
      this.finalizeTask(_0x28efa9, "failed");
    }
  }
  finalizeTask(_0x547c89, _0x2f0335) {
    this.activeCount--;
    this.processingIds.delete(_0x547c89.id);
    this.emit(_0x547c89, _0x2f0335);
    this.next();
  }
  emit(_0x54a5b5, _0x5e04da) {
    this.update(_0x54a5b5, _0x5e04da);
  }
  isProcessing(_0x2e1c3e) {
    return this.processingIds.has(_0x2e1c3e);
  }
  async update(_0x3ee763, _0x263e40) {
    if (_0x3ee763.tab) {
      return await _0x162f0a.contentProxy.callGuest({
        module: _0x32ce11.$id,
        method: "updateAttStatus",
        data: {
          id: _0x3ee763.id,
          status: _0x263e40
        }
      }, _0x3ee763.tab);
    }
    _0x162f0a.updater.updateAttStatus({
      id: _0x3ee763.id,
      status: _0x263e40
    });
  }
}(50);
const ga = new class {
  mainScriptPath = "content-scripts/content.js";
  topScriptPath = "content-scripts/top.js";
  async mainInjected(_0x5ae991) {
    try {
      return (await _0x162f0a.contentProxy.ping(_0x5ae991)) === "pong";
    } catch (_0x415d05) {
      return false;
    }
  }
  async ensureMainContentScriptInjected(_0x1d8c9f) {
    let _0x483cc2 = await this.mainInjected(_0x1d8c9f);
    if (!_0x483cc2 && (await this.injectMainContentScript(_0x1d8c9f), await _0x2e785c(2000), _0x483cc2 = await this.mainInjected(_0x1d8c9f), !_0x483cc2)) {
      throw new _0x548513("执行失败，请刷新页面重试");
    }
  }
  async injectMainContentScript(_0x2908a6) {
    const _0x253ea7 = !!_0x2908a6.frameId;
    const _0x2ed4d5 = _0x253ea7 ? [_0x2908a6.frameId] : undefined;
    await _0x463bdb.scripting.executeScript({
      target: {
        tabId: _0x2908a6.tabId,
        frameIds: _0x2ed4d5
      },
      files: [this.mainScriptPath]
    });
    if (_0x253ea7) {
      await _0x463bdb.scripting.executeScript({
        target: {
          tabId: _0x2908a6.tabId
        },
        files: [this.topScriptPath]
      });
    }
  }
}();
const ma = {
  getAuthData: async _0x57f00d => {
    try {
      const _0x1d6823 = ((await _0x463bdb.cookies.getAll({
        url: _0x57f00d.url
      })) || []).reduce((_0x1e627e, _0x22a4ff) => {
        _0x1e627e[_0x22a4ff.name] = _0x22a4ff.value;
        return _0x1e627e;
      }, {});
      const _0x5ab533 = {
        cookie: _0x1d6823,
        storage: (_0x57f00d.id ? await _0x162f0a.storageProxy.getStorage({
          tabId: _0x57f00d.id
        }) : {}) || {}
      };
      if (_0x57f00d.frameUrl) {
        const _0x5797a5 = ((await _0x463bdb.cookies.getAll({
          url: _0x57f00d.frameUrl || ""
        })) || []).reduce((_0x2132ff, _0x2c8dc3) => {
          _0x2132ff[_0x2c8dc3.name] = _0x2c8dc3.value;
          return _0x2132ff;
        }, {});
        _0x5ab533.frame = {
          cookie: _0x5797a5
        };
      }
      return _0x5ab533;
    } catch (_0x348e55) {
      return null;
    }
  },
  getFsCsrf: async ({
    domain: _0x195dc1
  }) => {
    const _0x3c1155 = await _0x463bdb.cookies.getAll({
      url: _0x195dc1
    });
    return _0x3c1155?.find(_0x3ac914 => _0x3ac914.name === "_csrf_token")?.value || "";
  },
  ensureMainContentScriptInjected: async _0x2b31cb => {
    await ga.ensureMainContentScriptInjected(_0x2b31cb);
  },
  addDownloadTasks: async _0x1f3ba2 => {
    const {
      tasks: _0x239cb0,
      sender: _0x47c3d9
    } = _0x1f3ba2;
    if (_0x47c3d9?.tab) {
      _0x239cb0.forEach(_0x37b9be => {
        _0x37b9be.tab = {
          tabId: _0x47c3d9.tab.id,
          frameId: _0x47c3d9.frameId
        };
      });
    }
    await fa.addTasks(_0x239cb0);
  },
  download: async _0x1dd44b => {
    const {
      src: _0x50ceb8,
      filename: _0x282945,
      headers: _0x52f13b
    } = _0x1dd44b;
    return await _0x463bdb.downloads.download({
      url: _0x50ceb8,
      filename: _0x282945,
      headers: _0x52f13b
    });
  },
  openFile: async _0x37ac1d => {
    const {
      id: _0xd919cc
    } = _0x37ac1d;
    await _0x463bdb.downloads.open(_0xd919cc);
  },
  openDir: async _0x294e9 => {
    const {
      id: _0x46f6c1
    } = _0x294e9;
    await _0x463bdb.downloads.show(_0x46f6c1);
  },
  heartbeat: async () => {}
};
_0x162f0a.addContentService();
_0x162f0a.addPageService();
_0x22be20(_0x32ce11, ha);
_0x22be20(_0x433f6f, ma);
const xa = _0x57f6a3();
_0xd6fcde(pa).use(xa).mount("#app");