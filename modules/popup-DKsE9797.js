import { i as _0x247eba, A as _0x5b441d, x as _0x522b0f, d as _0x364bb7, t as _0x1bbc76, a as _0x1f95f1, s as _0x315c8a, f as _0x2bb809, D as _0x2a818e, e as _0x10400e, C as _0x10bc63 } from "./server-1qW-4ieX.js";
import { c as _0x4aa61b, n as _0x2160bf, E as _0x1a009e, i as _0x17caa9, J as _0x59a0d0, h as _0x23c022, m as _0x498a7f, a0 as _0x5890ca, S as _0x2e458c, P as _0x524eb7, A as _0x165646, f as _0x5d761b, l as _0x49268b, O as _0x1f6c87, F as _0x132ea7, H as _0x4eb52e, N as _0x459d5, o as _0x5299f5, y as _0x584478, d as _0x46b590, I as _0x4ad164, v as _0x37ea67, a1 as _0x19c73f, Z as _0x5e375c, s as _0x12e98e, t as _0x872567, g as _0x3b5cca, V as _0x512689, z as _0x414a8f, k as _0xb5615e, $ as _0x474866, x as _0x330c1, L as _0x4951cb, j as _0x535596, e as _0x22614c } from "./vendor-modules-Bfm1VIhr.js";
import { _ as _0x1096fa } from "./main-Cldc3oo0.js";
import { u as _0x281a7d } from "./use-site-CUCsV7uU.js";
import { l as _0x27e4b4 } from "./logo-CHS6UP4E.js";
import { t as _0x591134, T as _0x239f6c, a as _0x5c30c9 } from "./task-Bqnnoby-.js";
import { _ as _0x477daf, f as _0x494100, a as _0x1916ec, b as _0x4c3985, c as _0x19f076, P as _0x4ddd98 } from "./price-CQlYQ-AW.js";
import { D as _0x5e5963, a as _0x54da5c, u as _0x4d8321 } from "./pro-Dc6CYB7U.js";
import { a as _0x439fdc } from "./adapter-factory-C_YhyefJ.js";
import { verifyLicense } from "../client/license.js";
const ie = new class {
  mutexPromise = null;
  async ensureOffscreen() {
    this.mutexPromise ||= (async () => {
      try {
        await this.executeCheckAndRecovery();
      } finally {
        this.mutexPromise = null;
      }
    })();
    return this.mutexPromise;
  }
  async executeCheckAndRecovery() {
    if (await this.exist()) {
      if (await this.ping()) {
        return;
      }
      await this.close();
    }
    await this.safeSetup();
    let _0x19493e = 3;
    while (_0x19493e > 0 && (await _0x247eba(200), !(await this.ping()))) {
      _0x19493e--;
      if (_0x19493e === 0) {
        throw _0x5b441d.environmentError();
      }
    }
  }
  async ping() {
    try {
      return (await Promise.race([_0x522b0f.offscreenProxy.ping(), new Promise((_0x3b3959, _0x12752d) => setTimeout(() => _0x12752d(new Error("Ping timeout")), 2000))])) === "pong";
    } catch (_0x51b6fc) {
      return false;
    }
  }
  async exist() {
    return (await _0x4aa61b.runtime.getContexts({
      contextTypes: ["OFFSCREEN_DOCUMENT"]
    })).length > 0;
  }
  async close() {
    try {
      await _0x4aa61b.offscreen.closeDocument();
    } catch (_0x1d7699) {}
  }
  async safeSetup(_0x24b0c1 = 0) {
    try {
      await this.setup();
    } catch (_0x46bb0c) {
      await this.close();
      await _0x247eba(200);
      if (_0x24b0c1 < 2) {
        return this.safeSetup(_0x24b0c1 + 1);
      }
      throw _0x46bb0c;
    }
  }
  async setup() {
    if (!(await this.exist())) {
      await chrome.offscreen.createDocument({
        url: "worker-dom.html",
        reasons: ["DOM_PARSER", "LOCAL_STORAGE"],
        justification: "Ensuring stable communication for background tasks"
      });
    }
  }
}();
const ce = {
  class: "w-full"
};
const ue = {
  key: 0,
  class: "px-4 h-10 flex items-center justify-between shrink-0 z-20 sticky top-0 bg-neutral text-neutral-content backdrop-blur-md"
};
const de = {
  key: 1,
  class: "h-12 bg-white border-t border-gray-200 grid grid-cols-3 shrink-0 z-30"
};
const pe = _0x1096fa(_0x2160bf({
  __name: "layout",
  setup: _0x4df1fe => (_0x34feae, _0x15bf28) => {
    _0x1a009e();
    return _0x17caa9("div", ce, [_0x34feae.$slots.header ? (_0x1a009e(), _0x17caa9("header", ue, [_0x59a0d0(_0x34feae.$slots, "header", {}, undefined, true)])) : _0x23c022("", true), _0x498a7f(_0x2e458c(_0x524eb7), {
      element: "main",
      options: {
        overflow: {
          y: "scroll",
          x: "hidden"
        },
        scrollbars: {
          autoHide: true
        }
      },
      defer: ""
    }, {
      default: _0x5890ca(() => [_0x59a0d0(_0x34feae.$slots, "default", {}, undefined, true)]),
      _: 3
    }), _0x34feae.$slots.foot ? (_0x1a009e(), _0x17caa9("footer", de, [_0x59a0d0(_0x34feae.$slots, "foot", {}, undefined, true)])) : _0x23c022("", true)]);
  }
}), [["__scopeId", "data-v-c1e03ec3"]]);
const me = {
  class: "flex-1 leading-none flex gap-3"
};
const xe = {
  class: "font-bold text-[14px] flex gap-1"
};
const fe = {
  class: "text-[10px] scale-95 origin-left mt-0.5"
};
const be = _0x1096fa(_0x2160bf({
  __name: "header",
  setup(_0x173d18) {
    const _0xaf8800 = _0x281a7d();
    const _0x436ada = () => {
      const _0x153e8b = _0x4aa61b.runtime.getURL("/options.html");
      _0x4aa61b.tabs.create({
        url: _0x153e8b
      });
    };
    const _0x37d7c3 = _0x4eb52e(false);
    function _0x2632f4() {
      _0x4aa61b.tabs.create({
        url: _0x364bb7.baseUrl + "download"
      });
    }
    function _0x2ee0e7() {
      _0x4aa61b.runtime.reload();
    }
    _0x165646(() => {});
    return (_0x23d5f3, _0x3ef1b4) => {
      _0x1a009e();
      return _0x17caa9(_0x132ea7, null, [_0x5d761b("div", me, [_0x5d761b("h1", xe, [_0x498a7f(_0x27e4b4, {
        class: "w-4 h-4"
      }), _0x49268b(_0x1f6c87(_0x2e458c(_0xaf8800).site.name), 1)]), _0x5d761b("span", fe, "v " + _0x1f6c87(_0x2e458c(_0xaf8800).version), 1), _0x2e458c(_0x37d7c3) ? (_0x1a009e(), _0x17caa9("button", {
        key: 0,
        onClick: _0x2632f4,
        class: "ml-1 flex items-center gap-0.5 bg-linear-to-r from-red-500 to-orange-500 text-white px-1.5 py-[2px] rounded-full text-[8px] font-bold shadow-md shadow-red-500/20 animate-hop hover:scale-105 transition-transform cursor-pointer"
      }, [...(_0x3ef1b4[0] ||= [_0x5d761b("span", {
        class: "icon-[lucide--arrow-up]"
      }, null, -1), _0x49268b(" 升级插件 ", -1)])])) : _0x23c022("", true)]), _0x5d761b("div", {
        class: "flex-none flex gap-8"
      }, [_0x5d761b("button", {
        onClick: _0x436ada,
        class: "text-gray-400 hover:text-gray-100 transition cursor-pointer",
        title: "设置"
      }, [...(_0x3ef1b4[2] ||= [_0x5d761b("span", {
        class: "icon-[fa7-solid--cog] text-base"
      }, null, -1)])])])], 64);
    };
  }
}), [["__scopeId", "data-v-423b84fe"]]);
const ge = _0x4eb52e(null);
const he = () => ({
  userRef: ge,
  open: () => {
    ge.value?.open();
  },
  close: () => {
    ge.value?.close();
  }
});
const ve = _0x2160bf({
  __name: "foot",
  setup(_0x77ca36) {
    function _0x3227a4() {
      _0x4aa61b.tabs.create({
        url: _0x364bb7.baseUrl + "url/help"
      });
    }
    return (_0x375d58, _0x5d761e) => {
      _0x1a009e();
      return _0x17caa9(_0x132ea7, null, [_0x5d761b("button", {
        onClick: _0x3227a4,
        class: "flex flex-col items-center justify-center gap-1 text-red-400 hover:text-red-600 transition-colors cursor-pointer"
      }, [...(_0x5d761e[0] ||= [_0x5d761b("span", {
        class: "icon-[lucide--circle-help] text-xl"
      }, null, -1), _0x5d761b("span", {
        class: "text-[9px] font-bold"
      }, "教程", -1)])])], 64);
    };
  }
});
const ye = {
  class: "flex items-center gap-1.5 text-orange-800 text-[11px] truncate"
};
const we = {
  class: "truncate"
};
const ke = _0x2160bf({
  __name: "notice",
  setup(_0xce7a2b) {
    const _0x1b5e98 = _0x4eb52e({
      title: "",
      url: ""
    });
    function _0x5d3064() {
      if (_0x1b5e98.value.url) {
        _0x4aa61b.tabs.create({
          url: _0x1b5e98.value.url,
          active: true
        });
      }
    }
    _0x165646(() => {});
    return (_0x508e53, _0x4f93f1) => _0x2e458c(_0x1b5e98).title ? (_0x1a009e(), _0x17caa9("div", {
      key: 0,
      onClick: _0x5d3064,
      class: "bg-orange-50/80 text-orange-800 px-3 py-1.5 text-[10px] flex items-center justify-between cursor-pointer hover:bg-orange-100 transition-colors shrink-0"
    }, [_0x5d761b("div", ye, [_0x4f93f1[0] ||= _0x5d761b("span", {
      class: "icon-[fa7-solid--bullhorn] text-orange-500 shrink-0"
    }, null, -1), _0x5d761b("span", we, _0x1f6c87(_0x2e458c(_0x1b5e98).title), 1)]), _0x4f93f1[1] ||= _0x5d761b("span", {
      class: "icon-[fa7-solid--chevron-right] text-orange-400"
    }, null, -1)])) : _0x23c022("", true);
  }
});
const _e = _0x459d5.defineItem("local:user", {
  fallback: null
});
const Ce = _0x5299f5("auth", () => {
  console.log('[Auth] Store created');
  const _0x432020 = _0x4eb52e({
    id: "local-auto-user",
    name: "Local User",
    email: "local@example.invalid",
    token: "local-auto-token",
    points: 999999999,
    isMember: true,
    isSvip: true
  });
  const _0x318a9b = _0x4eb52e(false);
  const _0x43e987 = _0x4eb52e(true);
  const _0x9386ff = async () => {};
  return {
    user: _0x432020,
    isInitialized: _0x43e987,
    syncUser: _0x9386ff
  };
});
const je = {
  key: 0,
  class: "bg-white p-2 text-[9px]"
};
const Se = {
  class: "flex items-center gap-3 justify-between"
};
const Ie = {
  class: "flex items-center gap-1.5 flex-1 min-w-0"
};
const Te = {
  key: 0,
  class: "bg-linear-to-r from-amber-400 to-orange-500 text-white px-1.5 py-[2px] rounded-[3px] flex items-center gap-0.5 font-bold shrink-0"
};
const Re = {
  key: 1,
  class: "bg-orange-50 text-orange-600 border border-orange-100 px-1.5 py-[2px] rounded-[3px] font-bold shrink-0"
};
const Fe = {
  key: 2,
  class: "bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-[2px] rounded-[3px] font-bold shrink-0"
};
const Ne = {
  key: 0,
  class: "flex items-center gap-1 shrink-0"
};
const Ue = {
  class: "text-gray-500"
};
const Me = {
  class: "text-red-500 font-mono text-[11px]"
};
const Ve = _0x2160bf({
  __name: "sample-user",
  setup(_0x2a040e) {
    return (_0x3907e4, _0x8ab65d) => _0x23c022("", true);
  }
});
const Le = _0x5299f5("msg", () => {
  const _0x3bf7d1 = _0x4eb52e({
    show: false,
    msg: "",
    isError: false,
    timer: 0
  });
  return {
    msg: _0x3bf7d1,
    showMsg: (_0x29b5fe, _0x36cc8b = true, _0xfd7ce = 3000) => {
      if (_0x3bf7d1.value.timer) {
        clearTimeout(_0x3bf7d1.value.timer);
        _0x3bf7d1.value.timer = 0;
      }
      _0x3bf7d1.value = {
        ..._0x3bf7d1.value,
        show: true,
        msg: _0x29b5fe,
        isError: _0x36cc8b
      };
      _0x3bf7d1.value.timer = self.setTimeout(() => {
        _0x3bf7d1.value.show = false;
        _0x3bf7d1.value.timer = 0;
      }, _0xfd7ce);
    }
  };
});
const Ee = {
  class: "tooltip flex flex-col gap-1 items-center"
};
const Pe = ["innerHTML"];
const De = ["disabled"];
const Ae = {
  key: 0,
  class: _0x584478("absolute bottom-0 right-0 bg-amber-100 text-amber-600 text-[8px] px-1 rounded-tl-[3px] font-bold scale-90 origin-bottom-right")
};
const $e = {
  key: 1,
  class: _0x584478("absolute bottom-0 right-0 bg-emerald-100 text-emerald-600 text-[8px] px-1 rounded-tl-[3px] font-bold scale-90 origin-bottom-right")
};
const Oe = {
  class: "text-[10px] text-gray-600 font-medium"
};
const Be = _0x2160bf({
  __name: "grid-btn",
  props: {
    id: {},
    brand: {},
    title: {},
    subTitle: {},
    disabled: {
      type: Boolean
    },
    icon: {},
    color: {},
    froms: {},
    types: {},
    group: {},
    params: {},
    action: {
      type: Function
    }
  },
  emits: ["action"],
  setup(_0x376d0f, {
    emit: _0x115331
  }) {
    const _0x23a3b7 = _0x376d0f;
    const _0x543fe4 = _0x115331;
    const _0x49e70f = () => {
      _0x543fe4("action");
    };
    const _0x3bd313 = _0x46b590(() => _0x23a3b7.disabled ? "当前文档类型不支持该功能" : _0x23a3b7.subTitle);
    return (_0x4edf38, _0x437a79) => {
      _0x1a009e();
      return _0x17caa9("div", Ee, [_0x2e458c(_0x3bd313) ? (_0x1a009e(), _0x17caa9("div", {
        key: 0,
        class: _0x584478(["tooltip-content w-24 text-[10px]", {
          "bg-red-600 text-white": _0x23a3b7.disabled
        }]),
        innerHTML: _0x2e458c(_0x3bd313)
      }, null, 10, Pe)) : _0x23c022("", true), _0x5d761b("div", {
        class: "flex flex-col items-center gap-1 cursor-pointer active-scale group relative",
        onClick: _0x49e70f
      }, [_0x5d761b("button", {
        class: _0x584478(["group btn btn-accent btn-soft btn-square btn-xl p-2", {
          "btn-accent": _0x376d0f.brand === "pro",
          "btn-success": _0x376d0f.brand === "free",
          "btn-info": !_0x376d0f.brand
        }]),
        disabled: _0x376d0f.disabled
      }, [_0x5d761b("span", {
        class: _0x584478(["text-xl", _0x376d0f.icon])
      }, null, 2)], 10, De), _0x376d0f.brand ? (_0x1a009e(), _0x17caa9(_0x132ea7, {
        key: 0
      }, [_0x376d0f.brand === "pro" ? (_0x1a009e(), _0x17caa9("div", Ae, " Pro ")) : (_0x1a009e(), _0x17caa9("div", $e, " Free "))], 64)) : _0x23c022("", true)]), _0x5d761b("span", Oe, _0x1f6c87(_0x376d0f.title), 1)]);
    };
  }
});
const ze = {
  class: "px-2 mb-5",
  style: "display: none !important;"
};
const He = {
  class: "grid grid-cols-5 gap-x-2 gap-y-3"
};
const qe = {
  class: "px-3 flex flex-col gap-2 py-2"
};
const Ge = {
  class: "fieldset w-full"
};
const We = {
  class: "p-3 bg-white border-t border-gray-100 shrink-0"
};
const Je = ["disabled"];
const Xe = _0x2160bf({
  __name: "section-tools",
  setup(_0x35da27) {
    const {
      showMsg: _0x1eb80f
    } = Le();
    async function _0x34d5a6() {
      const _0x3bfc2d = _0x4aa61b.runtime.getURL("/bulk.html");
      _0x4aa61b.tabs.create({
        url: _0x3bfc2d
      });
    }
    const _0x5c4df1 = _0x4eb52e(null);
    const _0x592521 = _0x4eb52e("");
    async function _0x1d67bf() {
      const _0x42b7f3 = _0x315c8a(_0x592521.value);
      if (_0x42b7f3.length === 0) {
        _0x1eb80f("文本中未识别到文档链接", true);
        return;
      }
      const _0x5c47a2 = _0x2bb809.matchMultiple(_0x42b7f3).map(_0x513c76 => {
        const {
          url: _0xdc42da,
          result: _0x35ceb4
        } = _0x513c76;
        return {
          id: _0x35ceb4.data.unionId,
          docId: _0x35ceb4.data.id,
          title: _0xdc42da,
          url: _0xdc42da,
          docType: _0x35ceb4.data.docType,
          docFrom: _0x35ceb4.data.type,
          status: "waiting",
          sortId: 1,
          files: []
        };
      });
      await _0x522b0f.bgProxy.addCollectDocs({
        docs: _0x5c47a2
      });
      _0x1eb80f("成功采集" + _0x5c47a2.length + "个文档");
      _0x34d5a6();
      _0x5c4df1.value?.close();
    }
    const _0x5afe67 = [{
      brand: "pro",
      icon: "icon-[lucide--monitor-up]",
      color: "amber",
      title: "管理批量任务",
      subTitle: "将采集到的文档批量处理",
      action: () => _0x34d5a6(),
      group: "tool"
    }, {
      brand: "free",
      icon: "icon-[lucide--trending-up-down]",
      color: "green",
      title: "跨账号上传",
      subTitle: "上传转存到本地的HTML实现跨账号转存",
      action: () => function () {
        const _0x212d23 = _0x4aa61b.runtime.getURL("/sync.html");
        _0x4aa61b.tabs.create({
          url: _0x212d23
        });
      }(),
      group: "tool"
    }, {
      brand: "free",
      icon: "icon-[lucide--flask-conical]",
      title: "解除复制限制",
      subTitle: "解除文档中的复制限制，不保证成功，表格不可以",
      action: () => async function () {
        try {
          var _0x56d46d = await _0x591134.getCurrentTab();
          await _0x522b0f.copyProxy.enableCopy({
            tabId: _0x56d46d.id
          });
          _0x1eb80f("已尝试破解复制限制，请尝试复制", false);
        } catch (_0x4c5c1d) {
          _0x1eb80f(_0x4c5c1d.message || "操作失败，环境异常");
        }
      }(),
      group: "tool"
    }, {
      brand: "free",
      icon: "icon-[lucide--rotate-ccw-key]",
      color: "blue",
      title: "免费试用",
      subTitle: "查看如何免费试用",
      action: () => {
        _0x4aa61b.tabs.create({
          url: _0x1bbc76.try
        });
      },
      group: "tool"
    }, {
      brand: "pro",
      icon: "icon-[lucide--text-cursor-input]",
      color: "amber",
      title: _0x1f95f1.text.label,
      subTitle: "采集消息中的文档到批量处理",
      action: () => {
        _0x5c4df1.value?.open();
      },
      group: "tool"
    }];
    return (_0x1e3be5, _0x29096d) => {
      _0x1a009e();
      return _0x17caa9(_0x132ea7, null, [_0x5d761b("section", ze, [_0x29096d[1] ||= _0x5d761b("div", {
        class: "flex justify-between items-center text-[11px] font-bold text-gray-500"
      }, [_0x5d761b("span", {
        class: "text-[11px] font-bold tracking-wide flex items-center gap-1"
      }, " ✨ 更多功能入口 "), _0x5d761b("div", {
        class: "flex items-center gap-3"
      })], -1), _0x5d761b("div", He, [(_0x1a009e(), _0x17caa9(_0x132ea7, null, _0x4ad164(_0x5afe67, _0x24f989 => _0x498a7f(Be, _0x37ea67({
        key: _0x24f989.id
      }, {
        ref_for: true
      }, _0x24f989, {
        onAction: _0x24f989.action
      }), null, 16, ["onAction"])), 64))])]), _0x498a7f(_0x477daf, {
        ref_key: "textModal",
        ref: _0x5c4df1
      }, {
        title: _0x5890ca(() => [...(_0x29096d[2] ||= [_0x5d761b("span", {
          class: "icon-[square-check-big]"
        }, null, -1), _0x49268b("采集文本消息中的文档 ", -1)])]),
        default: _0x5890ca(() => [_0x5d761b("div", qe, [_0x5d761b("fieldset", Ge, [_0x29096d[3] ||= _0x5d761b("legend", {
          class: "fieldset-legend"
        }, "请输入要采集的文本消息", -1), _0x19c73f(_0x5d761b("textarea", {
          "onUpdate:modelValue": _0x29096d[0] ||= _0x2d9538 => _0x12e98e(_0x592521) ? _0x592521.value = _0x2d9538 : null,
          class: "textarea h-36 w-full",
          placeholder: "请输入要采集的文本消息"
        }, null, 512), [[_0x5e375c, _0x2e458c(_0x592521)]]), _0x29096d[4] ||= _0x5d761b("div", {
          class: "label"
        }, "任意文本，比如微信中的消息", -1)]), _0x5d761b("div", We, [_0x5d761b("button", {
          disabled: !_0x2e458c(_0x592521),
          onClick: _0x1d67bf,
          class: "btn btn-neutral w-full py-2.5 flex items-center justify-center gap-1.5"
        }, [...(_0x29096d[5] ||= [_0x5d761b("span", {
          class: "icon-[lucide--check] w-4 h-4"
        }, null, -1), _0x49268b(" 开始识别", -1)])], 8, Je)])])]),
        _: 1
      }, 512)], 64);
    };
  }
});
const Ze = _0x5299f5("curDoc", () => {
  const _0x4f8104 = _0x4eb52e(null);
  const _0x4369a0 = _0x46b590(() => _0x2a818e[_0x4f8104.value?.type]?.category === "docx");
  const _0x19ebb1 = _0x46b590(() => _0x2a818e[_0x4f8104.value?.type]?.category === "sheet");
  const _0x380055 = _0x46b590(() => _0x2a818e[_0x4f8104.value?.type]?.category === "file");
  const _0x4dff90 = _0x4eb52e({
    ..._0x54da5c,
    mode: "upfs",
    type: "clip",
    location: _0x5e5963,
    name: "转存当前打开的文档",
    fsUser: null
  });
  const _0x3548fa = _0x4d8321();
  const _0x53bf56 = async () => {
    await _0x3548fa.load();
    _0x4dff90.value = {
      ..._0x4dff90.value,
      ..._0x3548fa.setting,
      location: _0x3548fa.defaultLocation || _0x5e5963,
      fsUser: _0x3548fa.fsUser
    };
  };
  const _0x246185 = _0x4eb52e(null);
  const _0x4929ce = _0x4eb52e("");
  const _0x3855f4 = async () => {
    if (!_0x4f8104.value || _0x4f8104.value.error) {
      return;
    }
    if (_0x246185.value) {
      return;
    }
    _0x246185.value = { isMember: true, isSvip: true, points: 999999999, isFreeDoc: true, recordLevel: 3 };
    _0x4929ce.value = "";
  };
  const _0x5472ff = _0x46b590(() => _0x4dff90.value.noAd);
  const _0x4bb9b9 = _0x46b590(() => ({
      items: [],
      points: 999999999,
      total: 0
    }))
  const _0x472f65 = _0x46b590(() => false);
  return {
    detectResult: _0x4f8104,
    setDetectResult: _0x322988 => {
      console.log('[Detect] Setting detect result:', _0x322988);
      _0x4f8104.value = _0x322988;
      if (!_0x322988.error) {
        _0x53bf56();
        _0x3855f4();
      }
    },
    checkResult: _0x246185,
    checkError: _0x4929ce,
    checkPrice: _0x3855f4,
    priceInfo: _0x4bb9b9,
    lowBalance: _0x472f65,
    param: _0x4dff90,
    isDocx: _0x4369a0,
    isSheet: _0x19ebb1,
    isFile: _0x380055
  };
});
const Ke = {
  class: "bg-blue-100 border border-blue-200 rounded-md px-2.5 py-1.5 text-[11px] transition-all"
};
const Qe = {
  class: "flex items-center justify-between"
};
const Ye = {
  key: 0,
  class: "flex items-center gap-1.5 text-blue-500 font-medium"
};
const et = {
  key: 1,
  class: "flex justify-between fade-in w-full"
};
const tt = {
  class: "flex items-center gap-1.5 text-red-600 font-medium"
};
const st = ["href"];
const at = {
  key: 2,
  class: "flex items-center gap-1.5 text-emerald-600 font-medium fade-in w-full"
};
const lt = {
  class: "font-bold text-blue-800"
};
const nt = {
  key: 0,
  class: "w-full ml-5 text-gray-400"
};
const ot = _0x2160bf({
  __name: "detect",
  props: {
    hint: {
      type: Boolean,
      default: () => false
    }
  },
  setup(_0x443521) {
    const _0x54bf92 = Ze();
    return (_0x2436d3, _0x2a218e) => {
      _0x1a009e();
      return _0x17caa9("div", Ke, [_0x5d761b("div", Qe, [_0x2e458c(_0x54bf92).detectResult ? _0x23c022("", true) : (_0x1a009e(), _0x17caa9("div", Ye, [...(_0x2a218e[0] ||= [_0x5d761b("span", {
        class: "icon-[lucide--refresh-ccw] w-3.5 h-3.5 animate-spin"
      }, null, -1), _0x49268b(" 正在识别文档类型... ", -1)])])), _0x2e458c(_0x54bf92).detectResult?.error ? (_0x1a009e(), _0x17caa9("div", et, [_0x5d761b("span", tt, [_0x2a218e[1] ||= _0x5d761b("span", {
        class: "icon-[lucide--alert-circle] w-3.5 h-3.5 shrink-0 mt-px"
      }, null, -1), _0x5d761b("span", null, _0x1f6c87(_0x2e458c(_0x54bf92).detectResult.error), 1)]), _0x5d761b("a", {
        href: ("helps" in _0x2436d3 ? _0x2436d3.helps : _0x2e458c(_0x1bbc76)).qa,
        target: "_blank",
        class: "text-blue-700 font-medium"
      }, "查看原因？", 8, st)])) : _0x23c022("", true), _0x2e458c(_0x54bf92).detectResult && !_0x2e458c(_0x54bf92).detectResult.error ? (_0x1a009e(), _0x17caa9("div", at, [_0x2a218e[2] ||= _0x5d761b("span", {
        class: "icon-[lucide--circle-check] w-3.5 h-3.5 shrink-0"
      }, null, -1), _0x2a218e[3] ||= _0x5d761b("span", {
        class: "text-blue-500"
      }, "当前文档类型：", -1), _0x5d761b("span", lt, _0x1f6c87(_0x2e458c(_0x54bf92).detectResult.baseFromName) + _0x1f6c87(_0x2e458c(_0x10400e)[_0x2e458c(_0x54bf92).detectResult.from].label) + " - " + _0x1f6c87(_0x2e458c(_0x2a818e)[_0x2e458c(_0x54bf92).detectResult.type].name), 1)])) : _0x23c022("", true)]), _0x443521.hint ? (_0x1a009e(), _0x17caa9("div", nt, " 下方按钮不适用于对当前文档类型的操作已经置灰 ")) : _0x23c022("", true)]);
    };
  }
});
const rt = {
  class: "bg-emerald-50/50 border border-dashed border-emerald-200 rounded-xl p-4 flex flex-col items-center relative overflow-hidden"
};
const it = {
  class: "w-24 h-24 bg-white p-1 rounded-xl shadow-sm border border-emerald-100 group"
};
const ct = _0x2160bf({
  __name: "share",
  setup(_0x5c0a0e) {
    return (_0x3907e4, _0x8ab65d) => _0x23c022("", true);
  }
});
const ut = _0x5299f5("task", () => {
  const _0x583325 = _0x4eb52e({});
  const _0x5baefb = _0x4eb52e(false);
  const _0x43fede = _0x2eda2e => {
    for (let [_0x44952c, {
      oldValue: _0x356b06,
      newValue: _0x3ad7ad
    }] of Object.entries(_0x2eda2e)) {
      if (_0x44952c.startsWith("task-")) {
        const _0xb73431 = _0x44952c.replace("task-", "");
        if (_0x3ad7ad) {
          _0x583325.value[_0xb73431] = _0x49e941(_0x3ad7ad);
        } else if (_0x356b06) {
          delete _0x583325.value[_0xb73431];
        }
      }
    }
  };
  const _0x49e941 = _0x5aac79 => _0x5aac79 || {
    status: "RUNNING",
    progress: 0,
    message: "正在分析页面...",
    showAtt: false,
    segments: []
  };
  const _0x40e5a3 = _0x4eb52e("mini");
  return {
    states: _0x583325,
    panel: _0x40e5a3,
    startListen: async () => {
      if (!_0x5baefb.value) {
        _0x5baefb.value = true;
        await async function () {
          try {
            const _0x580b62 = await _0x4aa61b.storage.session.get();
            for (const _0x2b0aef of Object.keys(_0x580b62)) {
              if (_0x2b0aef.startsWith("task-")) {
                const _0x3f9b0b = _0x2b0aef.replace("task-", "");
                _0x583325.value[_0x3f9b0b] = _0x49e941(_0x580b62[_0x2b0aef]);
              }
            }
          } catch (_0x1e1086) {}
        }();
        _0x4aa61b.storage.session.onChanged.addListener(_0x43fede);
      }
    },
    newTask: _0x3ed1ed => {
      _0x583325.value[_0x3ed1ed] ||= _0x49e941(null);
      _0x40e5a3.value = "expand";
    },
    setFail: (_0x4e5295, _0x2d4716) => {
      const _0x1af4e2 = _0x583325.value[_0x4e5295];
      if (_0x1af4e2) {
        _0x1af4e2.status = "FAILED";
        _0x1af4e2.message = _0x2d4716;
        setTimeout(() => {
          delete _0x583325.value[_0x4e5295];
        }, 3000);
      }
    }
  };
});
const dt = {
  "aipoju.com": "AI破局"
};
const pt = new class {
  async startTask() {
    const {
      newTask: _0x49b207,
      setFail: _0x12f10e
    } = ut();
    let _0x1d4dd5;
    try {
      const _0x103924 = await _0x239f6c.createWithCurrentTab();
      const _0x4bf840 = await _0x494100();
      const {
        param: _0xc233dd
      } = Ze();
      _0x1d4dd5 = _0x103924.tab.site.unionId;
      _0x49b207(_0x1d4dd5);
      const _0x42eca4 = JSON.parse(JSON.stringify({
        ...(_0xc233dd || {}),
        tab: _0x103924.tab,
        version: _0x4bf840
      }));
      if (_0xc233dd.mode === "upfs" && !_0xc233dd.fsUser) {
        _0x4aa61b.tabs.create({
          url: "https://feishu.cn/drive/home?from=jiancun"
        });
        throw new _0x5b441d("请先登录飞书");
      }
      await ie.ensureOffscreen();
      await _0x103924.startListen();
      await _0x522b0f.offscreenProxy.executeTask(_0x42eca4);
    } catch (_0x43f405) {
      _0x12f10e(_0x1d4dd5, _0x43f405.message);
    }
  }
  async detect() {
    console.log('[Detect] Starting detection...');
    const _0x50c666 = Ze();
    try {
      console.log('[Detect] Creating task context...');
      const _0x349e5d = await _0x239f6c.createWithCurrentTab();
      console.log('[Detect] Task context created:', _0x349e5d);
      const _0xfeb2b9 = {
        tab: _0x349e5d.tab
      };
      const _0x350555 = new _0x5c30c9(_0xfeb2b9);
      const _0x405778 = _0x439fdc.getAdapter(_0x350555);
      console.log('[Detect] Calling adapter.detect()...');
      const _0x2d1788 = await _0x405778.detect();
      console.log('[Detect] Detection result:', _0x2d1788);
      if (_0x2d1788.type === "unsupported") {
        _0x2d1788.error = "该页面不是支持的文档类型";
        return;
      }
      if (_0x349e5d.tab.frameUrl && _0x349e5d.tab.url) {
        try {
          const _0x2140aa = new URL(_0x349e5d.tab.url).hostname;
          _0x2d1788.baseFromName = dt[_0x2140aa] || "嵌入飞书";
        } catch {}
      }
      _0x2d1788.tab = _0x349e5d.tab;
      _0x50c666.setDetectResult(_0x2d1788);
      _0x349e5d.ensureScriptInjected();
    } catch (_0xa57a01) {
      console.error('[Detect] Error:', _0xa57a01);
      _0x50c666.setDetectResult({
        error: _0xa57a01.message
      });
    }
  }
}();
const mt = {
  class: "px-3 flex flex-col gap-2 py-2"
};
const xt = {
  key: 0,
  class: "px-4 flex flex-col gap-5 w-full"
};
const ft = {
  class: "flex items-center gap-2 flex-1 min-w-0"
};
const bt = {
  class: "flex-1 flex items-center justify-between"
};
const gt = {
  class: "flex items-center gap-3 cursor-pointer group"
};
const ht = {
  class: "flex flex-col items-center justify-center py-6"
};
const vt = {
  class: "text-[10px] text-gray-500 mb-6 text-center leading-relaxed"
};
const yt = {
  class: "text-amber-600 font-bold text-[11px] font-mono mx-0.5"
};
const wt = {
  class: "font-bold text-gray-800 text-[11px] font-mono mx-0.5"
};
const kt = {
  class: "w-full pb-6 px-6"
};
const _t = {
  class: "flex gap-2 w-full px-6"
};
const Ct = _0x2160bf({
  __name: "task-modal",
  setup(_0x515f3d, {
    expose: _0x586d0f
  }) {
    const _0x5b5d86 = _0x4eb52e(null);
    _0x586d0f({
      open: () => {
        _0x5b5d86.value?.open();
      }
    });
    const {
      showMsg: _0xf07b1f
    } = Le();
    const _0xfc24da = Ze();
    const _0x5b5143 = _0x4eb52e(null);
    function _0x2bd831() {
      // Pricing removed
    }
    const _0x5d5f8c = _0x4eb52e(false);
    const _0x20ed01 = async () => {
      if (!_0x5d5f8c.value) {
        try {
          _0x5d5f8c.value = true;
  
          await _0x494100();
          await pt.startTask();
          _0x5b5d86.value?.close();
        } catch (_0x5cc93f) {
          _0xf07b1f(_0x5cc93f.message || "执行失败");
        } finally {
          _0x5d5f8c.value = false;
        }
      }
    };
    return (_0x3d939e, _0x43a455) => {
      _0x1a009e();
      return _0x17caa9(_0x132ea7, null, [_0x2e458c(_0xfc24da).detectResult ? (_0x1a009e(), _0x3b5cca(_0x477daf, {
        key: 0,
        ref_key: "mainModal",
        ref: _0x5b5d86
      }, {
        title: _0x5890ca(() => [_0x43a455[5] ||= _0x5d761b("span", {
          class: "icon-[square-check-big]"
        }, null, -1), _0x49268b(_0x1f6c87(_0x2e458c(_0xfc24da).param.name), 1)]),
        default: _0x5890ca(() => [_0x5d761b("div", mt, [_0x498a7f(ot), _0x2e458c(_0xfc24da).param.type === "clip" ? (_0x1a009e(), _0x17caa9(_0x132ea7, {
          key: 0
        }, [_0x2e458c(_0xfc24da).isDocx ? (_0x1a009e(), _0x3b5cca(_0x1916ec, {
          key: 0,
          modelValue: _0x2e458c(_0xfc24da).param,
          "onUpdate:modelValue": _0x43a455[0] ||= _0x31456f => _0x2e458c(_0xfc24da).param = _0x31456f
        }, null, 8, ["modelValue"])) : _0x23c022("", true), _0x2e458c(_0xfc24da).isSheet ? (_0x1a009e(), _0x3b5cca(_0x4c3985, {
          key: 1,
          modelValue: _0x2e458c(_0xfc24da).param,
          "onUpdate:modelValue": _0x43a455[1] ||= _0x3c42ae => _0x2e458c(_0xfc24da).param = _0x3c42ae
        }, null, 8, ["modelValue"])) : _0x23c022("", true), _0x2e458c(_0xfc24da).isFile ? (_0x1a009e(), _0x3b5cca(_0x19f076, {
          key: 2,
          modelValue: _0x2e458c(_0xfc24da).param,
          "onUpdate:modelValue": _0x43a455[2] ||= _0x42d827 => _0x2e458c(_0xfc24da).param = _0x42d827
        }, null, 8, ["modelValue"])) : _0x23c022("", true)], 64)) : _0x23c022("", true), _0x2e458c(_0xfc24da).param.type === "collect" ? (_0x1a009e(), _0x17caa9(_0x132ea7, {
          key: 1
        }, [_0x2e458c(_0xfc24da).param.mode === "wiki" ? (_0x1a009e(), _0x17caa9("div", xt, [_0x5d761b("div", ft, [_0x43a455[7] ||= _0x5d761b("label", {
          class: "text-xs font-semibold text-base-content/60"
        }, "采集范围：", -1), _0x5d761b("div", bt, [_0x5d761b("label", gt, [_0x19c73f(_0x5d761b("input", {
          type: "checkbox",
          class: "toggle toggle-primary toggle-xs",
          "onUpdate:modelValue": _0x43a455[3] ||= _0x486f6c => _0x2e458c(_0xfc24da).param.wikiCurrentNode = _0x486f6c
        }, null, 512), [[_0x512689, _0x2e458c(_0xfc24da).param.wikiCurrentNode]]), _0x43a455[6] ||= _0x5d761b("span", {
          class: "text-neutral"
        }, "只采集当前节点及子节点", -1)])])])])) : _0x23c022("", true)], 64)) : _0x23c022("", true), _0x23c022("", true), _0x5d761b("div", {
          class: "p-3 bg-white border-t border-gray-100 shrink-0"
        }, [_0x5d761b("button", {
          onClick: _0x20ed01,
          class: "btn btn-neutral w-full py-2.5 flex items-center justify-center gap-1.5"
        }, [...(_0x43a455[8] ||= [_0x5d761b("span", {
          class: "icon-[lucide--check] w-4 h-4"
        }, null, -1), _0x49268b(" 开始执行", -1)])])])])]),
        _: 1
      }, 512)) : _0x23c022("", true), _0x23c022("", true)], 64);
    };
  }
});
const jt = {
  class: "px-2"
};
const St = {
  class: "flex justify-between items-center text-[11px] text-gray-500 mb-2.5"
};
const It = {
  class: "flex items-center gap-3"
};
const Tt = ["href"];
const Rt = {
  class: "grid grid-cols-3 gap-3"
};
const Ft = {
  class: "tooltip"
};
const Nt = {
  class: "tooltip"
};
const Ut = {
  class: "tooltip"
};
const Mt = _0x2160bf({
  __name: "section-clip",
  emits: ["open"],
  setup(_0x570a07, {
    emit: _0x2a4bd1
  }) {
    const {
      showMsg: _0x4100b9
    } = Le();
    const _0x16fc30 = Ze();
    const _0x246eef = _0x2a4bd1;
    const _0x361bad = (_0x20a021, _0x398bb0) => {
      if (_0x20a021) {
        _0x16fc30.param.mode = _0x398bb0;
        _0x16fc30.param.type = "clip";
        _0x16fc30.param.name = "转存当前打开的文档";
        _0x246eef("open");
      } else {
        _0x4100b9("请选择匹配当前文档类型的转存模式", true);
      }
    };
    return (_0x429146, _0x5d906a) => {
      _0x1a009e();
      return _0x17caa9("section", jt, [_0x5d761b("div", Rt, [_0x5d761b("div", Ft, [_0x5d761b("span", {
        class: _0x584478(["tooltip-content w-24 text-[10px]", {
          "bg-red-600 text-white": !_0x2e458c(_0x16fc30).isDocx
        }])
      }, _0x1f6c87(_0x2e458c(_0x16fc30).isDocx ? "各平台支持的图文文档" : "当前文档不是图文文档"), 3), _0x5d761b("button", {
        onClick: _0x5d906a[0] ||= _0x384697 => _0x361bad(_0x2e458c(_0x16fc30).isDocx, "upfs"),
        class: _0x584478(["w-full group btn btn-secondary h-auto py-2 flex-col gap-1", {
          "opacity-20": !_0x2e458c(_0x16fc30).isDocx
        }])
      }, [...(_0x5d906a[5] ||= [_0x5d761b("i", {
        class: "icon-[lucide--file-text] w-5 h-5 group-hover:scale-110 transition-transform"
      }, null, -1), _0x5d761b("span", {
        class: "text-xs font-medium whitespace-nowrap"
      }, "图文文档", -1)])], 2)]), _0x5d761b("div", Nt, [_0x5d761b("span", {
        class: _0x584478(["tooltip-content w-24 text-[10px]", {
          "bg-red-600 text-white": !_0x2e458c(_0x16fc30).isSheet
        }])
      }, _0x1f6c87(_0x2e458c(_0x16fc30).isSheet ? "飞书电子表格或多维表格" : "当前文档不是表格类文档"), 3), _0x5d761b("button", {
        onClick: _0x5d906a[1] ||= _0x1769cd => _0x361bad(_0x2e458c(_0x16fc30).isSheet, "excel"),
        class: _0x584478(["w-full group btn btn-primary h-auto py-2 flex-col gap-1", {
          "opacity-20": !_0x2e458c(_0x16fc30).isSheet
        }])
      }, [...(_0x5d906a[6] ||= [_0x5d761b("i", {
        class: "icon-[lucide--table-2] w-5 h-5 group-hover:scale-110 transition-transform"
      }, null, -1), _0x5d761b("span", {
        class: "text-xs font-medium whitespace-nowrap"
      }, "表格文档", -1)])], 2)]), _0x5d761b("div", Ut, [_0x5d761b("span", {
        class: _0x584478(["tooltip-content w-24 text-[10px]", {
          "bg-red-600 text-white": !_0x2e458c(_0x16fc30).isFile
        }])
      }, _0x1f6c87(_0x2e458c(_0x16fc30).isFile ? "飞书文件类文档，飞书妙记，腾讯PDF，一堂视频等" : "当前文档不是文件类文档"), 3), _0x5d761b("button", {
        onClick: _0x5d906a[2] ||= _0x27cb99 => _0x361bad(_0x2e458c(_0x16fc30).isFile, "local"),
        class: _0x584478(["w-full group btn btn-accent h-auto py-2 flex-col gap-1", {
          "opacity-20": !_0x2e458c(_0x16fc30).isFile
        }])
      }, [...(_0x5d906a[7] ||= [_0x5d761b("i", {
        class: "icon-[lucide--file] w-5 h-5 group-hover:scale-110 transition-transform"
      }, null, -1), _0x5d761b("span", {
        class: "text-xs font-medium whitespace-nowrap"
      }, "文件文档", -1)])], 2)])])]);
    };
  }
});
const Vt = _0x5299f5("btn", () => {
  const _0x54352d = _0x4eb52e([{
    id: "save-fs",
    icon: "icon-[fa7-solid--paper-plane]",
    color: "emerald",
    disabled: true,
    title: _0x10bc63.upfs.label,
    subTitle: "将普通文档保存到飞书",
    group: "clip",
    params: {
      mode: "upfs",
      type: "clip"
    },
    types: ["docx", "docs", "mindmap", "course", "aio"]
  }, {
    id: "save-markdown",
    icon: "icon-[material-symbols--markdown]",
    color: "orange",
    disabled: true,
    title: _0x10bc63.md.label,
    subTitle: "将普通文档保存为Markdown文件，可用于其他平台共享，比如Obsidian",
    group: "clip",
    params: {
      mode: "md",
      type: "clip"
    },
    types: ["docx", "docs", "mindmap", "course", "aio"]
  }, {
    id: "save-html",
    icon: "icon-[lucide--code-xml]",
    color: "blue",
    disabled: true,
    title: _0x10bc63.html.label,
    subTitle: "将普通文档保存为HTML文件，可用于跨账号转存普通文档到飞书",
    group: "clip",
    params: {
      mode: "html",
      type: "clip"
    },
    types: ["docx", "docs", "mindmap", "course", "aio"]
  }, {
    id: "save-excel",
    icon: "icon-[lucide--grid-2x2-plus]",
    title: _0x10bc63.excel.label,
    color: "green",
    disabled: true,
    subTitle: "适用于将电子表格、多维表格保存为Excel文件",
    group: "clip",
    params: {
      mode: "excel",
      type: "clip"
    },
    types: ["sheets", "base"]
  }, {
    id: "save-local",
    icon: "icon-[lucide--file-down]",
    title: _0x10bc63.local.label,
    color: "green",
    disabled: true,
    subTitle: "文件型文档，下载到本地",
    group: "clip",
    params: {
      mode: "local",
      type: "clip"
    },
    types: ["file", "minutes", "video"]
  }, {
    id: "collect-wiki",
    brand: "pro",
    icon: "icon-[lucide--book-open]",
    color: "amber",
    disabled: true,
    title: _0x1f95f1.wiki.label,
    subTitle: "解析飞书知识库目录中的文档到批量处理",
    group: "batch",
    params: {
      mode: "wiki",
      type: "collect"
    },
    froms: ["fs"],
    types: ["wiki"]
  }, {
    id: "collect-references",
    brand: "pro",
    icon: "icon-[lucide--link]",
    color: "amber",
    disabled: true,
    title: _0x1f95f1.reference.label,
    subTitle: "采集页面引用的飞书文档",
    group: "batch",
    params: {
      mode: "reference",
      type: "collect"
    },
    froms: ["fs"],
    types: ["docx", "docs", "mindmap", "sheets", "base"]
  }, {
    id: "collect-current",
    brand: "pro",
    icon: "icon-[lucide--file]",
    color: "amber",
    disabled: true,
    title: _0x1f95f1.current.label,
    subTitle: "采集当前页面地址到批量处理",
    group: "batch",
    params: {
      mode: "current",
      type: "collect"
    },
    types: ["docx", "docs", "mindmap", "sheets", "base", "file", "minutes", "mindmap", "course", "aio"]
  }, {
    id: "collect-folder",
    brand: "pro",
    icon: "icon-[lucide--folder]",
    color: "amber",
    disabled: true,
    title: _0x1f95f1.folder.label,
    subTitle: "采集飞书云盘文件夹中支持的文档到批量处理",
    group: "batch",
    params: {
      mode: "folder",
      type: "collect"
    },
    froms: ["fs"],
    types: ["folder"]
  }]);
  const _0x2fc2b8 = Ze();
  const _0x43d7ed = _0x46b590(() => _0x54352d.value.map(_0x3662f6 => ({
    ..._0x3662f6,
    disabled: !_0x2fc2b8.detectResult || !!_0x3662f6.froms && (!_0x3662f6.froms || !_0x3662f6.froms.includes(_0x2fc2b8.detectResult.from)) || !!_0x3662f6.types && (!_0x3662f6.types || !_0x3662f6.types.includes(_0x2fc2b8.detectResult.type) && !_0x3662f6.types.includes(_0x2fc2b8.detectResult.baseType))
  })));
  const _0x36ce02 = _0x4eb52e(null);
  return {
    allBtns: _0x43d7ed,
    currentBtn: _0x36ce02,
    setCurrent: _0x718c7f => {
      _0x36ce02.value = _0x718c7f;
    }
  };
});
const Lt = {
  class: "rounded-2xl bg-linear-to-br to-amber-50/10 via-white from-white/10 p-2",
  style: "display: none !important;"
};
const Et = {
  class: "flex justify-between items-center text-[11px] mb-2.5"
};
const Pt = {
  class: "flex items-center gap-3"
};
const Dt = ["href"];
const At = {
  class: "grid grid-cols-5 gap-x-2 gap-y-3"
};
const $t = _0x2160bf({
  __name: "section-collect",
  emits: ["open"],
  setup(_0xa76750, {
    emit: _0x4940f2
  }) {
    const {
      showMsg: _0x3fe0f8
    } = Le();
    const _0x2acc8c = Vt();
    const _0x44e165 = Ze();
    const _0x2ed2da = _0x46b590(() => _0x2acc8c.allBtns.filter(_0x4c10b1 => _0x4c10b1.group === "batch"));
    const _0x2b1d90 = _0x4940f2;
    return (_0x3b8bed, _0x4d7038) => {
      _0x1a009e();
      return _0x17caa9("section", Lt, [_0x5d761b("div", Et, [_0x4d7038[1] ||= _0x5d761b("span", {
        class: "text-[11px] font-bold text-amber-700 tracking-wide flex items-center gap-1"
      }, [_0x5d761b("span", {
        class: "icon-[fa7-solid--crown] inline-block"
      }), _0x49268b(" 批量采集(专业版功能) ")], -1), _0x5d761b("div", Pt, [_0x5d761b("a", {
        class: "text-blue-500 px-2 text-[10px] hover:underline cursor-pointer",
        href: ("helps" in _0x3b8bed ? _0x3b8bed.helps : _0x2e458c(_0x1bbc76)).collect,
        target: "_blank"
      }, [...(_0x4d7038[0] ||= [_0x49268b("使用教程 ", -1), _0x5d761b("span", {
        class: "icon-[fa7-solid--chevron-right]"
      }, null, -1)])], 8, Dt)])]), _0x5d761b("div", At, [(_0x1a009e(true), _0x17caa9(_0x132ea7, null, _0x4ad164(_0x2e458c(_0x2ed2da), _0x5b5c80 => {
        _0x1a009e();
        return _0x3b5cca(Be, _0x37ea67({
          key: _0x5b5c80.id
        }, {
          ref_for: true
        }, _0x5b5c80, {
          onAction: _0x45c9ce => {
            var _0x36ae70;
            if ((_0x36ae70 = _0x5b5c80).disabled) {
              _0x3fe0f8("当前文档类型不支持此功能", true);
            } else {
              _0x44e165.param.type = "collect";
              _0x44e165.param.name = "采集【" + _0x36ae70.title + "】到批量管理页";
              _0x44e165.param.mode = _0x36ae70.params.mode;
              _0x2b1d90("open");
            }
          }
        }), null, 16, ["onAction"]);
      }), 128))])]);
    };
  }
});
const Ot = {
  class: "text-xs font-bold text-blue-700 mt-0.5"
};
const Bt = {
  key: 1,
  class: "absolute top-[2px] left-1 right-1 bg-gray-900/95 backdrop-blur rounded-xl p-3 shadow-xl z-50 text-white"
};
const zt = {
  class: "flex items-start justify-between mb-1.5"
};
const Ht = {
  class: "flex items-center gap-1.5 min-w-0"
};
const qt = {
  class: "flex items-center justify-between text-[9px] mb-1"
};
const Gt = {
  class: "font-mono"
};
const Wt = {
  class: "w-full bg-gray-700 rounded-full h-1.5"
};
const Jt = _0x2160bf({
  __name: "task-state",
  setup(_0x516be5) {
    const _0x1a0cac = ut();
    const _0x11a6a2 = _0x46b590(() => Object.keys(_0x1a0cac.states).length);
    const _0x1c4bb7 = Ze();
    const _0x2f2a13 = _0x46b590(() => _0x1a0cac.states[_0x1c4bb7.detectResult?.tab?.site?.unionId || ""]);
    const _0xc7e020 = () => {
      if (_0x2f2a13.value) {
        _0x1a0cac.panel = "expand";
      }
    };
    const _0x4baaf1 = () => {
      _0x1a0cac.panel = "mini";
    };
    _0x165646(() => {
      _0x1a0cac.startListen();
    });
    return (_0x4916f1, _0x1f8a40) => {
      _0x1a009e();
      return _0x17caa9(_0x132ea7, null, [_0x2e458c(_0x1a0cac).panel === "mini" && _0x2e458c(_0x11a6a2) > 0 ? (_0x1a009e(), _0x17caa9("div", {
        key: 0,
        onClick: _0xc7e020,
        class: "w-[60px] bg-blue-50 border border-blue-200 rounded-xl shadow-sm flex-col items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors shrink-0 group flex"
      }, [_0x1f8a40[0] ||= _0x5d761b("svg", {
        class: "w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform animate-spin",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor"
      }, [_0x5d761b("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      })], -1), _0x5d761b("span", Ot, _0x1f6c87(_0x2e458c(_0x11a6a2)), 1)])) : _0x23c022("", true), _0x2e458c(_0x2f2a13) && _0x2e458c(_0x1a0cac).panel === "expand" ? (_0x1a009e(), _0x17caa9("div", Bt, [_0x5d761b("div", zt, [_0x5d761b("div", Ht, [_0x5d761b("div", null, [(_0x1a009e(), _0x17caa9("svg", {
        class: _0x584478(["w-4 h-4", {
          "text-emerald-400": _0x2e458c(_0x2f2a13).status === "SUCCESS",
          "text-red-400": _0x2e458c(_0x2f2a13).status === "FAILED",
          "text-blue-400 animate-spin": _0x2e458c(_0x2f2a13).status === "RUNNING"
        }]),
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor"
      }, [...(_0x1f8a40[1] ||= [_0x5d761b("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      }, null, -1)])], 2))]), _0x1f8a40[2] ||= _0x5d761b("span", {
        class: "font-bold text-[11px] truncate"
      }, "正在处理当前文档", -1)]), _0x5d761b("button", {
        onClick: _0x4baaf1,
        class: "text-gray-400 hover:text-white px-1 -mr-1 cursor-pointer"
      }, [...(_0x1f8a40[3] ||= [_0x5d761b("svg", {
        class: "w-4 h-4",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        "stroke-width": "2"
      }, [_0x5d761b("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M19 9l-7 7-7-7"
      })], -1)])])]), _0x5d761b("div", qt, [_0x5d761b("span", {
        class: _0x584478(["truncate font-bold", {
          "text-emerald-400": _0x2e458c(_0x2f2a13).status === "SUCCESS",
          "text-red-400": _0x2e458c(_0x2f2a13).status === "FAILED",
          "text-blue-400": _0x2e458c(_0x2f2a13).status === "RUNNING"
        }])
      }, _0x1f6c87(_0x2e458c(_0x2f2a13).message || "处理中..."), 3), _0x5d761b("span", Gt, _0x1f6c87(_0x2e458c(_0x2f2a13).progress || 0) + "%", 1)]), _0x5d761b("div", Wt, [_0x5d761b("div", {
        class: _0x584478(["h-1.5 rounded-full transition-all duration-200", {
          "bg-emerald-500": _0x2e458c(_0x2f2a13).status === "SUCCESS",
          "bg-red-500": _0x2e458c(_0x2f2a13).status === "FAILED",
          "bg-blue-500": _0x2e458c(_0x2f2a13).status === "RUNNING"
        }]),
        style: _0x414a8f({
          width: (_0x2e458c(_0x2f2a13).progress || 0) + "%"
        })
      }, null, 6)])])) : _0x23c022("", true)], 64);
    };
  }
});
const Xt = {
  class: "px-2 flex flex-col gap-3 py-2"
};
const Zt = {
  class: "px-2"
};
const Kt = {
  class: "flex items-stretch gap-2 transition-all"
};
const Qt = _0x2160bf({
  __name: "grid-panel",
  setup(_0x3b427b) {
    const _0x2d54ec = _0x4eb52e(null);
    const _0x5bdab3 = () => {
      _0x2d54ec.value?.open();
    };
    return (_0x223f30, _0x297837) => {
      _0x1a009e();
      return _0x17caa9(_0x132ea7, null, [_0x5d761b("div", Xt, [_0x5d761b("section", Zt, [_0x5d761b("div", Kt, [_0x498a7f(ot, {
        class: "flex-1",
        hint: ""
      }), _0x498a7f(Jt)])]), _0x498a7f(Mt, {
        onOpen: _0x5bdab3
      }), _0x498a7f($t, {
        onOpen: _0x5bdab3
      }), _0x498a7f(Xe)]), _0x498a7f(Ct, {
        ref_key: "modalRef",
        ref: _0x2d54ec
      }, null, 512)], 64);
    };
  }
});
const Yt = {
  key: 0,
  class: "px-5 py-3 flex items-center gap-2"
};
const es = {
  class: "font-bold text-gray-900 text-[16px] truncate mb-2"
};
const ts = {
  key: 1,
  class: "px-5 py-2 flex flex-col gap-3"
};
const ss = {
  class: "flex justify-between items-center"
};
const as = {
  class: "font-bold text-gray-900 text-[16px] truncate mb-2",
  title: "{{ userName }}"
};
const ls = {
  class: "flex items-center gap-2"
};
const ns = {
  class: "flex items-center gap-1.5 text-[9px]"
};
const os = {
  key: 0,
  class: "bg-linear-to-r from-amber-400 to-orange-500 text-white px-1.5 py-px rounded-[3px] shadow-sm flex items-center gap-0.5 font-bold"
};
const rs = {
  key: 1,
  class: "bg-orange-50 text-orange-600 border border-orange-100 px-1.5 py-px rounded-[3px] font-bold shadow-sm"
};
const is = {
  key: 2,
  class: "bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-px rounded-[3px] font-bold shadow-sm"
};
const cs = {
  class: "text-[10px] text-gray-500 flex items-center gap-1"
};
const us = {
  class: "text-[10px] text-gray-500 flex items-center gap-1"
};
const ds = {
  key: 0,
  class: "rounded-xl bg-red-50 border border-red-100 px-4 py-3 mb-3"
};
const ps = {
  class: "flex items-center justify-between mb-1.5"
};
const ms = {
  class: "flex items-center gap-1"
};
const xs = {
  class: "font-mono font-bold text-red-600 text-[15px]"
};
const fs = {
  class: "bg-slate-50 px-5 py-3 border-t border-gray-100 flex justify-between items-center"
};
const bs = {
  class: "text-[9px] text-gray-400 font-mono"
};
const gs = _0x2160bf({
  __name: "user-modal",
  setup(_0x243997) {
    return (_0x3907e4, _0x8ab65d) => _0x23c022("", true);
  }
});

