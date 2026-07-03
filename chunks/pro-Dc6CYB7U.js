import { k as _0x2ff939 } from "./server-1qW-4ieX.js";
import { q as _0xd5fd31, G as _0x127997, N as _0x50263c, o as _0x3387b0, $ as _0x3ef133, Q as _0x57b93e, H as _0x508430, d as _0xb1f882, E as _0x552335, i as _0x303c7a } from "./vendor-modules-Bfm1VIhr.js";
import { _ as _0x38bab6 } from "./main-Cldc3oo0.js";
const m = _0xd5fd31();
const {
  attStore: d
} = m.run(() => ({
  attStore: _0x127997({
    show: false,
    files: null,
    message: ""
  })
}));
_0xd5fd31().run(() => {
  const _0x2d38ce = _0x127997({
    status: "hide",
    globalError: {
      show: false,
      message: "",
      timer: null
    }
  });
  return {
    panel: _0x2d38ce,
    showError: function (_0x2606e6, _0x16c781 = null) {
      if (_0x2d38ce.globalError.timer) {
        clearTimeout(_0x2d38ce.globalError.timer);
      }
      let _0xd3e232 = _0x2606e6;
      if (_0x16c781) {
        _0xd3e232 += "<a href=\"" + _0x16c781 + "\" target=\"_blank\">查看详情</a>";
      }
      _0x2d38ce.globalError.show = true;
      _0x2d38ce.globalError.message = _0xd3e232;
      _0x2d38ce.globalError.timer = setTimeout(() => {
        _0x2d38ce.globalError.show = false;
        _0x2d38ce.globalError.message = "";
        _0x2d38ce.globalError.timer = null;
      }, 3000);
    }
  };
});
const f = _0xd5fd31().run(() => {
  const _0x36ca46 = _0x127997({
    id: "",
    status: "idle",
    processedImgCount: 0,
    totalImgCount: null,
    segments: {},
    message: null
  });
  return {
    store: _0x36ca46,
    start: function (_0x25c247) {
      _0x36ca46.id = _0x25c247;
      _0x36ca46.status = "scraping";
      _0x36ca46.processedImgCount = 0;
      _0x36ca46.totalImgCount = null;
      _0x36ca46.segments = {};
      _0x36ca46.message = null;
    },
    convert: function () {
      _0x36ca46.status = "converting";
    },
    update: function (_0x425bc3) {
      Object.assign(_0x36ca46, _0x425bc3);
    },
    isCliping: () => _0x36ca46.status !== "success" && _0x36ca46.status !== "failed" && _0x36ca46.status !== "idle"
  };
});
const w = {
  token: "system",
  name: "飞书云盘",
  type: "system",
  owner_id: "system",
  url: "https://www.feishu.cn/drive/me/",
  isDefault: true
};
const h = {
  noAd: false,
  noImage: false,
  compress: true,
  autoDownload: true,
  wikiCurrentNode: false,
  fsLocations: [w],
  excelImg: "external",
  currentSheet: false
};
class y {
  manager;
  constructor() {
    this.manager = _0x50263c.defineItem("local:clip-setting", {
      fallback: h
    });
  }
  static settingStore = null;
  static getInstance() {
    this.settingStore ||= new y();
    return this.settingStore;
  }
  async getSetting() {
    const _0x56efa4 = await this.manager.getValue();
    const _0x5afb89 = {
      ...h,
      ..._0x56efa4
    };
    if (!Array.isArray(_0x5afb89.fsLocations)) {
      _0x5afb89.fsLocations = [...h.fsLocations];
    }
    return _0x5afb89;
  }
  async setSetting(_0x1f35f4) {
    await this.manager.setValue(_0x1f35f4);
  }
  async getNoAd() {
    return (await this.getSetting()).noAd;
  }
  async setNoAd(_0x8f04b0) {
    let _0x54a9cc = await this.getSetting();
    _0x54a9cc.noAd = _0x8f04b0;
    await this.setSetting(_0x54a9cc);
  }
  async getNoImage() {
    return (await this.getSetting()).noImage;
  }
  async setNoImage(_0x5197c9) {
    let _0x413384 = await this.getSetting();
    _0x413384.noImage = _0x5197c9;
    await this.setSetting(_0x413384);
  }
}
const p = _0x3387b0("setting", () => {
  const _0x3807a8 = _0x508430(h);
  const _0x39909d = y.getInstance();
  _0x39909d.manager.watch(_0x54eee5 => {
    if (_0x54eee5 && !Array.isArray(_0x54eee5.fsLocations)) {
      _0x54eee5.fsLocations = [...h.fsLocations];
    }
    _0x3807a8.value = _0x54eee5;
  });
  const _0x936fc0 = _0x508430(null);
  _0x2ff939.currentUser().then(_0x38efd1 => {
    _0x936fc0.value = _0x38efd1;
  });
  const _0x10c8c4 = _0xb1f882(() => {
    const _0x1be287 = Array.isArray(_0x3807a8.value?.fsLocations) ? _0x3807a8.value.fsLocations : h.fsLocations;
    const _0x4d1613 = _0x1be287.filter(_0x3662a1 => _0x3662a1.owner_id == "system" || _0x3662a1.owner_id === _0x936fc0.value?.id);
    if (!_0x4d1613.some(_0x31d162 => _0x31d162.owner_id == "system")) {
      _0x4d1613.unshift(w);
    }
    return {
      ..._0x3807a8.value,
      fsLocations: _0x4d1613
    };
  });
  const _0x4d0009 = _0xb1f882(() => _0x10c8c4.value.fsLocations.find(_0x4f097f => _0x4f097f.isDefault) || _0x10c8c4.value.fsLocations.find(_0x34d2d7 => _0x34d2d7.owner_id == "system") || w);
  const _0x4a36ae = _0xb1f882(() => _0x10c8c4.value.fsLocations.find(_0x3e2a84 => _0x3e2a84.owner_id == "system"));
  _0x3ef133(_0x3807a8, async _0x226b9d => {
    const _0x1b8cee = _0x57b93e(_0x226b9d);
    await _0x39909d.setSetting(_0x1b8cee);
  }, {
    deep: true
  });
  const _0x547ca4 = async () => {
    _0x3807a8.value = await _0x39909d.getSetting();
    _0x936fc0.value ||= await _0x2ff939.currentUser();
  };
  _0x547ca4();
  return {
    setting: _0x3807a8,
    fsUser: _0x936fc0,
    userSetting: _0x10c8c4,
    defaultLocation: _0x4d0009,
    system: _0x4a36ae,
    load: _0x547ca4
  };
});
const S = {
  class: "bg-amber-100 text-amber-700 text-[8px] px-1 rounded"
};
const v = _0x38bab6({}, [["render", function (_0x4b7b6f, _0x5549e5) {
  _0x552335();
  return _0x303c7a("span", S, "Pro");
}]]);
export { w as D, v as P, h as a, f as c, p as u };
