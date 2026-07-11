import { i as _0x4063a2, O as _0x4e4e3f, a } from "./adapter-factory-C_YhyefJ.js";
import { w as _0x3c49be, l as _0x11f6de, q as _0x176df0, o as _0x53bf79, n, x as _0x440456, d as _0xe36fa2, A as _0x496b8d, k as _0x45ba59, p as _0x5d6f55, f as _0x52fe0b, D as _0x3c4f02, F as _0x3db0e6 } from "./server-1qW-4ieX.js";
import { D as _0xc83b0, o as _0x4983a9, L as _0x1989c3 } from "./opfs-meta-helper-B6XikwQh.js";
import { b as _0x51e763, r as _0x4295a8 } from "./vendor-modules-Bfm1VIhr.js";
class k {
  constructor(_0x1e09e2) {
    this.ctx = _0x1e09e2;
  }
  ctx;
  get data() {
    return this.ctx.data;
  }
  async start() {
    try {
      await this.run();
    } catch (_0x4f4388) {
      this.ctx.fail(_0x4f4388?.message || "未知错误");
    }
  }
  createServerRequest() {
    const _0x1fffba = {
      docId: this.data.docId,
      from: this.data.from,
      url: this.data.url,
      parentUrl: this.data.topUrl,
      title: this.data.title,
      editTime: this.data.editTime,
      ownerId: this.data.ownerId,
      exts: this.data.exts,
      type: this.data.docType,
      user: this.data.user,
      topUser: this.data.topUser,
      token: this.data.auth?.token,
      content: this.data.useClient ? null : this.data.content,
      version: this.data.version,
      share: this.data.share,
      options: {
        noAd: this.data.noAd,
        noSource: false,
        useBatch: this.data.useBatch,
        useClient: this.data.useClient
      }
    };
    if (_0x1fffba.share && this.data.mode === "upfs") {
      _0x1fffba.options.useClient = true;
    }
    return _0x1fffba;
  }
}
class C extends _0xc83b0 {
  successMsg = "转存成HTML成功";
  async processChunk(_0x2e3845) {
    const _0x107865 = await this.getFullBlob(_0x2e3845);
    await this.download(_0x2e3845, _0x107865, "html");
    return true;
  }
  async previewDoc(_0x1eec56) {
    const _0x281ad5 = await this.getFullBlob(_0x1eec56);
    const _0x28c3f8 = URL.createObjectURL(_0x281ad5);
    window.open(_0x28c3f8, "_blank");
  }
  async getFullBlob(_0x12a866) {
    const _0x43c346 = await this.getFileFromOpfs(_0x12a866.opfsPath);
    const _0x2218f3 = _0x4983a9.generateMeta(_0x12a866);
    const _0x1e9d8d = this.getHeader(_0x12a866.title);
    const _0x943f45 = this.getFooter();
    return new Blob([_0x2218f3, _0x1e9d8d, _0x43c346, _0x943f45], {
      type: "text/html"
    });
  }
  getMinifiedStyles() {
    return "\n            :root{--bg-color:#f7f9fc;--card-bg:#ffffff;--text-main:#2c3e50;--text-light:#666666;--accent-color:#3498db;--border-color:#eaeaea;--max-width:720px}\n            body{margin:0;background-color:var(--bg-color);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,sans-serif;color:var(--text-main);line-height:1.75}\n            .container{max-width:var(--max-width);margin:60px auto;padding:40px 50px;background-color:var(--card-bg);border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.05)}\n            @media (max-width:768px){.container{margin:0;width:100%;border-radius:0;padding:20px}}\n            h1,h2,h3{margin-top:1.5em;margin-bottom:.8em;color:#1a202c}\n            h1{font-size:2.2rem;text-align:center;border-bottom:2px solid var(--border-color);padding-bottom:20px;margin-top:0}\n            p{margin-bottom:1.5em;text-align:justify}\n            table{width:100%;border-collapse:collapse;margin:30px 0;font-size:.95rem}\n            th,td{border:1px solid var(--border-color);padding:12px 15px;text-align:left}\n            th{background-color:#f8f9fa;font-weight:600;color:#1a202c}\n            tr:nth-child(even){background-color:#fcfcfc}\n            blockquote{margin:30px 0;padding:16px 24px;border-left:5px solid var(--accent-color);background-color:#f1f5f9;border-radius:4px;color:var(--text-light);font-style:italic;transition:all .2s}\n            blockquote+blockquote{margin-top:-30px;padding-top:0;border-top-left-radius:0;border-top-right-radius:0}\n            blockquote:has(+ blockquote){border-bottom-left-radius:0;border-bottom-right-radius:0;padding-bottom:8px}\n            img{max-width:100%;height:auto;display:block;margin:30px auto;border-radius:8px}\n            pre,code{font-family:'Consolas','Monaco',monospace;background-color:#282c34;color:#abb2bf;border-radius:6px}\n            code{padding:2px 6px;background-color:#f0f0f0;color:#e74c3c;font-size:.9em}\n            pre{padding:20px;overflow-x:auto;color:#dcdcdc}\n            pre code{background-color:transparent;color:inherit;padding:0}\n        ".replace(/\s+/g, " ").replace(/\s*{\s*/g, "{").replace(/\s*;\s*/g, ";").replace(/\s*}\s*/g, "}").trim();
  }
  getHeader(_0x272565) {
    return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>" + _0x272565 + "</title><style>" + this.getMinifiedStyles() + "</style></head><body><div class=\"container\"><div id=\"content\">";
  }
  getFooter() {
    return "</div></div></body></html>";
  }
}
class I extends _0xc83b0 {
  successMsg = "已经成功下载Markdown文件";
  async processChunk(_0x83a97f) {
    const _0x4a2c96 = await this.getFileFromOpfs(_0x83a97f.opfsPath);
    const _0xd57446 = await _0x4a2c96.text();
    var _0x115933 = new _0x51e763({
      headingStyle: "atx",
      hr: "---",
      bulletListMarker: "-",
      codeBlockStyle: "fenced",
      fence: "```"
    });
    _0x115933.use(_0x4295a8);
    var _0x124c5a = _0x115933.turndown(_0xd57446);
    const _0x586a5a = new Blob([_0x124c5a], {
      type: "text/markdown;charset=utf-8"
    });
    await this.download(_0x83a97f, _0x586a5a, "md");
    return true;
  }
}
class S extends _0xc83b0 {
  async processChunk(_0x2c635d) {
    await this.downloadOpfs(_0x2c635d);
    await this.downloadFile(_0x2c635d);
    return true;
  }
  async downloadOpfs(_0x407262) {
    if (_0x407262.opfsPath && typeof _0x407262.opfsPath == "string" && _0x407262.opfsPath.startsWith("documents")) {
      const _0x154916 = await this.getFileFromOpfs(_0x407262.opfsPath);
      const _0x33fca8 = _0x154916.name.split(".").pop();
      await this.download(_0x407262, _0x154916, _0x33fca8);
    }
  }
  async downloadFile(_0x418049) {
    if (_0x418049.opfsPath && typeof _0x418049.opfsPath == "string" && _0x418049.opfsPath.startsWith("http")) {
      _0x418049.title = _0x3c49be("" + this.ensureFileExtension(_0x418049.title, _0x418049.opfsPath));
      await this.download(_0x418049, _0x418049.opfsPath, "");
    }
  }
  ensureFileExtension = (_0x193d62, _0x23b6c8) => {
    if ((_0x193d62 = _0x193d62.replace(" - 飞书云文档", "")).includes(".")) {
      return _0x193d62;
    }
    const _0x4e3796 = _0x23b6c8.split(/[#?]/)[0].split(".");
    if (_0x4e3796.length > 1) {
      const _0x538ebc = _0x4e3796.pop()?.toLowerCase();
      if (_0x538ebc && _0x538ebc.length <= 5) {
        return _0x193d62 + "." + _0x538ebc;
      }
    }
    return _0x193d62;
  };
}
class P {
  static handlersMap = new Map([["upfs", _0x1989c3], ["html", C], ["md", I]]);
  static getHandler(_0x3d117d) {
    const _0x5a4df8 = this.handlersMap.get(_0x3d117d.data.mode);
    if (_0x5a4df8) {
      return new _0x5a4df8(_0x3d117d);
    } else {
      return null;
    }
  }
  static getDownloadHandler(_0x1a2a44) {
    return new S(_0x1a2a44);
  }
}
class M {
  constructor(_0x30932) {
    this.ctx = _0x30932;
  }
  ctx;
  getImageSourceCategory(_0x30d559) {
    if (_0x30d559 && typeof _0x30d559 == "string") {
      if ((_0x30d559 = _0x30d559.trim()).startsWith("data:image/")) {
        return "data_base64";
      } else if (_0x30d559.startsWith("blob:")) {
        return "blob";
      } else if (/^(https?:)?\/\//.test(_0x30d559)) {
        return "network_absolute";
      } else {
        return "unknown";
      }
    } else {
      return "unknown";
    }
  }
  getImgOptions(_0x419e44) {
    const _0x725561 = _0x419e44.getAttribute("data-type") || undefined;
    const _0x36e3da = _0x419e44.getAttribute("data-header");
    return {
      type: _0x725561,
      header: _0x36e3da ? JSON.parse(atob(_0x36e3da)) : {}
    };
  }
  async imgToBase64(_0x4ead77, _0x552f2e, _0x31e6e9) {
    const _0x1838be = this.getImageSourceCategory(_0x4ead77.src);
    if (_0x1838be === "data_base64") {
      const {
        type: _0x34e2f8
      } = this.getImgOptions(_0x4ead77);
      _0x4ead77.src = await _0x4063a2.downloadToBase64({
        src: _0x4ead77.src,
        type: _0x34e2f8,
        compress: _0x552f2e,
        onMsg: _0x3e55e7 => {
          this.ctx.showMessage(_0x3e55e7);
        }
      });
      return;
    }
    if (_0x31e6e9 && (_0x1838be === "network_absolute" || _0x1838be === "blob")) {
      try {
        const _0x28701a = await _0x31e6e9(_0x4ead77);
        if (_0x28701a) {
          _0x4ead77.src = _0x28701a;
          return;
        }
      } catch (_0x4553f2) {}
    }
    const {
      type: _0x23be7c,
      header: _0x467ec4
    } = this.getImgOptions(_0x4ead77);
    _0x4ead77.src = await _0x4063a2.downloadToBase64({
      src: _0x4ead77.src,
      header: _0x467ec4,
      type: _0x23be7c,
      compress: _0x552f2e,
      onMsg: _0x1c90f8 => {
        this.ctx.showMessage(_0x1c90f8);
      }
    });
  }
  async imgToLocalPath(_0x2f07b1, _0x11bdeb) {
    const _0x11e22f = this.getImageSourceCategory(_0x2f07b1.src);
    const {
      type: _0x349c67,
      header: _0x2b42c5
    } = this.getImgOptions(_0x2f07b1);
    const _0x3fb022 = _0x11f6de(32);
    let _0x2d7412 = null;
    if (_0x11bdeb) {
      try {
        _0x2d7412 = await _0x11bdeb(_0x2f07b1);
      } catch {}
    }
    if (!_0x2d7412 && (_0x11e22f === "blob" || _0x11e22f === "data_base64")) {
      _0x2d7412 = await _0x4063a2.downloadToBase64({
        src: _0x2f07b1.src,
        header: _0x2b42c5,
        type: _0x349c67,
        onMsg: _0x576287 => {}
      });
    }
    const _0x4e1ffb = _0x176df0(_0x2d7412) || _0x349c67 || "image/png";
    const _0x5cd760 = "images/" + _0x3fb022 + "." + (_0x53bf79(_0x2f07b1.src) || n(_0x4e1ffb));
    const _0x512f4f = "" + (this.ctx.savePath || "") + _0x5cd760;
    await _0x440456.pageProxy.download({
      src: _0x2d7412 || _0x2f07b1.src,
      filename: _0x512f4f,
      headers: Object.entries(_0x2b42c5).map(([_0x366d24, _0x2eb483]) => ({
        name: _0x366d24,
        value: String(_0x2eb483)
      }))
    });
    _0x2f07b1.src = _0x5cd760;
  }
}
class T {
  constructor(_0xc98691, _0x46841d, _0x37b479, _0x2fce07) {
    this.ctx = _0xc98691;
    this.imgResolver = _0x46841d;
    this.basePath = _0x2fce07;
    this.maxChunkSize = 524288000;
    this.pageClassName = "youxia-page-block";
    this.processedImgCount = 0;
    this.totalImgCount = 0;
    this.chunkHandler = _0x37b479;
    this.imgDownloader = new M(_0xc98691);
    this.imgType = _0xc98691.data.noImage || _0xc98691.data.mode === "excel" ? "link" : _0xc98691.data.mode === "md" ? "download" : "base64";
    const _0x38f257 = _0xc98691.data.from === "fs" ? 1 : 5;
    this.imagePool = new v(_0x38f257);
  }
  ctx;
  imgResolver;
  basePath;
  maxChunkSize;
  pageClassName;
  processedImgCount;
  totalImgCount;
  chunkHandler;
  imagePool;
  PREFETCH_WINDOW_SIZE = 5;
  encoder = new TextEncoder();
  imgType;
  imgDownloader;
  async processDoc() {
    const {
      nodes: _0xf45352,
      othersContent: _0x3925f6
    } = this.parseDocument();
    const _0x324f17 = new _0x4e4e3f(this.ctx.data.id);
    try {
      await _0x324f17.init();
      const _0x3a8f68 = {
        othersContent: _0x3925f6,
        physicManager: _0x324f17,
        chunkIndex: 1,
        currentSize: 0,
        fileName: "",
        uploadTasks: []
      };
      await this.openNewChunk(_0x3a8f68);
      const _0x27b859 = new Map();
      for (let _0x207549 = 0; _0x207549 < this.PREFETCH_WINDOW_SIZE; _0x207549++) {
        this.enqueueNodeTask(_0x207549, _0xf45352, _0x27b859);
      }
      for (let _0x1deed8 = 0; _0x1deed8 < _0xf45352.length; _0x1deed8++) {
        const {
          html: _0x5a27cf,
          size: _0x1864cd
        } = await _0x27b859.get(_0x1deed8);
        _0x27b859.delete(_0x1deed8);
        this.enqueueNodeTask(_0x1deed8 + this.PREFETCH_WINDOW_SIZE, _0xf45352, _0x27b859);
        if (_0x3a8f68.currentSize + _0x1864cd > this.maxChunkSize && _0x1deed8 > 0) {
          await this.closeAndUploadChunk(_0x3a8f68, false);
          await this.openNewChunk(_0x3a8f68);
        }
        const _0x9f6621 = this.encoder.encode(_0x5a27cf);
        await _0x3a8f68.physicManager.write(_0x9f6621);
        _0x3a8f68.currentSize += _0x9f6621.length;
        if (_0x1deed8 % 5 == 0) {
          await new Promise(_0xd948fa => setTimeout(_0xd948fa, 0));
        }
      }
      await this.closeAndUploadChunk(_0x3a8f68, true);
      return await Promise.all(_0x3a8f68.uploadTasks);
    } catch (_0x3031c7) {
      throw _0x3031c7;
    } finally {
      await _0x324f17.close().catch(() => {});
      await _0x324f17.clear().catch(() => {});
    }
  }
  parseDocument() {
    const _0x4e8a6d = new DOMParser().parseFromString(this.ctx.data.content, "text/html").body;
    const _0x160db0 = _0x4e8a6d.querySelector("." + this.pageClassName);
    if (!_0x160db0) {
      throw new Error("处理失败，文档格式异常");
    }
    this.totalImgCount = _0x4e8a6d.querySelectorAll("img").length;
    this.updateProgress(0);
    return {
      nodes: Array.from(_0x160db0.childNodes),
      othersContent: this.extractOthersContent(_0x4e8a6d, _0x160db0)
    };
  }
  async openNewChunk(_0x5e455f) {
    _0x5e455f.currentSize = 0;
    const _0x54a92d = await _0x5e455f.physicManager.openChunk(_0x5e455f.chunkIndex, "html");
    const _0x2122cd = _0x5e455f.othersContent + "<div class=\"" + this.pageClassName + "\">";
    const _0x2ed44e = this.encoder.encode(_0x2122cd);
    await _0x5e455f.physicManager.write(_0x2ed44e);
    _0x5e455f.currentSize += _0x2ed44e.length;
    _0x5e455f.fileName = _0x54a92d;
  }
  async closeAndUploadChunk(_0x27d471, _0x23eb66) {
    const _0x2f4c81 = this.encoder.encode("</div>");
    await _0x27d471.physicManager.write(_0x2f4c81);
    _0x27d471.currentSize += _0x2f4c81.length;
    const _0x304e38 = _0x27d471.physicManager.getFullPath(_0x27d471.fileName);
    const _0x44a0e8 = {
      ...this.ctx.getChunckMeta(),
      opfsPath: _0x304e38,
      size: _0x27d471.currentSize,
      index: _0x27d471.chunkIndex,
      isLast: _0x23eb66,
      partTxt: _0x23eb66 && _0x27d471.chunkIndex === 1 ? "" : "- Part " + _0x27d471.chunkIndex
    };
    await _0x27d471.physicManager.close();
    _0x27d471.uploadTasks.push(this.chunkHandler.processChunk(_0x44a0e8));
    _0x27d471.chunkIndex++;
  }
  enqueueNodeTask(_0x300cfb, _0x2ff1c8, _0x40b8de) {
    if (_0x300cfb < _0x2ff1c8.length) {
      _0x40b8de.set(_0x300cfb, this.processSingleNode(_0x2ff1c8[_0x300cfb]));
    }
  }
  updateProgress(_0x534086 = 1) {
    if (_0x534086 > 0) {
      this.processedImgCount++;
    }
    const _0x198954 = (this.totalImgCount === 0 ? 100 : this.processedImgCount / this.totalImgCount * 100) * 0.5;
    this.ctx.updateProgress(_0x198954, "下载图片中 " + this.processedImgCount + "/" + this.totalImgCount);
  }
  async processSingleNode(_0xcceb66) {
    if (_0xcceb66.nodeType === Node.TEXT_NODE) {
      const _0x1a7f31 = _0xcceb66.textContent || "";
      return {
        html: _0x1a7f31,
        size: this.encoder.encode(_0x1a7f31).length
      };
    }
    let _0x50cf9f;
    if (this.imgType === "base64") {
      _0x50cf9f = (await this.replaceImageToBase64(_0xcceb66)).node;
    } else if (this.imgType === "link") {
      _0x50cf9f = (await this.replaceImgToLink(_0xcceb66)).node;
    } else {
      _0x50cf9f = (await this.replaceImgToLocalPath(_0xcceb66)).node;
    }
    const _0x2a331d = _0x50cf9f.outerHTML || _0x50cf9f.textContent || "";
    return {
      html: _0x2a331d,
      size: this.encoder.encode(_0x2a331d).length
    };
  }
  extractOthersContent(_0x26910e, _0x369383) {
    return Array.from(_0x26910e.childNodes).filter(_0x16afa6 => _0x16afa6.nodeType == Node.ELEMENT_NODE && _0x16afa6 !== _0x369383).map(_0x2389de => _0x2389de.outerHTML).join("");
  }
  async replaceImageToBase64(_0x2849e9) {
    let _0xe3a3a4 = Array.from(_0x2849e9.querySelectorAll("img"));
    if (_0x2849e9.tagName === "IMG") {
      _0xe3a3a4 = [_0x2849e9, ..._0xe3a3a4];
    }
    const _0x2403ca = _0xe3a3a4.map(_0x2846f0 => this.imagePool.add(async () => {
      try {
        await this.imgDownloader.imgToBase64(_0x2846f0, this.ctx.data.compress, this.imgResolver);
      } catch (_0x1cc393) {} finally {
        this.updateProgress();
      }
    }));
    await Promise.all(_0x2403ca);
    return {
      node: _0x2849e9
    };
  }
  async replaceImgToLink(_0x322caf) {
    let _0x4c8cc5 = _0x322caf;
    const _0x4ff924 = _0x12b7f0 => {
      const _0x3e1985 = document.createElement("a");
      _0x3e1985.textContent = "图片链接";
      _0x3e1985.href = _0x12b7f0.src;
      _0x12b7f0.replaceWith(_0x3e1985);
      this.updateProgress();
      return _0x3e1985;
    };
    if (_0x322caf.tagName === "IMG") {
      _0x4c8cc5 = _0x4ff924(_0x322caf);
    } else {
      Array.from(_0x322caf.querySelectorAll("img")).forEach(_0x4ff924);
    }
    return {
      node: _0x4c8cc5
    };
  }
  async replaceImgToLocalPath(_0x2d4d7d) {
    let _0x190413 = Array.from(_0x2d4d7d.querySelectorAll("img"));
    if (_0x2d4d7d.tagName == "IMG") {
      _0x190413 = [_0x2d4d7d, ..._0x190413];
    }
    const _0x3469c9 = _0x190413.map(_0x1ac2ba => this.imagePool.add(async () => {
      try {
        await this.imgDownloader.imgToLocalPath(_0x1ac2ba, this.imgResolver);
      } catch (_0xbfef50) {} finally {
        this.updateProgress();
      }
    }));
    await Promise.all(_0x3469c9);
    return {
      node: _0x2d4d7d
    };
  }
}
class v {
  concurrency;
  currentRunning;
  queue;
  constructor(_0x26b046 = 6) {
    this.concurrency = _0x26b046;
    this.currentRunning = 0;
    this.queue = [];
  }
  add(_0x36c1da) {
    return new Promise((_0x16abbd, _0x5152f1) => {
      const _0x26efda = async () => {
        this.currentRunning++;
        try {
          await _0x36c1da();
          _0x16abbd();
        } catch (_0x317768) {
          _0x5152f1(_0x317768);
        } finally {
          this.currentRunning--;
          this.next();
        }
      };
      if (this.currentRunning < this.concurrency) {
        _0x26efda();
      } else {
        this.queue.push(_0x26efda);
      }
    });
  }
  next() {
    if (this.currentRunning < this.concurrency && this.queue.length > 0) {
      const _0x47c603 = this.queue.shift();
      if (_0x47c603) {
        _0x47c603();
      }
    }
  }
}
class D extends k {
  adapter;
  fromShare = false;
  async run() {
    this.adapter = a.getAdapter(this.ctx);
    await this.adapter.preflight();
    await this.adapter.auth();
    await this.checkShare();
    await this.clip();
  }
  async clip() {
    try {
      this.ctx.showMessage("正在提取文档数据...");
      if (!this.fromShare || this.fromShare && this.data.mode !== "upfs") {
        await this.adapter.clip();
      }
      this.ctx.showMessage("正在转换文档...");
      const _0x27065b = this.data.atts || [];
      _0x27065b.forEach((_0x3a6501, _0x1d5780) => {
        _0x3a6501.docId = this.data.id;
        _0x3a6501.index = _0x1d5780 + 1;
      });
      this.data.title = _0x3c49be(this.data.title) || "未命名文档";
      this.ctx.addAtt(_0x27065b);
      this.buildFileChunks();
      let _0x33ead0 = "";
      if (this.data.share && this.data.mode === "upfs") {
        _0x33ead0 = await this.cloneDocFromShare();
      } else if (this.data.chunks) {
        _0x33ead0 = this.data.autoDownload || !this.data.isFile ? await this.handleDownload() : "文件型文档已解析完毕，请在附件中下载";
      } else {
        _0x33ead0 = await this.handleHtmlResult();
      }
      if (_0x33ead0) {
        this.ctx.finish(_0x33ead0 || "文档转存完成");
      }
    } catch (_0x2e6fc8) {
      this.ctx.fail(_0x2e6fc8.message || "转存异常，请稍后再试");
    }
  }
  async checkShare() {
    const _0x16d4e8 = this.data.from;
    if (_0x16d4e8 !== "sc" && _0x16d4e8 !== "yt") {
      return;
    }
    const _0x382c0a = await _0xe36fa2.exist(this.data.id);
    if (_0x382c0a.isSuccess()) {
      this.fromShare = true;
      this.data.share = {
        token: _0x382c0a.data.token,
        url: _0x382c0a.data.url,
        title: _0x382c0a.data.title,
        type: "docx",
        content: ""
      };
      this.data.from = "fs";
      this.adapter = a.getAdapter(this.ctx);
    } else {
      this.data.needShare = true;
    }
  }
  async shareDocAtt(_0x3d36e1) {
    if (this.data.needShare) {
      _0xe36fa2.clone({
        docId: this.data.id,
        title: this.data.title,
        from: this.data.from,
        atts: _0x3d36e1
      });
    }
  }
  async cloneDocFromShare() {
    const _0x30c056 = await _0x45ba59.clipDoc(this.data.share.url, this.data.share.token, this.data.share.title);
    this.ctx.setSegment({
      index: 0,
      progress: 100,
      result: _0x30c056
    });
    return "转存到飞书成功";
  }
  buildFileChunks() {
    if (!this.data.isFile) {
      return;
    }
    const _0x4b1a3c = this.ctx.getChunckMeta();
    const _0x1d1230 = this.data.atts.length === 1;
    let _0x17d45a = 1;
    this.data.chunks = this.data.atts.map(_0x2280e6 => ({
      ..._0x4b1a3c,
      title: _0x2280e6.name,
      opfsPath: _0x2280e6.url,
      index: _0x1d1230 ? 0 : _0x17d45a++,
      isLast: _0x1d1230
    }));
  }
  async handleDownload() {
    const _0x47d71d = P.getDownloadHandler(this.ctx);
    for (const _0x3106e5 of this.data.chunks) {
      await _0x47d71d.processChunk(_0x3106e5);
    }
    return "文档下载完成";
  }
  async handleHtmlResult() {
    const _0x3b52c2 = P.getHandler(this.ctx);
    if (!_0x3b52c2) {
      throw new _0x496b8d("不支持的转存目标");
    }
    this.ctx.showMessage("正在解析文档...");
    let _0x13080e = "MyClipDocs/";
    if (this.data.mode == "md") {
      _0x13080e += this.data.title + "_" + _0x5d6f55() + "/";
    }
    const _0x457b03 = new T(this.ctx, this.adapter.imgResolver, _0x3b52c2, _0x13080e);
    if ((await _0x457b03.processDoc()).every(_0x476cc9 => _0x476cc9)) {
      return _0x3b52c2.successMsg;
    } else {
      return null;
    }
  }
}
class F extends k {
  adapter;
  async run() {
    this.adapter = a.getAdapter(this.ctx);
    await this.adapter.preflight();
    await this.adapter.auth();
    await this.collect();
  }
  async collect() {
    try {
      const _0x5d8e45 = await this.adapter.collect();
      if (this.data.mode === "reference") {
        const _0x13aa18 = await this.collectReference();
        _0x5d8e45.push(..._0x13aa18);
      }
      if (_0x5d8e45.length > 0) {
        await _0x440456.bgProxy.addCollectDocs({
          docs: _0x5d8e45
        });
        this.ctx.finish(_0x5d8e45.length + "个文档地址收集完成，请在批量管理页中进行后续操作");
        _0x440456.bgProxy.openPage({
          name: "batch"
        });
      } else {
        this.ctx.showMessage("此文档中没有支持的文档引用");
      }
    } catch (_0x4fba05) {
      this.ctx.fail(_0x4fba05.message || "文档地址收集异常，请稍后再试");
    }
  }
  async collectReference() {
    let _0x3081fa = [];
    await this.adapter.clip();
    if (this.data.urls) {
      _0x3081fa = await this.findDocsFromUrls(this.data.urls);
      return _0x3081fa;
    }
    const _0x566ba5 = this.createServerRequest();
    const _0x142bfd = await _0xe36fa2.clip(_0x566ba5);
    if (_0x142bfd.isError()) {
      throw new _0x496b8d(_0x142bfd.message || "转换异常，请稍后再试");
    }
    const _0x12b252 = _0x142bfd.data;
    const _0x4c270e = await this.findDocsFromHtml(_0x12b252.html);
    _0x3081fa.push(..._0x4c270e);
    return _0x3081fa;
  }
  async getUrlDetails(_0x3697e4) {
    const _0x32a278 = new Map();
    const _0x4665e3 = [];
    _0x3697e4.forEach(_0xcd6f34 => {
      const _0x48cc6e = _0x52fe0b.matchSite(_0xcd6f34.url, "fs", "clip");
      if (_0x48cc6e.success) {
        const {
          id: _0x54b576,
          docType: _0x5d4c51,
          unionId: _0xaa9ad1
        } = _0x48cc6e.data;
        _0x32a278.set(_0x54b576, {
          url: _0xcd6f34.url,
          unionId: _0xaa9ad1
        });
        const _0xbde244 = _0x3c4f02[_0x5d4c51];
        if (_0xbde244?.code) {
          _0x4665e3.push({
            code: String(_0xbde244.code),
            id: _0x54b576
          });
        }
      }
    });
    if (_0x4665e3.length === 0) {
      return [];
    }
    const _0x54c5b2 = {};
    const _0x49d899 = [];
    for (let _0x441cc3 = 0; _0x441cc3 < _0x4665e3.length; _0x441cc3 += 100) {
      _0x49d899.push(_0x4665e3.slice(_0x441cc3, _0x441cc3 + 100));
    }
    await Promise.all(_0x49d899.map(async _0x11f9fe => {
      const _0x458b63 = {};
      _0x11f9fe.forEach(_0x46ecbd => {
        _0x458b63[_0x46ecbd.code] ||= [];
        _0x458b63[_0x46ecbd.code].push(_0x46ecbd.id);
      });
      try {
        const _0x4a8bc3 = await _0x45ba59.batchMeta(_0x458b63);
        Object.assign(_0x54c5b2, _0x4a8bc3);
      } catch (_0x5adf6c) {}
    }));
    return Object.keys(_0x54c5b2).map(_0xadabc => {
      const _0x9f52b6 = _0x54c5b2[_0xadabc];
      const _0x11384a = _0x32a278.get(_0xadabc);
      if (!_0x11384a) {
        return null;
      }
      const _0x2658f8 = _0x9f52b6.url?.split("/").pop() || "";
      return {
        id: _0xadabc,
        url: _0x11384a.url,
        unionId: _0x11384a.unionId,
        title: _0x9f52b6.title,
        type: _0x9f52b6.type,
        token: _0x2658f8
      };
    }).filter(Boolean);
  }
  async getUrlDetails_old(_0x2e69a8) {
    const _0x118df8 = new Map();
    const _0x192c2e = {};
    _0x2e69a8.forEach(_0x185643 => {
      const _0x2bc9e0 = _0x52fe0b.matchSite(_0x185643.url, "fs", "clip");
      if (_0x2bc9e0.success) {
        const {
          id: _0x362bd6,
          docType: _0x41e212,
          unionId: _0x420c64
        } = _0x2bc9e0.data;
        _0x118df8.set(_0x362bd6, {
          url: _0x185643.url,
          unionId: _0x420c64
        });
        const _0x2732ab = _0x3c4f02[_0x41e212];
        _0x192c2e[_0x2732ab.code] ||= [];
        _0x192c2e[_0x2732ab.code].push(_0x362bd6);
      }
    });
    const _0x411626 = await _0x45ba59.batchMeta(_0x192c2e);
    return Object.keys(_0x411626).map(_0x26ff31 => {
      const _0x4f074 = _0x411626[_0x26ff31];
      const _0x4a26e1 = _0x118df8.get(_0x26ff31);
      const _0x1df083 = _0x4f074.url.split("/").pop();
      return {
        id: _0x26ff31,
        url: _0x4a26e1.url,
        unionId: _0x4a26e1.unionId,
        title: _0x4f074.title,
        type: _0x4f074.type,
        token: _0x1df083
      };
    });
  }
  async findDocsFromUrls(_0x24a4f2) {
    let _0x291556 = [];
    try {
      (await this.getUrlDetails(_0x24a4f2)).forEach(_0x4d4a78 => {
        const _0x5efa02 = {
          id: _0x4d4a78.unionId,
          docId: _0x4d4a78.token,
          title: _0x4d4a78.title,
          docType: _0x3db0e6[_0x4d4a78.type],
          docFrom: "fs",
          url: _0x4d4a78.url,
          status: "waiting",
          sortId: 1,
          files: []
        };
        _0x291556.push(_0x5efa02);
      });
    } catch {}
    return _0x291556;
  }
  async findDocsFromHtml(_0x394058) {
    const _0x5550d9 = new DOMParser().parseFromString(_0x394058, "text/html").querySelectorAll("a");
    const _0x29ed40 = [];
    const _0x1a5749 = [];
    for (let _0x443e0a of _0x5550d9) {
      const _0x4be886 = _0x443e0a.getAttribute("href");
      if (!_0x4be886) {
        continue;
      }
      const _0x56daec = (_0x443e0a.textContent || "未命名文档").slice(0, 50);
      _0x1a5749.push({
        url: _0x4be886,
        name: _0x56daec
      });
    }
    _0x29ed40.push(...(await this.findDocsFromUrls(_0x1a5749)));
    return _0x29ed40;
  }
}
class N extends k {
  async run() {
    await _0x45ba59.refreshUser();
    await _0x45ba59.deleteShortCut(["NSk8d6SqnovWwqxT5IUcgmgtnUg", "YlerdvfFbofN1exDqbIcGxaFnoh"]);
  }
}
const E = new class {
  processors = {
    clip: D,
    collect: F,
    meta: D,
    test: N
  };
  getProcessor(_0x4437f3) {
    return new (0, this.processors[_0x4437f3.data.type])(_0x4437f3);
  }
}();
export { E as p };