const hs = {
  class: "bg-neutral/1 py-2 px-4 text-center"
};
const vs = {
  class: "text-xs text-base-content/60 leading-tight"
};
const ys = ["href"];
const ws = _0x1096fa(_0x2160bf({
  __name: "main",
  setup: _0x3f86c4 => (_0x2d773b, _0x10e316) => {
    _0x1a009e();
    return _0x3b5cca(pe, null, {
      header: _0x5890ca(() => [_0x498a7f(be)]),
      default: _0x5890ca(() => [_0x498a7f(ke), _0x498a7f(Ve), _0x498a7f(Qt), _0x5d761b("div", hs, [_0x5d761b("p", vs, [_0x10e316[0] ||= _0x5d761b("span", {
        class: "text-error"
      }, "遇到任何问题，", -1), _0x10e316[1] ||= _0x49268b("请", -1), _0x5d761b("a", {
        class: "text-blue-500 hover:underline cursor-pointer",
        href: ("helps" in _0x2d773b ? _0x2d773b.helps : _0x2e458c(_0x1bbc76)).qa,
        target: "_blank"
      }, "点击这里查找原因", 8, ys)])]), _0x498a7f(gs)]),
      _: 1
    });
  }
}), [["__scopeId", "data-v-6841b50c"]]);
const ks = {
  class: "flex-1 flex flex-col items-center justify-center p-8"
};
const _s = {
  class: "text-base font-bold mb-2"
};
const Cs = {
  key: 0,
  class: "text-xs text-center mb-8 leading-relaxed px-4"
};
const js = {
  key: 1,
  class: "text-xs text-center mb-8 leading-relaxed px-4"
};
const Ss = _0x2160bf({
  __name: "login",
  setup(_0x5d63af) {
    const {
      user: _0x16689c
    } = Ce();
    const {
      site: _0x4cc544
    } = _0x281a7d();
    const _0x5e1667 = _0x46b590(() => _0x16689c && !_0x16689c.email);
    async function _0x4c03a2() {
      const _0x198034 = _0x5e1667.value ? "bind-email" : "login";
      _0x4aa61b.tabs.create({
        url: "" + _0x364bb7.baseUrl + _0x198034
      });
    }
    return (_0x33458f, _0x97c44c) => {
      _0x1a009e();
      return _0x17caa9("div", ks, [_0x97c44c[2] ||= _0x5d761b("div", {
        class: "w-20 h-20 bg-neutral/10 rounded-full flex items-center justify-center mb-5 border border-neutral/30"
      }, [_0x5d761b("span", {
        class: "icon-[fa7-solid--lock] text-5xl"
      })], -1), _0x5d761b("h2", _s, "欢迎使用" + _0x1f6c87(_0x2e458c(_0x4cc544).name), 1), _0x2e458c(_0x5e1667) ? (_0x1a009e(), _0x17caa9("p", Cs, " 您的账号尚未绑定邮箱，为防止账号丢失，请先绑定邮箱 ")) : (_0x1a009e(), _0x17caa9("p", js, [...(_0x97c44c[0] ||= [_0x49268b(" 登录后即可解锁文档一键转存到飞书、", -1), _0x5d761b("br", null, null, -1), _0x49268b("HTML导出、Markdown/Excel转换等高级功能。 ", -1)])])), _0x5d761b("button", {
        onClick: _0x4c03a2,
        class: "btn btn-primary w-full"
      }, [_0x97c44c[1] ||= _0x5d761b("span", {
        class: "icon-[fa7-solid--sign-in]"
      }, null, -1), _0x49268b(" " + _0x1f6c87(_0x2e458c(_0x5e1667) ? "绑定邮箱" : "立即登录 / 注册"), 1)])]);
    };
  }
});
const Is = {
  class: "flex-1 flex flex-col items-center justify-center p-8 text-center"
};
const Ts = ["href"];
const Rs = _0x1096fa({}, [["render", function (_0x489f40, _0x2ecf1c) {
  _0x1a009e();
  return _0x17caa9("div", Is, [_0x2ecf1c[1] ||= _0xb5615e("<div class=\"relative w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 border border-orange-100 animate-floating\" data-v-f322f533><span class=\"icon-[fa7-solid--globe] text-4xl text-orange-400\" data-v-f322f533></span><div class=\"absolute -bottom-1 -right-1 bg-white rounded-full p-0.5\" data-v-f322f533><span class=\"icon-[fa7-solid--exclamation-triangle] text-red-500 text-2xl\" data-v-f322f533></span></div></div><h2 class=\"text-lg font-bold mb-3\" data-v-f322f533>浏览器版本太旧</h2><p class=\"text-xs text-base-content/50 leading-relaxed mb-8\" data-v-f322f533> 当前浏览器环境缺少必要的运行组件。<br data-v-f322f533> 为确保插件正常运行，请更新浏览器至最新版，或更换其他新版浏览器<br data-v-f322f533> 支持：<strong class=\"text-base-content\" data-v-f322f533>Chrome/Edge/360极速X/豆包/搜狗/夸克</strong></p>", 3), _0x5d761b("a", {
    href: ("helps" in _0x489f40 ? _0x489f40.helps : _0x2e458c(_0x1bbc76)).up_browser,
    target: "_blank",
    class: "btn btn-sm btn-accent w-full shadow-sm h-10 gap-2"
  }, [...(_0x2ecf1c[0] ||= [_0x5d761b("span", null, "查看帮助文档", -1), _0x5d761b("span", {
    class: "icon-[fa7-solid--external-link] text-sm"
  }, null, -1)])], 8, Ts)]);
}], ["__scopeId", "data-v-f322f533"]]);
const Fs = _0x5299f5("view", () => {
  console.log('[View] Store created');
  const _0x54ce7a = Ce();
  console.log('[View] Auth store:', _0x54ce7a);
  console.log('[View] isInitialized:', _0x54ce7a.isInitialized);
  _0x474866(() => _0x54ce7a.isInitialized, async _0x3e8ea3 => {
    console.log('[View] isInitialized changed:', _0x3e8ea3);
    if (_0x3e8ea3) {
      console.log('[View] Calling detect...');
      await pt.detect();
      console.log('[View] Detect completed');
    }
  }, { immediate: true });
  const _0x254504 = _0x4eb52e("main");
  return {
    currentView: _0x46b590(() => chrome.runtime.getContexts ? _0x254504.value : "update"),
    switchView: _0x441b19 => {
      _0x254504.value = _0x441b19;
    }
  };
});
const Ns = _0x2160bf({
  __name: "message",
  setup(_0x881583) {
    const _0x2a2c70 = Le();
    const _0x11d2b2 = _0x4eb52e(null);
    _0x474866(() => _0x2a2c70.msg.show, async _0x4fc8f4 => {
      try {
        await _0x330c1();
        if (_0x4fc8f4) {
          _0x11d2b2.value?.showPopover();
        } else {
          _0x11d2b2.value?.hidePopover();
        }
      } catch (_0x2290ab) {}
    });
    return (_0x384764, _0x2e9374) => _0x2e458c(_0x2a2c70).msg.show ? (_0x1a009e(), _0x17caa9("div", {
      key: 0,
      class: "toast toast-center toast-top z-5000",
      popover: "manual",
      ref_key: "toastRef",
      ref: _0x11d2b2
    }, [_0x5d761b("div", {
      class: _0x584478(["alert", {
        "alert-success": !_0x2e458c(_0x2a2c70).msg.isError,
        "alert-error": _0x2e458c(_0x2a2c70).msg.isError
      }])
    }, [_0x5d761b("span", null, _0x1f6c87(_0x2e458c(_0x2a2c70).msg.msg), 1)], 2)], 512)) : _0x23c022("", true);
  }
});
const Us = {
  class: "w-[500px] max-h-[600px] overflow-hidden shadow-2xl"
};
const Ms = _0x2160bf({
  __name: "App",
  setup(_0x151cd0) {
    const _0xf8b46 = Fs();
    const _0x27e94f = {
      login: Ss,
      main: ws,
      update: Rs
    };
    const _0x521dd9 = _0x46b590(() => _0x27e94f[_0xf8b46.currentView]);
    return (_0x31abaa, _0x1051dd) => {
      _0x1a009e();
      return _0x17caa9("div", Us, [_0x498a7f(Ns), (_0x1a009e(), _0x3b5cca(_0x4951cb(_0x2e458c(_0x521dd9))))]);
    };
  }
});
_0x522b0f.addContentService();
_0x522b0f.addOffscreenService();
_0x522b0f.addBgService();
const Vs = _0x535596();

