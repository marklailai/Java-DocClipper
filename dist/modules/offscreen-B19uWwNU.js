import { A as _0x5b503e, x as _0x42b9b6, j as _0x16a739, u as _0x20f2bf } from "./server-1qW-4ieX.js";
import { a as _0x5af856 } from "./task-Bqnnoby-.js";
import { p as _0xcecdf8 } from "./processor-factory-CFMQmpqK.js";
import "./vendor-modules-Bfm1VIhr.js";
import "./adapter-factory-C_YhyefJ.js";
import "./opfs-meta-helper-B6XikwQh.js";
const r = new class {
  activeTasks = new Map();
  async createTask(_0x453d59) {
    if (this.activeTasks.size >= 5) {
      throw new _0x5b503e("同时执行任务数量超限");
    }
    const _0x385349 = new _0x5af856(_0x453d59);
    if (!this.activeTasks.has(_0x385349.data.id)) {
      this.activeTasks.set(_0x385349.data.id, _0x385349);
      _0x385349.onUpdated(async (_0x3f2ce1, _0x2c363a) => {
        await _0x42b9b6.bgProxy.syncTaskState({
          key: _0x3f2ce1,
          state: _0x2c363a
        });
      }, 200);
      this.runBusinessLogic(_0x385349);
    }
  }
  getAtts(_0x38ba1e) {
    const _0x3710f6 = this.activeTasks.get(_0x38ba1e);
    return _0x3710f6 && _0x3710f6.data.atts || [];
  }
  async runBusinessLogic(_0x503aa0) {
    try {
      const _0x5a5436 = _0xcecdf8.getProcessor(_0x503aa0);
      await _0x5a5436.start();
    } catch (_0x27c54c) {} finally {
      this.scheduleCleanup(_0x503aa0.data.id);
    }
  }
  scheduleCleanup(_0x3a0cf2) {
    this.removeTask(_0x3a0cf2).then(_0x33f951 => {
      if (this.activeTasks.size === 0) {
        _0x42b9b6.bgProxy.closeOffscreen();
      }
    });
  }
  removeTask(_0x3c6b45) {
    return new Promise(_0xe94bf7 => {
      const _0x136442 = this.activeTasks.get(_0x3c6b45);
      if (_0x136442) {
        _0x136442.stopWatch();
        setTimeout(() => {
          const _0x67deda = this.activeTasks.get(_0x3c6b45);
          if (_0x67deda) {
            _0x42b9b6.bgProxy.syncTaskState({
              key: _0x67deda.storageKey,
              state: null
            });
            this.activeTasks.delete(_0x3c6b45);
            _0xe94bf7(_0x3c6b45);
          }
        }, 2000);
      } else {
        _0xe94bf7(_0x3c6b45);
      }
    });
  }
}();
_0x42b9b6.addBgService();
_0x42b9b6.addContentService(true);
_0x16a739(_0x20f2bf, {
  executeTask: async _0x554999 => {
    await r.createTask(_0x554999);
  },
  getAtts: async _0x14deb5 => r.getAtts(_0x14deb5.id),
  ping: async () => "pong"
});