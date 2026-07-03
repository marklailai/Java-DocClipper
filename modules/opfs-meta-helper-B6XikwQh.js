import { x as _0x220d06, l as _0x357468, A as _0x4051f9, k as _0x16130d } from "./server-1qW-4ieX.js";
class a {
  constructor(_0x5bfcb8) {
    this.ctx = _0x5bfcb8;
  }
  ctx;
  successMsg = "转存成功";
  async download(_0x1dcbad, _0x1cd719, _0x2a10fb) {
    const _0x29b6a3 = typeof _0x1cd719 == "string" ? _0x1cd719 : URL.createObjectURL(_0x1cd719);
    _0x2a10fb = _0x2a10fb ? "." + _0x2a10fb : "";
    const _0x80296c = "" + (this.ctx.savePath || "") + _0x1dcbad.title + (_0x1dcbad.partTxt || "") + _0x2a10fb;
    const _0x31dab0 = await _0x220d06.pageProxy.download({
      src: _0x29b6a3,
      filename: _0x80296c,
      headers: []
    });
    _0x1dcbad.downloadId = _0x31dab0;
    let _0xd40dd3 = _0x1dcbad.index == 1 && _0x1dcbad.isLast ? 0 : _0x1dcbad.index;
    this.ctx.setSegment({
      index: _0xd40dd3,
      progress: 100,
      result: _0x31dab0
    });
    setTimeout(() => {
      URL.revokeObjectURL(_0x29b6a3);
    }, 10000);
  }
  async getFileFromOpfs(_0x2f8539) {
    if (_0x2f8539 instanceof File) {
      return _0x2f8539;
    }
    if (!_0x2f8539) {
      throw new Error("Missing OPFS path in chunk");
    }
    const _0xfed37f = _0x2f8539.split("/");
    let _0x3130c5 = await navigator.storage.getDirectory();
    for (let _0x3010c4 = 0; _0x3010c4 < _0xfed37f.length - 1; _0x3010c4++) {
      _0x3130c5 = await _0x3130c5.getDirectoryHandle(_0xfed37f[_0x3010c4]);
    }
    const _0x7ab22a = await _0x3130c5.getFileHandle(_0xfed37f[_0xfed37f.length - 1]);
    return await _0x7ab22a.getFile();
  }
}
class n extends a {
  constructor(_0x543038) {
    super(_0x543038);
    this.successMsg = "转存到飞书成功";
  }
  async processChunk(_0x1da56f) {
    let _0x57d206 = _0x1da56f.index == 1 && _0x1da56f.isLast ? 0 : _0x1da56f.index;
    try {
      this.ctx.setSegment({
        index: _0x57d206,
        progress: 0
      });
      return !!(await this.upload(_0x1da56f)) || (this.ctx.setSegment({
        index: _0x57d206,
        progress: 0,
        message: "上传失败了，请在你飞书云盘中查找，如果没有，检查你的飞书账号空间是否不足"
      }), false);
    } catch (_0x1c9f11) {
      this.ctx.setSegment({
        index: _0x57d206,
        progress: 0,
        message: "上传出错了：" + _0x1c9f11
      });
      return false;
    }
  }
}
const o = new class {
  API_BASE = "https://internal-api-space.feishu.cn";
  constructor() {}
  uploadByChunks(_0x2aaa01, _0x115344, _0x481bd7, _0x5aac29) {
    const _0x1c5ae5 = _0x5aac29 ?? (() => {});
    const _0x7424d8 = this.generateUUID();
    let _0x1535a1 = null;
    return {
      promise: new Promise(async (_0x36c821, _0x5b300c) => {
        try {
          _0x1c5ae5(0);
          const _0x15249f = await this.prepareUpload(_0x2aaa01.size, _0x115344, _0x7424d8);
          const {
            upload_id: _0x141350,
            block_size: _0x192006,
            num_blocks: _0x42d1a6
          } = _0x15249f.data;
          const _0x58b9ca = 4;
          const _0xc61bd0 = Math.ceil(_0x42d1a6 / _0x58b9ca);
          for (let _0x22828d = 0; _0x22828d < _0x42d1a6; _0x22828d += _0x58b9ca) {
            const _0x58d689 = Math.min(_0x22828d + _0x58b9ca, _0x42d1a6);
            const _0x13097c = Math.floor(_0x22828d / _0x58b9ca) + 1;
            const _0x375dc3 = 100 / _0xc61bd0;
            const _0x37fd8e = _0x58d689 - _0x22828d;
            const _0x3dffb1 = _0x58d689 === _0x42d1a6 && _0x2aaa01.size % _0x192006 || _0x192006;
            const _0x1265c3 = new Uint8Array(_0x192006 * (_0x37fd8e - 1) + _0x3dffb1);
            const _0x29b259 = [];
            const _0x4d5dfd = [];
            let _0x586654 = 0;
            for (let _0x54e54b = _0x22828d; _0x54e54b < _0x58d689; _0x54e54b++) {
              const _0x4a0427 = _0x54e54b * _0x192006;
              const _0x2c59b6 = Math.min(_0x4a0427 + _0x192006, _0x2aaa01.size);
              const _0x15053e = _0x2aaa01.slice(_0x4a0427, _0x2c59b6);
              const _0x53534e = await _0x15053e.arrayBuffer();
              const _0x48b4d3 = new Uint8Array(_0x53534e);
              _0x29b259.push(_0x54e54b);
              _0x4d5dfd.push(this.adler32(_0x48b4d3));
              _0x1265c3.set(_0x48b4d3, _0x586654);
              _0x586654 += _0x48b4d3.length;
            }
            const _0x475fa8 = _0x13ba7d => {
              const _0x391715 = (_0x13097c - 1) * _0x375dc3 + _0x13ba7d / 100 * _0x375dc3;
              _0x1c5ae5(Math.round(_0x391715));
            };
            const {
              promise: _0x3f2be4,
              abort: _0x473242
            } = this.mergeBlock({
              upload_id: _0x141350,
              seqList: _0x29b259,
              checksumList: _0x4d5dfd,
              blockOriginSize: _0x192006,
              data: _0x1265c3
            }, _0x7424d8, _0x475fa8);
            _0x1535a1 = _0x473242;
            await _0x3f2be4;
            _0x1c5ae5(Math.round(_0x13097c * _0x375dc3));
          }
          const _0x437de1 = (await this.finishUpload({
            upload_id: _0x141350,
            num_blocks: _0x42d1a6
          })).data.file_token;
          const _0x3cf280 = await this.parseHtmlWithFileToken(_0x437de1, _0x115344, _0x481bd7);
          if (!_0x3cf280.ticket) {
            throw new Error("流式分块上传进度版：未获取到 ticket");
          }
          _0x1c5ae5(100);
          _0x36c821(_0x3cf280.ticket);
        } catch (_0x111ccf) {
          _0x5b300c(_0x111ccf);
        }
      }),
      abort: () => _0x1535a1?.()
    };
  }
  uploadDirect(_0x29c938, _0x13b71b, _0x48aa43, _0x357705) {
    const _0x275c97 = {
      wAJmY: function (_0x44dca8, _0x47eddc) {
        return _0x44dca8(_0x47eddc);
      },
      JcFRp: function (_0x4f7919, _0x537412) {
        return _0x4f7919 + _0x537412;
      },
      CiGMR: "上传结果异常，飞书响应：",
      cRHio: function (_0x314769, _0x455ea5) {
        return _0x314769?.(_0x455ea5);
      },
      xrnwB: function (_0x1cda3a, _0x4b88f2) {
        return _0x1cda3a(_0x4b88f2);
      }
    };
    const {
      promise: _0x30b2ba,
      abort: _0x228f5a
    } = this.parseHtmlWithFile(_0x29c938, _0x13b71b, _0x48aa43, _0x357705);
    return {
      promise: new Promise(async (_0x5abe35, _0x3b585a) => {
        try {
          const _0x340bd2 = await _0x30b2ba;
          if (!_0x340bd2.ticket) {
            _0x275c97.wAJmY(_0x3b585a, new Error(_0x275c97.JcFRp(_0x275c97.CiGMR, _0x340bd2?.msg || "未知")));
            return;
          }
          _0x275c97.cRHio(_0x357705, 100);
          _0x275c97.wAJmY(_0x5abe35, _0x340bd2.ticket);
        } catch (_0x52eac9) {
          _0x275c97.xrnwB(_0x3b585a, _0x52eac9);
        }
      }),
      abort: () => _0x228f5a()
    };
  }
  DIRECT_UPLOAD_THRESHOLD = 31457280;
  upload(_0x1e192e, _0x3d594c, _0x13597e, _0x427bb7) {
    if (_0x1e192e.size < this.DIRECT_UPLOAD_THRESHOLD) {
      return this.uploadDirect(_0x1e192e, _0x3d594c, _0x13597e, _0x427bb7);
    } else {
      return this.uploadByChunks(_0x1e192e, _0x3d594c, _0x13597e, _0x427bb7);
    }
  }
  checkResult(_0x28bf40, _0x3bc982) {
    const _0xa1ee3 = {
      VWhVU: function (_0x550ea6, _0x495b9e) {
        return _0x550ea6(_0x495b9e);
      },
      imSlS: function (_0x1d00c2, _0x2f1ca8) {
        return _0x1d00c2?.(_0x2f1ca8);
      },
      xCHsm: function (_0x4230e5, _0x11953e) {
        return _0x4230e5(_0x11953e);
      },
      pTXkN: function (_0x130476, _0x19d445, _0x3cb14c) {
        return _0x130476(_0x19d445, _0x3cb14c);
      },
      uhVCA: "include",
      rArmC: function (_0x103714, _0x87624b) {
        return _0x103714 !== _0x87624b;
      },
      bHJMr: "null",
      rqLsN: function (_0x32a648, _0x80132) {
        return _0x32a648 <= _0x80132;
      },
      Onwpt: function (_0x5cf9bb, _0x1e9bcd) {
        return _0x5cf9bb?.(_0x1e9bcd);
      },
      BOtEz: function (_0x29c627, _0x2af244) {
        return _0x29c627(_0x2af244);
      },
      uTvFh: function (_0x399513, _0x245e01) {
        return _0x399513(_0x245e01);
      }
    };
    let _0x3cbd54 = false;
    return {
      promise: new Promise(async _0x444373 => {
        const _0x35f004 = this.API_BASE + "/space/api/parser/wiki/clip/result?_r=" + _0xa1ee3.VWhVU(_0x357468, 13) + "_" + Date.now() + "&ticket=" + _0x28bf40;
        let _0x308361 = "";
        let _0x132647 = 50;
        for (_0xa1ee3.imSlS(_0x3bc982, _0x132647);;) {
          if (_0x3cbd54) {
            _0xa1ee3.xCHsm(_0x444373, null);
            return;
          }
          try {
            const _0xb3cf83 = await _0xa1ee3.pTXkN(fetch, _0x35f004, {
              credentials: _0xa1ee3.uhVCA
            });
            if (!_0xb3cf83.ok) {
              throw new _0x4051f9("网络错误: " + _0xb3cf83.status);
            }
            _0x308361 = await _0xb3cf83.text();
            if (_0xa1ee3.rArmC(_0xa1ee3.bHJMr, _0x308361)) {
              break;
            }
            if (_0xa1ee3.rqLsN(_0x132647--, 0)) {
              break;
            }
            _0xa1ee3.Onwpt(_0x3bc982, _0x132647);
            await new Promise(_0x210315 => setTimeout(_0x210315, 3000));
          } catch (_0x1ff669) {
            _0xa1ee3.xCHsm(_0x444373, null);
            return;
          }
        }
        if (_0xa1ee3.rArmC(_0xa1ee3.bHJMr, _0x308361)) {
          try {
            _0xa1ee3.BOtEz(_0x444373, JSON.parse(_0x308361).docUrl || null);
          } catch (_0x17ec3a) {
            _0xa1ee3.BOtEz(_0x444373, null);
          }
        } else {
          _0xa1ee3.uTvFh(_0x444373, null);
        }
      }),
      abort: () => {
        _0x3cbd54 = true;
      }
    };
  }
  async prepareUpload(_0x2fc27e, _0x28a9b7, _0x42f23f) {
    const _0x2c5b78 = await fetch(this.API_BASE + "/space/api/box/upload/prepare/", {
      method: "POST",
      credentials: "include",
      headers: {
        "Request-Id": _0x42f23f,
        "X-Request-Source": "feishu-clipper",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        mount_node_token: "",
        mount_point: "wiki_confluence",
        name: _0x28a9b7,
        size: _0x2fc27e
      })
    });
    const _0x36c630 = await _0x2c5b78.json();
    if (_0x36c630.code !== 0) {
      throw new Error("预上传失败: " + (_0x36c630.msg || _0x36c630.message));
    }
    return _0x36c630;
  }
  mergeBlock(_0xf49b91, _0x2d936e, _0x17d73f) {
    const _0x465937 = new XMLHttpRequest();
    const _0x386f3e = this.API_BASE + "/space/api/box/stream/upload/merge_block/?upload_id=" + _0xf49b91.upload_id;
    _0x465937.open("POST", _0x386f3e, true);
    _0x465937.withCredentials = true;
    _0x465937.setRequestHeader("Request-Id", _0x2d936e);
    _0x465937.setRequestHeader("X-Request-Source", "feishu-clipper");
    _0x465937.setRequestHeader("Content-Type", "application/octet-stream");
    _0x465937.setRequestHeader("x-seq-list", _0xf49b91.seqList.join(","));
    _0x465937.setRequestHeader("x-block-list-checksum", _0xf49b91.checksumList.join(","));
    _0x465937.setRequestHeader("x-block-origin-size", _0xf49b91.blockOriginSize.toString());
    if (_0x17d73f) {
      _0x465937.upload.onprogress = _0x2d39ae => {
        if (_0x2d39ae.lengthComputable) {
          const _0x44de02 = Math.round(_0x2d39ae.loaded / _0x2d39ae.total * 100);
          _0x17d73f(_0x44de02);
        }
      };
    }
    const _0x2a02ed = new Promise((_0x5095fa, _0x524ccf) => {
      _0x465937.onload = () => {
        if (_0x465937.status >= 200 && _0x465937.status < 300) {
          try {
            const _0x30a38f = JSON.parse(_0x465937.responseText);
            if (_0x30a38f.code !== 0) {
              _0x524ccf(new Error("分块上传失败: " + _0x30a38f.msg));
            } else {
              _0x5095fa(_0x30a38f);
            }
          } catch (_0x26592c) {
            _0x524ccf(new Error("分块上传响应解析失败: " + _0x26592c));
          }
        } else {
          _0x524ccf(new Error("分块上传失败: HTTP " + _0x465937.status));
        }
      };
      _0x465937.onerror = () => {
        _0x524ccf(new Error("分块上传网络错误"));
      };
      _0x465937.onabort = () => {
        _0x524ccf(new Error("分块上传被取消"));
      };
    });
    _0x465937.send(_0xf49b91.data);
    return {
      promise: _0x2a02ed,
      abort: () => _0x465937.abort()
    };
  }
  async finishUpload(_0x240775) {
    const _0x94330 = await fetch(this.API_BASE + "/space/api/box/upload/finish/", {
      method: "POST",
      credentials: "include",
      headers: {
        "Request-Id": this.generateUUID(),
        "X-Request-Source": "feishu-clipper",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(_0x240775)
    });
    const _0x4bd36f = await _0x94330.json();
    if (_0x4bd36f.code !== 0) {
      throw new Error("完成上传失败: " + _0x4bd36f.msg);
    }
    return _0x4bd36f;
  }
  async parseHtmlWithFileToken(_0x287ad6, _0x587b6d, _0x5d3cce) {
    const _0x1c76f4 = new FormData();
    _0x1c76f4.append("description", "");
    _0x1c76f4.append("cover", "//lf-package-cn.feishucdn.com/obj/feishu-static/ccm-vmok/web/feishu.ico");
    _0x1c76f4.append("docType", "docx");
    _0x1c76f4.append("originUrl", _0x5d3cce);
    _0x1c76f4.append("clipVersion", "1.0.39");
    _0x1c76f4.append("lang", "zh-CN");
    _0x1c76f4.append("fileToken", _0x287ad6);
    _0x1c76f4.append("title", _0x587b6d);
    const _0x2bc893 = await fetch(this.API_BASE + "/space/api/parser/wiki/parse_html/", {
      method: "POST",
      credentials: "include",
      headers: {
        "x-request-source": "feishu-clipper"
      },
      body: _0x1c76f4
    });
    return await _0x2bc893.json();
  }
  parseHtmlWithFile(_0x56fda5, _0x375f5c, _0x8876e4, _0x328f1d) {
    const _0x497a4c = new FormData();
    _0x497a4c.append("description", "");
    _0x497a4c.append("cover", "//lf-package-cn.feishucdn.com/obj/feishu-static/ccm-vmok/web/feishu.ico");
    _0x497a4c.append("docType", "docx");
    _0x497a4c.append("originUrl", _0x8876e4);
    _0x497a4c.append("clipVersion", "1.0.39");
    _0x497a4c.append("lang", "zh-CN");
    _0x497a4c.append("file", _0x56fda5, encodeURIComponent(_0x375f5c));
    const _0x420393 = new XMLHttpRequest();
    _0x420393.open("POST", "https://internal-api-space.feishu.cn/space/api/parser/wiki/parse_html/", true);
    _0x420393.setRequestHeader("X-Request-Source", "feishu-clipper");
    _0x420393.withCredentials = true;
    _0x420393.upload.onprogress = _0xe4ad2a => {
      if (_0xe4ad2a.lengthComputable && _0x328f1d) {
        _0x328f1d(Math.round(_0xe4ad2a.loaded / _0xe4ad2a.total * 100));
      }
    };
    const _0x15c47a = new Promise((_0x5805e7, _0x467fa4) => {
      _0x420393.onload = () => {
        if (_0x420393.status >= 200 && _0x420393.status < 300) {
          try {
            _0x5805e7(JSON.parse(_0x420393.responseText));
          } catch (_0x527898) {
            _0x467fa4(_0x527898);
          }
        } else {
          _0x467fa4(new _0x4051f9("上传出错，网络错误: " + _0x420393.status));
        }
      };
      _0x420393.onerror = () => _0x467fa4(new _0x4051f9("上传出错，网络错误"));
      _0x420393.onabort = () => _0x467fa4(new _0x4051f9("上传已取消"));
    });
    _0x420393.send(_0x497a4c);
    return {
      promise: _0x15c47a,
      abort: () => _0x420393.abort()
    };
  }
  generateUUID() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, _0x2506dd => {
      const _0x54b5ff = Math.random() * 16 | 0;
      return (_0x2506dd === "x" ? _0x54b5ff : _0x54b5ff & 3 | 8).toString(16);
    });
  }
  adler32(_0x2d3e25) {
    let _0x304460 = 1;
    let _0x524b30 = 0;
    let _0xf517a = _0x2d3e25.length;
    let _0x100820 = 0;
    while (_0xf517a > 0) {
      const _0x12655d = _0xf517a > 5552 ? 5552 : _0xf517a;
      _0xf517a -= _0x12655d;
      let _0x106e9f = _0x12655d;
      do {
        _0x304460 += _0x2d3e25[_0x100820++];
        _0x524b30 += _0x304460;
      } while (--_0x106e9f);
      _0x304460 %= 65521;
      _0x524b30 %= 65521;
    }
    return (_0x524b30 << 16 | _0x304460) >>> 0;
  }
}();
class i extends n {
  constructor(_0x15bd14) {
    super(_0x15bd14);
  }
  async upload(_0x17d429) {
    const _0x56369b = await this.ensureHelper();
    let _0x1c4e8e = _0x17d429.index == 1 && _0x17d429.isLast ? 0 : _0x17d429.index;
    try {
      const _0x25f606 = _0x17d429.title + _0x17d429.partTxt;
      const _0x30a79f = await this.getFileFromOpfs(_0x17d429.opfsPath);
      const {
        promise: _0x1d846d,
        abort: _0x308404
      } = o.upload(_0x30a79f, _0x25f606, _0x17d429.url, _0x37b7a3 => {
        this.ctx.setSegment({
          index: _0x1c4e8e,
          progress: _0x37b7a3 * 0.95,
          message: "上传中...",
          result: null
        });
      });
      const _0x464193 = await _0x1d846d;
      this.ctx.setSegment({
        index: _0x1c4e8e,
        progress: 95,
        result: null
      });
      const {
        promise: _0x652793
      } = o.checkResult(_0x464193, _0xc4c882 => {
        this.ctx.setSegment({
          index: _0x1c4e8e,
          result: null,
          progress: 95 + _0xc4c882 / 50,
          message: "等待飞书处理 " + _0xc4c882 + " ..."
        });
      });
      let _0x65ad5f = await _0x652793;
      if (_0x65ad5f) {
        if (this.ctx.data.needShare) {
          _0x65ad5f = await this.clone2Doc({
            url: _0x65ad5f,
            title: _0x25f606,
            index: _0x1c4e8e,
            from: _0x17d429.from,
            docId: _0x17d429.docId
          });
        }
        const _0x2efc09 = this.getDocInfo(_0x65ad5f);
        if (this.ctx.data.location && this.ctx.data.location.type !== "system") {
          await this.moveDoc(this.ctx.data.location, _0x2efc09);
        }
        this.ctx.data.fsUser = _0x56369b;
        this.ctx.setSegment({
          index: _0x1c4e8e,
          progress: 100,
          result: _0x65ad5f,
          message: "上传完成",
          exts: {
            ..._0x2efc09,
            fsId: _0x56369b.id
          }
        });
      } else {
        this.ctx.setSegment({
          index: _0x1c4e8e,
          progress: 0,
          isFailed: true,
          message: "上传后未获取到结果，请检查你的飞书账号空间是否不足"
        });
      }
      return _0x65ad5f;
    } catch (_0x2e16a4) {
      this.ctx.setSegment({
        index: _0x1c4e8e,
        progress: 0,
        isFailed: true,
        message: "上传失败: " + (_0x2e16a4.message || "未知错误")
      });
      throw _0x2e16a4;
    }
  }
  async ensureHelper() {
    return await _0x16130d.currentUser();
  }
  getDocInfo(_0x4dff77) {
    return {
      url: _0x4dff77,
      token: _0x16130d.getUrlToken(_0x4dff77),
      type: 22
    };
  }
  async moveDoc(_0x26fd3e, _0x49ec87) {
    try {
      if (_0x26fd3e.type === "folder") {
        await _0x16130d.moveDoc2Folder(_0x49ec87, _0x26fd3e.token);
      } else {
        await _0x16130d.moveDocs2Wiki({
          spaceId: _0x26fd3e.spaceId,
          target: _0x26fd3e.token,
          docs: [_0x49ec87]
        });
      }
    } catch (_0x28c37f) {}
  }
  async clone2Doc(_0x4a04ae) {
    try {
      await this.ensureHelper();
      return (await _0x16130d.cloneDoc(_0x4a04ae)) || _0x4a04ae.url;
    } catch (_0x2a952f) {
      return _0x4a04ae.url;
    }
  }
}
const c = new class {
  metaSize = 1024;
  safeObjToBase64(_0x4d32ed) {
    const _0x4a92de = JSON.stringify(_0x4d32ed);
    const _0x565800 = new TextEncoder().encode(_0x4a92de);
    let _0x3a2a47 = "";
    for (let _0x46af66 = 0; _0x46af66 < _0x565800.byteLength; _0x46af66++) {
      _0x3a2a47 += String.fromCharCode(_0x565800[_0x46af66]);
    }
    return btoa(_0x3a2a47);
  }
  safeBase64ToObj(_0x512c38) {
    const _0x1b6ca8 = atob(_0x512c38);
    const _0x18600c = new Uint8Array(_0x1b6ca8.length);
    for (let _0x121ad5 = 0; _0x121ad5 < _0x1b6ca8.length; _0x121ad5++) {
      _0x18600c[_0x121ad5] = _0x1b6ca8.charCodeAt(_0x121ad5);
    }
    const _0x40b158 = new TextDecoder().decode(_0x18600c);
    return JSON.parse(_0x40b158);
  }
  generateMeta(_0x2233a1) {
    const _0x50bc12 = new TextEncoder();
    const _0x268ceb = {
      ..._0x2233a1
    };
    delete _0x268ceb.content;
    const _0x35f275 = " -->\n";
    const _0x677e5f = "<!-- META:" + this.safeObjToBase64(_0x268ceb);
    const _0x363796 = _0x50bc12.encode(_0x677e5f + _0x35f275);
    if (_0x363796.length > this.metaSize) {
      throw new Error("Meta data is too large! Required: " + _0x363796.length + ", Limit: " + this.metaSize);
    }
    const _0x39eed6 = this.metaSize - _0x363796.length;
    const _0x42a0f2 = _0x677e5f + " ".repeat(_0x39eed6) + _0x35f275;
    return _0x50bc12.encode(_0x42a0f2);
  }
  async readDocChunkMeta(_0x48a37f) {
    const _0x5b3822 = Math.min(_0x48a37f.size, this.metaSize);
    const _0x5b7cfe = _0x48a37f.slice(0, _0x5b3822);
    const _0x5cf2fb = (await _0x5b7cfe.text()).match(/<!-- META:([A-Za-z0-9+/=]+)/);
    if (_0x5cf2fb && _0x5cf2fb[1]) {
      try {
        return this.safeBase64ToObj(_0x5cf2fb[1]);
      } catch (_0x557028) {}
    }
    return null;
  }
}();
export { a as D, i as L, c as o };