function renderActivationUI(errorMsg = "") {
  const styleEl = document.createElement("style");
  styleEl.textContent = `
    .activation-wrapper {
      background: radial-gradient(circle at top left, #ffffff, #f7f9fc);
      color: #1f2937;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      padding: 30px 24px;
      border-radius: 12px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03);
      max-width: 440px;
      margin: 10px auto;
      border: 1px solid rgba(229, 231, 235, 0.5);
      animation: fadeIn 0.4s ease-out;
      box-sizing: border-box;
    }
    .activation-title {
      font-size: 20px;
      font-weight: 800;
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 6px;
      text-align: center;
    }
    .activation-subtitle {
      font-size: 12px;
      color: #6b7280;
      text-align: center;
      margin-bottom: 20px;
      line-height: 1.5;
    }
    .form-group {
      margin-bottom: 16px;
      text-align: left;
    }
    .form-group label {
      display: block;
      font-size: 11px;
      font-weight: 700;
      color: #4b5563;
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .form-group input, .form-group textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1.5px solid #e5e7eb;
      border-radius: 8px;
      font-size: 13px;
      color: #1f2937;
      background: #ffffff;
      transition: all 0.2s ease;
      box-sizing: border-box;
    }
    .form-group input:focus, .form-group textarea:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
      outline: none;
    }
    .form-group textarea {
      resize: none;
      font-family: monospace;
      font-size: 11px;
    }
    .activate-button {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
      transition: all 0.2s ease;
      margin-top: 6px;
    }
    .activate-button:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 12px -1px rgba(37, 99, 235, 0.3);
    }
    .activate-button:active {
      transform: translateY(0);
    }
    .activate-error {
      margin-top: 14px;
      padding: 10px 12px;
      border-radius: 6px;
      background-color: #fef2f2;
      border: 1px solid #fee2e2;
      color: #dc2626;
      font-size: 12px;
      display: ${errorMsg ? 'block' : 'none'};
      line-height: 1.4;
      text-align: left;
    }
    .purchase-note {
      font-size: 11px;
      color: #9ca3af;
      text-align: center;
      margin-top: 20px;
    }
    .purchase-note a {
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
    }
    .purchase-note a:hover {
      text-decoration: underline;
    }
    .file-upload-group {
      margin-top: 10px;
      margin-bottom: 14px;
      padding: 10px;
      border: 1.5px dashed #d1d5db;
      border-radius: 8px;
      text-align: center;
      background: #f9fafb;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .file-upload-group:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    .file-upload-label {
      font-size: 11px;
      color: #4b5563;
      font-weight: 500;
      cursor: pointer;
      display: block;
    }
    .file-upload-label span {
      color: #2563eb;
      font-weight: 600;
    }
    #file-input {
      display: none;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(styleEl);

  const container = document.getElementById("app");
  if (!container) return;

  container.style.width = "400px";
  container.innerHTML = `
    <div class="activation-wrapper">
      <div class="activation-title">Activate Doc Clipper</div>
      <div class="activation-subtitle">Enter license key or upload license file to activate.</div>
      <form id="activation-form">
        <div class="file-upload-group" id="drop-zone">
          <label class="file-upload-label" for="file-input">
            Drag & drop <code>license.lic</code> here or <span>browse</span>
          </label>
          <input type="file" id="file-input" accept=".lic,.txt">
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="activation-email" placeholder="your@email.com" required>
        </div>
        <div class="form-group">
          <label>License Key</label>
          <textarea id="activation-key" placeholder="Paste your activation key here..." rows="4" required></textarea>
        </div>
        <button type="submit" class="activate-button" id="submit-btn">Activate Now</button>
      </form>
      <div class="activate-error" id="error-box">${errorMsg}</div>
      <div class="purchase-note">
        Don't have a license key? <a href="https://yourwebsite.com/buy" target="_blank">Purchase subscription</a>
      </div>
    </div>
  `;

  const form = document.getElementById("activation-form");
  const errorBox = document.getElementById("error-box");
  const submitBtn = document.getElementById("submit-btn");
  
  const fileInput = document.getElementById("file-input");
  const keyTextarea = document.getElementById("activation-key");
  const emailInput = document.getElementById("activation-email");
  const dropZone = document.getElementById("drop-zone");

  const performActivation = async (emailInputVal, keyInputVal) => {
    submitBtn.disabled = true;
    submitBtn.textContent = "Verifying...";
    errorBox.style.display = "none";

    try {
      const status = await verifyLicense(keyInputVal);
      if (status.valid) {
        if (status.email.toLowerCase() !== emailInputVal.toLowerCase()) {
          throw new Error("License email does not match entered email address.");
        }
        chrome.storage.local.set({ licenseKey: keyInputVal }, () => {
          window.location.reload();
        });
      } else {
        throw new Error(status.reason || "Invalid license key.");
      }
    } catch (err) {
      errorBox.textContent = err.message;
      errorBox.style.display = "block";
      submitBtn.disabled = false;
      submitBtn.textContent = "Activate Now";
    }
  };

  const handleLicenseFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target.result.trim();
      keyTextarea.value = content;
      
      try {
        const parts = content.split('.');
        if (parts.length === 2) {
          const dataStr = atob(parts[0].replace(/-/g, '+').replace(/_/g, '/'));
          const data = JSON.parse(dataStr);
          if (data.email) {
            emailInput.value = data.email;
            // Instantly verify and activate!
            await performActivation(data.email, content);
          }
        }
      } catch (err) {
        errorBox.textContent = "Failed to parse license file: " + err.message;
        errorBox.style.display = "block";
      }
    };
    reader.readAsText(file);
  };

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    handleLicenseFile(file);
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "#3b82f6";
    dropZone.style.background = "#eff6ff";
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.style.borderColor = "#d1d5db";
    dropZone.style.background = "#f9fafb";
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "#d1d5db";
    dropZone.style.background = "#f9fafb";
    const file = e.dataTransfer.files[0];
    handleLicenseFile(file);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailInputVal = emailInput.value.trim();
    const keyInputVal = keyTextarea.value.trim();
    await performActivation(emailInputVal, keyInputVal);
  });
}

chrome.storage.local.get(['licenseKey'], async (result) => {
  const status = await verifyLicense(result.licenseKey);
  if (status.valid) {
    _0x22614c(Ms).use(Vs).mount("#app");
  } else {
    renderActivationUI(result.licenseKey ? (status.reason || "License key is invalid or expired") : "");
  }
});
