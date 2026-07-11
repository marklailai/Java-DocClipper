import { f as _0x303267, A as _0x15b29f, i as _0x859d6e, x as _0x527534, y as _0x4624fb, p as _0x18a9dc, w as _0xbbb57f } from "./server-1qW-4ieX.js";
import { c as _0x156e2d, G as _0x43b118, $ as _0x235aa3, Q as _0x4509bb } from "./vendor-modules-Bfm1VIhr.js";
const c = new class {
  async getCurrentTab() {
    return new Promise(_0x25b5d => {
      _0x156e2d.tabs.query({
        active: true,
        currentWindow: true
      }, _0x195120 => {
        if (_0x195120.length <= 0) {
          return _0x25b5d(null);
        }
        let _0x2cd974 = _0x195120[0];
        if (!_0x2cd974.id || !_0x2cd974.url) {
          return _0x25b5d(null);
        }
        const _0x2078be = {
          id: _0x2cd974.id,
          url: _0x2cd974.url,
          title: _0x2cd974.title || "",
          winId: _0x2cd974.windowId
        };
        return _0x25b5d(_0x2078be);
      });
    });
  }
  async findFsFrame(_0x305652) {
    return new Promise(_0x44f2aa => {
      _0x156e2d.webNavigation.getAllFrames({
        tabId: _0x305652
      }, _0x26522b => {
        if (!_0x26522b) {
          return _0x44f2aa(null);
        }
        let _0x52fd2f = null;
        let _0x3f43af = null;
        for (const _0x5bc07a of _0x26522b) {
          try {
            const _0x2757b6 = _0x303267.matchSite(_0x5bc07a.url, "fs");
            if (_0x2757b6.success) {
              _0x3f43af = _0x2757b6.data;
              _0x52fd2f = _0x5bc07a;
              break;
            }
          } catch {}
        }
        return _0x44f2aa(_0x52fd2f ? {
          frameId: _0x52fd2f.frameId,
          frameUrl: _0x52fd2f.url,
          site: _0x3f43af
        } : null);
      });
    });
  }
  async getValidTab(_0x37675d) {
    let _0x33bd14 = await this.getCurrentTab();
    if (!_0x33bd14) {
      return null;
    }
    const _0x5f7420 = _0x303267.match(_0x33bd14.url, _0x37675d);
    if (!_0x5f7420.success) {
      const _0x1c8959 = await this.findFsFrame(_0x33bd14.id);
      if (!_0x1c8959) {
        if (_0x5f7420.message) {
          throw new _0x15b29f(_0x5f7420.message);
        }
        return null;
      }
      return {
        id: _0x33bd14.id,
        winId: _0x33bd14.winId,
        url: _0x33bd14.url,
        title: _0x33bd14.title,
        frameId: _0x1c8959.frameId,
        frameUrl: _0x1c8959.frameUrl,
        site: _0x1c8959.site,
        taskType: _0x37675d
      };
    }
    return {
      id: _0x33bd14.id,
      winId: _0x33bd14.winId,
      url: _0x33bd14.url,
      title: _0x33bd14.title,
      site: _0x5f7420.data,
      taskType: _0x37675d
    };
  }
  getRealDocUrl(_0x30a429) {
    return _0x30a429.frameUrl || _0x30a429.url;
  }
  getTbOption(_0x5ef876, _0x10bb94 = false) {
    return {
      tabId: _0x5ef876.id,
      frameId: _0x10bb94 ? 0 : _0x5ef876.frameId || 0
    };
  }
}();
class u {
  static $id = "tab";
}
const m = _0x43b118({});
class g {
  _initPromise = null;
  tab;
  _systemGuest;
  get systemGuest() {
    this._systemGuest ||= this.getApi(u);
    return this._systemGuest;
  }
  constructor() {}
  static async createWithCurrentTab(_0x4f499d) {
    const _0x473d04 = await c.getValidTab(_0x4f499d);
    if (!_0x473d04) {
      throw _0x4f499d ? _0x15b29f.unsupportedTab(_0x303267.getTask(_0x4f499d).label) : new _0x15b29f("该页面不是支持的文档类型");
    }
    const _0x32c8e1 = new g();
    _0x473d04.loaded = true;
    _0x32c8e1.tab = _0x473d04;
    return _0x32c8e1;
  }
  static createWithTab(_0x348296) {
    const _0x43e2c0 = new g();
    _0x43e2c0.tab = _0x348296;
    if (_0x348296.id && _0x348296.winId) {
      _0x348296.loaded = true;
    }
    return _0x43e2c0;
  }
  static async createWithUri(_0x1124b5, _0x4cd6d1) {
    const _0x3bc054 = new g();
    const _0x5f357c = _0x4cd6d1 || _0x1124b5;
    const _0x4f5da0 = _0x303267.match(_0x1124b5, "clip");
    if (!_0x4f5da0.success) {
      throw new _0x15b29f(_0x4f5da0.message);
    }
    _0x3bc054.tab = {
      url: _0x5f357c,
      frameId: null,
      frameUrl: _0x4cd6d1 ? _0x1124b5 : null,
      site: _0x4f5da0.data,
      taskType: "clip"
    };
    return _0x3bc054;
  }
  async ensureReady() {
    this._initPromise ||= (async () => {
      try {
        const _0x593dbb = await this.ensureTab();
        const _0x13223d = this.tab.frameUrl ? _0x4d6466 => this.isUrlMatch(_0x4d6466, this.tab.frameUrl) : undefined;
        if (!this.tab.loaded) {
          await _0x156e2d.tabs.update(_0x593dbb, {
            url: this.tab.url,
            active: true
          });
          var _0x446d6e = await this.waitTabLoaded(_0x593dbb, _0x13223d);
          if (_0x446d6e === -1) {
            throw new _0x15b29f("页面加载超时");
          }
          if (this.tab.site.type === "qq") {
            await _0x859d6e(7000);
          }
          this.tab.loaded = true;
          this.tab.frameId = _0x446d6e;
        }
        const _0x2ca759 = {
          frameId: this.tab.frameId || 0,
          tabId: _0x593dbb
        };
        await _0x527534.pageProxy.ensureMainContentScriptInjected(_0x2ca759);
        return _0x2ca759;
      } catch (_0x71dc70) {
        this._initPromise = null;
        throw _0x71dc70;
      }
    })();
    return await this._initPromise;
  }
  async ensureTab() {
    if (this.tab.winId && _0x156e2d.windows) {
      try {
        await _0x156e2d.windows.get(this.tab.winId, {
          populate: true
        });
      } catch (_0x490b77) {
        this.tab.winId = undefined;
        this.tab.id = undefined;
      }
    }
    if (this.tab.id) {
      return this.tab.id;
    }
    if (!this.tab.winId) {
      const _0x5617eb = await this.createWindow();
      this.tab.winId = _0x5617eb.id;
      this.tab.id = _0x5617eb.tabs[0].id;
    }
    return this.tab.id;
  }
  async createWindow() {
    return await _0x156e2d.windows.create({
      url: "about:blank",
      focused: true,
      type: "popup",
      width: 800,
      height: 600,
      left: 0,
      top: 0
    });
  }
  isUrlMatch(_0x91c1ef, _0x397826) {
    try {
      const _0x8669e4 = new URL(_0x91c1ef);
      const _0x4b8cfc = new URL(_0x397826);
      const _0x1188d5 = (_0x8669e4.origin + _0x8669e4.pathname).replace(/\/$/, "");
      return _0x1188d5 === (_0x4b8cfc.origin + _0x4b8cfc.pathname).replace(/\/$/, "");
    } catch (_0x3fc410) {
      return false;
    }
  }
  async waitTabLoaded(_0x13d827, _0x5dbc84, _0x1567a0 = 60000) {
    const _0x43a6f8 = async () => {
      while (true) {
        try {
          const _0x14c1b1 = await _0x156e2d.webNavigation.getAllFrames({
            tabId: _0x13d827
          });
          if (!_0x14c1b1 || _0x14c1b1.length === 0) {
            await _0x859d6e(500);
            continue;
          }
          if (_0x5dbc84) {
            const _0x2c52a7 = _0x14c1b1.filter(_0x42c22e => _0x5dbc84(_0x42c22e.url));
            if (_0x2c52a7.length > 0) {
              for (const _0x41f85e of _0x2c52a7) {
                if (await this.isFrameReady(_0x13d827, _0x41f85e.frameId)) {
                  return _0x41f85e.frameId;
                }
              }
            }
          } else {
            const _0x28fa8c = _0x14c1b1.find(_0x438fe1 => _0x438fe1.frameId === 0);
            if (_0x28fa8c && _0x28fa8c.url && _0x28fa8c.url !== "about:blank" && (await this.isFrameReady(_0x13d827, 0))) {
              return 0;
            }
          }
        } catch (_0x47b8ad) {}
        await _0x859d6e(500);
      }
    };
    try {
      return await _0x4624fb(_0x43a6f8(), _0x1567a0);
    } catch (_0x450bd8) {
      return -1;
    }
  }
  async isFrameReady(_0x15234d, _0x13d536) {
    try {
      const _0x475a2b = await _0x156e2d.scripting.executeScript({
        target: {
          tabId: _0x15234d,
          frameIds: [_0x13d536]
        },
        func: () => document.readyState
      });
      return !!_0x475a2b && !!_0x475a2b[0] && _0x475a2b[0].result !== "loading";
    } catch (_0x11b083) {
      return false;
    }
  }
  async ensureScriptInjected() {
    try {
      const _0xcd0d1a = {
        frameId: this.tab.frameId || 0,
        tabId: this.tab.id
      };
      await _0x527534.pageProxy.ensureMainContentScriptInjected(_0xcd0d1a);
    } catch (_0xe) {
      console.warn('[ensureScriptInjected] Content script injection failed:', _0xe.message);
    }
  }
  async getAuthData() {
    const {
      getAuth: _0x4fe3c1,
      setAuth: _0x8d759f
    } = (() => {
      function _0x2afba7(_0x15df2a) {
        const {
          hostname: _0x57f18f
        } = new URL(_0x15df2a);
        return _0x57f18f.split(".").slice(-2).join(".");
      }
      return {
        getAuth: function (_0x3e6d8a) {
          return m[_0x2afba7(_0x3e6d8a)];
        },
        setAuth: function (_0x16f67e, _0x48ccd5) {
          m[_0x2afba7(_0x16f67e)] = _0x48ccd5;
        }
      };
    })();
    const _0x5dad26 = this.tab.url;
    const _0x516e4d = _0x4fe3c1(_0x5dad26);
    if (_0x516e4d) {
      return _0x516e4d;
    }
    const _0x186a98 = !this.tab.frameUrl && this.tab.site.type == "fs";
    if (!_0x186a98) {
      await this.ensureReady();
    }
    const _0x16a93d = await _0x527534.pageProxy.getAuthData({
      ...this.tab,
      id: _0x186a98 ? 0 : this.tab.id
    });
    if (_0x16a93d) {
      _0x8d759f(_0x5dad26, _0x16a93d);
    }
    return _0x16a93d;
  }
  async startListen() {
    await this.ensureReady();
    const _0x5255f1 = {
      frameId: this.tab.frameId || 0,
      tabId: this.tab.id
    };
    const _0x24eac1 = this.tab.site.unionId;
    await _0x527534.contentProxy.startListen({
      id: _0x24eac1
    }, _0x5255f1);
  }
  getApi(_0x7bd79f, _0x41cb2c = false) {
    const _0x5758c9 = _0x7bd79f.$id;
    return new Proxy({}, {
      get: (_0x1866f3, _0x2d5f80) => async _0x44827c => {
        try {
          const _0x55c9f6 = await this.ensureReady();
          return await _0x527534.contentProxy.callGuest({
            module: _0x5758c9,
            method: _0x2d5f80,
            data: _0x44827c
          }, _0x55c9f6);
        } catch (_0x2b1f13) {
          if (_0x41cb2c) {
            return;
          }
          throw _0x2b1f13;
        }
      }
    });
  }
  async closeWin() {
    if (this.tab.winId) {
      try {
        await _0x156e2d.windows.remove(this.tab.winId);
      } catch {} finally {
        this.tab.winId = undefined;
        this.tab = undefined;
        this._initPromise = null;
      }
    }
  }
  async dispose() {
    await this.closeWin();
  }
}
class w {
  data;
  session;
  startTime;
  constructor(_0x5224f9, _0x414eef) {
    this.startTime = _0x18a9dc();
    this.data = {
      ..._0x5224f9
    };
    this.state.showAtt = this.data.type === "clip";
    if (this.data.tab) {
      this.session = _0x414eef || g.createWithTab(this.data.tab);
      const _0xf3bdc3 = this.data.tab;
      const _0x24aa67 = _0xf3bdc3.site;
      this.data.site = _0x24aa67;
      this.data.id = _0x24aa67.unionId;
      this.data.docId = _0x24aa67.id;
      this.data.docType = _0x24aa67.docType;
      this.data.url = _0xf3bdc3.frameUrl || _0xf3bdc3.url;
      this.data.topUrl = _0xf3bdc3.frameUrl ? _0xf3bdc3.url : null;
      this.data.from = _0x24aa67.type;
      this.data.title = _0xf3bdc3.title;
    }
  }
  stageStart = 0;
  stageEnd = 100;
  stageProgress = 0;
  stepTotal = 0;
  step = 0;
  state = _0x43b118({
    status: "RUNNING",
    progress: 0,
    message: "正在分析页面...",
    result: undefined,
    showAtt: false,
    segments: []
  });
  get storageKey() {
    return "task-" + this.data.id;
  }
  scope(_0x2731ca, _0x191f5a) {
    if ((_0x2731ca = Math.max(0, Math.min(100, _0x2731ca))) > (_0x191f5a = Math.max(0, Math.min(100, _0x191f5a)))) {
      [_0x2731ca, _0x191f5a] = [_0x191f5a, _0x2731ca];
    }
    this.stageStart = Math.max(this.stageStart, _0x2731ca);
    this.stageEnd = Math.max(this.stageEnd, _0x191f5a);
    this.stageProgress = 0;
    this.stepTotal = 0;
    this.step = 0;
    this.calculate();
  }
  calculate() {
    const _0x11a521 = this.stageEnd - this.stageStart;
    let _0x3980c9 = 0;
    if (this.state.segments.length > 0) {
      _0x3980c9 = this.state.segments.reduce((_0x57ffe1, _0x77f93f) => _0x57ffe1 + _0x77f93f.progress, 0) / this.state.segments.length;
      _0x3980c9 = this.stageProgress + _0x3980c9 / 2;
    } else {
      _0x3980c9 = this.stageProgress;
    }
    this.state.progress = +Math.max(this.state.progress, this.stageStart + _0x11a521 * _0x3980c9 / 100).toFixed(2);
  }
  updateProgress(_0x5ae4f6, _0x3cb367 = "") {
    this.stageProgress = Math.max(0, Math.min(100, _0x5ae4f6));
    this.state.message = _0x3cb367;
    this.calculate();
  }
  showMessage(_0x295a98) {
    this.state.message = _0x295a98;
  }
  setStepTotal(_0x7b7b8f) {
    this.stepTotal = _0x7b7b8f;
  }
  setStep(_0x288c7a, _0x5a1fd6 = "") {
    this.step = _0x288c7a;
    this.stageProgress = this.stepTotal == 0 ? 0 : this.step / this.stepTotal * 100;
    this.state.message = _0x5a1fd6;
    this.calculate();
  }
  addStep(_0x59ec54, _0x70b45c = "") {
    this.step += _0x59ec54;
    this.stageProgress = this.stepTotal == 0 ? 0 : this.step / this.stepTotal * 100;
    this.state.message = _0x70b45c;
    this.calculate();
  }
  addAtt(_0xbea556) {
    this.data.atts ||= [];
    (Array.isArray(_0xbea556) ? _0xbea556 : [_0xbea556]).forEach(_0x1ce746 => {
      _0x1ce746.docId = this.data.id;
      const _0x2defc4 = this.data.atts.findIndex(_0x52f0af => _0x52f0af.id === _0x1ce746.id);
      if (_0x2defc4 >= 0) {
        this.data.atts[_0x2defc4] = _0x1ce746;
      } else {
        this.data.atts.push(_0x1ce746);
      }
    });
    this.state.attachmentCnt = this.data.atts.length;
  }
  addUrl(_0x471e78) {
    this.data.urls ||= [];
    this.data.urls.push(_0x471e78);
  }
  get savePath() {
    return "MyClipDocs/" + _0xbbb57f(this.data.title || "未命名文档") + "_" + this.startTime + "/";
  }
  getChunckMeta() {
    return {
      docId: this.data.id,
      from: this.data.from,
      title: this.data.title,
      url: this.data.url
    };
  }
  addChunk() {}
  finish(_0x504ab9 = "已完成") {
    this.state.status = "SUCCESS";
    this.state.message = _0x504ab9;
    this.state.progress = 100;
  }
  fail(_0x5339bc = "任务失败") {
    this.state.status = "FAILED";
    this.state.message = _0x5339bc;
  }
  setSegment(_0xb6dfb1) {
    const _0x1eef07 = this.state.segments.findIndex(_0x29b47c => _0x29b47c.index === _0xb6dfb1.index);
    if (_0x1eef07 > -1) {
      _0xb6dfb1.progress &&= +_0xb6dfb1.progress.toFixed(2);
      Object.assign(this.state.segments[_0x1eef07], _0xb6dfb1);
    } else {
      this.state.segments.push({
        isFailed: false,
        progress: 0,
        message: "",
        ..._0xb6dfb1
      });
    }
    if (_0xb6dfb1.index === 0) {
      this.state.message = _0xb6dfb1.message;
    }
    this.calculate();
  }
  unwatchSync = null;
  onUpdated(_0x332fef, _0x5ea90f = 200) {
    this.stopWatch();
    let _0x1f24b = null;
    let _0x4492a3 = null;
    this.unwatchSync = _0x235aa3(() => this.state, _0x55e6ee => {
      _0x4492a3 = _0x4509bb(_0x55e6ee);
      if (_0x5ea90f > 0) {
        if (_0x1f24b) {
          return;
        }
        _0x1f24b = setTimeout(async () => {
          await _0x332fef(this.storageKey, _0x4492a3);
          _0x1f24b = null;
        }, _0x5ea90f);
      } else {
        _0x332fef(this.storageKey, _0x4492a3);
      }
    }, {
      deep: true,
      immediate: true
    });
  }
  stopWatch() {
    if (this.unwatchSync) {
      this.unwatchSync();
      this.unwatchSync = null;
    }
  }
}
export { u as I, g as T, w as a, c as t };