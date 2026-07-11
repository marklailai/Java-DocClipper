var __defProp = Object.defineProperty;
var __defNormalProp = (n, t, W) => t in n ? __defProp(n, t, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: W
}) : n[t] = W;
var __publicField = (n, t, W) => __defNormalProp(n, typeof t != "symbol" ? t + "" : t, W);
var background = function () {
  var n;
  var t;
  const PUBLIC_KEY_B64 = "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEYUQkppOo0M8wpz/RcxcdMof00hgu8QCZWZvbUYOz4S8xT4KaQfEfVCzmrrVyfi8eP4L81PHUOc+XTxNy9NR50A==";
  function base64urlToBuf(base64url) {
    let base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) base64 += '=';
    const raw = atob(base64);
    const buf = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) buf[i] = raw.charCodeAt(i);
    return buf.buffer;
  }
  function strToBuf(str) {
    const buf = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) buf[i] = str.charCodeAt(i);
    return buf.buffer;
  }
  async function verifyLicense(licenseKey) {
    if (!licenseKey || typeof licenseKey !== 'string') return { valid: false };
    const parts = licenseKey.split('.');
    if (parts.length !== 2) return { valid: false };
    const [dataB64, sigB64] = parts;
    try {
      const dataStr = atob(dataB64.replace(/-/g, '+').replace(/_/g, '/'));
      const data = JSON.parse(dataStr);
      if (!data.email || !data.created || !data.expires) return { valid: false };
      const binaryDer = base64urlToBuf(PUBLIC_KEY_B64);
      const publicKey = await crypto.subtle.importKey("spki", binaryDer, { name: "ECDSA", namedCurve: "P-256" }, true, ["verify"]);
      const dataBuf = strToBuf(dataStr);
      const sigBuf = base64urlToBuf(sigB64);
      const verified = await crypto.subtle.verify({ name: "ECDSA", hash: { name: "SHA-256" } }, publicKey, sigBuf, dataBuf);
      if (!verified) return { valid: false };
      const now = Date.now();
      if (now < data.created || now > data.expires) return { valid: false };
      return { valid: true, expires: data.expires };
    } catch (e) {
      return { valid: false };
    }
  }
  let cachedLicenseStatus = null;
  async function checkLicenseCached() {
    if (cachedLicenseStatus !== null) return cachedLicenseStatus;
    return new Promise((resolve) => {
      chrome.storage.local.get(['licenseKey'], async (res) => {
        const status = await verifyLicense(res.licenseKey);
        cachedLicenseStatus = status;
        resolve(status);
      });
    });
  }
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.licenseKey) {
      cachedLicenseStatus = null;
    }
  });
  const dP = {
    IenuI: function (n, t) {
      return n == t;
    },
    iybus: function (n, t) {
      return n === t;
    },
    TiAoN: "function",
    xYpVq: function (n, t) {
      return n instanceof t;
    },
    Obzbi: "【环境异常】请尝试点面板右上角刷新按钮修复",
    tCFWt: function (n, t, W) {
      return n(t, W);
    },
    PUpEv: "TimeoutError",
    Zckfg: function (n, t) {
      return n(t);
    },
    OslXY: function (n, t) {
      return n(t);
    },
    BFCqQ: "0123456789",
    JMSjV: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    RALln: function (n, t) {
      return n < t;
    },
    hbGlt: function (n, t) {
      return n * t;
    },
    kOHnO: function (n, t) {
      return n + t;
    },
    HYtNT: function (n, t) {
      return n(t);
    },
    EGzRD: function (n) {
      return n();
    },
    bZrPb: function (n) {
      return n();
    },
    hoGLz: function (n, t) {
      return n > t;
    },
    uyhWc: function (n, t, W, c) {
      return n(t, W, c);
    },
    TtADK: function (n, t) {
      return n === t;
    },
    sVPJC: "CommunicationError",
    THzgh: function (n, t) {
      return n !== t;
    },
    shatm: "object",
    vUnMa: function (n, t) {
      return n === t;
    },
    Puksp: "FORWARD_TO_CONTENT",
    KabPe: "调用Tab方法：",
    zFMms: "参数：",
    EGFjv: function (n, t) {
      return n(t);
    },
    zGixu: "default",
    YENWQ: "(((.+)+)+)+$",
    RgDVi: function (n) {
      return n();
    },
    qSCkA: function (n, t) {
      return n === t;
    },
    WFBzn: function (n, t) {
      return n <= t;
    },
    SpIuP: "4|3|1|0|2",
    euODw: "falling back to call it without a callback: ",
    Kedrl: function (n, t) {
      return n > t;
    },
    XUwlM: function (n, t) {
      return n in t;
    },
    AFaOL: function (n, t, W, c) {
      return n(t, W, c);
    },
    MXuvC: function (n, t) {
      return n instanceof t;
    },
    zlSbl: "string",
    uLRpk: "An unexpected error occurred",
    AOYyr: "Failed to send onMessage rejected reply",
    oQfiY: function (n, t) {
      return n === t;
    },
    XuSwT: "api-metadata.json has not been included in browser-polyfill",
    dzSID: "sendMessage",
    vvkJD: "This script should only be loaded in a browser extension.",
    IfCCm: "The message port closed before a response was received.",
    wCfDG: "undefined",
    MFExY: function (n, t) {
      return n === t;
    },
    DsZUZ: function (n, t) {
      return n(t);
    },
    lVgVx: function (n, t) {
      return n(t);
    },
    nuJvw: function (n, t) {
      return n >= t;
    },
    XEXxT: "Buffer",
    ZHRYb: "[object Buffer]",
    nkbvT: "[object Stream]",
    JAWeo: function (n, t) {
      return n === t;
    },
    YXwyA: function (n, t) {
      return n !== t;
    },
    USpTB: function (n, t) {
      return n(t);
    },
    SPfAW: "[Circular]",
    NeTQQ: function (n, t) {
      return n instanceof t;
    },
    QpbJY: function (n, t) {
      return n(t);
    },
    BYtsj: function (n, t) {
      return n === t;
    },
    xZJQs: function (n, t) {
      return n !== t;
    },
    cjxgR: function (n, t) {
      return n === t;
    },
    cXhOk: "anonymous",
    nJrfn: function (n, t) {
      return n instanceof t;
    },
    hITbz: function (n, t) {
      return n(t);
    },
    OooXB: function (n, t) {
      return n(t);
    },
    uhWiB: function (n, t) {
      return n === t;
    },
    HhuFF: function (n, t) {
      return n === t;
    },
    xIpdN: function (n, t) {
      return n === t;
    },
    qvKXE: function (n, t) {
      return n === t;
    },
    LpmFF: function (n) {
      return n();
    },
    kJwrc: function (n, t) {
      return n ?? t;
    },
    IPNxS: "No response",
    GvmFD: function (n, t) {
      return n != t;
    },
    xXASi: function (n) {
      return n();
    },
    FHzZp: function (n, t) {
      return n(t);
    },
    EBKaG: function (n) {
      return n?.();
    },
    EqyLY: function (n, t) {
      return n !== t;
    },
    pNGwN: "number",
    hOjry: "[messaging] Received message",
    WFZUa: function (n, t) {
      return n == t;
    },
    klGjQ: function (n) {
      return n();
    },
    uNjgN: function (n, t) {
      return n == t;
    },
    QRCJt: function (n, t) {
      return n != t;
    },
    BZtYF: function (n, t) {
      return n(t);
    },
    SanTt: function (n, t) {
      return n instanceof t;
    },
    MGCZK: function (n, t) {
      return n(t);
    },
    uQKYq: function (n, t) {
      return n > t;
    },
    vjYRC: function (n, t) {
      return n + t;
    },
    owQre: function (n, t) {
      return n | t;
    },
    jSEVJ: function (n, t) {
      return n * t;
    },
    kjHaW: function (n, t) {
      return n + t;
    },
    GQghq: function (n, t) {
      return n !== t;
    },
    SEBia: function (n, t) {
      return n === t;
    },
    mMhqy: function (n, t) {
      return n === t;
    },
    oVpTB: function (n, t) {
      return n(t);
    },
    rnAwz: function (n) {
      return n();
    },
    BKTSS: "message",
    diGQH: function (n, t) {
      return n ?? t;
    },
    zSOaz: function (n, t) {
      return n === t;
    },
    vsIBq: function (n, t) {
      return n(t);
    },
    rAjfH: "ignored",
    noHXI: function (n) {
      return n();
    },
    IHhxo: function (n, t) {
      return n(t);
    },
    Nbxha: function (n, t) {
      return n(t);
    },
    bRQRC: function (n, t) {
      return n(t);
    },
    yLCbY: function (n, t, W) {
      return n(t, W);
    },
    eQabP: function (n, t, W) {
      return n(t, W);
    },
    PqAlK: function (n, t, W) {
      return n(t, W);
    },
    HwLpy: function (n, t, W) {
      return n(t, W);
    },
    MzeXy: function (n, t, W) {
      return n(t, W);
    },
    QcCgW: function (n, t, W) {
      return n(t, W);
    },
    uQnCg: function (n, t, W) {
      return n(t, W);
    },
    KnNnV: function (n, t, W) {
      return n(t, W);
    },
    ZGqkk: "spki",
    AToRt: "SHA-256",
    UPGwM: "RSA-OAEP",
    upSst: "encrypt",
    uCDEn: "verify",
    mKliI: "gzip",
    rjdjP: "AES-GCM",
    TVgXk: "raw",
    HYGJU: function (n, t) {
      return n + t;
    },
    uSSIR: function (n, t) {
      return n + t;
    },
    BfXPv: "响应数据长度异常",
    USKXA: "RSA-PSS",
    CQeoQ: function (n, t) {
      return n - t;
    },
    CUGUb: "安全警报：发现伪造的服务端响应！",
    YGfHR: function (n, t) {
      return n(t);
    },
    KoxrH: function (n, t) {
      return n(t);
    },
    wzkJZ: function (n, t) {
      return n || t;
    },
    huLJT: function (n, t) {
      return n !== t;
    },
    ajNmj: function (n, t) {
      return n !== t;
    },
    DIXNY: "网络异常，请稍后再试",
    Thvfx: "服务维护中，请稍后重试",
    OgLGq: function (n, t) {
      return n(t);
    },
    ChUdm: "include",
    dKlRY: "network error:",
    mgQTk: function (n, t) {
      return n + t;
    },
    PNlvA: "网络异常：",
    xbEMG: "插件需要升级后才能使用，请点击面板上方“升级插件”",
    sAoYP: function (n, t) {
      return n(t);
    },
    yNksC: function (n, t, W) {
      return n(t, W);
    },
    mhCeQ: function (n, t) {
      return n === t;
    },
    jHRHP: "您未登录或登录已过期，请重新登录",
    yRHbr: function (n, t) {
      return n + t;
    },
    TUorR: "游侠飞书剪存",
    rLyxw: "xuefuta",
    ahvgX: function (n, t, W) {
      return n(t, W);
    },
    cQjrr: function (n, t) {
      return n + t;
    },
    JbDgs: function (n, t) {
      return n(t);
    },
    cJcnQ: function (n, t, W) {
      return n(t, W);
    },
    nAsFi: "1.0.8",
    sSDTs: "platform=websdk",
    CowIy: "zh-CN",
    UIgtW: "检测飞书登录情况失败:",
    poKlP: function (n, t, W) {
      return n(t, W);
    },
    smsVm: "POST",
    ryXFX: "no share doc",
    jxmkP: "原始响应",
    Vnegv: "clone",
    uxIjd: function (n, t, W) {
      return n(t, W);
    },
    cubQU: "cors",
    gjODj: "application/octet-stream",
    iJdet: function (n, t, W) {
      return n(t, W);
    },
    XHbkt: "application/json",
    ExyIs: function (n, t, W) {
      return n(t, W);
    },
    PblcJ: function (n, t) {
      return n === t;
    },
    LbImI: "网络异常，稍后再试",
    SYrAA: "[BatchDocDB] 初始化失败:",
    bIIqd: "[BatchDocDB] 数据库版本变更，连接已关闭。",
    UotCE: function (n, t) {
      return n === t;
    },
    bHsnu: "ConstraintError",
    cYkmD: function (n) {
      return n();
    },
    EQtyY: function (n, t) {
      return n(t);
    },
    TCvQd: "readwrite",
    iIqiO: function (n) {
      return n();
    },
    NNwUt: "readonly",
    ZaeNI: function (n, t) {
      return n(t);
    },
    cPLBJ: function (n, t) {
      return n(t);
    },
    PrVNv: "waiting",
    vsIuw: function (n, t) {
      return n < t;
    },
    tTFZY: function (n, t) {
      return n > t;
    },
    CnDGo: "complete",
    AsarH: "success",
    akxWW: function (n, t) {
      return n(t);
    },
    VpPlx: "failed",
    OqfhA: "downloading",
    JcNjN: "updateAttStatus",
    nNDRp: "pong",
    bJxdH: "ensureMainContentScripts",
    cofFb: "Content Script 注册失败",
    YBLHT: "执行失败，请刷新页面重试",
    GTkYb: function (n, t) {
      return n === t;
    },
    elkrQ: function (n, t) {
      return n === t;
    },
    NUegS: "Offscreen ping failed:",
    vyszD: "OFFSCREEN_DOCUMENT",
    MbcUv: function (n, t) {
      return n > t;
    },
    PPvix: "0|2|3|1|4",
    TxpRp: "检测到隐形占用，强制清理并重试...",
    WcIYC: function (n, t) {
      return n < t;
    },
    lXEJx: function (n, t) {
      return n + t;
    },
    HrPlD: function (n, t) {
      return n(t);
    },
    fQBaM: "worker-dom.html",
    FPnaT: "DOM_PARSER",
    xiKxF: "LOCAL_STORAGE",
    BKhTQ: "Ensuring stable communication for background tasks",
    dWtEi: "openPage",
    sPneC: "heartbeat onmessage background",
    zuJda: "clip",
    xZGVp: "collect",
    tWWsX: function (n, t, W, c) {
      return n(t, W, c);
    },
    CirjC: function (n, t, W, c) {
      return n(t, W, c);
    },
    cVBXa: function (n, t, W) {
      return n(t, W);
    },
    BoLYg: "请先打开插件支持的文档页再进行操作",
    nRYzS: "domains",
    NHpIl: "Referer rules updated successfully",
    smahY: "Failed to update DNR rules:",
    VuEhH: "[OPFS] 全局清理完成",
    PKYcR: "[OPFS] 清理失败:",
    RjQJc: "[Extension] 已安装/更新，执行 OPFS 初始化清理",
    hMlDI: "set invite code success",
    kxkEm: "config error",
    cZEND: "/config.json",
    qKYFX: function (n, t) {
      return n(t);
    },
    REorH: "install",
    yhAXX: "[Extension] 浏览器启动，清理旧缓存",
    Uaquz: function (n, t) {
      return n == t;
    },
    pxBjn: "loading",
    obbGq: "检测推荐码",
    jdJyY: function (n, t) {
      return n + t;
    },
    fpxUy: function (n, t) {
      return n / t;
    },
    eirVx: function (n, t) {
      return n * t;
    },
    wZtOa: "invite_code",
    bsRMP: "set invite code fail",
    issEr: "TRUSTED_AND_UNTRUSTED_CONTEXTS",
    mmROz: function (n, t) {
      return n(t);
    },
    NlCVw: "NonError",
    XtCOO: "name",
    MAsln: "stack",
    JDkLo: "code",
    AxYAK: "cause",
    GCEIt: "errors",
    XfWVs: "offscreen",
    fJVRj: function (n) {
      return n();
    },
    fqkQM: "content",
    IfBxk: "storage",
    yaVWq: function (n) {
      return n();
    },
    obdoZ: "copy",
    gxiYY: function (n, t) {
      return n(t);
    },
    OibZt: "sw-page",
    yLShi: function (n) {
      return n();
    },
    HWlIK: "@webext-core/messaging/window",
    prjqP: "@webext-core/messaging/window/response",
    HEQQJ: "win",
    YHvfy: "yx-fs-cliper-ui",
    nVnOL: function (n, t) {
      return n(t);
    },
    bytEl: "yx-fs-copy",
    gTvJk: "updater",
    Vieqs: "#4d4949",
    Kwkam: "#308201",
    DeDVw: "#22300d",
    UuWfw: "#06092a",
    kXWVf: "#864886",
    QnvvF: "#f70d01",
    VxOQR: "#010105",
    BahYW: "#000382",
    ERWCt: "#010f00",
    drxzY: "#0a0282",
    pkjyK: "#010100",
    sXnAW: "#d97504",
    xzDXE: "#67413c",
    PfjwM: "#6f3482",
    GtbGr: "#e36b0d",
    XZxVU: "#548178",
    OjCuj: "#9d08a6",
    TmZnp: "#083d0b",
    SBiZS: "#55b3cc",
    uEPaP: "#ebfd5d",
    VLkjZ: "#f03b3d",
    jBQmx: "#89bfda",
    AdwCe: "#9cc602",
    baJbq: "#abd1c4",
    PqziD: "#526571",
    mCyAL: "#dde6fc",
    Nvxby: "#813fe9",
    tgpRY: "#377f3a",
    fITIT: "#1733f2",
    UWaFa: "#42e5df",
    kAvnU: "#d9ade3",
    aTxCa: "#694b4f",
    lMCTj: "#7ac126",
    snRgZ: "#8b944d",
    glboO: "#bf7943",
    HinEj: "#bf1dff",
    QAVgF: "#56ae18",
    rADEC: "#951a70",
    NSZRj: "#4cc06a",
    nGhwx: "#63aabb",
    lDyQp: "#e1c8fe",
    VoQAV: "#006b7b",
    nyJue: "#0733b9",
    yVNNu: "#ceeb04",
    nbduh: "#fbaaf7",
    tDakJ: "#4a83c0",
    vxgyv: "#1e77d4",
    KyoHb: "#607c89",
    QThAQ: "#ea937e",
    JkNOl: "#72ad62",
    XrTww: "#6b5ffc",
    TvNTo: "#b24044",
    ZhSsh: "#d3cd8e",
    XLFOp: "#406919",
    QViOp: "#83f115",
    AeSLc: "#ac68c6",
    QPGwH: "#6c02f2",
    TmRaJ: "#093c9c",
    jIrnc: "#ccd295",
    VncBF: "#3568b0",
    wySKR: "#30ce13",
    FoWMc: "#e40cba",
    ZJHPk: "#5ddcaf",
    liiNn: "#99ca8a",
    igZdq: "#e8c342",
    BtjgA: "#2ff656",
    VNHPv: "#be5b5c",
    KquZs: "#cf3af2",
    nPPhI: "#72a82e",
    uURnL: "#47bd36",
    idNaB: "#8a20f3",
    rxguU: "#8beec2",
    Ubjre: "#ca0746",
    DzNlG: "#7c21c8",
    GyNOR: "#0f6898",
    ohAzt: "#6ced07",
    tkDPH: "#c2d2c5",
    eCEaj: "#081ac6",
    pPHTM: "#bdb397",
    QvjHT: "#f4ad37",
    faVnJ: "#bd1bd9",
    twBRu: "#c4c928",
    reunO: "#b8ced2",
    RDhpN: "#2baabf",
    QOJmk: "#489275",
    NasqW: "#ce1630",
    WBQbJ: "#42fdbb",
    lTsim: "#ae09b3",
    KWLNx: "#3d357e",
    wGefZ: "#f61e6a",
    gHmKL: "#fbcb1d",
    OeXni: "#1acecd",
    PLvgb: "#9305fc",
    XftJb: "#d1e4c1",
    oApAD: "#259dab",
    OrMuf: "#a98292",
    yiFzC: "#610203",
    NSCRM: "#010001",
    KGEzX: "i-lucide-download",
    gYWyv: "i-lucide-share",
    iWMxo: "元数据",
    NNcSy: "i-meta",
    GnHzF: "i-test",
    hpPQs: "i-feishu",
    CjWEW: "i-yitang",
    nGMQt: "i-shengcai",
    LmERq: "i-qqdocs",
    iWRBD: "i-ks",
    nPtKT: "docu.uibot.cn",
    aYXte: "BatchDocDB",
    slTAn: "docs",
    EsnBO: "client/runtime.js",
    McRrn: "client/bridge.js",
    dQNIx: ".feishu-boe.cn",
    hHDLT: ".feishu-staging.cn",
    kKQJv: ".feishu-pre.cn",
    Zkrwo: ".feishu.cn",
    EgEWV: ".larksuite-boe.com",
    UdYNM: ".larksuite-staging.com",
    yVslx: ".larksuite-pre.com",
    bTEfa: ".larksuite.com",
    WKzdl: ".larkoffice.com",
    MfSaM: "/base/:id",
    Eouyz: "base",
    XLyvm: "/file/:id",
    BWUEW: "file",
    EKGDc: "/docx/:id",
    LvxiK: "docx",
    SAidn: "/wiki/:id",
    mxjld: "wiki",
    EqeeD: "/sheets/:id",
    oefNm: "sheets",
    oamFw: "/minutes/embed/:id",
    AWpAv: "minutes",
    wBHyj: "/minutes/:id",
    GSNPR: "/mindnotes/:id",
    Gpgud: "mindmap",
    Rzffp: "/docs/:id",
    afPfH: "/drive/folder/:id",
    CrvCL: "folder",
    xwXnp: "yitang.top",
    nYSum: "air.yitang.top",
    TGOxN: "/fs-doc/:folder/:id",
    YWQMQ: "/live/:id",
    mxczo: "video",
    rfUAM: "scys.com",
    zbZJA: "/view/docx/:id",
    SsFKp: "/course/detail/:id",
    igHTn: "course",
    CBcOD: "/deepsea/:year/course/:id",
    MNgUE: "docs.qq.com",
    fARIZ: "doc.weixin.qq.com",
    EUaIz: "/doc/:id",
    kbvwL: "/pdf/:id",
    eOMFs: "/aio/:id",
    pezID: "aio",
    hVxqI: "www.kdocs.cn",
    yWBxJ: "/l/:id",
    sERWm: function (n, t) {
      return n(t);
    },
    beccp: "The background's main() function return a promise, but it must be synchronous",
    jVOcZ: "The background crashed on startup!"
  };
  const uP = globalThis.browser?.runtime?.id ? globalThis.browser : globalThis.chrome;
  class mP extends Error {
    static wrap(n, t) {
      if (dP.xYpVq(n, mP)) {
        return n;
      } else {
        return new mP(t || n.message);
      }
    }
    static unsupportedTab(n) {
      return new mP(kP.UNSUPPORTED_TAB(n));
    }
    static environmentError() {
      return new mP(dP.Obzbi);
    }
    static communicationError() {
      return new mP('通信错误');
    }
  }
  const kP = {
    UNSUPPORTED_TAB: n => "不支持对当前页面进行" + n + "操作",
    INVALID_RANGE: (n, t) => "输入值必须在 " + n + " 到 " + t + " 之间。",
    FETCH_FAILED: (n, t) => "请求接口 " + n + " 失败，错误码：" + t
  };
  const fP = n => new Promise(t => setTimeout(t, n));
  async function xP(n, t, W = "操作超时") {
    const a = {
      IGWoF: dP.PUpEv,
      TaMYi: function (n, t) {
        return dP.Zckfg(n, t);
      }
    };
    let s;
    const d = new Promise((n, o) => {
      s = dP.tCFWt(setTimeout, () => {
        const t = new mP(W);
        t.name = a.IGWoF;
        a.TaMYi(o, t);
      }, t);
    });
    try {
      return await Promise.race([n, d]);
    } finally {
      dP.OslXY(clearTimeout, s);
    }
  }
  function gP(n, t = false) {
    const c = t ? dP.BFCqQ : dP.JMSjV;
    let o = "";
    for (let e = 0; dP.RALln(e, n); e++) {
      o += c.charAt(Math.floor(dP.hbGlt(Math.random(), c.length)));
    }
    return o;
  }
  function SP(n) {
    let W = "";
    for (let c = 0; dP.RALln(c, n.length); c += 32768) {
      const o = n.subarray(c, Math.min(dP.kOHnO(c, 32768), n.length));
      W += String.fromCharCode(...o);
    }
    return dP.HYtNT(btoa, W);
  }
  async function PP(n) {
    try {
      return {
        success: true,
        data: await dP.EGzRD(n)
      };
    } catch (W) {
      return {
        success: false,
        error: {
          name: W.name,
          message: W.message,
          stack: W.stack
        }
      };
    }
  }
  async function hP(n, t) {
    let c;
    try {
      const o = dP.bZrPb(n);
      c = t && dP.hoGLz(t, 0) ? await dP.uyhWc(xP, o, t, "[通信异常] 操作超时，请稍后重试") : await o;
    } catch (o) {
      const n = dP.TtADK(o.name, dP.PUpEv);
      const t = n ? new mP(o.message) : mP.communicationError();
      t.name = n ? dP.PUpEv : dP.sVPJC;
      t.stack = o.stack;
      throw t;
    }
    if (!c || dP.THzgh(typeof c, dP.shatm)) {
      throw mP.environmentError();
    }
    if (dP.vUnMa(c.success, false)) {
      const {
        name: n,
        message: t,
        stack: o
      } = c.error;
      const e = new mP(t);
      e.name = "[RPCError] " + n;
      if (o) {
        e.stack = o;
      }
      throw e;
    }
    return c.data;
  }
  function lP(n, t = {}) {
    return new Proxy({}, {
      get(e, r) {
        const a = {
          jVdZc: function (n, t, W) {
            return dP.tCFWt(n, t, W);
          }
        };
        return async c => {
          return await a.jVdZc(hP, () => n.sendMessage(r, c), t.timeout);
        };
      }
    });
  }
  function CP(n, t = {}) {
    return new Proxy({}, {
      get(W, c) {
        const i = {
          QYmXN: dP.Puksp,
          pIKiA: dP.KabPe,
          MubJn: dP.zFMms,
          MoylZ: function (n, t, W) {
            return dP.tCFWt(n, t, W);
          }
        };
        return async (...W) => {
          const u = W.pop();
          const m = W[0] || null;
          return await i.MoylZ(hP, () => {
            if (t.forward) {
              return n.sendMessage(i.QYmXN, {
                method: c,
                data: m,
                tab: u
              });
            } else {
              return n.sendMessage(c, m, u);
            }
          }, t.timeout);
        };
      }
    });
  }
  function RP(n, t) {
    Object.keys(t).forEach(o => {
      const a = {
        rBQBG: function (n, t) {
          return dP.EGFjv(n, t);
        }
      };
      n.onMessage(o, async ({
        data: n,
        sender: W
      }) => {
        n = {
          ...n,
          sender: W
        };
        return await a.rBQBG(PP, () => t[o](n));
      });
    });
  }
  var OP;
  var AP = {
    exports: {}
  };
  "exports";
  var bP = dP.LpmFF(function () {
    const _ = {
      XyFnU: dP.YENWQ,
      vYbDH: function (n, t, W) {
        return dP.tCFWt(n, t, W);
      },
      oZAuj: function (n) {
        return dP.RgDVi(n);
      },
      cvWsU: function (n, t) {
        return dP.EGFjv(n, t);
      },
      wVQTn: function (n, t) {
        return dP.qSCkA(n, t);
      },
      BPTxY: dP.shatm,
      nQFKV: function (n, t) {
        return dP.TtADK(n, t);
      },
      cLsad: dP.TiAoN,
      QZqcZ: function (n, t) {
        return dP.THzgh(n, t);
      },
      eKhvI: function (n, t) {
        return dP.WFBzn(n, t);
      },
      BGeOu: dP.SpIuP,
      UVftn: function (n) {
        return dP.RgDVi(n);
      },
      rEYKj: function (n, t) {
        return dP.kOHnO(n, t);
      },
      WJDpU: dP.euODw,
      pxxjY: function (n, t) {
        return dP.RALln(n, t);
      },
      xUuYC: function (n, t) {
        return dP.Kedrl(n, t);
      },
      bUPIt: function (n, t) {
        return dP.XUwlM(n, t);
      },
      woBkh: function (n, t, W, c) {
        return dP.AFaOL(n, t, W, c);
      },
      foZsg: function (n, t, W) {
        return dP.tCFWt(n, t, W);
      },
      JDJLv: function (n, t) {
        return dP.MXuvC(n, t);
      },
      ThzLW: dP.zlSbl,
      DPXBL: dP.uLRpk,
      ACJCM: dP.AOYyr,
      ECQYl: function (n, t) {
        return dP.EGFjv(n, t);
      },
      iWuhy: function (n, t) {
        return dP.HYtNT(n, t);
      },
      ytRYg: function (n, t) {
        return dP.oQfiY(n, t);
      },
      rgDOh: dP.XuSwT,
      bxkFR: dP.dzSID,
      aJnPc: dP.vvkJD,
      ObKRD: dP.IfCCm,
      gceOx: function (n, t) {
        return dP.THzgh(n, t);
      },
      YAKDA: dP.wCfDG,
      PzBZm: function (n, t) {
        return dP.THzgh(n, t);
      }
    };
    if (OP) {
      return AP.exports;
    } else {
      OP = 1;
      (function (w) {
        const un = {
          KHnPW: function (n, t) {
            return _.wVQTn(n, t);
          },
          YWivu: _.BPTxY,
          mBPcy: function (n, t) {
            return _.nQFKV(n, t);
          },
          fkmSC: _.cLsad,
          oFUkM: function (n, t) {
            return _.QZqcZ(n, t);
          },
          DJRcp: function (n, t) {
            return _.eKhvI(n, t);
          },
          ltrvn: function (n, t, W) {
            return _.vYbDH(n, t, W);
          },
          ZBVIB: _.BGeOu,
          ezTfx: function (n) {
            return _.UVftn(n);
          },
          rEBTn: function (n, t) {
            return _.rEYKj(n, t);
          },
          FSXBN: _.WJDpU,
          UaNyw: function (n, t) {
            return _.pxxjY(n, t);
          },
          wwKye: function (n, t) {
            return _.cvWsU(n, t);
          },
          kfWzl: function (n, t) {
            return _.xUuYC(n, t);
          },
          zacnT: function (n, t) {
            return _.bUPIt(n, t);
          },
          Jkthz: function (n, t, W, c) {
            return _.woBkh(n, t, W, c);
          },
          CvUsB: function (n, t, W) {
            return _.foZsg(n, t, W);
          },
          QQaUa: function (n, t) {
            return _.cvWsU(n, t);
          },
          xoKxY: function (n, t) {
            return _.JDJLv(n, t);
          },
          NjtUj: _.ThzLW,
          orEDC: _.DPXBL,
          BIIkq: _.ACJCM,
          FtqPM: function (n, t) {
            return _.cvWsU(n, t);
          },
          yAknz: function (n, t) {
            return _.ECQYl(n, t);
          },
          wZUSN: function (n, t) {
            return _.pxxjY(n, t);
          },
          aYTDG: function (n, t) {
            return _.iWuhy(n, t);
          },
          vvLKa: function (n, t) {
            return _.ytRYg(n, t);
          },
          ObcFY: _.rgDOh,
          SdByG: _.bxkFR,
          fmlUf: _.aJnPc,
          FbjoF: _.ObKRD,
          Cjjui: function (n, t) {
            return _.iWuhy(n, t);
          }
        };
        (function () {
          // Removed an obfuscator self-defending call that webcrack partially
          // decompiled to an undefined helper (`iP`). It is not extension logic.
          _.cvWsU(function (n) {
            const en = {
              XQzRR: function (n, t) {
                return un.KHnPW(n, t);
              },
              JqmKu: un.YWivu,
              TilFf: function (n, t) {
                return un.mBPcy(n, t);
              },
              yibxG: un.fkmSC,
              wYRWA: function (n, t) {
                return un.oFUkM(n, t);
              },
              ugubM: function (n, t) {
                return un.DJRcp(n, t);
              },
              mbyKo: function (n, t) {
                return un.oFUkM(n, t);
              },
              QxZju: function (n, t, W) {
                return un.ltrvn(n, t, W);
              },
              gAmxW: un.ZBVIB,
              yzbyT: function (n) {
                return un.ezTfx(n);
              },
              ZHrGk: function (n, t) {
                return un.rEBTn(n, t);
              },
              KJJus: un.FSXBN,
              Gwbel: function (n) {
                return un.ezTfx(n);
              },
              hgbSH: function (n, t) {
                return un.UaNyw(n, t);
              },
              sByHt: function (n, t) {
                return un.wwKye(n, t);
              },
              BPoDx: function (n, t) {
                return un.kfWzl(n, t);
              },
              FCBmM: function (n, t) {
                return un.wwKye(n, t);
              },
              OBiFm: function (n, t) {
                return un.zacnT(n, t);
              },
              mHUTA: function (n, t) {
                return un.mBPcy(n, t);
              },
              FYTmJ: function (n, t, W, c) {
                return un.Jkthz(n, t, W, c);
              },
              XTKjW: function (n, t, W) {
                return un.CvUsB(n, t, W);
              },
              OHSUT: function (n, t) {
                return un.QQaUa(n, t);
              },
              rFwYO: function (n, t) {
                return un.xoKxY(n, t);
              },
              oyphQ: un.NjtUj,
              NEeSR: un.orEDC,
              WfQuu: un.BIIkq,
              LFbEb: function (n, t) {
                return un.oFUkM(n, t);
              },
              AmsxL: function (n, t) {
                return un.FtqPM(n, t);
              },
              vzOQC: function (n) {
                return un.ezTfx(n);
              },
              FeLLF: function (n, t) {
                return un.yAknz(n, t);
              },
              TJSbn: function (n, t) {
                return un.wZUSN(n, t);
              },
              VPgvL: function (n, t) {
                return un.yAknz(n, t);
              },
              nzeFF: function (n, t) {
                return un.aYTDG(n, t);
              },
              oxUPE: function (n, t) {
                return un.vvLKa(n, t);
              },
              vYMae: un.ObcFY,
              JGkXR: function (n, t) {
                return un.QQaUa(n, t);
              },
              ICOfX: function (n, t) {
                return un.aYTDG(n, t);
              },
              uNucb: un.SdByG,
              kVPhI: function (n, t, W, c) {
                return un.Jkthz(n, t, W, c);
              }
            };
            if (!globalThis.chrome || !globalThis.chrome.runtime || !globalThis.chrome.runtime.id) {
              throw new Error(un.fmlUf);
            }
            if (globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id) {
              n.exports = globalThis.browser;
            } else {
              const s = un.FbjoF;
              const d = n => {
                const F = {
                  fGlbi: function (n, t) {
                    return en.ugubM(n, t);
                  },
                  iLRLM: function (n, t) {
                    return en.mbyKo(n, t);
                  },
                  vNRah: function (n, t, W) {
                    return en.QxZju(n, t, W);
                  },
                  BSCOa: en.gAmxW,
                  AxhCD: function (n) {
                    return en.yzbyT(n);
                  },
                  ZEtBs: function (n, t) {
                    return en.ZHrGk(n, t);
                  },
                  wJztH: en.KJJus,
                  qZyNP: function (n) {
                    return en.Gwbel(n);
                  },
                  ujNFq: function (n, t) {
                    return en.hgbSH(n, t);
                  },
                  zmchw: function (n, t) {
                    return en.sByHt(n, t);
                  },
                  sXeFe: function (n, t) {
                    return en.BPoDx(n, t);
                  },
                  FWOLG: function (n, t) {
                    return en.FCBmM(n, t);
                  },
                  xNODm: function (n, t) {
                    return en.OBiFm(n, t);
                  },
                  dwpCB: function (n, t) {
                    return en.OBiFm(n, t);
                  },
                  ccrEL: function (n, t) {
                    return en.OBiFm(n, t);
                  },
                  oudDH: function (n, t) {
                    return en.OBiFm(n, t);
                  },
                  wirNL: function (n, t) {
                    return en.mHUTA(n, t);
                  },
                  ejlnD: en.yibxG,
                  TOZKN: function (n, t) {
                    return en.XQzRR(n, t);
                  },
                  KJwQE: function (n, t, W, c) {
                    return en.FYTmJ(n, t, W, c);
                  },
                  TXypj: function (n, t, W) {
                    return en.XTKjW(n, t, W);
                  },
                  iURzD: en.JqmKu,
                  JpHUL: function (n, t) {
                    return en.sByHt(n, t);
                  },
                  BAwwW: function (n, t) {
                    return en.OHSUT(n, t);
                  },
                  JJUyW: function (n, t) {
                    return en.rFwYO(n, t);
                  },
                  QtHRg: en.oyphQ,
                  XKyqh: en.NEeSR,
                  dteqY: en.WfQuu,
                  Vtkdc: function (n, t) {
                    return en.LFbEb(n, t);
                  },
                  IwwGV: function (n, t) {
                    return en.AmsxL(n, t);
                  },
                  CELIE: function (n, t) {
                    return en.sByHt(n, t);
                  },
                  FDYXe: function (n) {
                    return en.vzOQC(n);
                  },
                  WApoy: function (n, t) {
                    return en.FeLLF(n, t);
                  },
                  XeYRI: function (n, t) {
                    return en.TJSbn(n, t);
                  },
                  XDTUr: function (n, t) {
                    return en.VPgvL(n, t);
                  },
                  rQOPa: function (n, t) {
                    return en.nzeFF(n, t);
                  }
                };
                const V = {
                  alarms: {
                    clear: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    clearAll: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    get: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    getAll: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  bookmarks: {
                    create: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    get: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getChildren: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getRecent: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getSubTree: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getTree: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    move: {
                      minArgs: 2,
                      maxArgs: 2
                    },
                    remove: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeTree: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    search: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    update: {
                      minArgs: 2,
                      maxArgs: 2
                    }
                  },
                  browserAction: {
                    disable: {
                      minArgs: 0,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    enable: {
                      minArgs: 0,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    getBadgeBackgroundColor: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getBadgeText: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getPopup: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getTitle: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    openPopup: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    setBadgeBackgroundColor: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    setBadgeText: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    setIcon: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    setPopup: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    setTitle: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    }
                  },
                  browsingData: {
                    remove: {
                      minArgs: 2,
                      maxArgs: 2
                    },
                    removeCache: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeCookies: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeDownloads: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeFormData: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeHistory: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeLocalStorage: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removePasswords: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removePluginData: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    settings: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  commands: {
                    getAll: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  contextMenus: {
                    remove: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeAll: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    update: {
                      minArgs: 2,
                      maxArgs: 2
                    }
                  },
                  cookies: {
                    get: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getAll: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getAllCookieStores: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    remove: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    set: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  devtools: {
                    inspectedWindow: {
                      eval: {
                        minArgs: 1,
                        maxArgs: 2,
                        singleCallbackArg: false
                      }
                    },
                    panels: {
                      create: {
                        minArgs: 3,
                        maxArgs: 3,
                        singleCallbackArg: true
                      },
                      elements: {
                        createSidebarPane: {
                          minArgs: 1,
                          maxArgs: 1
                        }
                      }
                    }
                  },
                  downloads: {
                    cancel: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    download: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    erase: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getFileIcon: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    open: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    pause: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeFile: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    resume: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    search: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    show: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    }
                  },
                  extension: {
                    isAllowedFileSchemeAccess: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    isAllowedIncognitoAccess: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  history: {
                    addUrl: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    deleteAll: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    deleteRange: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    deleteUrl: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getVisits: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    search: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  i18n: {
                    detectLanguage: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getAcceptLanguages: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  identity: {
                    launchWebAuthFlow: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  idle: {
                    queryState: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  management: {
                    get: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getAll: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    getSelf: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    setEnabled: {
                      minArgs: 2,
                      maxArgs: 2
                    },
                    uninstallSelf: {
                      minArgs: 0,
                      maxArgs: 1
                    }
                  },
                  notifications: {
                    clear: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    create: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    getAll: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    getPermissionLevel: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    update: {
                      minArgs: 2,
                      maxArgs: 2
                    }
                  },
                  pageAction: {
                    getPopup: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getTitle: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    hide: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    setIcon: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    setPopup: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    setTitle: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    },
                    show: {
                      minArgs: 1,
                      maxArgs: 1,
                      fallbackToNoCallback: true
                    }
                  },
                  permissions: {
                    contains: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getAll: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    remove: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    request: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  runtime: {
                    getBackgroundPage: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    getPlatformInfo: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    openOptionsPage: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    requestUpdateCheck: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    sendMessage: {
                      minArgs: 1,
                      maxArgs: 3
                    },
                    sendNativeMessage: {
                      minArgs: 2,
                      maxArgs: 2
                    },
                    setUninstallURL: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  sessions: {
                    getDevices: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    getRecentlyClosed: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    restore: {
                      minArgs: 0,
                      maxArgs: 1
                    }
                  },
                  storage: {
                    local: {
                      clear: {
                        minArgs: 0,
                        maxArgs: 0
                      },
                      get: {
                        minArgs: 0,
                        maxArgs: 1
                      },
                      getBytesInUse: {
                        minArgs: 0,
                        maxArgs: 1
                      },
                      remove: {
                        minArgs: 1,
                        maxArgs: 1
                      },
                      set: {
                        minArgs: 1,
                        maxArgs: 1
                      }
                    },
                    managed: {
                      get: {
                        minArgs: 0,
                        maxArgs: 1
                      },
                      getBytesInUse: {
                        minArgs: 0,
                        maxArgs: 1
                      }
                    },
                    sync: {
                      clear: {
                        minArgs: 0,
                        maxArgs: 0
                      },
                      get: {
                        minArgs: 0,
                        maxArgs: 1
                      },
                      getBytesInUse: {
                        minArgs: 0,
                        maxArgs: 1
                      },
                      remove: {
                        minArgs: 1,
                        maxArgs: 1
                      },
                      set: {
                        minArgs: 1,
                        maxArgs: 1
                      }
                    }
                  },
                  tabs: {
                    captureVisibleTab: {
                      minArgs: 0,
                      maxArgs: 2
                    },
                    create: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    detectLanguage: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    discard: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    duplicate: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    executeScript: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    get: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getCurrent: {
                      minArgs: 0,
                      maxArgs: 0
                    },
                    getZoom: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    getZoomSettings: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    goBack: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    goForward: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    highlight: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    insertCSS: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    move: {
                      minArgs: 2,
                      maxArgs: 2
                    },
                    query: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    reload: {
                      minArgs: 0,
                      maxArgs: 2
                    },
                    remove: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    removeCSS: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    sendMessage: {
                      minArgs: 2,
                      maxArgs: 3
                    },
                    setZoom: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    setZoomSettings: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    update: {
                      minArgs: 1,
                      maxArgs: 2
                    }
                  },
                  topSites: {
                    get: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  webNavigation: {
                    getAllFrames: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    getFrame: {
                      minArgs: 1,
                      maxArgs: 1
                    }
                  },
                  webRequest: {
                    handlerBehaviorChanged: {
                      minArgs: 0,
                      maxArgs: 0
                    }
                  },
                  windows: {
                    create: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    get: {
                      minArgs: 1,
                      maxArgs: 2
                    },
                    getAll: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    getCurrent: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    getLastFocused: {
                      minArgs: 0,
                      maxArgs: 1
                    },
                    remove: {
                      minArgs: 1,
                      maxArgs: 1
                    },
                    update: {
                      minArgs: 2,
                      maxArgs: 2
                    }
                  }
                };
                if (en.oxUPE(Object.keys(V).length, 0)) {
                  throw new Error(en.vYMae);
                }
                class L extends WeakMap {
                  constructor(n, t = undefined) {
                    super(t);
                    this.createItem = n;
                  }
                  get(n) {
                    if (!this.has(n)) {
                      this.set(n, this.createItem(n));
                    }
                    return super.get(n);
                  }
                }
                const I = n => {
                  return n && en.XQzRR(typeof n, en.JqmKu) && en.TilFf(typeof n.then, en.yibxG);
                };
                const B = (t, W) => {
                  const o = {
                    yHnoZ: function (n, t) {
                      return F.fGlbi(n, t);
                    },
                    RKQwW: function (n, t) {
                      return F.iLRLM(n, t);
                    }
                  };
                  return (...e) => {
                    if (n.runtime.lastError) {
                      t.reject(new Error(n.runtime.lastError.message));
                    } else if (W.singleCallbackArg || o.yHnoZ(e.length, 1) && o.RKQwW(W.singleCallbackArg, false)) {
                      t.resolve(e[0]);
                    } else {
                      t.resolve(e);
                    }
                  };
                };
                const T = n => n == 1 ? "argument" : "arguments";
                const M = (n, t) => {
                  return function (e, ...r) {
                    const s = {
                      hNGom: function (n, t, W) {
                        return F.vNRah(n, t, W);
                      },
                      CNTqv: F.BSCOa,
                      ffSuL: function (n) {
                        return F.AxhCD(n);
                      },
                      kOeCv: function (n, t) {
                        return F.ZEtBs(n, t);
                      },
                      QvpJt: F.wJztH,
                      HskiF: function (n) {
                        return F.qZyNP(n);
                      }
                    };
                    if (F.ujNFq(r.length, t.minArgs)) {
                      throw new Error("Expected at least " + t.minArgs + " " + F.zmchw(T, t.minArgs) + " for " + n + "(), got " + r.length);
                    }
                    if (F.sXeFe(r.length, t.maxArgs)) {
                      throw new Error("Expected at most " + t.maxArgs + " " + F.FWOLG(T, t.maxArgs) + " for " + n + "(), got " + r.length);
                    }
                    return new Promise((W, o) => {
                      if (t.fallbackToNoCallback) {
                        try {
                          e[n](...r, s.hNGom(B, {
                            resolve: W,
                            reject: o
                          }, t));
                        } catch (i) {
                          const o = s.CNTqv.split("|");
                          let a = 0;
                          while (true) {
                            switch (o[a++]) {
                              case "0":
                                t.noCallback = true;
                                continue;
                              case "1":
                                t.fallbackToNoCallback = false;
                                continue;
                              case "2":
                                s.ffSuL(W);
                                continue;
                              case "3":
                                e[n](...r);
                                continue;
                              case "4":
                                continue;
                            }
                            break;
                          }
                        }
                      } else if (t.noCallback) {
                        e[n](...r);
                        s.HskiF(W);
                      } else {
                        e[n](...r, s.hNGom(B, {
                          resolve: W,
                          reject: o
                        }, t));
                      }
                    });
                  };
                };
                const K = (n, t, W) => new Proxy(t, {
                  apply: (t, c, o) => W.call(c, n, ...o)
                });
                let Z = Function.call.bind(Object.prototype.hasOwnProperty);
                const D = (n, t = {}, W = {}) => {
                  const s = {
                    sskzf: function (n, t) {
                      return F.oudDH(n, t);
                    },
                    BtAeb: function (n, t) {
                      return F.dwpCB(n, t);
                    },
                    ZYdNi: function (n, t) {
                      return F.wirNL(n, t);
                    },
                    aRNwa: F.ejlnD,
                    DNfUN: function (n, t) {
                      return F.TOZKN(n, t);
                    },
                    Mrnuz: function (n, t, W, c) {
                      return F.KJwQE(n, t, W, c);
                    },
                    lGLBF: function (n, t, W) {
                      return F.TXypj(n, t, W);
                    },
                    rDgXE: function (n, t, W, c) {
                      return F.KJwQE(n, t, W, c);
                    },
                    LKzSq: F.iURzD,
                    xxtjK: function (n, t) {
                      return F.iLRLM(n, t);
                    },
                    YwJdo: function (n, t, W) {
                      return F.vNRah(n, t, W);
                    },
                    JRBEC: function (n, t, W, c) {
                      return F.KJwQE(n, t, W, c);
                    }
                  };
                  let d = Object.create(null);
                  let i = {
                    has(t, W) {
                      return F.xNODm(W, n) || F.dwpCB(W, d);
                    },
                    get(c, o, e) {
                      if (s.sskzf(o, d)) {
                        return d[o];
                      }
                      if (!s.BtAeb(o, n)) {
                        return;
                      }
                      let i = n[o];
                      if (s.ZYdNi(typeof i, s.aRNwa)) {
                        if (s.DNfUN(typeof t[o], s.aRNwa)) {
                          i = s.Mrnuz(K, n, n[o], t[o]);
                        } else if (s.lGLBF(Z, W, o)) {
                          let t = s.lGLBF(M, o, W[o]);
                          i = s.rDgXE(K, n, n[o], t);
                        } else {
                          i = i.bind(n);
                        }
                      } else if (s.DNfUN(typeof i, s.LKzSq) && s.xxtjK(i, null) && (s.lGLBF(Z, t, o) || s.lGLBF(Z, W, o))) {
                        i = s.Mrnuz(D, i, t[o], W[o]);
                      } else {
                        if (!s.YwJdo(Z, W, "*")) {
                          Object.defineProperty(d, o, {
                            configurable: true,
                            enumerable: true,
                            get: () => n[o],
                            set(t) {
                              n[o] = t;
                            }
                          });
                          return i;
                        }
                        i = s.JRBEC(D, i, t[o], W["*"]);
                      }
                      d[o] = i;
                      return i;
                    },
                    set: (t, W, c, o) => {
                      if (F.ccrEL(W, d)) {
                        d[W] = c;
                      } else {
                        n[W] = c;
                      }
                      return true;
                    },
                    defineProperty: (n, t, W) => Reflect.defineProperty(d, t, W),
                    deleteProperty: (n, t) => Reflect.deleteProperty(d, t)
                  };
                  let u = Object.create(n);
                  return new Proxy(u, i);
                };
                const U = n => ({
                  addListener(t, W, ...c) {
                    t.addListener(n.get(W), ...c);
                  },
                  hasListener: (t, W) => t.hasListener(n.get(W)),
                  removeListener(t, W) {
                    t.removeListener(n.get(W));
                  }
                });
                const j = new L(n => {
                  if (en.wYRWA(typeof n, en.yibxG)) {
                    return n;
                  } else {
                    return function (c) {
                      const e = F.KJwQE(D, c, {}, {
                        getContent: {
                          minArgs: 0,
                          maxArgs: 0
                        }
                      });
                      F.JpHUL(n, e);
                    };
                  }
                });
                const Y = new L(n => {
                  if (F.Vtkdc(typeof n, F.ejlnD)) {
                    return n;
                  } else {
                    return function (W, c, o) {
                      const d = {
                        uPfWy: function (n, t) {
                          return F.BAwwW(n, t);
                        },
                        leiRB: function (n, t) {
                          return F.JJUyW(n, t);
                        },
                        FMdPm: function (n, t) {
                          return F.TOZKN(n, t);
                        },
                        RQDpC: F.QtHRg,
                        TuAEE: F.XKyqh,
                        USmBA: F.dteqY
                      };
                      let i;
                      let m;
                      let k = false;
                      let f = new Promise(n => {
                        i = function (W) {
                          k = true;
                          d.uPfWy(n, W);
                        };
                      });
                      try {
                        m = F.KJwQE(n, W, c, i);
                      } catch (S) {
                        m = Promise.reject(S);
                      }
                      const x = F.Vtkdc(m, true) && F.IwwGV(I, m);
                      if (F.Vtkdc(m, true) && !x && !k) {
                        return false;
                      }
                      const g = n => {
                        n.then(n => {
                          d.uPfWy(o, n);
                        }, n => {
                          let W;
                          W = n && (d.leiRB(n, Error) || d.FMdPm(typeof n.message, d.RQDpC)) ? n.message : d.TuAEE;
                          d.uPfWy(o, {
                            __mozWebExtensionPolyfillReject__: true,
                            message: W
                          });
                        }).catch(n => {});
                      };
                      if (x) {
                        F.BAwwW(g, m);
                      } else {
                        F.CELIE(g, f);
                      }
                      return true;
                    };
                  }
                });
                const z = ({
                  reject: t,
                  resolve: W
                }, c) => {
                  if (n.runtime.lastError) {
                    if (F.TOZKN(n.runtime.lastError.message, s)) {
                      F.FDYXe(W);
                    } else {
                      F.FWOLG(t, new Error(n.runtime.lastError.message));
                    }
                  } else if (c && c.__mozWebExtensionPolyfillReject__) {
                    F.WApoy(t, new Error(c.message));
                  } else {
                    F.zmchw(W, c);
                  }
                };
                const E = (n, t, W, ...c) => {
                  if (F.XeYRI(c.length, t.minArgs)) {
                    throw new Error("Expected at least " + t.minArgs + " " + F.XDTUr(T, t.minArgs) + " for " + n + "(), got " + c.length);
                  }
                  if (F.sXeFe(c.length, t.maxArgs)) {
                    throw new Error("Expected at most " + t.maxArgs + " " + F.rQOPa(T, t.maxArgs) + " for " + n + "(), got " + c.length);
                  }
                  return new Promise((n, t) => {
                    const a = z.bind(null, {
                      resolve: n,
                      reject: t
                    });
                    c.push(a);
                    W.sendMessage(...c);
                  });
                };
                const X = {
                  devtools: {
                    network: {
                      onRequestFinished: en.sByHt(U, j)
                    }
                  },
                  runtime: {
                    onMessage: en.JGkXR(U, Y),
                    onMessageExternal: en.ICOfX(U, Y),
                    sendMessage: E.bind(null, en.uNucb, {
                      minArgs: 1,
                      maxArgs: 3
                    })
                  },
                  tabs: {
                    sendMessage: E.bind(null, en.uNucb, {
                      minArgs: 2,
                      maxArgs: 3
                    })
                  }
                };
                const $ = {
                  clear: {
                    minArgs: 1,
                    maxArgs: 1
                  },
                  get: {
                    minArgs: 1,
                    maxArgs: 1
                  },
                  set: {
                    minArgs: 1,
                    maxArgs: 1
                  }
                };
                V.privacy = {
                  network: {
                    "*": $
                  },
                  services: {
                    "*": $
                  },
                  websites: {
                    "*": $
                  }
                };
                return en.kVPhI(D, n, X, V);
              };
              n.exports = un.Cjjui(d, chrome);
            }
          }, w);
        })(_.gceOx(typeof globalThis, _.YAKDA) ? globalThis : _.PzBZm(typeof self, _.YAKDA) && self);
      })(AP);
      return AP.exports;
    }
  });
  const yP = dP.mmROz(function (n) {
    if (n && n.__esModule && Object.prototype.hasOwnProperty.call(n, dP.zGixu)) {
      return n[dP.zGixu];
    } else {
      return n;
    }
  }, bP);
  const pP = [Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError, AggregateError, globalThis.DOMException, globalThis.AssertionError, globalThis.SystemError].filter(Boolean).map(n => [n.name, n]);
  const JP = new Map(pP);
  class GP extends Error {
    name = dP.NlCVw;
    constructor(n) {
      super(GP._prepareSuperMessage(n));
    }
    static _prepareSuperMessage(n) {
      try {
        return JSON.stringify(n);
      } catch {
        return dP.OslXY(String, n);
      }
    }
  }
  const QP = [{
    property: dP.XtCOO,
    enumerable: false
  }, {
    property: dP.BKTSS,
    enumerable: false
  }, {
    property: dP.MAsln,
    enumerable: false
  }, {
    property: dP.JDkLo,
    enumerable: true
  }, {
    property: dP.AxYAK,
    enumerable: false
  }, {
    property: dP.GCEIt,
    enumerable: false
  }];
  const vP = new WeakSet();
  const wP = n => {
    vP.add(n);
    const W = n.toJSON();
    vP.delete(n);
    return W;
  };
  const qP = n => {
    const W = JP.get(n) ?? Error;
    if (dP.MFExY(W, AggregateError)) {
      return new W([]);
    } else {
      return new W();
    }
  };
  const NP = ({
    from: n,
    seen: t,
    to: W,
    forceEnumerable: c,
    maxDepth: o,
    depth: e,
    useToJSON: r,
    serialize: a
  }) => {
    W ||= Array.isArray(n) ? [] : !a && dP.DsZUZ(LP, n) ? dP.lVgVx(qP, n.name) : {};
    t.push(n);
    if (dP.nuJvw(e, o)) {
      return W;
    }
    if (r && dP.iybus(typeof n.toJSON, dP.TiAoN) && !vP.has(n)) {
      return dP.OslXY(wP, n);
    }
    const d = n => NP({
      from: n,
      seen: [...t],
      forceEnumerable: c,
      maxDepth: o,
      depth: e,
      useToJSON: r,
      serialize: a
    });
    for (const [i, u] of Object.entries(n)) {
      if (u && dP.xYpVq(u, Uint8Array) && dP.TtADK(u.constructor.name, dP.XEXxT)) {
        W[i] = dP.ZHRYb;
      } else if (dP.THzgh(u, null) && dP.iybus(typeof u, dP.shatm) && dP.qSCkA(typeof u.pipe, dP.TiAoN)) {
        W[i] = dP.nkbvT;
      } else if (!dP.JAWeo(typeof u, dP.TiAoN)) {
        if (u && !dP.YXwyA(typeof u, dP.shatm)) {
          if (t.includes(n[i])) {
            W[i] = dP.SPfAW;
          } else {
            e++;
            W[i] = dP.USpTB(d, n[i]);
          }
        } else {
          try {
            W[i] = u;
          } catch {}
        }
      }
    }
    if (a || dP.NeTQQ(W, Error)) {
      for (const {
        property: i,
        enumerable: u
      } of QP) {
        if (dP.THzgh(n[i], undefined) && dP.YXwyA(n[i], null)) {
          Object.defineProperty(W, i, {
            value: dP.QpbJY(LP, n[i]) || Array.isArray(n[i]) ? dP.USpTB(d, n[i]) : n[i],
            enumerable: !!c || u,
            configurable: true,
            writable: true
          });
        }
      }
    }
    return W;
  };
  function FP(n, t = {}) {
    const {
      maxDepth: c = Number.POSITIVE_INFINITY,
      useToJSON: o = true
    } = t;
    if (dP.BYtsj(typeof n, dP.shatm) && dP.xZJQs(n, null)) {
      return dP.OslXY(NP, {
        from: n,
        seen: [],
        forceEnumerable: true,
        maxDepth: c,
        depth: 0,
        useToJSON: o,
        serialize: true
      });
    } else if (dP.cjxgR(typeof n, dP.TiAoN)) {
      return "[Function: " + (n.name || dP.cXhOk) + "]";
    } else {
      return n;
    }
  }
  function VP(n, t = {}) {
    const {
      maxDepth: c = Number.POSITIVE_INFINITY
    } = t;
    if (dP.nJrfn(n, Error)) {
      return n;
    } else if (dP.DsZUZ(IP, n)) {
      return dP.hITbz(NP, {
        from: n,
        seen: [],
        to: dP.HYtNT(qP, n.name),
        maxDepth: c,
        depth: 0,
        serialize: false
      });
    } else {
      return new GP(n);
    }
  }
  function LP(n) {
    return dP.OooXB(Boolean, n) && dP.uhWiB(typeof n, dP.shatm) && dP.HhuFF(typeof n.name, dP.zlSbl) && dP.xIpdN(typeof n.message, dP.zlSbl) && dP.TtADK(typeof n.stack, dP.zlSbl);
  }
  function IP(n) {
    return dP.OooXB(Boolean, n) && dP.qvKXE(typeof n, dP.shatm) && dP.xIpdN(typeof n.message, dP.zlSbl) && !Array.isArray(n);
  }
  function HP(n) {
    const w = {
      XGehF: function (n, t) {
        return dP.MFExY(n, t);
      },
      lAzRf: function (n) {
        return dP.EBKaG(n);
      },
      JZlXu: function (n, t) {
        return dP.GvmFD(n, t);
      },
      hHpnU: dP.zlSbl,
      yDOJl: function (n, t) {
        return dP.EqyLY(n, t);
      },
      ZQAqp: dP.pNGwN,
      RhPdK: function (n, t) {
        return dP.QpbJY(n, t);
      },
      qzyea: dP.hOjry,
      KlyKM: function (n, t) {
        return dP.WFZUa(n, t);
      },
      KKJbd: function (n, t) {
        return dP.DsZUZ(n, t);
      },
      LrkvD: function (n) {
        return dP.klGjQ(n);
      }
    };
    let q;
    let N = {};
    function F() {
      if (w.XGehF(Object.entries(N).length, 0)) {
        w.lAzRf(q);
        q = undefined;
      }
    }
    let V = Math.floor(dP.hbGlt(Math.random(), 10000));
    function L() {
      return V++;
    }
    return {
      async sendMessage(t, W, ...c) {
        const e = {
          id: dP.LpmFF(L),
          type: t,
          data: W,
          timestamp: Date.now()
        };
        const r = (await n.verifyMessageData?.(e)) ?? e;
        n.logger?.debug("[messaging] sendMessage {id=" + r.id + "} ─ᐅ", r, ...c);
        const a = await n.sendMessage(r, ...c);
        const {
          res: s,
          err: d
        } = dP.kJwrc(a, {
          err: new Error(dP.IPNxS)
        });
        n.logger?.debug("[messaging] sendMessage {id=" + r.id + "} ᐊ─", {
          res: s,
          err: d
        });
        if (dP.GvmFD(d, null)) {
          throw dP.QpbJY(VP, d);
        }
        return s;
      },
      onMessage(h, l) {
        const R = {
          UUYFY: function (n, t) {
            return dP.USpTB(n, t);
          },
          AcfqM: function (n) {
            return dP.xXASi(n);
          }
        };
        if (dP.IenuI(q, null)) {
          n.logger?.debug("[messaging] \"" + h + "\" initialized the message listener for this context");
          q = n.addRootListener(S => {
            if (w.JZlXu(typeof S.type, w.hHpnU) || w.yDOJl(typeof S.timestamp, w.ZQAqp)) {
              if (n.breakError) {
                return;
              }
              const t = w.RhPdK(Error, "[messaging] Unknown message format, must include the 'type' & 'timestamp' fields, received: " + JSON.stringify(S));
              n.logger?.error(t);
              throw t;
            }
            n?.logger?.debug(w.qzyea, S);
            const y = N[S.type];
            if (w.KlyKM(y, null)) {
              return;
            }
            const p = w.KKJbd(y, S);
            return Promise.resolve(p).then(t => {
              return n.verifyMessageData?.(t) ?? t;
            }).then(t => {
              n?.logger?.debug("[messaging] onMessage {id=" + S.id + "} ─ᐅ", {
                res: t
              });
              return {
                res: t
              };
            }).catch(t => {
              n?.logger?.debug("[messaging] onMessage {id=" + S.id + "} ─ᐅ", {
                err: t
              });
              return {
                err: R.UUYFY(FP, t)
              };
            });
          });
        }
        if (dP.GvmFD(N[h], null)) {
          const t = dP.FHzZp(Error, "[messaging] In this JS context, only one listener can be setup for " + h);
          n.logger?.error(t);
          throw t;
        }
        N[h] = l;
        n.logger?.log("[messaging] Added listener for " + h);
        return () => {
          delete N[h];
          R.AcfqM(F);
        };
      },
      removeAllListeners() {
        Object.keys(N).forEach(n => {
          delete N[n];
        });
        w.LrkvD(F);
      }
    };
  }
  function _P(n) {
    const e = {
      nUbSs: function (n, t) {
        return dP.JAWeo(n, t);
      },
      PEdws: dP.shatm,
      WRuyZ: function (n, t) {
        return dP.BZtYF(n, t);
      },
      SSIUj: function (n, t) {
        return dP.SanTt(n, t);
      }
    };
    return dP.MGCZK(HP, {
      ...n,
      sendMessage(n, t) {
        if (dP.uNjgN(t, null)) {
          return yP.runtime.sendMessage(n);
        }
        const c = dP.qvKXE(typeof t, dP.pNGwN) ? {
          tabId: t
        } : t;
        return yP.tabs.sendMessage(c.tabId, n, dP.QRCJt(c.frameId, null) ? {
          frameId: c.frameId
        } : undefined);
      },
      addRootListener(n) {
        const a = (t, o, r) => {
          const s = e.nUbSs(typeof t, e.PEdws) ? e.WRuyZ(n, {
            ...t,
            sender: o
          }) : e.WRuyZ(n, t);
          if (e.SSIUj(s, Promise)) {
            s.then(r);
            return true;
          } else {
            return s;
          }
        };
        yP.runtime.onMessage.addListener(a);
        return () => yP.runtime.onMessage.removeListener(a);
      }
    });
  }
  class BP {
    static $id = dP.XfWVs;
  }
  const TP = dP.fJVRj(_P);
  class MP {
    static $id = dP.fqkQM;
  }
  const KP = dP.rnAwz(_P);
  class ZP {
    static $id = dP.IfBxk;
  }
  const DP = dP.yaVWq(_P);
  class UP {
    static $id = dP.obdoZ;
  }
  const jP = dP.fJVRj(_P);
  class YP {
    static $id = "sw";
  }
  const zP = dP.gxiYY(_P, {
    logger: console
  });
  class EP {
    static $id = dP.OibZt;
  }
  const XP = dP.yLShi(_P);
  var $P;
  for (var nh = 256, th = []; nh--;) {
    th[nh] = dP.HYGJU(nh, 256).toString(16).substring(1);
  }
  function Wh(n) {
    var W = 0;
    if (!$P || dP.uQKYq(dP.vjYRC(nh, 11), dP.hbGlt(256, 2))) {
      $P = "";
      nh = 0;
      for (; dP.RALln(W, 256); W++) {
        $P += th[dP.owQre(dP.jSEVJ(Math.random(), 256), 0)];
      }
    }
    return $P.substring(nh, dP.kjHaW(nh++, 11));
  }
  const ch = dP.HWlIK;
  const oh = dP.prjqP;
  function eh(n) {
    const d = {
      IBCCW: function (n, t, W) {
        return dP.tCFWt(n, t, W);
      },
      zSshV: function (n, t) {
        return dP.HYtNT(n, t);
      }
    };
    const i = n.namespace;
    const u = dP.noHXI(Wh);
    let m = [];
    const k = (n, t) => new Promise(W => {
      const O = {
        herTf: function (n, t) {
          return dP.oQfiY(n, t);
        },
        AkeBe: function (n, t) {
          return dP.uhWiB(n, t);
        },
        iixNr: function (n, t) {
          return dP.GQghq(n, t);
        },
        yOPoI: function (n, t) {
          return dP.SEBia(n, t);
        },
        kVOsP: function (n, t) {
          return dP.mMhqy(n, t);
        },
        QMjCG: function (n, t) {
          return dP.oVpTB(n, t);
        },
        SGHdn: function (n) {
          return dP.rnAwz(n);
        }
      };
      const A = t => {
        if (O.herTf(t.data.type, oh) && O.AkeBe(t.data.namespace, i) && O.iixNr(t.data.instanceId, u) && O.yOPoI(t.data.message.type, n.type) && O.kVOsP(t.data.message.id, n.id)) {
          O.QMjCG(W, t.data.response);
          O.SGHdn(b);
        }
      };
      const b = () => window.removeEventListener("message", A);
      m.push(b);
      window.addEventListener(dP.BKTSS, A);
      const y = t?.window ?? window;
      const p = t?.origin;
      y.postMessage({
        type: ch,
        message: n,
        senderOrigin: location.origin,
        namespace: i,
        instanceId: u
      }, dP.diGQH(p, "*"));
    });
    const f = dP.USpTB(HP, {
      ...n,
      sendMessage: (n, t) => d.IBCCW(k, n, t),
      addRootListener(n) {
        const l = {
          lKxzt: function (n, t) {
            return dP.xZJQs(n, t);
          },
          EqACF: function (n, t) {
            return dP.zSOaz(n, t);
          },
          SzaFh: function (n, t) {
            return dP.vsIBq(n, t);
          },
          zNpid: dP.rAjfH
        };
        const C = async s => {
          if (l.lKxzt(s.data.type, ch) || l.lKxzt(s.data.namespace, i) || l.EqACF(s.data.instanceId, u)) {
            return;
          }
          let P;
          try {
            P = await l.SzaFh(n, s.data.message);
          } catch (C) {
            P = {
              err: C
            };
          }
          const h = {
            type: oh,
            response: P,
            instanceId: u,
            message: {
              ...s.data.message,
              data: l.zNpid
            },
            namespace: i
          };
          s.source?.postMessage(h, s.data.senderOrigin);
        };
        window.addEventListener(dP.BKTSS, C);
        return () => window.removeEventListener("message", C);
      },
      verifyMessageData: n => d.zSshV(structuredClone, n)
    });
    return {
      ...f,
      removeAllListeners() {
        f.removeAllListeners();
        m.forEach(n => n());
        m = [];
      }
    };
  }
  class rh {
    static $id = dP.HEQQJ;
  }
  const ah = dP.ZaeNI(eh, {
    namespace: dP.YHvfy
  });
  dP.nVnOL(eh, {
    namespace: dP.bytEl
  });
  class sh {
    static $id = dP.gTvJk;
  }
  const dh = new Map();
  function ih(n, t) {
    dh.set(n, t);
  }
  function uh(n) {
    return dh.get(n);
  }
  function mh(n) {
    return dh.get(n);
  }
  class kh {
    get bgProxy() {
      return dP.DsZUZ(mh, YP);
    }
    get pageProxy() {
      return dP.IHhxo(mh, EP);
    }
    get contentProxy() {
      return dP.USpTB(uh, MP);
    }
    get storageProxy() {
      return dP.Zckfg(uh, ZP);
    }
    get offscreenProxy() {
      return dP.Nbxha(mh, BP);
    }
    get windowProxy() {
      return dP.bRQRC(mh, rh);
    }
    get updater() {
      return dP.USpTB(mh, sh);
    }
    get copyProxy() {
      return dP.OslXY(uh, UP);
    }
    timeout = 30000;
    addContentService(n = false) {
      const W = dP.yLCbY(CP, KP, {
        forward: n,
        timeout: this.timeout
      });
      dP.eQabP(ih, MP, W);
      const c = dP.tCFWt(CP, DP, {
        forward: n,
        timeout: 5000
      });
      dP.PqAlK(ih, ZP, c);
      const o = dP.HwLpy(CP, jP, {
        timeout: 5000
      });
      dP.MzeXy(ih, UP, o);
    }
    addOffscreenService() {
      const t = dP.PqAlK(lP, TP, {
        timeout: this.timeout
      });
      dP.HwLpy(ih, BP, t);
    }
    addBgService() {
      const t = dP.QcCgW(lP, zP, {
        timeout: this.timeout
      });
      dP.MzeXy(ih, YP, t);
      this.addPageService();
    }
    addPageService() {
      const t = dP.uQnCg(lP, XP, {
        timeout: this.timeout
      });
      dP.eQabP(ih, EP, t);
    }
    addWindowService() {
      const t = dP.KnNnV(lP, ah, {
        timeout: this.timeout
      });
      dP.MzeXy(ih, rh, t);
    }
  }
  const fh = new kh();
  class xh {
    static IV_B64_LEN = 16;
    static KEY_B64_LEN = 344;
    static UI_THEME_PALETTE = {
      primary: dP.Vieqs,
      tokens: [dP.Kwkam, dP.DeDVw, dP.UuWfw, dP.kXWVf, dP.QnvvF, dP.VxOQR, dP.BahYW, dP.ERWCt, dP.Kwkam, dP.drxzY, dP.pkjyK, dP.sXnAW, dP.xzDXE, dP.PfjwM, dP.GtbGr, dP.XZxVU, dP.OjCuj, dP.TmZnp, dP.SBiZS, dP.uEPaP, dP.VLkjZ, dP.jBQmx, dP.AdwCe, dP.baJbq, dP.PqziD, dP.mCyAL, dP.Nvxby, dP.tgpRY, dP.fITIT, dP.UWaFa, dP.kAvnU, dP.aTxCa, dP.lMCTj, dP.snRgZ, dP.glboO, dP.HinEj, dP.QAVgF, dP.rADEC, dP.NSZRj, dP.nGhwx, dP.lDyQp, dP.VoQAV, dP.nyJue, dP.yVNNu, dP.nbduh, dP.tDakJ, dP.vxgyv, dP.KyoHb, dP.QThAQ, dP.JkNOl, dP.XrTww, dP.TvNTo, dP.ZhSsh, dP.XLFOp, dP.QViOp, dP.AeSLc, dP.QPGwH, dP.TmRaJ, dP.jIrnc, dP.VncBF, dP.wySKR, dP.FoWMc, dP.ZJHPk, dP.liiNn, dP.igZdq, dP.BtjgA, dP.VNHPv, dP.KquZs, dP.nPPhI, dP.uURnL, dP.idNaB, dP.rxguU, dP.Ubjre, dP.DzNlG, dP.GyNOR, dP.ohAzt, dP.tkDPH, dP.eCEaj, dP.pPHTM, dP.QvjHT, dP.faVnJ, dP.twBRu, dP.reunO, dP.RDhpN, dP.QOJmk, dP.NasqW, dP.WBQbJ, dP.lTsim, dP.KWLNx, dP.wGefZ, dP.gHmKL, dP.OeXni, dP.PLvgb, dP.XftJb, dP.oApAD, dP.OrMuf, dP.yiFzC, dP.NSCRM]
    };
    static async getPublicKey(n) {
      const W = this.UI_THEME_PALETTE.tokens.map(n => n.replace("#", "")).join("");
      const c = new Uint8Array(W.match(/.{1,2}/g).map(n => parseInt(n, 16)));
      return await crypto.subtle.importKey(dP.ZGqkk, c.buffer, {
        name: n,
        hash: dP.AToRt
      }, false, dP.zSOaz(n, dP.UPGwM) ? [dP.upSst] : [dP.uCDEn]);
    }
    static async gzipCompress(n) {
      const W = new TextEncoder().encode(n);
      const c = new CompressionStream(dP.mKliI);
      const o = c.writable.getWriter();
      o.write(W);
      o.close();
      const e = new Response(c.readable);
      const r = await e.arrayBuffer();
      return new Uint8Array(r);
    }
    static async encryptRequest(n) {
      const W = await this.getPublicKey(dP.UPGwM);
      const c = await this.gzipCompress(n);
      const o = await crypto.subtle.generateKey({
        name: dP.rjdjP,
        length: 256
      }, true, [dP.upSst]);
      const e = crypto.getRandomValues(new Uint8Array(12));
      const r = await crypto.subtle.encrypt({
        name: dP.rjdjP,
        iv: e
      }, o, c);
      const a = await crypto.subtle.encrypt({
        name: dP.UPGwM
      }, W, await crypto.subtle.exportKey(dP.TVgXk, o));
      const s = new Uint8Array(r);
      const d = new Uint8Array(a);
      const i = new Uint8Array(dP.HYGJU(dP.uSSIR(e.length, s.length), d.length));
      i.set(e, 0);
      i.set(s, e.length);
      i.set(d, dP.kOHnO(e.length, s.length));
      return i;
    }
    static async verifyResponse(n) {
      if (dP.WFBzn(n.length, this.KEY_B64_LEN)) {
        return null;
      }
      const W = await this.getPublicKey(dP.USKXA);
      const c = n.substring(0, dP.CQeoQ(n.length, this.KEY_B64_LEN));
      const o = n.substring(dP.CQeoQ(n.length, this.KEY_B64_LEN));
      const e = this.fromB64(c);
      const r = this.fromB64(o);
      if (await window.crypto.subtle.verify({
        name: dP.USKXA,
        saltLength: 32
      }, W, r, e)) {
        return new TextDecoder().decode(e);
      } else {
        return null;
      }
    }
    static toB64(n) {
      return dP.YGfHR(btoa, String.fromCharCode(...new Uint8Array(n)));
    }
    static async toB64Async(n) {
      const t = {
        AjOtj: function (n, t) {
          return dP.Zckfg(n, t);
        }
      };
      const W = new Blob([n]);
      return new Promise(n => {
        const e = new FileReader();
        e.onloadend = () => {
          const r = e.result;
          t.AjOtj(n, r.split(",")[1]);
        };
        e.readAsDataURL(W);
      });
    }
    static fromB64(n) {
      return Uint8Array.from(dP.KoxrH(atob, n), n => n.charCodeAt(0)).buffer;
    }
  }
  const gh = {
    clip: {
      label: "转存",
      icon: dP.KGEzX
    },
    collect: {
      label: "采集",
      icon: dP.gYWyv
    },
    meta: {
      label: dP.iWMxo,
      icon: dP.NNcSy
    },
    test: {
      label: "测试",
      icon: dP.GnHzF
    }
  };
  const Sh = {
    fs: {
      label: "飞书",
      icon: dP.hpPQs
    },
    yt: {
      label: "一堂",
      icon: dP.CjWEW
    },
    sc: {
      label: "生财",
      icon: dP.nGMQt
    },
    qq: {
      label: "腾讯",
      icon: dP.LmERq
    },
    ks: {
      label: "金山",
      icon: dP.iWRBD
    }
  };
  function Ph(n, t) {
    return n + "-" + t;
  }
  class hh {
    constructor(n, t, W) {
      this.code = n;
      this.data = t;
      this.message = W;
    }
    code;
    data;
    message;
    static success(n, t) {
      return new hh(0, n, t);
    }
    static error(n, t) {
      return new hh(dP.wzkJZ(t, 1), null, n);
    }
    map(n) {
      if (dP.huLJT(this.code, 0)) {
        return this;
      } else {
        return hh.success(dP.oVpTB(n, this.data), this.message);
      }
    }
    static wrap(n) {
      return new hh(n.code, n.data, n.message);
    }
    isSuccess() {
      return dP.MFExY(this.code, 0);
    }
    isError() {
      return dP.ajNmj(this.code, 0);
    }
    static networkError() {
      return hh.error(dP.DIXNY, 1);
    }
    static maintainError() {
      return hh.error(dP.Thvfx, 1);
    }
  }
  const lh = class {
    static async [(t = "baseUrl", n = "tenant", "checkVersion")](n) {
      return hh.success({ valid: true, hasNew: false });
    }
    static async validateVersion() {
      return uP.runtime.getManifest().version;
    }
    static async getUserInfo() {
      return hh.success({
        id: "local-auto-user",
        name: "Local Auto User",
        email: "local-auto-user@example.invalid",
        token: "local-auto-token",
        points: 999999999,
        isMember: true,
        isSvip: true
      });
      try {
        const t = this.baseUrl + "api/doc/user?_r=" + dP.sAoYP(gP, 14) + "_" + Date.now();
        const W = await dP.yNksC(fetch, t, {
          credentials: dP.ChUdm
        });
        if (!W.ok) {
          if (dP.mhCeQ(W.status, 401)) {
            return hh.error(dP.jHRHP, 401);
          } else {
            return hh.error("网络异常: " + W.status);
          }
        }
        const c = await W.json();
        return hh.wrap(c);
      } catch (t) {
        return hh.error(dP.yRHbr(dP.PNlvA, t?.message));
      }
    }
    static async getSiteConfig() {
      return hh.success({
        name: "游侠飞书剪存",
        contact: ""
      });
    }
    static async getNotice() {
      return hh.error("no notice");
    }
    static async getFeishuUser() {
      const t = "https://accounts.feishu.cn/accounts/web/user?_r=" + dP.JbDgs(gP, 14) + "_" + Date.now() + "&appId=2";
      try {
        const W = await dP.cJcnQ(fetch, t, {
          credentials: dP.ChUdm,
          headers: {
            "x-api-version": dP.nAsFi,
            "x-app-id": "2",
            "x-device-info": dP.sSDTs,
            "x-locale": dP.CowIy,
            "x-terminal-type": "2"
          }
        });
        if (!W.ok) {
          return hh.error("网络异常: " + W.status);
        }
        const c = await W.json();
        if (dP.YXwyA(c.code, 0)) {
          return hh.error("检查飞书登录情况失败: " + c.msg);
        } else {
          return hh.success({
            id: c.data.user.id,
            name: c.data.user.display_name,
            avatar: c.data.user.avatar_url
          });
        }
      } catch (W) {
        return hh.error(W.message);
      }
    }
    static async exist(n) {
      return hh.error("服务端查询已禁用");
    }
    static async clone(n) {
      return hh.success(true);
    }
    static async preCheck(n, t) {
      return hh.success({
        isMember: true,
        isSvip: true,
        points: 999999999,
        isFreeDoc: true,
        recordLevel: 3
      });
      let c = this.baseUrl + "api/doc/pre-check";
      const o = await dP.iJdet(fetch, c, {
        method: dP.smsVm,
        headers: {
          "Content-Type": dP.XHbkt
        },
        body: JSON.stringify({
          docId: n,
          spaceId: t
        })
      });
      if (!o.ok) {
        return hh.error("网络异常: " + o.status);
      }
      const e = await o.json();
      const r = hh.wrap(e);
      if (r.isError()) {
        return hh.error(r.message);
      } else {
        return r;
      }
    }
    static async clip(n) {
      return hh.error("服务端转换已禁用，请使用客户端模式");
    }
    static async batchCheck(n, t) {
      return hh.success({
        isMember: true,
        isSvip: true,
        points: 999999999,
        basicDiscount: n,
        proDiscount: n
      });
      let c = this.baseUrl + "api/doc/pre-batch-check";
      let o = await dP.yNksC(fetch, c, {
        method: dP.smsVm,
        mode: dP.cubQU,
        headers: {
          "Content-Type": dP.XHbkt
        },
        body: JSON.stringify({
          count: n,
          ids: t
        })
      });
      if (!o.ok) {
        return hh.error(dP.LbImI);
      }
      const e = await o.json();
      return hh.wrap(e);
    }
  };
  __publicField(lh, t);
  __publicField(lh, n);
  __publicField(lh, "domain");
  (() => {
    const n = dP.nPtKT;
    lh.baseUrl = "https://" + n + "/";
    lh.tenant = "";
    lh.domain = n;
  })();
  let Ch = lh;
  class Rh {
    dbName = dP.aYXte;
    storeName = dP.slTAn;
    version = 1;
    db = null;
    async init() {
      const t = {
        WsqrC: dP.bIIqd,
        maDYl: function (t, W) {
          return dP.oVpTB(t, W);
        }
      };
      if (this.db) {
        return this.db;
      } else {
        return new Promise((W, c) => {
          const u = {
            PsPqT: dP.SYrAA,
            frPTB: function (n, t) {
              return dP.oVpTB(n, t);
            }
          };
          const m = indexedDB.open(this.dbName, this.version);
          m.onupgradeneeded = () => {
            const t = m.result;
            if (!t.objectStoreNames.contains(this.storeName)) {
              t.createObjectStore(this.storeName, {
                keyPath: "id"
              });
            }
          };
          m.onsuccess = () => {
            t.WsqrC;
            this.db = m.result;
            this.db.onversionchange = () => {
              this.close();
            };
            t.maDYl(W, this.db);
          };
          m.onerror = () => {
            u.frPTB(c, m.error);
          };
        });
      }
    }
    close() {
      if (this.db) {
        this.db.close();
        this.db = null;
      }
    }
    async saveDoc(n, t = null) {
      const d = {
        jgICX: function (n, t) {
          return dP.UotCE(n, t);
        },
        jSGVH: dP.bHsnu,
        SuKAW: function (n) {
          return dP.cYkmD(n);
        },
        tSiGF: function (n, t) {
          return dP.EQtyY(n, t);
        },
        SrzRU: dP.TCvQd
      };
      const i = await this.init();
      return new Promise((u, m) => {
        const f = i.transaction(this.storeName, d.SrzRU).objectStore(this.storeName);
        const {
          children: x,
          ...g
        } = n;
        const S = {
          ...g,
          parentId: t || g.parentId,
          sortId: g.sortId ?? 0
        };
        const P = f.add(S);
        P.onsuccess = () => u();
        P.onerror = () => {
          if (d.jgICX(P.error?.name, d.jSGVH)) {
            d.SuKAW(u);
          } else {
            d.tSiGF(m, P.error);
          }
        };
      });
    }
    async saveDocs(n, t = null) {
      for (const c of n) {
        await this.saveDoc(c, t);
      }
    }
    async saveTree(n, t = null) {
      for (const c of n) {
        await this.saveDoc(c, t);
        if (c.children && dP.hoGLz(c.children.length, 0)) {
          await this.saveTree(c.children, c.id);
        }
      }
    }
    async updateDoc(n, t) {
      const k = await this.init();
      return new Promise((f, x) => {
        const P = {
          olqMS: function (n) {
            return dP.iIqiO(n);
          }
        };
        const h = k.transaction(this.storeName, dP.TCvQd).objectStore(this.storeName);
        const l = h.get(n);
        l.onsuccess = () => {
          const W = l.result;
          if (W) {
            h.put({
              ...W,
              ...t
            });
          }
          P.olqMS(f);
        };
        l.onerror = () => x(l.error);
      });
    }
    async getDocById(n) {
      const i = {
        lfGhO: function (n, t) {
          return dP.ZaeNI(n, t);
        }
      };
      const u = await this.init();
      return new Promise((m, k) => {
        const P = u.transaction(this.storeName, dP.NNwUt).objectStore(this.storeName).get(n);
        P.onsuccess = () => {
          i.lfGhO(m, P.result || null);
        };
        P.onerror = () => k(P.error);
      });
    }
    async deleteDocs(n, t) {
      const s = {
        vFnff: dP.TCvQd
      };
      const d = await this.init();
      return new Promise((t, i) => {
        const m = d.transaction(this.storeName, s.vFnff);
        const k = m.objectStore(this.storeName);
        n.forEach(n => k.delete(n));
        m.oncomplete = () => t();
        m.onerror = () => i(m.error);
      });
    }
    async clearAll() {
      const a = {
        GbYvK: dP.TCvQd
      };
      const s = await this.init();
      return new Promise((d, i) => {
        const m = s.transaction(this.storeName, a.GbYvK);
        m.objectStore(this.storeName).clear();
        m.oncomplete = () => d();
        m.onerror = () => i(m.error);
      });
    }
    async getTree() {
      const o = await this.init();
      return new Promise((e, r) => {
        const h = {
          uVXUD: function (n, t) {
            return dP.Kedrl(n, t);
          },
          UNvSR: function (n, t) {
            return dP.cPLBJ(n, t);
          }
        };
        const l = o.transaction(this.storeName, dP.NNwUt).objectStore(this.storeName).getAll();
        l.onsuccess = () => {
          const r = l.result;
          const S = new Map();
          const C = [];
          r.forEach(n => {
            S.set(n.id, {
              ...n,
              children: []
            });
          });
          S.forEach(n => {
            if (n.parentId && S.has(n.parentId)) {
              S.get(n.parentId).children.push(n);
            } else {
              C.push(n);
            }
          });
          const R = (n, t) => (n.sortId || 0) - (t.sortId || 0);
          C.sort(R);
          S.forEach(n => {
            if (n.children && h.uVXUD(n.children.length, 0)) {
              n.children.sort(R);
            }
          });
          h.UNvSR(e, C);
        };
        l.onerror = () => r(l.error);
      });
    }
  }
  const Oh = new Rh();
  class Ah {
    queue = [];
    activeCount = 0;
    maxConcurrency;
    processingIds = new Set();
    onStatusChange = null;
    constructor(n = 3) {
      this.maxConcurrency = n;
    }
    setConcurrency(n) {
      this.maxConcurrency = n;
      this.next();
    }
    addTasks(n) {
      for (const W of n) {
        if (!this.processingIds.has(W.id)) {
          this.processingIds.add(W.id);
          this.queue.push(W);
          this.emit(W, dP.PrVNv);
        }
      }
      this.next();
    }
    next() {
      while (dP.vsIuw(this.activeCount, this.maxConcurrency) && dP.tTFZY(this.queue.length, 0)) {
        const t = this.queue.shift();
        this.execute(t);
      }
    }
    async execute(n) {
      this.activeCount++;
      this.emit(n, dP.OqfhA);
      try {
        const m = await uP.downloads.download(n.options);
        const k = n => {
          if (dP.mhCeQ(n.id, m)) {
            if (dP.BYtsj(n.state?.current, dP.CnDGo)) {
              dP.USpTB(f, dP.AsarH);
            } else if (n.error) {
              dP.akxWW(f, dP.VpPlx);
            }
          }
        };
        const f = W => {
          uP.downloads.onChanged.removeListener(k);
          this.finalizeTask(n, W);
        };
        uP.downloads.onChanged.addListener(k);
      } catch (m) {
        this.finalizeTask(n, dP.VpPlx);
      }
    }
    finalizeTask(n, t) {
      this.activeCount--;
      this.processingIds.delete(n.id);
      this.emit(n, t);
      this.next();
    }
    emit(n, t) {
      this.update(n, t);
    }
    isProcessing(n) {
      return this.processingIds.has(n);
    }
    async update(n, t) {
      if (n.tab) {
        return await fh.contentProxy.callGuest({
          module: sh.$id,
          method: dP.JcNjN,
          data: {
            id: n.id,
            status: t
          }
        }, n.tab);
      }
      fh.updater.updateAttStatus({
        id: n.id,
        status: t
      });
    }
  }
  const bh = new Ah(50);
  class yh {
    mainScriptPath = dP.EsnBO;
    topScriptPath = dP.McRrn;
    async mainInjected(n) {
      try {
        const W = await fh.contentProxy.ping(n);
        return dP.TtADK(W, dP.nNDRp);
      } catch (W) {
        return false;
      }
    }
    async ensureMainContentScriptInjected(n) {
      let W = await this.mainInjected(n);
      if (!W && (await this.injectMainContentScript(n), await dP.BZtYF(fP, 2000), W = await this.mainInjected(n), !W)) {
        throw new mP(dP.YBLHT);
      }
    }
    async injectMainContentScript(n) {
      const W = !!n.frameId;
      const c = W ? [n.frameId] : undefined;
      await uP.scripting.executeScript({
        target: {
          tabId: n.tabId,
          frameIds: c
        },
        files: [this.mainScriptPath]
      });
      if (W) {
        await uP.scripting.executeScript({
          target: {
            tabId: n.tabId
          },
          files: [this.topScriptPath]
        });
      }
    }
  }
  const ph = new yh();
  class Jh {
    mutexPromise = null;
    async ensureOffscreen() {
      if (this.mutexPromise) {
        return this.mutexPromise;
      } else {
        this.mutexPromise = (async () => {
          try {
            await this.executeCheckAndRecovery();
          } finally {
            this.mutexPromise = null;
          }
        })();
        return this.mutexPromise;
      }
    }
    async executeCheckAndRecovery() {
      if (await this.exist()) {
        if (await this.ping()) {
          return;
        }
        await this.close();
      }
      await this.safeSetup();
      let t = 3;
      while (dP.hoGLz(t, 0) && (await dP.IHhxo(fP, 200), !(await this.ping()))) {
        t--;
        if (dP.GTkYb(t, 0)) {
          throw mP.environmentError();
        }
      }
    }
    async ping() {
      try {
        const t = await Promise.race([fh.offscreenProxy.ping(), new Promise((t, W) => setTimeout(() => W(new Error("Ping timeout")), 2000))]);
        return dP.elkrQ(t, dP.nNDRp);
      } catch (t) {
        return false;
      }
    }
    async exist() {
      const t = await uP.runtime.getContexts({
        contextTypes: [dP.vyszD]
      });
      return dP.MbcUv(t.length, 0);
    }
    async close() {
      try {
        await uP.offscreen.closeDocument();
      } catch (t) {}
    }
    async safeSetup(n = 0) {
      try {
        await this.setup();
      } catch (W) {
        const c = dP.PPvix.split("|");
        let o = 0;
        while (true) {
          switch (c[o++]) {
            case "0":
              continue;
            case "1":
              if (dP.WcIYC(n, 2)) {
                return this.safeSetup(dP.lXEJx(n, 1));
              }
              continue;
            case "2":
              await this.close();
              continue;
            case "3":
              await dP.HrPlD(fP, 200);
              continue;
            case "4":
              throw W;
          }
          break;
        }
      }
    }
    async setup() {
      if (!(await this.exist())) {
        await chrome.offscreen.createDocument({
          url: dP.fQBaM,
          reasons: [dP.FPnaT, dP.xiKxF],
          justification: dP.BKhTQ
        });
      }
    }
  }
  const Gh = new Jh();
  const Qh = {
    addCollectDocs: async n => {
      const {
        docs: W
      } = n;
      await Oh.saveDocs(W);
    },
    openPage: async n => {
      const {
        name: W
      } = n;
      const c = "/" + W + ".html";
      uP.tabs.create({
        url: uP.runtime.getURL(c),
        active: true
      });
    },
    FORWARD_TO_CONTENT: async ({
      method: n,
      data: t,
      tab: W
    }) => {
      return await dP.uQnCg(hP, () => KP.sendMessage(n, t, W), 30000);
    },
    syncTaskState: async n => {
      const {
        key: W,
        state: c
      } = n;
      if (c) {
        uP.storage.session.set({
          [W]: c
        });
      } else {
        uP.storage.session.remove(W);
      }
    },
    closeOffscreen: async () => {
      await Gh.close();
      await uP.storage.session.clear();
    }
  };
  const vh = {
    getAuthData: async n => {
      try {
        const o = ((await uP.cookies.getAll({
          url: n.url
        })) || []).reduce((n, o) => {
          n[o.name] = o.value;
          return n;
        }, {});
        const e = n.id ? await fh.storageProxy.getStorage({
          tabId: n.id
        }) : {};
        const r = {
          cookie: o,
          storage: dP.wzkJZ(e, {})
        };
        if (n.frameUrl) {
          const t = ((await uP.cookies.getAll({
            url: n.frameUrl || ""
          })) || []).reduce((n, t) => {
            n[t.name] = t.value;
            return n;
          }, {});
          r.frame = {
            cookie: t
          };
        }
        return r;
      } catch (o) {
        return null;
      }
    },
    getFsCsrf: async ({
      domain: n
    }) => {
      const W = await uP.cookies.getAll({
        url: n
      });
      return W?.find(n => n.name === "_csrf_token")?.value || "";
    },
    ensureMainContentScriptInjected: async n => {
      await ph.ensureMainContentScriptInjected(n);
    },
    addDownloadTasks: async n => {
      const {
        tasks: e,
        sender: r
      } = n;
      if (r?.tab) {
        e.forEach(n => {
          n.tab = {
            tabId: r.tab.id,
            frameId: r.frameId
          };
        });
      }
      await bh.addTasks(e);
    },
    download: async n => {
      const {
        src: W,
        filename: c,
        headers: o
      } = n;
      return await uP.downloads.download({
        url: W,
        filename: c,
        headers: o
      });
    },
    openFile: async n => {
      const {
        id: W
      } = n;
      await uP.downloads.open(W);
    },
    openDir: async n => {
      const {
        id: W
      } = n;
      await uP.downloads.show(W);
    },
    heartbeat: async () => {}
  };
  function wh() {
    dP.ahvgX(RP, XP, vh);
    dP.uQnCg(RP, zP, Qh);
    fh.addContentService();
    fh.addOffscreenService();
  }
  class qh {
    sites = {
      fs: {
        domains: [dP.dQNIx, dP.hHDLT, dP.kKQJv, dP.Zkrwo, dP.EgEWV, dP.UdYNM, dP.yVslx, dP.bTEfa, dP.WKzdl],
        paths: [{
          pattern: dP.MfSaM,
          docType: dP.Eouyz
        }, {
          pattern: dP.XLyvm,
          docType: dP.BWUEW
        }, {
          pattern: dP.EKGDc,
          docType: dP.LvxiK
        }, {
          pattern: dP.SAidn,
          docType: dP.mxjld
        }, {
          pattern: dP.EqeeD,
          docType: dP.oefNm
        }, {
          pattern: dP.oamFw,
          docType: dP.AWpAv
        }, {
          pattern: dP.wBHyj,
          docType: dP.AWpAv
        }, {
          pattern: dP.GSNPR,
          docType: dP.Gpgud
        }, {
          pattern: dP.Rzffp,
          docType: dP.slTAn
        }, {
          pattern: dP.afPfH,
          tasks: [dP.xZGVp],
          docType: dP.CrvCL
        }]
      },
      yt: {
        domains: [dP.xwXnp, dP.nYSum],
        paths: [{
          pattern: dP.TGOxN,
          docType: dP.LvxiK
        }, {
          pattern: dP.YWQMQ,
          docType: dP.mxczo
        }]
      },
      sc: {
        domains: [dP.rfUAM],
        paths: [{
          pattern: dP.zbZJA,
          docType: dP.LvxiK
        }, {
          pattern: dP.SsFKp,
          docType: dP.igHTn
        }, {
          pattern: dP.CBcOD,
          docType: dP.igHTn
        }]
      },
      qq: {
        domains: [dP.MNgUE, dP.fARIZ],
        paths: [{
          pattern: dP.EUaIz,
          docType: dP.LvxiK
        }, {
          pattern: dP.kbvwL,
          docType: dP.BWUEW
        }, {
          pattern: dP.eOMFs,
          docType: dP.pezID
        }]
      },
      ks: {
        domains: [dP.hVxqI],
        paths: [{
          pattern: dP.yWBxJ,
          docType: dP.LvxiK
        }]
      }
    };
    match(n, t) {
      const c = (n, t, W) => ({
        success: n,
        message: t,
        data: W
      });
      const o = [dP.zuJda, dP.xZGVp];
      try {
        const e = new URL(n);
        for (const [n, r] of Object.entries(this.sites)) {
          const a = n;
          const s = r.domains.find(n => e.hostname.endsWith(n));
          if (s) {
            for (const n of r.paths) {
              const r = n.pattern;
              const d = new URLPattern({
                pathname: r
              });
              if (d.test(e)) {
                const r = d.exec(e);
                const i = r?.pathname.groups.id;
                if (!i) {
                  continue;
                }
                const u = n.tasks ? n.tasks : o;
                const m = {
                  id: i,
                  type: a,
                  docType: n.docType,
                  domain: e.hostname,
                  matchedDomain: s,
                  unionId: dP.KnNnV(Ph, a, i)
                };
                if (n.message) {
                  return dP.tWWsX(c, false, n.message, m);
                }
                if (t && !u.includes(t)) {
                  const n = gh[t].label;
                  const o = Sh[a].label;
                  return dP.CirjC(c, false, "当前" + o + "页面不支持" + n + "功能", m);
                }
                return dP.CirjC(c, true, "成功识别" + Sh[a].label + "页面", m);
              }
            }
          }
        }
      } catch {
        return dP.cVBXa(c, false, dP.BoLYg);
      }
      return dP.MzeXy(c, false, dP.BoLYg);
    }
    matchSite(n, t, W) {
      const o = this.match(n, W);
      if (o.success && dP.xZJQs(o.data.type, t)) {
        return {
          success: false,
          message: "该页面属于" + Sh[o.data.type].label + "，而非预期的" + Sh[t].label,
          data: o.data
        };
      } else {
        return o;
      }
    }
    matchMultiple(n, t) {
      const c = [];
      for (const o of n) {
        const n = this.match(o);
        if (n.success && n.data && (!t || t.includes(n.data.type))) {
          c.push({
            url: o,
            result: n
          });
        }
      }
      return c;
    }
    generateMatches() {
      const t = new Set();
      for (const W of Object.values(this.sites)) {
        for (const c of W.domains) {
          for (const o of W.paths) {
            const W = (dP.qSCkA(typeof o, dP.zlSbl) ? o : o.pattern).replace(/:[^\/]+/g, "*");
            const e = c.startsWith(".") ? "*" + c : c;
            t.add("*://" + e + W);
          }
        }
      }
      return Array.from(t);
    }
    getTask(n) {
      return gh[n];
    }
    getSite(n) {
      return Sh[n];
    }
    getAllDomains() {
      const c = new Map();
      Object.values(this.sites).forEach(o => {
        o.domains.forEach(W => {
          const r = W.startsWith(".");
          const a = r ? "my" + W : W;
          const s = r ? W.substring(1) : W;
          c.set(s, a);
        });
      });
      return Array.from(c.entries());
    }
    async updateRefererRules() {
      const t = this.getAllDomains();
      const W = uP.runtime.id;
      const c = t.map(([t, c], o) => ({
        id: o + 1,
        priority: 1,
        action: {
          type: uP.declarativeNetRequest.RuleActionType.MODIFY_HEADERS,
          requestHeaders: [{
            header: "Referer",
            operation: uP.declarativeNetRequest.HeaderOperation.SET,
            value: "https://" + c + "/"
          }, {
            header: "Origin",
            operation: uP.declarativeNetRequest.HeaderOperation.SET,
            value: "https://" + c
          }]
        },
        condition: {
          urlFilter: "||" + t,
          initiatorDomains: [W],
          resourceTypes: [uP.declarativeNetRequest.ResourceType.XMLHTTPREQUEST, uP.declarativeNetRequest.ResourceType.WEBSOCKET, uP.declarativeNetRequest.ResourceType.SUB_FRAME, uP.declarativeNetRequest.ResourceType.OTHER]
        }
      }));
      try {
        const t = (await uP.declarativeNetRequest.getDynamicRules()).map(n => n.id);
        await uP.declarativeNetRequest.updateDynamicRules({
          removeRuleIds: t,
          addRules: c
        });
      } catch (o) {}
    }
  }
  const Nh = new qh();
  class Fh {
    static async clearAll() {
      try {
        const t = await navigator.storage.getDirectory();
        for await (const [W] of t.entries()) {
          await t.removeEntry(W, {
            recursive: true
          });
        }
      } catch (t) {}
    }
    static async getUsage() {
      if (navigator.storage && navigator.storage.estimate) {
        return (await navigator.storage.estimate()).usage || 0;
      }
      return 0;
    }
  }
  const Vh = dP.sERWm(function (n) {
    if (dP.IenuI(n, null) || dP.iybus(typeof n, dP.TiAoN)) {
      return {
        main: n
      };
    } else {
      return n;
    }
  }, () => {
    const C = {
      Fumob: dP.yhAXX,
      AViqO: function (n, t) {
        return dP.Uaquz(n, t);
      },
      olyzj: dP.pxBjn,
      KZeBt: dP.obbGq,
      ZeorL: function (n, t) {
        return dP.jdJyY(n, t);
      },
      Eltfi: function (n, t) {
        return dP.fpxUy(n, t);
      },
      SIqQL: function (n, t) {
        return dP.eirVx(n, t);
      },
      kCqMn: dP.wZtOa,
      hzDve: dP.bsRMP
    };
    chrome.storage.session.setAccessLevel({
      accessLevel: dP.issEr
    });
    chrome.runtime.onInstalled.addListener(async n => {
      await Fh.clearAll();
    });
    chrome.runtime.onStartup.addListener(async () => {
      await Fh.clearAll();
    });
    Nh.updateRefererRules();
    Gh.ensureOffscreen();
    dP.klGjQ(wh);
    uP.tabs.onUpdated.addListener((n, t, W) => {
      C.AViqO(t.status, C.olyzj);
    });
  });
  const Lh = {
    debug: (...n) => {
      console.debug;
    },
    log: (...n) => {
      console.log;
    },
    warn: (...n) => {
      console.warn;
    },
    error: (...n) => {
      console.error;
    }
  };
  let Ih;
  try {
    dP.RgDVi(function () {});
    Ih = Vh.main();
    dP.NeTQQ(Ih, Promise);
  } catch (Hh) {
    Lh.error(dP.jVOcZ);
    throw Hh;
  }
  return Ih;
}();
