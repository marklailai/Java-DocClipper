var content = function () {
  "use strict";

  const e = globalThis.browser?.runtime?.id ? globalThis.browser : globalThis.chrome;
  async function t(t, n) {
    const s = e.runtime.getURL(t);
    const r = document.createElement("script");
    const o = e.runtime.getManifest().manifest_version === 2;
    if (o) {
      r.text = await fetch(s).then(e => e.text());
    } else {
      r.src = s;
    }
    const i = o ? undefined : function (e) {
      return new Promise((t, n) => {
        const s = () => {
          t();
          o();
        };
        const r = () => {
          n(new Error(`Failed to load script: ${e.src}`));
          o();
        };
        const o = () => {
          e.removeEventListener("load", s);
          e.removeEventListener("error", r);
        };
        e.addEventListener("load", s);
        e.addEventListener("error", r);
      });
    }(r);
    await n?.modifyScript?.(r);
    (document.head ?? document.documentElement).append(r);
    if (!n?.keepInDom) {
      r.remove();
    }
    await i;
    return {
      script: r
    };
  }
  const n = (...e) => {
    console.debug;
  };
  const s = (...e) => {
    console.warn;
  };
  const r = Symbol("null");
  let o = 0;
  class i extends Map {
    constructor(...e) {
      super();
      this._objectHashes = new WeakMap();
      this._symbolHashes = new Map();
      this._publicKeys = new Map();
      const [t] = e;
      if (t != null) {
        if (typeof t[Symbol.iterator] != "function") {
          throw new TypeError(typeof t + " is not iterable (cannot read property Symbol(Symbol.iterator))");
        }
        for (const [e, n] of t) {
          this.set(e, n);
        }
      }
    }
    _getPublicKeys(e, t = false) {
      if (!Array.isArray(e)) {
        throw new TypeError("The keys parameter must be an array");
      }
      const n = this._getPrivateKey(e, t);
      let s;
      if (n && this._publicKeys.has(n)) {
        s = this._publicKeys.get(n);
      } else if (t) {
        s = [...e];
        this._publicKeys.set(n, s);
      }
      return {
        privateKey: n,
        publicKey: s
      };
    }
    _getPrivateKey(e, t = false) {
      const n = [];
      for (const s of e) {
        const e = s === null ? r : s;
        let i;
        i = typeof e == "object" || typeof e == "function" ? "_objectHashes" : typeof e == "symbol" && "_symbolHashes";
        if (i) {
          if (this[i].has(e)) {
            n.push(this[i].get(e));
          } else {
            if (!t) {
              return false;
            }
            {
              const t = `@@mkm-ref-${o++}@@`;
              this[i].set(e, t);
              n.push(t);
            }
          }
        } else {
          n.push(e);
        }
      }
      return JSON.stringify(n);
    }
    set(e, t) {
      const {
        publicKey: n
      } = this._getPublicKeys(e, true);
      return super.set(n, t);
    }
    get(e) {
      const {
        publicKey: t
      } = this._getPublicKeys(e);
      return super.get(t);
    }
    has(e) {
      const {
        publicKey: t
      } = this._getPublicKeys(e);
      return super.has(t);
    }
    delete(e) {
      const {
        publicKey: t,
        privateKey: n
      } = this._getPublicKeys(e);
      return Boolean(t && super.delete(t) && this._publicKeys.delete(n));
    }
    clear() {
      super.clear();
      this._symbolHashes.clear();
      this._publicKeys.clear();
    }
    get [Symbol.toStringTag]() {
      return "ManyKeysMap";
    }
    get size() {
      return super.size;
    }
  }
  function a(e) {
    if (e === null || typeof e != "object") {
      return false;
    }
    const t = Object.getPrototypeOf(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.iterator in e) && (!(Symbol.toStringTag in e) || Object.prototype.toString.call(e) === "[object Module]");
  }
  function l(e, t, n = ".", s) {
    if (!a(t)) {
      return l(e, {}, n, s);
    }
    const r = {
      ...t
    };
    for (const o of Object.keys(e)) {
      if (o === "__proto__" || o === "constructor") {
        continue;
      }
      const t = e[o];
      if (t != null) {
        if (!s || !s(r, o, t, n)) {
          if (Array.isArray(t) && Array.isArray(r[o])) {
            r[o] = [...t, ...r[o]];
          } else if (a(t) && a(r[o])) {
            r[o] = l(t, r[o], (n ? `${n}.` : "") + o.toString(), s);
          } else {
            r[o] = t;
          }
        }
      }
    }
    return r;
  }
  const c = (...e) => e.reduce((e, t) => l(e, t, "", u), {});
  var u;
  const d = e => e !== null ? {
    isDetected: true,
    result: e
  } : {
    isDetected: false
  };
  const f = e => e === null ? {
    isDetected: true,
    result: null
  } : {
    isDetected: false
  };
  const p = new i();
  async function g({
    target: e,
    selector: t,
    detector: n,
    customMatcher: s
  }) {
    const r = s ? s(t) : e.querySelector(t);
    return await n(r);
  }
  const h = function (e) {
    const {
      defaultOptions: t
    } = e;
    return (e, n) => {
      const {
        target: s,
        unifyProcess: r,
        observeConfigs: o,
        detector: i,
        signal: a,
        customMatcher: l
      } = ((e, t) => c(e, t))(n, t);
      const u = [e, s, r, o, i, a, l];
      const d = p.get(u);
      if (r && d) {
        return d;
      }
      const f = new Promise(async (t, n) => {
        if (a?.aborted) {
          return n(a.reason);
        }
        const r = new MutationObserver(async n => {
          for (const o of n) {
            if (a?.aborted) {
              r.disconnect();
              break;
            }
            const n = await g({
              selector: e,
              target: s,
              detector: i,
              customMatcher: l
            });
            if (n.isDetected) {
              r.disconnect();
              t(n.result);
              break;
            }
          }
        });
        a?.addEventListener("abort", () => {
          r.disconnect();
          return n(a.reason);
        }, {
          once: true
        });
        const c = await g({
          selector: e,
          target: s,
          detector: i,
          customMatcher: l
        });
        if (c.isDetected) {
          return t(c.result);
        }
        r.observe(s, o);
      }).finally(() => {
        p.delete(u);
      });
      p.set(u, f);
      return f;
    };
  }({
    defaultOptions: {
      target: globalThis.document,
      unifyProcess: true,
      detector: d,
      observeConfigs: {
        childList: true,
        subtree: true,
        attributes: true
      },
      signal: undefined,
      customMatcher: undefined
    }
  });
  function m(e) {
    if (e.anchor == null) {
      return document.body;
    }
    let t = typeof e.anchor == "function" ? e.anchor() : e.anchor;
    if (typeof t == "string") {
      if (t.startsWith("/")) {
        return document.evaluate(t, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue ?? undefined;
      } else {
        return document.querySelector(t) ?? undefined;
      }
    } else {
      return t ?? undefined;
    }
  }
  function v(e, t) {
    let n;
    const r = () => {
      n?.stopAutoMount();
      n = undefined;
    };
    const o = () => {
      e.mount();
    };
    const i = e.remove;
    return {
      mount: o,
      remove: () => {
        r();
        e.remove();
      },
      autoMount: e => {
        if (n) {
          s("autoMount is already set.");
        }
        n = function (e, t) {
          const n = new AbortController();
          const s = "explicit_stop_auto_mount";
          const r = () => {
            n.abort(s);
            t.onStop?.();
          };
          let o = typeof t.anchor == "function" ? t.anchor() : t.anchor;
          if (o instanceof Element) {
            throw Error("autoMount and Element anchor option cannot be combined. Avoid passing `Element` directly or `() => Element` to the anchor.");
          }
          async function i(r) {
            let o = !!m(t);
            for (o && e.mount(); !n.signal.aborted;) {
              try {
                o = !!(await h(r ?? "body", {
                  customMatcher: () => m(t) ?? null,
                  detector: o ? f : d,
                  signal: n.signal
                }));
                if (o) {
                  e.mount();
                } else {
                  e.unmount();
                  if (t.once) {
                    e.stopAutoMount();
                  }
                }
              } catch (i) {
                if (n.signal.aborted && n.signal.reason === s) {
                  break;
                }
                throw i;
              }
            }
          }
          i(o);
          return {
            stopAutoMount: r
          };
        }({
          mount: o,
          unmount: i,
          stopAutoMount: r
        }, {
          ...t,
          ...e
        });
      }
    };
  }
  const y = /(\s*@(property|font-face)[\s\S]*?{[\s\S]*?})/gm;
  function b(e) {
    if (e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")) {
      return e.default;
    } else {
      return e;
    }
  }
  var x;
  var w;
  const A = b(function () {
    if (w) {
      return x;
    }
    w = 1;
    var e = /^[a-z](?:[\.0-9_a-z\xB7\xC0-\xD6\xD8-\xF6\xF8-\u037D\u037F-\u1FFF\u200C\u200D\u203F\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])*-(?:[\x2D\.0-9_a-z\xB7\xC0-\xD6\xD8-\xF6\xF8-\u037D\u037F-\u1FFF\u200C\u200D\u203F\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])*$/;
    return x = function (t) {
      return e.test(t);
    };
  }());
  var _ = ["article", "aside", "blockquote", "body", "div", "footer", "h1", "h2", "h3", "h4", "h5", "h6", "header", "main", "nav", "p", "section", "span"];
  function k(e) {
    t = this;
    n = null;
    s = function* () {
      const {
        name: t,
        mode: n = "closed",
        css: s,
        isolateEvents: r = false
      } = e;
      if (!_.includes(t) && !A(t)) {
        throw Error(`"${t}" cannot have a shadow root attached to it. It must be two words and kebab-case, with a few exceptions. See https://developer.mozilla.org/en-US/docs/Web/API/Element/attachShadow#elements_you_can_attach_a_shadow_to`);
      }
      const o = document.createElement(t);
      const i = o.attachShadow({
        mode: n
      });
      const a = document.createElement("html");
      const l = document.createElement("body");
      const c = document.createElement("head");
      if (s) {
        const e = document.createElement("style");
        e.textContent = "url" in s ? yield fetch(s.url).then(e => e.text()) : s.textContent;
        c.appendChild(e);
      }
      a.appendChild(c);
      a.appendChild(l);
      i.appendChild(a);
      if (r) {
        (Array.isArray(r) ? r : ["keydown", "keyup", "keypress"]).forEach(e => {
          l.addEventListener(e, e => e.stopPropagation());
        });
      }
      return {
        parentElement: o,
        shadow: i,
        isolatedElement: l
      };
    };
    return new Promise((e, r) => {
      var o = e => {
        try {
          a(s.next(e));
        } catch (t) {
          r(t);
        }
      };
      var i = e => {
        try {
          a(s.throw(e));
        } catch (t) {
          r(t);
        }
      };
      var a = t => t.done ? e(t.value) : Promise.resolve(t.value).then(o, i);
      a((s = s.apply(t, n)).next());
    });
    var t;
    var n;
    var s;
  }
  async function C(t, n) {
    const r = Math.random().toString(36).substring(2, 15);
    const o = [];
    if (!n.inheritStyles) {
      o.push("/* WXT Shadow Root Reset */ :host{all:initial !important;}");
    }
    if (n.css) {
      o.push(n.css);
    }
    if (t.options?.cssInjectionMode === "ui") {
      const t = await async function () {
        const t = e.runtime.getURL("/client/runtime.css");
        try {
          return await (await fetch(t)).text();
        } catch (n) {
          s(`Failed to load styles @ ${t}. Did you forget to import the stylesheet in your entrypoint?`, n);
          return "";
        }
      }();
      o.push(t.replaceAll(":root", ":host"));
    }
    const {
      shadowCss: i,
      documentCss: a
    } = function (e) {
      return {
        documentCss: Array.from(e.matchAll(y), e => e[0]).join("").trim(),
        shadowCss: e.replace(y, "").trim()
      };
    }(o.join("\n").trim());
    const {
      isolatedElement: l,
      parentElement: c,
      shadow: u
    } = await k({
      name: n.name,
      css: {
        textContent: i
      },
      mode: n.mode ?? "open",
      isolateEvents: n.isolateEvents
    });
    let d;
    const f = () => {
      n.onRemove?.(d);
      c.remove();
      document.querySelector(`style[wxt-shadow-root-document-styles="${r}"]`)?.remove();
      while (l.lastChild) {
        l.removeChild(l.lastChild);
      }
      d = undefined;
    };
    const p = v({
      mount: () => {
        (function (e, t) {
          const n = m(t);
          if (n == null) {
            throw Error("Failed to mount content script UI: could not find anchor element");
          }
          switch (t.append) {
            case undefined:
            case "last":
              n.append(e);
              break;
            case "first":
              n.prepend(e);
              break;
            case "replace":
              n.replaceWith(e);
              break;
            case "after":
              n.parentElement?.insertBefore(e, n.nextElementSibling);
              break;
            case "before":
              n.parentElement?.insertBefore(e, n);
              break;
            default:
              t.append(n, e);
          }
        })(c, n);
        (function (e, t, n) {
          if (n.position !== "inline") {
            if (n.zIndex != null) {
              e.style.zIndex = String(n.zIndex);
            }
            e.style.overflow = "visible";
            e.style.position = "relative";
            e.style.width = "0";
            e.style.height = "0";
            e.style.display = "block";
            if (t) {
              if (n.position === "overlay") {
                t.style.position = "absolute";
                if (n.alignment?.startsWith("bottom-")) {
                  t.style.bottom = "0";
                } else {
                  t.style.top = "0";
                }
                if (n.alignment?.endsWith("-right")) {
                  t.style.right = "0";
                } else {
                  t.style.left = "0";
                }
              } else {
                t.style.position = "fixed";
                t.style.top = "0";
                t.style.bottom = "0";
                t.style.left = "0";
                t.style.right = "0";
              }
            }
          }
        })(c, u.querySelector("html"), n);
        if (a && !document.querySelector(`style[wxt-shadow-root-document-styles="${r}"]`)) {
          const e = document.createElement("style");
          e.textContent = a;
          e.setAttribute("wxt-shadow-root-document-styles", r);
          (document.head ?? document.body).append(e);
        }
        d = n.onMount(l, u, c);
      },
      remove: f
    }, n);
    t.onInvalidated(f);
    return {
      shadow: u,
      shadowHost: c,
      uiContainer: l,
      ...p,
      get mounted() {
        return d;
      }
    };
  }
  function S(e) {
    const t = Object.create(null);
    for (const n of e.split(",")) {
      t[n] = 1;
    }
    return e => e in t;
  }
  const E = {};
  const T = [];
  const M = () => {};
  const P = () => false;
  const F = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97);
  const O = e => e.startsWith("onUpdate:");
  const j = Object.assign;
  const I = (e, t) => {
    const n = e.indexOf(t);
    if (n > -1) {
      e.splice(n, 1);
    }
  };
  const R = Object.prototype.hasOwnProperty;
  const D = (e, t) => R.call(e, t);
  const $ = Array.isArray;
  const N = e => K(e) === "[object Map]";
  const L = e => K(e) === "[object Set]";
  const U = e => K(e) === "[object Date]";
  const V = e => typeof e == "function";
  const B = e => typeof e == "string";
  const q = e => typeof e == "symbol";
  const W = e => e !== null && typeof e == "object";
  const H = e => (W(e) || V(e)) && V(e.then) && V(e.catch);
  const z = Object.prototype.toString;
  const K = e => z.call(e);
  const J = e => K(e) === "[object Object]";
  const G = e => B(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e;
  const Z = S(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
  const Y = e => {
    const t = Object.create(null);
    return n => t[n] ||= e(n);
  };
  const X = /-\w/g;
  const Q = Y(e => e.replace(X, e => e.slice(1).toUpperCase()));
  const ee = /\B([A-Z])/g;
  const te = Y(e => e.replace(ee, "-$1").toLowerCase());
  const ne = Y(e => e.charAt(0).toUpperCase() + e.slice(1));
  const se = Y(e => e ? `on${ne(e)}` : "");
  const re = (e, t) => !Object.is(e, t);
  const oe = (e, ...t) => {
    for (let n = 0; n < e.length; n++) {
      e[n](...t);
    }
  };
  const ie = (e, t, n, s = false) => {
    Object.defineProperty(e, t, {
      configurable: true,
      enumerable: false,
      writable: s,
      value: n
    });
  };
  const ae = e => {
    const t = parseFloat(e);
    if (isNaN(t)) {
      return e;
    } else {
      return t;
    }
  };
  let le;
  const ce = () => le ||= typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : typeof window != "undefined" ? window : typeof global != "undefined" ? global : {};
  function ue(e) {
    if ($(e)) {
      const t = {};
      for (let n = 0; n < e.length; n++) {
        const s = e[n];
        const r = B(s) ? ge(s) : ue(s);
        if (r) {
          for (const e in r) {
            t[e] = r[e];
          }
        }
      }
      return t;
    }
    if (B(e) || W(e)) {
      return e;
    }
  }
  const de = /;(?![^(]*\))/g;
  const fe = /:([^]+)/;
  const pe = /\/\*[^]*?\*\//g;
  function ge(e) {
    const t = {};
    e.replace(pe, "").split(de).forEach(e => {
      if (e) {
        const n = e.split(fe);
        if (n.length > 1) {
          t[n[0].trim()] = n[1].trim();
        }
      }
    });
    return t;
  }
  function he(e) {
    let t = "";
    if (B(e)) {
      t = e;
    } else if ($(e)) {
      for (let n = 0; n < e.length; n++) {
        const s = he(e[n]);
        if (s) {
          t += s + " ";
        }
      }
    } else if (W(e)) {
      for (const n in e) {
        if (e[n]) {
          t += n + " ";
        }
      }
    }
    return t.trim();
  }
  const me = S("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly");
  function ve(e) {
    return !!e || e === "";
  }
  function ye(e, t) {
    if (e === t) {
      return true;
    }
    let n = U(e);
    let s = U(t);
    if (n || s) {
      return !!n && !!s && e.getTime() === t.getTime();
    }
    n = q(e);
    s = q(t);
    if (n || s) {
      return e === t;
    }
    n = $(e);
    s = $(t);
    if (n || s) {
      return !!n && !!s && function (e, t) {
        if (e.length !== t.length) {
          return false;
        }
        let n = true;
        for (let s = 0; n && s < e.length; s++) {
          n = ye(e[s], t[s]);
        }
        return n;
      }(e, t);
    }
    n = W(e);
    s = W(t);
    if (n || s) {
      if (!n || !s) {
        return false;
      }
      if (Object.keys(e).length !== Object.keys(t).length) {
        return false;
      }
      for (const n in e) {
        const s = e.hasOwnProperty(n);
        const r = t.hasOwnProperty(n);
        if (s && !r || !s && r || !ye(e[n], t[n])) {
          return false;
        }
      }
    }
    return String(e) === String(t);
  }
  function be(e, t) {
    return e.findIndex(e => ye(e, t));
  }
  const xe = e => !!e && e.__v_isRef === true;
  const we = e => B(e) ? e : e == null ? "" : $(e) || W(e) && (e.toString === z || !V(e.toString)) ? xe(e) ? we(e.value) : JSON.stringify(e, Ae, 2) : String(e);
  const Ae = (e, t) => xe(t) ? Ae(e, t.value) : N(t) ? {
    [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], s) => {
      e[_e(t, s) + " =>"] = n;
      return e;
    }, {})
  } : L(t) ? {
    [`Set(${t.size})`]: [...t.values()].map(e => _e(e))
  } : q(t) ? _e(t) : !W(t) || $(t) || J(t) ? t : String(t);
  const _e = (e, t = "") => {
    if (q(e)) {
      return `Symbol(${e.description ?? t})`;
    } else {
      return e;
    }
  };
  let ke;
  let Ce;
  class Se {
    constructor(e = false) {
      this.detached = e;
      this._active = true;
      this._on = 0;
      this.effects = [];
      this.cleanups = [];
      this._isPaused = false;
      this._warnOnRun = true;
      this.__v_skip = true;
      if (!e && ke) {
        if (ke.active) {
          this.parent = ke;
          this.index = (ke.scopes ||= []).push(this) - 1;
        } else {
          this._active = false;
          this._warnOnRun = false;
        }
      }
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        let e;
        let t;
        this._isPaused = true;
        if (this.scopes) {
          e = 0;
          t = this.scopes.length;
          for (; e < t; e++) {
            this.scopes[e].pause();
          }
        }
        e = 0;
        t = this.effects.length;
        for (; e < t; e++) {
          this.effects[e].pause();
        }
      }
    }
    resume() {
      if (this._active && this._isPaused) {
        let e;
        let t;
        this._isPaused = false;
        if (this.scopes) {
          e = 0;
          t = this.scopes.length;
          for (; e < t; e++) {
            this.scopes[e].resume();
          }
        }
        e = 0;
        t = this.effects.length;
        for (; e < t; e++) {
          this.effects[e].resume();
        }
      }
    }
    run(e) {
      if (this._active) {
        const t = ke;
        try {
          ke = this;
          return e();
        } finally {
          ke = t;
        }
      }
    }
    on() {
      if (++this._on === 1) {
        this.prevScope = ke;
        ke = this;
      }
    }
    off() {
      if (this._on > 0 && --this._on === 0) {
        if (ke === this) {
          ke = this.prevScope;
        } else {
          let e = ke;
          while (e) {
            if (e.prevScope === this) {
              e.prevScope = this.prevScope;
              break;
            }
            e = e.prevScope;
          }
        }
        this.prevScope = undefined;
      }
    }
    stop(e) {
      if (this._active) {
        let t;
        let n;
        this._active = false;
        t = 0;
        n = this.effects.length;
        for (; t < n; t++) {
          this.effects[t].stop();
        }
        this.effects.length = 0;
        t = 0;
        n = this.cleanups.length;
        for (; t < n; t++) {
          this.cleanups[t]();
        }
        this.cleanups.length = 0;
        if (this.scopes) {
          t = 0;
          n = this.scopes.length;
          for (; t < n; t++) {
            this.scopes[t].stop(true);
          }
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !e) {
          const e = this.parent.scopes.pop();
          if (e && e !== this) {
            this.parent.scopes[this.index] = e;
            e.index = this.index;
          }
        }
        this.parent = undefined;
      }
    }
  }
  const Ee = new WeakSet();
  class Te {
    constructor(e) {
      this.fn = e;
      this.deps = undefined;
      this.depsTail = undefined;
      this.flags = 5;
      this.next = undefined;
      this.cleanup = undefined;
      this.scheduler = undefined;
      if (ke) {
        if (ke.active) {
          ke.effects.push(this);
        } else {
          this.flags &= -2;
        }
      }
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      if (this.flags & 64) {
        this.flags &= -65;
        if (Ee.has(this)) {
          Ee.delete(this);
          this.trigger();
        }
      }
    }
    notify() {
      if ((!(this.flags & 2) || !!(this.flags & 32)) && !(this.flags & 8)) {
        Oe(this);
      }
    }
    run() {
      if (!(this.flags & 1)) {
        return this.fn();
      }
      this.flags |= 2;
      He(this);
      Re(this);
      const e = Ce;
      const t = Ve;
      Ce = this;
      Ve = true;
      try {
        return this.fn();
      } finally {
        De(this);
        Ce = e;
        Ve = t;
        this.flags &= -3;
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let e = this.deps; e; e = e.nextDep) {
          Le(e);
        }
        this.deps = this.depsTail = undefined;
        He(this);
        if (this.onStop) {
          this.onStop();
        }
        this.flags &= -2;
      }
    }
    trigger() {
      if (this.flags & 64) {
        Ee.add(this);
      } else if (this.scheduler) {
        this.scheduler();
      } else {
        this.runIfDirty();
      }
    }
    runIfDirty() {
      if ($e(this)) {
        this.run();
      }
    }
    get dirty() {
      return $e(this);
    }
  }
  let Me;
  let Pe;
  let Fe = 0;
  function Oe(e, t = false) {
    e.flags |= 8;
    if (t) {
      e.next = Pe;
      Pe = e;
      return;
    }
    e.next = Me;
    Me = e;
  }
  function je() {
    Fe++;
  }
  function Ie() {
    if (--Fe > 0) {
      return;
    }
    if (Pe) {
      let e = Pe;
      for (Pe = undefined; e;) {
        const t = e.next;
        e.next = undefined;
        e.flags &= -9;
        e = t;
      }
    }
    let e;
    while (Me) {
      let n = Me;
      for (Me = undefined; n;) {
        const s = n.next;
        n.next = undefined;
        n.flags &= -9;
        if (n.flags & 1) {
          try {
            n.trigger();
          } catch (t) {
            e ||= t;
          }
        }
        n = s;
      }
    }
    if (e) {
      throw e;
    }
  }
  function Re(e) {
    for (let t = e.deps; t; t = t.nextDep) {
      t.version = -1;
      t.prevActiveLink = t.dep.activeLink;
      t.dep.activeLink = t;
    }
  }
  function De(e) {
    let t;
    let n = e.depsTail;
    let s = n;
    while (s) {
      const e = s.prevDep;
      if (s.version === -1) {
        if (s === n) {
          n = e;
        }
        Le(s);
        Ue(s);
      } else {
        t = s;
      }
      s.dep.activeLink = s.prevActiveLink;
      s.prevActiveLink = undefined;
      s = e;
    }
    e.deps = t;
    e.depsTail = n;
  }
  function $e(e) {
    for (let t = e.deps; t; t = t.nextDep) {
      if (t.dep.version !== t.version || t.dep.computed && (Ne(t.dep.computed) || t.dep.version !== t.version)) {
        return true;
      }
    }
    return !!e._dirty;
  }
  function Ne(e) {
    if (e.flags & 4 && !(e.flags & 16)) {
      return;
    }
    e.flags &= -17;
    if (e.globalVersion === ze) {
      return;
    }
    e.globalVersion = ze;
    if (!e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !$e(e))) {
      return;
    }
    e.flags |= 2;
    const t = e.dep;
    const n = Ce;
    const s = Ve;
    Ce = e;
    Ve = true;
    try {
      Re(e);
      const n = e.fn(e._value);
      if (t.version === 0 || re(n, e._value)) {
        e.flags |= 128;
        e._value = n;
        t.version++;
      }
    } catch (r) {
      t.version++;
      throw r;
    } finally {
      Ce = n;
      Ve = s;
      De(e);
      e.flags &= -3;
    }
  }
  function Le(e, t = false) {
    const {
      dep: n,
      prevSub: s,
      nextSub: r
    } = e;
    if (s) {
      s.nextSub = r;
      e.prevSub = undefined;
    }
    if (r) {
      r.prevSub = s;
      e.nextSub = undefined;
    }
    if (n.subs === e && (n.subs = s, !s && n.computed)) {
      n.computed.flags &= -5;
      for (let e = n.computed.deps; e; e = e.nextDep) {
        Le(e, true);
      }
    }
    if (!t && ! --n.sc && !!n.map) {
      n.map.delete(n.key);
    }
  }
  function Ue(e) {
    const {
      prevDep: t,
      nextDep: n
    } = e;
    if (t) {
      t.nextDep = n;
      e.prevDep = undefined;
    }
    if (n) {
      n.prevDep = t;
      e.nextDep = undefined;
    }
  }
  let Ve = true;
  const Be = [];
  function qe() {
    Be.push(Ve);
    Ve = false;
  }
  function We() {
    const e = Be.pop();
    Ve = e === undefined || e;
  }
  function He(e) {
    const {
      cleanup: t
    } = e;
    e.cleanup = undefined;
    if (t) {
      const e = Ce;
      Ce = undefined;
      try {
        t();
      } finally {
        Ce = e;
      }
    }
  }
  let ze = 0;
  class Ke {
    constructor(e, t) {
      this.sub = e;
      this.dep = t;
      this.version = t.version;
      this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = undefined;
    }
  }
  class Je {
    constructor(e) {
      this.computed = e;
      this.version = 0;
      this.activeLink = undefined;
      this.subs = undefined;
      this.map = undefined;
      this.key = undefined;
      this.sc = 0;
      this.__v_skip = true;
    }
    track(e) {
      if (!Ce || !Ve || Ce === this.computed) {
        return;
      }
      let t = this.activeLink;
      if (t === undefined || t.sub !== Ce) {
        t = this.activeLink = new Ke(Ce, this);
        if (Ce.deps) {
          t.prevDep = Ce.depsTail;
          Ce.depsTail.nextDep = t;
          Ce.depsTail = t;
        } else {
          Ce.deps = Ce.depsTail = t;
        }
        Ge(t);
      } else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
        const e = t.nextDep;
        e.prevDep = t.prevDep;
        if (t.prevDep) {
          t.prevDep.nextDep = e;
        }
        t.prevDep = Ce.depsTail;
        t.nextDep = undefined;
        Ce.depsTail.nextDep = t;
        Ce.depsTail = t;
        if (Ce.deps === t) {
          Ce.deps = e;
        }
      }
      return t;
    }
    trigger(e) {
      this.version++;
      ze++;
      this.notify(e);
    }
    notify(e) {
      je();
      try {
        0;
        for (let e = this.subs; e; e = e.prevSub) {
          if (e.sub.notify()) {
            e.sub.dep.notify();
          }
        }
      } finally {
        Ie();
      }
    }
  }
  function Ge(e) {
    e.dep.sc++;
    if (e.sub.flags & 4) {
      const t = e.dep.computed;
      if (t && !e.dep.subs) {
        t.flags |= 20;
        for (let e = t.deps; e; e = e.nextDep) {
          Ge(e);
        }
      }
      const n = e.dep.subs;
      if (n !== e) {
        e.prevSub = n;
        if (n) {
          n.nextSub = e;
        }
      }
      e.dep.subs = e;
    }
  }
  const Ze = new WeakMap();
  const Ye = Symbol("");
  const Xe = Symbol("");
  const Qe = Symbol("");
  function et(e, t, n) {
    if (Ve && Ce) {
      let t = Ze.get(e);
      if (!t) {
        Ze.set(e, t = new Map());
      }
      let s = t.get(n);
      if (!s) {
        t.set(n, s = new Je());
        s.map = t;
        s.key = n;
      }
      s.track();
    }
  }
  function tt(e, t, n, s, r, o) {
    const i = Ze.get(e);
    if (!i) {
      ze++;
      return;
    }
    const a = e => {
      if (e) {
        e.trigger();
      }
    };
    je();
    if (t === "clear") {
      i.forEach(a);
    } else {
      const r = $(e);
      const o = r && G(n);
      if (r && n === "length") {
        const e = Number(s);
        i.forEach((t, n) => {
          if (n === "length" || n === Qe || !q(n) && n >= e) {
            a(t);
          }
        });
      } else {
        if (n !== undefined || i.has(undefined)) {
          a(i.get(n));
        }
        if (o) {
          a(i.get(Qe));
        }
        switch (t) {
          case "add":
            if (r) {
              if (o) {
                a(i.get("length"));
              }
            } else {
              a(i.get(Ye));
              if (N(e)) {
                a(i.get(Xe));
              }
            }
            break;
          case "delete":
            if (!r) {
              a(i.get(Ye));
              if (N(e)) {
                a(i.get(Xe));
              }
            }
            break;
          case "set":
            if (N(e)) {
              a(i.get(Ye));
            }
        }
      }
    }
    Ie();
  }
  function nt(e) {
    const t = Vt(e);
    if (t === e) {
      return t;
    } else {
      et(t, 0, Qe);
      if (Lt(e)) {
        return t;
      } else {
        return t.map(Bt);
      }
    }
  }
  function st(e) {
    et(e = Vt(e), 0, Qe);
    return e;
  }
  function rt(e, t) {
    if (Nt(e)) {
      return qt($t(e) ? Bt(t) : t);
    } else {
      return Bt(t);
    }
  }
  const ot = {
    __proto__: null,
    [Symbol.iterator]() {
      return it(this, Symbol.iterator, e => rt(this, e));
    },
    concat(...e) {
      return nt(this).concat(...e.map(e => $(e) ? nt(e) : e));
    },
    entries() {
      return it(this, "entries", e => {
        e[1] = rt(this, e[1]);
        return e;
      });
    },
    every(e, t) {
      return lt(this, "every", e, t, undefined, arguments);
    },
    filter(e, t) {
      return lt(this, "filter", e, t, e => e.map(e => rt(this, e)), arguments);
    },
    find(e, t) {
      return lt(this, "find", e, t, e => rt(this, e), arguments);
    },
    findIndex(e, t) {
      return lt(this, "findIndex", e, t, undefined, arguments);
    },
    findLast(e, t) {
      return lt(this, "findLast", e, t, e => rt(this, e), arguments);
    },
    findLastIndex(e, t) {
      return lt(this, "findLastIndex", e, t, undefined, arguments);
    },
    forEach(e, t) {
      return lt(this, "forEach", e, t, undefined, arguments);
    },
    includes(...e) {
      return ut(this, "includes", e);
    },
    indexOf(...e) {
      return ut(this, "indexOf", e);
    },
    join(e) {
      return nt(this).join(e);
    },
    lastIndexOf(...e) {
      return ut(this, "lastIndexOf", e);
    },
    map(e, t) {
      return lt(this, "map", e, t, undefined, arguments);
    },
    pop() {
      return dt(this, "pop");
    },
    push(...e) {
      return dt(this, "push", e);
    },
    reduce(e, ...t) {
      return ct(this, "reduce", e, t);
    },
    reduceRight(e, ...t) {
      return ct(this, "reduceRight", e, t);
    },
    shift() {
      return dt(this, "shift");
    },
    some(e, t) {
      return lt(this, "some", e, t, undefined, arguments);
    },
    splice(...e) {
      return dt(this, "splice", e);
    },
    toReversed() {
      return nt(this).toReversed();
    },
    toSorted(e) {
      return nt(this).toSorted(e);
    },
    toSpliced(...e) {
      return nt(this).toSpliced(...e);
    },
    unshift(...e) {
      return dt(this, "unshift", e);
    },
    values() {
      return it(this, "values", e => rt(this, e));
    }
  };
  function it(e, t, n) {
    const s = st(e);
    const r = s[t]();
    if (s !== e && !Lt(e)) {
      r._next = r.next;
      r.next = () => {
        const e = r._next();
        if (!e.done) {
          e.value = n(e.value);
        }
        return e;
      };
    }
    return r;
  }
  const at = Array.prototype;
  function lt(e, t, n, s, r, o) {
    const i = st(e);
    const a = i !== e && !Lt(e);
    const l = i[t];
    if (l !== at[t]) {
      const t = l.apply(e, o);
      if (a) {
        return Bt(t);
      } else {
        return t;
      }
    }
    let c = n;
    if (i !== e) {
      if (a) {
        c = function (t, s) {
          return n.call(this, rt(e, t), s, e);
        };
      } else if (n.length > 2) {
        c = function (t, s) {
          return n.call(this, t, s, e);
        };
      }
    }
    const u = l.call(i, c, s);
    if (a && r) {
      return r(u);
    } else {
      return u;
    }
  }
  function ct(e, t, n, s) {
    const r = st(e);
    let o = n;
    let i = false;
    if (r !== e) {
      if (r !== e && !Lt(e)) {
        i = s.length === 0;
        o = function (t, s, r) {
          if (i) {
            i = false;
            t = rt(e, t);
          }
          return n.call(this, t, rt(e, s), r, e);
        };
      } else if (n.length > 3) {
        o = function (t, s, r) {
          return n.call(this, t, s, r, e);
        };
      }
    }
    const a = r[t](o, ...s);
    if (i) {
      return rt(e, a);
    } else {
      return a;
    }
  }
  function ut(e, t, n) {
    const s = Vt(e);
    et(s, 0, Qe);
    const r = s[t](...n);
    if (r !== -1 && r !== false || !Ut(n[0])) {
      return r;
    } else {
      n[0] = Vt(n[0]);
      return s[t](...n);
    }
  }
  function dt(e, t, n = []) {
    qe();
    je();
    const s = Vt(e)[t].apply(e, n);
    Ie();
    We();
    return s;
  }
  const ft = S("__proto__,__v_isRef,__isVue");
  const pt = new Set(Object.getOwnPropertyNames(Symbol).filter(e => e !== "arguments" && e !== "caller").map(e => Symbol[e]).filter(q));
  function gt(e) {
    if (!q(e)) {
      e = String(e);
    }
    const t = Vt(this);
    et(t, 0, e);
    return t.hasOwnProperty(e);
  }
  class ht {
    constructor(e = false, t = false) {
      this._isReadonly = e;
      this._isShallow = t;
    }
    get(e, t, n) {
      if (t === "__v_skip") {
        return e.__v_skip;
      }
      const s = this._isReadonly;
      const r = this._isShallow;
      if (t === "__v_isReactive") {
        return !s;
      }
      if (t === "__v_isReadonly") {
        return s;
      }
      if (t === "__v_isShallow") {
        return r;
      }
      if (t === "__v_raw") {
        if (n === (s ? r ? Ot : Ft : r ? Pt : Mt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n)) {
          return e;
        } else {
          return undefined;
        }
      }
      const o = $(e);
      if (!s) {
        let e;
        if (o && (e = ot[t])) {
          return e;
        }
        if (t === "hasOwnProperty") {
          return gt;
        }
      }
      const i = Reflect.get(e, t, Wt(e) ? e : n);
      if (q(t) ? pt.has(t) : ft(t)) {
        return i;
      }
      if (!s) {
        et(e, 0, t);
      }
      if (r) {
        return i;
      }
      if (Wt(i)) {
        const e = o && G(t) ? i : i.value;
        if (s && W(e)) {
          return Rt(e);
        } else {
          return e;
        }
      }
      if (W(i)) {
        if (s) {
          return Rt(i);
        } else {
          return jt(i);
        }
      } else {
        return i;
      }
    }
  }
  class mt extends ht {
    constructor(e = false) {
      super(false, e);
    }
    set(e, t, n, s) {
      let r = e[t];
      const o = $(e) && G(t);
      if (!this._isShallow) {
        const e = Nt(r);
        if (!Lt(n) && !Nt(n)) {
          r = Vt(r);
          n = Vt(n);
        }
        if (!o && Wt(r) && !Wt(n)) {
          if (!e) {
            r.value = n;
          }
          return true;
        }
      }
      const i = o ? Number(t) < e.length : D(e, t);
      const a = Reflect.set(e, t, n, Wt(e) ? e : s);
      if (e === Vt(s)) {
        if (i) {
          if (re(n, r)) {
            tt(e, "set", t, n);
          }
        } else {
          tt(e, "add", t, n);
        }
      }
      return a;
    }
    deleteProperty(e, t) {
      const n = D(e, t);
      e[t];
      const s = Reflect.deleteProperty(e, t);
      if (s && n) {
        tt(e, "delete", t, undefined);
      }
      return s;
    }
    has(e, t) {
      const n = Reflect.has(e, t);
      if (!q(t) || !pt.has(t)) {
        et(e, 0, t);
      }
      return n;
    }
    ownKeys(e) {
      et(e, 0, $(e) ? "length" : Ye);
      return Reflect.ownKeys(e);
    }
  }
  class vt extends ht {
    constructor(e = false) {
      super(true, e);
    }
    set(e, t) {
      return true;
    }
    deleteProperty(e, t) {
      return true;
    }
  }
  const yt = new mt();
  const bt = new vt();
  const xt = new mt(true);
  const wt = e => e;
  const At = e => Reflect.getPrototypeOf(e);
  function _t(e) {
    return function (...t) {
      return e !== "delete" && (e === "clear" ? undefined : this);
    };
  }
  function kt(e, t) {
    const n = {
      get(n) {
        const s = this.__v_raw;
        const r = Vt(s);
        const o = Vt(n);
        if (!e) {
          if (re(n, o)) {
            et(r, 0, n);
          }
          et(r, 0, o);
        }
        const {
          has: i
        } = At(r);
        const a = t ? wt : e ? qt : Bt;
        if (i.call(r, n)) {
          return a(s.get(n));
        } else if (i.call(r, o)) {
          return a(s.get(o));
        } else {
          if (s !== r) {
            s.get(n);
          }
          return;
        }
      },
      get size() {
        const t = this.__v_raw;
        if (!e) {
          et(Vt(t), 0, Ye);
        }
        return t.size;
      },
      has(t) {
        const n = this.__v_raw;
        const s = Vt(n);
        const r = Vt(t);
        if (!e) {
          if (re(t, r)) {
            et(s, 0, t);
          }
          et(s, 0, r);
        }
        if (t === r) {
          return n.has(t);
        } else {
          return n.has(t) || n.has(r);
        }
      },
      forEach(n, s) {
        const r = this;
        const o = r.__v_raw;
        const i = t ? wt : e ? qt : Bt;
        if (!e) {
          et(Vt(o), 0, Ye);
        }
        return o.forEach((e, t) => n.call(s, i(e), i(t), r));
      }
    };
    j(n, e ? {
      add: _t("add"),
      set: _t("set"),
      delete: _t("delete"),
      clear: _t("clear")
    } : {
      add(e) {
        const n = Vt(this);
        const s = At(n);
        const r = Vt(e);
        const o = t || Lt(e) || Nt(e) ? e : r;
        if (!s.has.call(n, o) && (!re(e, o) || !s.has.call(n, e)) && (!re(r, o) || !s.has.call(n, r))) {
          n.add(o);
          tt(n, "add", o, o);
        }
        return this;
      },
      set(e, n) {
        if (!t && !Lt(n) && !Nt(n)) {
          n = Vt(n);
        }
        const s = Vt(this);
        const {
          has: r,
          get: o
        } = At(s);
        let i = r.call(s, e);
        if (!i) {
          e = Vt(e);
          i = r.call(s, e);
        }
        const a = o.call(s, e);
        s.set(e, n);
        if (i) {
          if (re(n, a)) {
            tt(s, "set", e, n);
          }
        } else {
          tt(s, "add", e, n);
        }
        return this;
      },
      delete(e) {
        const t = Vt(this);
        const {
          has: n,
          get: s
        } = At(t);
        let r = n.call(t, e);
        if (!r) {
          e = Vt(e);
          r = n.call(t, e);
        }
        if (s) {
          s.call(t, e);
        }
        const o = t.delete(e);
        if (r) {
          tt(t, "delete", e, undefined);
        }
        return o;
      },
      clear() {
        const e = Vt(this);
        const t = e.size !== 0;
        const n = e.clear();
        if (t) {
          tt(e, "clear", undefined, undefined);
        }
        return n;
      }
    });
    ["keys", "values", "entries", Symbol.iterator].forEach(s => {
      n[s] = function (e, t, n) {
        return function (...s) {
          const r = this.__v_raw;
          const o = Vt(r);
          const i = N(o);
          const a = e === "entries" || e === Symbol.iterator && i;
          const l = e === "keys" && i;
          const c = r[e](...s);
          const u = n ? wt : t ? qt : Bt;
          if (!t) {
            et(o, 0, l ? Xe : Ye);
          }
          return j(Object.create(c), {
            next() {
              const {
                value: e,
                done: t
              } = c.next();
              if (t) {
                return {
                  value: e,
                  done: t
                };
              } else {
                return {
                  value: a ? [u(e[0]), u(e[1])] : u(e),
                  done: t
                };
              }
            }
          });
        };
      }(s, e, t);
    });
    return n;
  }
  function Ct(e, t) {
    const n = kt(e, t);
    return (t, s, r) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? t : Reflect.get(D(n, s) && s in t ? n : t, s, r);
  }
  const St = {
    get: Ct(false, false)
  };
  const Et = {
    get: Ct(false, true)
  };
  const Tt = {
    get: Ct(true, false)
  };
  const Mt = new WeakMap();
  const Pt = new WeakMap();
  const Ft = new WeakMap();
  const Ot = new WeakMap();
  function jt(e) {
    if (Nt(e)) {
      return e;
    } else {
      return Dt(e, false, yt, St, Mt);
    }
  }
  function It(e) {
    return Dt(e, false, xt, Et, Pt);
  }
  function Rt(e) {
    return Dt(e, true, bt, Tt, Ft);
  }
  function Dt(e, t, n, s, r) {
    if (!W(e)) {
      return e;
    }
    if (e.__v_raw && (!t || !e.__v_isReactive)) {
      return e;
    }
    if (e.__v_skip || !Object.isExtensible(e)) {
      return e;
    }
    const o = r.get(e);
    if (o) {
      return o;
    }
    const i = function (e) {
      switch (e) {
        case "Object":
        case "Array":
          return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
          return 2;
        default:
          return 0;
      }
    }(K(e).slice(8, -1));
    if (i === 0) {
      return e;
    }
    const a = new Proxy(e, i === 2 ? s : n);
    r.set(e, a);
    return a;
  }
  function $t(e) {
    if (Nt(e)) {
      return $t(e.__v_raw);
    } else {
      return !!e && !!e.__v_isReactive;
    }
  }
  function Nt(e) {
    return !!e && !!e.__v_isReadonly;
  }
  function Lt(e) {
    return !!e && !!e.__v_isShallow;
  }
  function Ut(e) {
    return !!e && !!e.__v_raw;
  }
  function Vt(e) {
    const t = e && e.__v_raw;
    if (t) {
      return Vt(t);
    } else {
      return e;
    }
  }
  const Bt = e => W(e) ? jt(e) : e;
  const qt = e => W(e) ? Rt(e) : e;
  function Wt(e) {
    return !!e && e.__v_isRef === true;
  }
  function Ht(e) {
    return function (e, t) {
      if (Wt(e)) {
        return e;
      }
      return new zt(e, t);
    }(e, false);
  }
  class zt {
    constructor(e, t) {
      this.dep = new Je();
      this.__v_isRef = true;
      this.__v_isShallow = false;
      this._rawValue = t ? e : Vt(e);
      this._value = t ? e : Bt(e);
      this.__v_isShallow = t;
    }
    get value() {
      this.dep.track();
      return this._value;
    }
    set value(e) {
      const t = this._rawValue;
      const n = this.__v_isShallow || Lt(e) || Nt(e);
      if (re(e = n ? e : Vt(e), t)) {
        this._rawValue = e;
        this._value = n ? e : Bt(e);
        this.dep.trigger();
      }
    }
  }
  function Kt(e) {
    if (Wt(e)) {
      return e.value;
    } else {
      return e;
    }
  }
  const Jt = {
    get: (e, t, n) => t === "__v_raw" ? e : Kt(Reflect.get(e, t, n)),
    set: (e, t, n, s) => {
      const r = e[t];
      if (Wt(r) && !Wt(n)) {
        r.value = n;
        return true;
      } else {
        return Reflect.set(e, t, n, s);
      }
    }
  };
  function Gt(e) {
    if ($t(e)) {
      return e;
    } else {
      return new Proxy(e, Jt);
    }
  }
  class Zt {
    constructor(e, t, n) {
      this.fn = e;
      this.setter = t;
      this._value = undefined;
      this.dep = new Je(this);
      this.__v_isRef = true;
      this.deps = undefined;
      this.depsTail = undefined;
      this.flags = 16;
      this.globalVersion = ze - 1;
      this.next = undefined;
      this.effect = this;
      this.__v_isReadonly = !t;
      this.isSSR = n;
    }
    notify() {
      this.flags |= 16;
      if (!(this.flags & 8) && Ce !== this) {
        Oe(this, true);
        return true;
      }
    }
    get value() {
      const e = this.dep.track();
      Ne(this);
      if (e) {
        e.version = this.dep.version;
      }
      return this._value;
    }
    set value(e) {
      if (this.setter) {
        this.setter(e);
      }
    }
  }
  function Yt(e, t, n = false) {
    let s;
    let r;
    if (V(e)) {
      s = e;
    } else {
      s = e.get;
      r = e.set;
    }
    return new Zt(s, r, n);
  }
  const Xt = {};
  const Qt = new WeakMap();
  let en;
  function tn(e, t, n = E) {
    const {
      immediate: s,
      deep: r,
      once: o,
      scheduler: i,
      augmentJob: a,
      call: l
    } = n;
    const c = e => r ? e : Lt(e) || r === false || r === 0 ? nn(e, 1) : nn(e);
    let u;
    let d;
    let f;
    let p;
    let g = false;
    let h = false;
    if (Wt(e)) {
      d = () => e.value;
      g = Lt(e);
    } else if ($t(e)) {
      d = () => c(e);
      g = true;
    } else if ($(e)) {
      h = true;
      g = e.some(e => $t(e) || Lt(e));
      d = () => e.map(e => Wt(e) ? e.value : $t(e) ? c(e) : V(e) ? l ? l(e, 2) : e() : undefined);
    } else {
      d = V(e) ? t ? l ? () => l(e, 2) : e : () => {
        if (f) {
          qe();
          try {
            f();
          } finally {
            We();
          }
        }
        const t = en;
        en = u;
        try {
          if (l) {
            return l(e, 3, [p]);
          } else {
            return e(p);
          }
        } finally {
          en = t;
        }
      } : M;
    }
    if (t && r) {
      const e = d;
      const t = r === true ? Infinity : r;
      d = () => nn(e(), t);
    }
    const m = ke;
    const v = () => {
      u.stop();
      if (m && m.active) {
        I(m.effects, u);
      }
    };
    if (o && t) {
      const e = t;
      t = (...t) => {
        e(...t);
        v();
      };
    }
    let y = h ? new Array(e.length).fill(Xt) : Xt;
    const b = e => {
      if (u.flags & 1 && (u.dirty || e)) {
        if (t) {
          const e = u.run();
          if (r || g || (h ? e.some((e, t) => re(e, y[t])) : re(e, y))) {
            if (f) {
              f();
            }
            const n = en;
            en = u;
            try {
              const n = [e, y === Xt ? undefined : h && y[0] === Xt ? [] : y, p];
              y = e;
              if (l) {
                l(t, 3, n);
              } else {
                t(...n);
              }
            } finally {
              en = n;
            }
          }
        } else {
          u.run();
        }
      }
    };
    if (a) {
      a(b);
    }
    u = new Te(d);
    u.scheduler = i ? () => i(b, false) : b;
    p = e => function (e, t = false, n = en) {
      if (n) {
        let t = Qt.get(n);
        if (!t) {
          Qt.set(n, t = []);
        }
        t.push(e);
      }
    }(e, false, u);
    f = u.onStop = () => {
      const e = Qt.get(u);
      if (e) {
        if (l) {
          l(e, 4);
        } else {
          for (const t of e) {
            t();
          }
        }
        Qt.delete(u);
      }
    };
    if (t) {
      if (s) {
        b(true);
      } else {
        y = u.run();
      }
    } else if (i) {
      i(b.bind(null, true), true);
    } else {
      u.run();
    }
    v.pause = u.pause.bind(u);
    v.resume = u.resume.bind(u);
    v.stop = v;
    return v;
  }
  function nn(e, t = Infinity, n) {
    if (t <= 0 || !W(e) || e.__v_skip) {
      return e;
    }
    if (((n = n || new Map()).get(e) || 0) >= t) {
      return e;
    }
    n.set(e, t);
    t--;
    if (Wt(e)) {
      nn(e.value, t, n);
    } else if ($(e)) {
      for (let s = 0; s < e.length; s++) {
        nn(e[s], t, n);
      }
    } else if (L(e) || N(e)) {
      e.forEach(e => {
        nn(e, t, n);
      });
    } else if (J(e)) {
      for (const s in e) {
        nn(e[s], t, n);
      }
      for (const s of Object.getOwnPropertySymbols(e)) {
        if (Object.prototype.propertyIsEnumerable.call(e, s)) {
          nn(e[s], t, n);
        }
      }
    }
    return e;
  }
  function sn(e, t, n, s) {
    try {
      if (s) {
        return e(...s);
      } else {
        return e();
      }
    } catch (r) {
      on(r, t, n);
    }
  }
  function rn(e, t, n, s) {
    if (V(e)) {
      const r = sn(e, t, n, s);
      if (r && H(r)) {
        r.catch(e => {
          on(e, t, n);
        });
      }
      return r;
    }
    if ($(e)) {
      const r = [];
      for (let o = 0; o < e.length; o++) {
        r.push(rn(e[o], t, n, s));
      }
      return r;
    }
  }
  function on(e, t, n, s = true) {
    if (t) {
      t.vnode;
    }
    const {
      errorHandler: r,
      throwUnhandledErrorInProduction: o
    } = t && t.appContext.config || E;
    if (t) {
      let s = t.parent;
      const o = t.proxy;
      const i = `https://vuejs.org/error-reference/#runtime-${n}`;
      while (s) {
        const t = s.ec;
        if (t) {
          for (let n = 0; n < t.length; n++) {
            if (t[n](e, o, i) === false) {
              return;
            }
          }
        }
        s = s.parent;
      }
      if (r) {
        qe();
        sn(r, null, 10, [e, o, i]);
        We();
        return;
      }
    }
    (function (e, t, n, s = true, r = false) {
      if (r) {
        throw e;
      }
    })(e, 0, 0, s, o);
  }
  const an = [];
  let ln = -1;
  const cn = [];
  let un = null;
  let dn = 0;
  const fn = Promise.resolve();
  let pn = null;
  function gn(e) {
    const t = pn || fn;
    if (e) {
      return t.then(this ? e.bind(this) : e);
    } else {
      return t;
    }
  }
  function hn(e) {
    if (!(e.flags & 1)) {
      const t = bn(e);
      const n = an[an.length - 1];
      if (!n || !(e.flags & 2) && t >= bn(n)) {
        an.push(e);
      } else {
        an.splice(function (e) {
          let t = ln + 1;
          let n = an.length;
          while (t < n) {
            const s = t + n >>> 1;
            const r = an[s];
            const o = bn(r);
            if (o < e || o === e && r.flags & 2) {
              t = s + 1;
            } else {
              n = s;
            }
          }
          return t;
        }(t), 0, e);
      }
      e.flags |= 1;
      mn();
    }
  }
  function mn() {
    pn ||= fn.then(xn);
  }
  function vn(e, t, n = ln + 1) {
    for (; n < an.length; n++) {
      const t = an[n];
      if (t && t.flags & 2) {
        if (e && t.id !== e.uid) {
          continue;
        }
        an.splice(n, 1);
        n--;
        if (t.flags & 4) {
          t.flags &= -2;
        }
        t();
        if (!(t.flags & 4)) {
          t.flags &= -2;
        }
      }
    }
  }
  function yn(e) {
    if (cn.length) {
      const e = [...new Set(cn)].sort((e, t) => bn(e) - bn(t));
      cn.length = 0;
      if (un) {
        un.push(...e);
        return;
      }
      un = e;
      dn = 0;
      for (; dn < un.length; dn++) {
        const e = un[dn];
        if (e.flags & 4) {
          e.flags &= -2;
        }
        if (!(e.flags & 8)) {
          e();
        }
        e.flags &= -2;
      }
      un = null;
      dn = 0;
    }
  }
  const bn = e => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
  function xn(e) {
    try {
      for (ln = 0; ln < an.length; ln++) {
        const e = an[ln];
        if (!!e && !(e.flags & 8)) {
          if (e.flags & 4) {
            e.flags &= -2;
          }
          sn(e, e.i, e.i ? 15 : 14);
          if (!(e.flags & 4)) {
            e.flags &= -2;
          }
        }
      }
    } finally {
      for (; ln < an.length; ln++) {
        const e = an[ln];
        if (e) {
          e.flags &= -2;
        }
      }
      ln = -1;
      an.length = 0;
      yn();
      pn = null;
      if (an.length || cn.length) {
        xn();
      }
    }
  }
  let wn = null;
  let An = null;
  function _n(e) {
    const t = wn;
    wn = e;
    An = e && e.type.__scopeId || null;
    return t;
  }
  function kn(e, t) {
    if (wn === null) {
      return e;
    }
    const n = qr(wn);
    const s = e.dirs ||= [];
    for (let r = 0; r < t.length; r++) {
      let [e, o, i, a = E] = t[r];
      if (e) {
        if (V(e)) {
          e = {
            mounted: e,
            updated: e
          };
        }
        if (e.deep) {
          nn(o);
        }
        s.push({
          dir: e,
          instance: n,
          value: o,
          oldValue: undefined,
          arg: i,
          modifiers: a
        });
      }
    }
    return e;
  }
  function Cn(e, t, n, s) {
    const r = e.dirs;
    const o = t && t.dirs;
    for (let i = 0; i < r.length; i++) {
      const a = r[i];
      if (o) {
        a.oldValue = o[i].value;
      }
      let l = a.dir[s];
      if (l) {
        qe();
        rn(l, n, 8, [e.el, a, e, t]);
        We();
      }
    }
  }
  function Sn(e, t, n = false) {
    const s = jr();
    if (s || Es) {
      let r = Es ? Es._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : undefined;
      if (r && e in r) {
        return r[e];
      }
      if (arguments.length > 1) {
        if (n && V(t)) {
          return t.call(s && s.proxy);
        } else {
          return t;
        }
      }
    }
  }
  const En = Symbol.for("v-scx");
  function Tn(e, t, n) {
    return Mn(e, t, n);
  }
  function Mn(e, t, n = E) {
    const {
      immediate: s,
      deep: r,
      flush: o,
      once: i
    } = n;
    const a = j({}, n);
    const l = t && s || !t && o !== "post";
    let c;
    if (Lr) {
      if (o === "sync") {
        const e = Sn(En);
        c = e.__watcherHandles ||= [];
      } else if (!l) {
        const e = () => {};
        e.stop = M;
        e.resume = M;
        e.pause = M;
        return e;
      }
    }
    const u = Or;
    a.call = (e, t, n) => rn(e, u, t, n);
    let d = false;
    if (o === "post") {
      a.scheduler = e => {
        Ys(e, u && u.suspense);
      };
    } else if (o !== "sync") {
      d = true;
      a.scheduler = (e, t) => {
        if (t) {
          e();
        } else {
          hn(e);
        }
      };
    }
    a.augmentJob = e => {
      if (t) {
        e.flags |= 4;
      }
      if (d) {
        e.flags |= 2;
        if (u) {
          e.id = u.uid;
          e.i = u;
        }
      }
    };
    const f = tn(e, t, a);
    if (Lr) {
      if (c) {
        c.push(f);
      } else if (l) {
        f();
      }
    }
    return f;
  }
  function Pn(e, t, n) {
    const s = this.proxy;
    const r = B(e) ? e.includes(".") ? Fn(s, e) : () => s[e] : e.bind(s, s);
    let o;
    if (V(t)) {
      o = t;
    } else {
      o = t.handler;
      n = t;
    }
    const i = Dr(this);
    const a = Mn(r, o.bind(s), n);
    i();
    return a;
  }
  function Fn(e, t) {
    const n = t.split(".");
    return () => {
      let t = e;
      for (let e = 0; e < n.length && t; e++) {
        t = t[n[e]];
      }
      return t;
    };
  }
  const On = Symbol("_vte");
  const jn = Symbol("_leaveCb");
  function In(e, t) {
    if (e.shapeFlag & 6 && e.component) {
      e.transition = t;
      In(e.component.subTree, t);
    } else if (e.shapeFlag & 128) {
      e.ssContent.transition = t.clone(e.ssContent);
      e.ssFallback.transition = t.clone(e.ssFallback);
    } else {
      e.transition = t;
    }
  }
  function Rn(e, t) {
    if (V(e)) {
      return (() => j({
        name: e.name
      }, t, {
        setup: e
      }))();
    } else {
      return e;
    }
  }
  function Dn(e) {
    e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
  }
  function $n(e, t) {
    let n;
    return !!(n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable;
  }
  const Nn = new WeakMap();
  function Ln(e, t, n, s, r = false) {
    if ($(e)) {
      e.forEach((e, o) => Ln(e, t && ($(t) ? t[o] : t), n, s, r));
      return;
    }
    if (Vn(s) && !r) {
      if (s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component) {
        Ln(e, t, n, s.component.subTree);
      }
      return;
    }
    const o = s.shapeFlag & 4 ? qr(s.component) : s.el;
    const i = r ? null : o;
    const {
      i: a,
      r: l
    } = e;
    const c = t && t.r;
    const u = a.refs === E ? a.refs = {} : a.refs;
    const d = a.setupState;
    const f = Vt(d);
    const p = d === E ? P : e => !$n(u, e) && D(f, e);
    const g = (e, t) => !t || !$n(u, t);
    if (c != null && c !== l) {
      Un(t);
      if (B(c)) {
        u[c] = null;
        if (p(c)) {
          d[c] = null;
        }
      } else if (Wt(c)) {
        const e = t;
        if (g(0, e.k)) {
          c.value = null;
        }
        if (e.k) {
          u[e.k] = null;
        }
      }
    }
    if (V(l)) {
      sn(l, a, 12, [i, u]);
    } else {
      const t = B(l);
      const s = Wt(l);
      if (t || s) {
        const a = () => {
          if (e.f) {
            const n = t ? p(l) ? d[l] : u[l] : g() || !e.k ? l.value : u[e.k];
            if (r) {
              if ($(n)) {
                I(n, o);
              }
            } else if ($(n)) {
              if (!n.includes(o)) {
                n.push(o);
              }
            } else if (t) {
              u[l] = [o];
              if (p(l)) {
                d[l] = u[l];
              }
            } else {
              const t = [o];
              if (g(0, e.k)) {
                l.value = t;
              }
              if (e.k) {
                u[e.k] = t;
              }
            }
          } else if (t) {
            u[l] = i;
            if (p(l)) {
              d[l] = i;
            }
          } else if (s) {
            if (g(0, e.k)) {
              l.value = i;
            }
            if (e.k) {
              u[e.k] = i;
            }
          }
        };
        if (i) {
          const t = () => {
            a();
            Nn.delete(e);
          };
          t.id = -1;
          Nn.set(e, t);
          Ys(t, n);
        } else {
          Un(e);
          a();
        }
      }
    }
  }
  function Un(e) {
    const t = Nn.get(e);
    if (t) {
      t.flags |= 8;
      Nn.delete(e);
    }
  }
  ce().requestIdleCallback;
  ce().cancelIdleCallback;
  const Vn = e => !!e.type.__asyncLoader;
  const Bn = e => e.type.__isKeepAlive;
  function qn(e, t) {
    Hn(e, "a", t);
  }
  function Wn(e, t) {
    Hn(e, "da", t);
  }
  function Hn(e, t, n = Or) {
    const s = e.__wdc ||= () => {
      let t = n;
      while (t) {
        if (t.isDeactivated) {
          return;
        }
        t = t.parent;
      }
      return e();
    };
    Kn(t, s, n);
    if (n) {
      let e = n.parent;
      while (e && e.parent) {
        if (Bn(e.parent.vnode)) {
          zn(s, t, n, e);
        }
        e = e.parent;
      }
    }
  }
  function zn(e, t, n, s) {
    const r = Kn(t, e, s, true);
    es(() => {
      I(s[t], r);
    }, n);
  }
  function Kn(e, t, n = Or, s = false) {
    if (n) {
      const r = n[e] ||= [];
      const o = t.__weh ||= (...s) => {
        qe();
        const r = Dr(n);
        const o = rn(t, n, e, s);
        r();
        We();
        return o;
      };
      if (s) {
        r.unshift(o);
      } else {
        r.push(o);
      }
      return o;
    }
  }
  const Jn = e => (t, n = Or) => {
    if (!Lr || e === "sp") {
      Kn(e, (...e) => t(...e), n);
    }
  };
  const Gn = Jn("bm");
  const Zn = Jn("m");
  const Yn = Jn("bu");
  const Xn = Jn("u");
  const Qn = Jn("bum");
  const es = Jn("um");
  const ts = Jn("sp");
  const ns = Jn("rtg");
  const ss = Jn("rtc");
  function rs(e, t = Or) {
    Kn("ec", e, t);
  }
  const os = Symbol.for("v-ndc");
  function is(e, t, n, s) {
    let r;
    const o = n;
    const i = $(e);
    if (i || B(e)) {
      let n = false;
      let s = false;
      if (i && $t(e)) {
        n = !Lt(e);
        s = Nt(e);
        e = st(e);
      }
      r = new Array(e.length);
      for (let i = 0, a = e.length; i < a; i++) {
        r[i] = t(n ? s ? qt(Bt(e[i])) : Bt(e[i]) : e[i], i, undefined, o);
      }
    } else if (typeof e == "number") {
      r = new Array(e);
      for (let n = 0; n < e; n++) {
        r[n] = t(n + 1, n, undefined, o);
      }
    } else if (W(e)) {
      if (e[Symbol.iterator]) {
        r = Array.from(e, (e, n) => t(e, n, undefined, o));
      } else {
        const n = Object.keys(e);
        r = new Array(n.length);
        for (let s = 0, i = n.length; s < i; s++) {
          const i = n[s];
          r[s] = t(e[i], i, s, o);
        }
      }
    } else {
      r = [];
    }
    return r;
  }
  const as = e => e ? Nr(e) ? qr(e) : as(e.parent) : null;
  const ls = j(Object.create(null), {
    $: e => e,
    $el: e => e.vnode.el,
    $data: e => e.data,
    $props: e => e.props,
    $attrs: e => e.attrs,
    $slots: e => e.slots,
    $refs: e => e.refs,
    $parent: e => as(e.parent),
    $root: e => as(e.root),
    $host: e => e.ce,
    $emit: e => e.emit,
    $options: e => ms(e),
    $forceUpdate: e => e.f ||= () => {
      hn(e.update);
    },
    $nextTick: e => e.n ||= gn.bind(e.proxy),
    $watch: e => Pn.bind(e)
  });
  const cs = (e, t) => e !== E && !e.__isScriptSetup && D(e, t);
  const us = {
    get({
      _: e
    }, t) {
      if (t === "__v_skip") {
        return true;
      }
      const {
        ctx: n,
        setupState: s,
        data: r,
        props: o,
        accessCache: i,
        type: a,
        appContext: l
      } = e;
      if (t[0] !== "$") {
        const e = i[t];
        if (e !== undefined) {
          switch (e) {
            case 1:
              return s[t];
            case 2:
              return r[t];
            case 4:
              return n[t];
            case 3:
              return o[t];
          }
        } else {
          if (cs(s, t)) {
            i[t] = 1;
            return s[t];
          }
          if (r !== E && D(r, t)) {
            i[t] = 2;
            return r[t];
          }
          if (D(o, t)) {
            i[t] = 3;
            return o[t];
          }
          if (n !== E && D(n, t)) {
            i[t] = 4;
            return n[t];
          }
          if (fs) {
            i[t] = 0;
          }
        }
      }
      const c = ls[t];
      let u;
      let d;
      if (c) {
        if (t === "$attrs") {
          et(e.attrs, 0, "");
        }
        return c(e);
      } else if ((u = a.__cssModules) && (u = u[t])) {
        return u;
      } else if (n !== E && D(n, t)) {
        i[t] = 4;
        return n[t];
      } else {
        d = l.config.globalProperties;
        if (D(d, t)) {
          return d[t];
        } else {
          return undefined;
        }
      }
    },
    set({
      _: e
    }, t, n) {
      const {
        data: s,
        setupState: r,
        ctx: o
      } = e;
      if (cs(r, t)) {
        r[t] = n;
        return true;
      } else if (s !== E && D(s, t)) {
        s[t] = n;
        return true;
      } else {
        return !D(e.props, t) && (t[0] !== "$" || !(t.slice(1) in e)) && (o[t] = n, true);
      }
    },
    has({
      _: {
        data: e,
        setupState: t,
        accessCache: n,
        ctx: s,
        appContext: r,
        props: o,
        type: i
      }
    }, a) {
      let l;
      return !!n[a] || e !== E && a[0] !== "$" && !!D(e, a) || !!cs(t, a) || !!D(o, a) || !!D(s, a) || !!D(ls, a) || !!D(r.config.globalProperties, a) || !!(l = i.__cssModules) && !!l[a];
    },
    defineProperty(e, t, n) {
      if (n.get != null) {
        e._.accessCache[t] = 0;
      } else if (D(n, "value")) {
        this.set(e, t, n.value, null);
      }
      return Reflect.defineProperty(e, t, n);
    }
  };
  function ds(e) {
    if ($(e)) {
      return e.reduce((e, t) => {
        e[t] = null;
        return e;
      }, {});
    } else {
      return e;
    }
  }
  let fs = true;
  function ps(e) {
    const t = ms(e);
    const n = e.proxy;
    const s = e.ctx;
    fs = false;
    if (t.beforeCreate) {
      gs(t.beforeCreate, e, "bc");
    }
    const {
      data: r,
      computed: o,
      methods: i,
      watch: a,
      provide: l,
      inject: c,
      created: u,
      beforeMount: d,
      mounted: f,
      beforeUpdate: p,
      updated: g,
      activated: h,
      deactivated: m,
      beforeDestroy: v,
      beforeUnmount: y,
      destroyed: b,
      unmounted: x,
      render: w,
      renderTracked: A,
      renderTriggered: _,
      errorCaptured: k,
      serverPrefetch: C,
      expose: S,
      inheritAttrs: E,
      components: T,
      directives: P,
      filters: F
    } = t;
    if (c) {
      (function (e, t) {
        if ($(e)) {
          e = xs(e);
        }
        for (const n in e) {
          const s = e[n];
          let r;
          r = W(s) ? "default" in s ? Sn(s.from || n, s.default, true) : Sn(s.from || n) : Sn(s);
          if (Wt(r)) {
            Object.defineProperty(t, n, {
              enumerable: true,
              configurable: true,
              get: () => r.value,
              set: e => r.value = e
            });
          } else {
            t[n] = r;
          }
        }
      })(c, s, null);
    }
    if (i) {
      for (const M in i) {
        const e = i[M];
        if (V(e)) {
          s[M] = e.bind(n);
        }
      }
    }
    if (r) {
      const t = r.call(n, n);
      if (W(t)) {
        e.data = jt(t);
      }
    }
    fs = true;
    if (o) {
      for (const j in o) {
        const e = o[j];
        const t = V(e) ? e.bind(n, n) : V(e.get) ? e.get.bind(n, n) : M;
        const r = !V(e) && V(e.set) ? e.set.bind(n) : M;
        const i = Wr({
          get: t,
          set: r
        });
        Object.defineProperty(s, j, {
          enumerable: true,
          configurable: true,
          get: () => i.value,
          set: e => i.value = e
        });
      }
    }
    if (a) {
      for (const M in a) {
        hs(a[M], s, n, M);
      }
    }
    if (l) {
      const e = V(l) ? l.call(n) : l;
      Reflect.ownKeys(e).forEach(t => {
        (function (e, t) {
          if (Or) {
            let n = Or.provides;
            const s = Or.parent && Or.parent.provides;
            if (s === n) {
              n = Or.provides = Object.create(s);
            }
            n[e] = t;
          }
        })(t, e[t]);
      });
    }
    function O(e, t) {
      if ($(t)) {
        t.forEach(t => e(t.bind(n)));
      } else if (t) {
        e(t.bind(n));
      }
    }
    if (u) {
      gs(u, e, "c");
    }
    O(Gn, d);
    O(Zn, f);
    O(Yn, p);
    O(Xn, g);
    O(qn, h);
    O(Wn, m);
    O(rs, k);
    O(ss, A);
    O(ns, _);
    O(Qn, y);
    O(es, x);
    O(ts, C);
    if ($(S)) {
      if (S.length) {
        const t = e.exposed ||= {};
        S.forEach(e => {
          Object.defineProperty(t, e, {
            get: () => n[e],
            set: t => n[e] = t,
            enumerable: true
          });
        });
      } else {
        e.exposed ||= {};
      }
    }
    if (w && e.render === M) {
      e.render = w;
    }
    if (E != null) {
      e.inheritAttrs = E;
    }
    if (T) {
      e.components = T;
    }
    if (P) {
      e.directives = P;
    }
    if (C) {
      Dn(e);
    }
  }
  function gs(e, t, n) {
    rn($(e) ? e.map(e => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
  }
  function hs(e, t, n, s) {
    let r = s.includes(".") ? Fn(n, s) : () => n[s];
    if (B(e)) {
      const n = t[e];
      if (V(n)) {
        Tn(r, n);
      }
    } else if (V(e)) {
      Tn(r, e.bind(n));
    } else if (W(e)) {
      if ($(e)) {
        e.forEach(e => hs(e, t, n, s));
      } else {
        const s = V(e.handler) ? e.handler.bind(n) : t[e.handler];
        if (V(s)) {
          Tn(r, s, e);
        }
      }
    }
  }
  function ms(e) {
    const t = e.type;
    const {
      mixins: n,
      extends: s
    } = t;
    const {
      mixins: r,
      optionsCache: o,
      config: {
        optionMergeStrategies: i
      }
    } = e.appContext;
    const a = o.get(t);
    let l;
    if (a) {
      l = a;
    } else if (r.length || n || s) {
      l = {};
      if (r.length) {
        r.forEach(e => vs(l, e, i, true));
      }
      vs(l, t, i);
    } else {
      l = t;
    }
    if (W(t)) {
      o.set(t, l);
    }
    return l;
  }
  function vs(e, t, n, s = false) {
    const {
      mixins: r,
      extends: o
    } = t;
    if (o) {
      vs(e, o, n, true);
    }
    if (r) {
      r.forEach(t => vs(e, t, n, true));
    }
    for (const i in t) {
      if (s && i === "expose") ;else {
        const s = ys[i] || n && n[i];
        e[i] = s ? s(e[i], t[i]) : t[i];
      }
    }
    return e;
  }
  const ys = {
    data: bs,
    props: _s,
    emits: _s,
    methods: As,
    computed: As,
    beforeCreate: ws,
    created: ws,
    beforeMount: ws,
    mounted: ws,
    beforeUpdate: ws,
    updated: ws,
    beforeDestroy: ws,
    beforeUnmount: ws,
    destroyed: ws,
    unmounted: ws,
    activated: ws,
    deactivated: ws,
    errorCaptured: ws,
    serverPrefetch: ws,
    components: As,
    directives: As,
    watch: function (e, t) {
      if (!e) {
        return t;
      }
      if (!t) {
        return e;
      }
      const n = j(Object.create(null), e);
      for (const s in t) {
        n[s] = ws(e[s], t[s]);
      }
      return n;
    },
    provide: bs,
    inject: function (e, t) {
      return As(xs(e), xs(t));
    }
  };
  function bs(e, t) {
    if (t) {
      if (e) {
        return function () {
          return j(V(e) ? e.call(this, this) : e, V(t) ? t.call(this, this) : t);
        };
      } else {
        return t;
      }
    } else {
      return e;
    }
  }
  function xs(e) {
    if ($(e)) {
      const t = {};
      for (let n = 0; n < e.length; n++) {
        t[e[n]] = e[n];
      }
      return t;
    }
    return e;
  }
  function ws(e, t) {
    if (e) {
      return [...new Set([].concat(e, t))];
    } else {
      return t;
    }
  }
  function As(e, t) {
    if (e) {
      return j(Object.create(null), e, t);
    } else {
      return t;
    }
  }
  function _s(e, t) {
    if (e) {
      if ($(e) && $(t)) {
        return [...new Set([...e, ...t])];
      } else {
        return j(Object.create(null), ds(e), ds(t ?? {}));
      }
    } else {
      return t;
    }
  }
  function ks() {
    return {
      app: null,
      config: {
        isNativeTag: P,
        performance: false,
        globalProperties: {},
        optionMergeStrategies: {},
        errorHandler: undefined,
        warnHandler: undefined,
        compilerOptions: {}
      },
      mixins: [],
      components: {},
      directives: {},
      provides: Object.create(null),
      optionsCache: new WeakMap(),
      propsCache: new WeakMap(),
      emitsCache: new WeakMap()
    };
  }
  let Cs = 0;
  function Ss(e, t) {
    return function (t, n = null) {
      if (!V(t)) {
        t = j({}, t);
      }
      if (n != null && !W(n)) {
        n = null;
      }
      const s = ks();
      const r = new WeakSet();
      const o = [];
      let i = false;
      const a = s.app = {
        _uid: Cs++,
        _component: t,
        _props: n,
        _container: null,
        _context: s,
        _instance: null,
        version: Hr,
        get config() {
          return s.config;
        },
        set config(e) {},
        use: (e, ...t) => {
          if (!r.has(e)) {
            if (e && V(e.install)) {
              r.add(e);
              e.install(a, ...t);
            } else if (V(e)) {
              r.add(e);
              e(a, ...t);
            }
          }
          return a;
        },
        mixin: e => {
          if (!s.mixins.includes(e)) {
            s.mixins.push(e);
          }
          return a;
        },
        component: (e, t) => t ? (s.components[e] = t, a) : s.components[e],
        directive: (e, t) => t ? (s.directives[e] = t, a) : s.directives[e],
        mount(r, o, l) {
          if (!i) {
            const o = a._ceVNode || Ar(t, n);
            o.appContext = s;
            if (l === true) {
              l = "svg";
            } else if (l === false) {
              l = undefined;
            }
            e(o, r, l);
            i = true;
            a._container = r;
            r.__vue_app__ = a;
            return qr(o.component);
          }
        },
        onUnmount(e) {
          o.push(e);
        },
        unmount() {
          if (i) {
            rn(o, a._instance, 16);
            e(null, a._container);
            delete a._container.__vue_app__;
          }
        },
        provide: (e, t) => {
          s.provides[e] = t;
          return a;
        },
        runWithContext(e) {
          const t = Es;
          Es = a;
          try {
            return e();
          } finally {
            Es = t;
          }
        }
      };
      return a;
    };
  }
  let Es = null;
  function Ts(e, t, ...n) {
    if (e.isUnmounted) {
      return;
    }
    const s = e.vnode.props || E;
    let r = n;
    const o = t.startsWith("update:");
    const i = o && ((e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Q(t)}Modifiers`] || e[`${te(t)}Modifiers`])(s, t.slice(7));
    let a;
    if (i) {
      if (i.trim) {
        r = n.map(e => B(e) ? e.trim() : e);
      }
      if (i.number) {
        r = n.map(ae);
      }
    }
    let l = s[a = se(t)] || s[a = se(Q(t))];
    if (!l && o) {
      l = s[a = se(te(t))];
    }
    if (l) {
      rn(l, e, 6, r);
    }
    const c = s[a + "Once"];
    if (c) {
      if (e.emitted) {
        if (e.emitted[a]) {
          return;
        }
      } else {
        e.emitted = {};
      }
      e.emitted[a] = true;
      rn(c, e, 6, r);
    }
  }
  const Ms = new WeakMap();
  function Ps(e, t, n = false) {
    const s = n ? Ms : t.emitsCache;
    const r = s.get(e);
    if (r !== undefined) {
      return r;
    }
    const o = e.emits;
    let i = {};
    let a = false;
    if (!V(e)) {
      const s = e => {
        const n = Ps(e, t, true);
        if (n) {
          a = true;
          j(i, n);
        }
      };
      if (!n && t.mixins.length) {
        t.mixins.forEach(s);
      }
      if (e.extends) {
        s(e.extends);
      }
      if (e.mixins) {
        e.mixins.forEach(s);
      }
    }
    if (o || a) {
      if ($(o)) {
        o.forEach(e => i[e] = null);
      } else {
        j(i, o);
      }
      if (W(e)) {
        s.set(e, i);
      }
      return i;
    } else {
      if (W(e)) {
        s.set(e, null);
      }
      return null;
    }
  }
  function Fs(e, t) {
    return !!e && !!F(t) && (t = t.slice(2).replace(/Once$/, ""), D(e, t[0].toLowerCase() + t.slice(1)) || D(e, te(t)) || D(e, t));
  }
  function Os(e) {
    const {
      type: t,
      vnode: n,
      proxy: s,
      withProxy: r,
      propsOptions: [o],
      slots: i,
      attrs: a,
      emit: l,
      render: c,
      renderCache: u,
      props: d,
      data: f,
      setupState: p,
      ctx: g,
      inheritAttrs: h
    } = e;
    const m = _n(e);
    let v;
    let y;
    try {
      if (n.shapeFlag & 4) {
        const e = r || s;
        const t = e;
        v = Sr(c.call(t, e, u, d, p, f, g));
        y = a;
      } else {
        const e = t;
        0;
        v = Sr(e.length > 1 ? e(d, {
          attrs: a,
          slots: i,
          emit: l
        }) : e(d, null));
        y = t.props ? a : js(a);
      }
    } catch (x) {
      ur.length = 0;
      on(x, e, 1);
      v = Ar(lr);
    }
    let b = v;
    if (y && h !== false) {
      const e = Object.keys(y);
      const {
        shapeFlag: t
      } = b;
      if (e.length && t & 7) {
        if (o && e.some(O)) {
          y = Is(y, o);
        }
        b = _r(b, y, false, true);
      }
    }
    if (n.dirs) {
      b = _r(b, null, false, true);
      b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs;
    }
    if (n.transition) {
      In(b, n.transition);
    }
    v = b;
    _n(m);
    return v;
  }
  const js = e => {
    let t;
    for (const n in e) {
      if (n === "class" || n === "style" || F(n)) {
        (t ||= {})[n] = e[n];
      }
    }
    return t;
  };
  const Is = (e, t) => {
    const n = {};
    for (const s in e) {
      if (!O(s) || !(s.slice(9) in t)) {
        n[s] = e[s];
      }
    }
    return n;
  };
  function Rs(e, t, n) {
    const s = Object.keys(t);
    if (s.length !== Object.keys(e).length) {
      return true;
    }
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      if (Ds(t, e, o) && !Fs(n, o)) {
        return true;
      }
    }
    return false;
  }
  function Ds(e, t, n) {
    const s = e[n];
    const r = t[n];
    if (n === "style" && W(s) && W(r)) {
      return !ye(s, r);
    } else {
      return s !== r;
    }
  }
  const $s = {};
  const Ns = () => Object.create($s);
  const Ls = e => Object.getPrototypeOf(e) === $s;
  function Us(e, t, n, s) {
    const [r, o] = e.propsOptions;
    let i;
    let a = false;
    if (t) {
      for (let l in t) {
        if (Z(l)) {
          continue;
        }
        const c = t[l];
        let u;
        if (r && D(r, u = Q(l))) {
          if (o && o.includes(u)) {
            (i ||= {})[u] = c;
          } else {
            n[u] = c;
          }
        } else if (!Fs(e.emitsOptions, l) && (!(l in s) || c !== s[l])) {
          s[l] = c;
          a = true;
        }
      }
    }
    if (o) {
      const t = Vt(n);
      const s = i || E;
      for (let i = 0; i < o.length; i++) {
        const a = o[i];
        n[a] = Vs(r, t, a, s[a], e, !D(s, a));
      }
    }
    return a;
  }
  function Vs(e, t, n, s, r, o) {
    const i = e[n];
    if (i != null) {
      const e = D(i, "default");
      if (e && s === undefined) {
        const e = i.default;
        if (i.type !== Function && !i.skipFactory && V(e)) {
          const {
            propsDefaults: o
          } = r;
          if (n in o) {
            s = o[n];
          } else {
            const i = Dr(r);
            s = o[n] = e.call(null, t);
            i();
          }
        } else {
          s = e;
        }
        if (r.ce) {
          r.ce._setProp(n, s);
        }
      }
      if (i[0]) {
        if (o && !e) {
          s = false;
        } else if (!!i[1] && (s === "" || s === te(n))) {
          s = true;
        }
      }
    }
    return s;
  }
  const Bs = new WeakMap();
  function qs(e, t, n = false) {
    const s = n ? Bs : t.propsCache;
    const r = s.get(e);
    if (r) {
      return r;
    }
    const o = e.props;
    const i = {};
    const a = [];
    let l = false;
    if (!V(e)) {
      const s = e => {
        l = true;
        const [n, s] = qs(e, t, true);
        j(i, n);
        if (s) {
          a.push(...s);
        }
      };
      if (!n && t.mixins.length) {
        t.mixins.forEach(s);
      }
      if (e.extends) {
        s(e.extends);
      }
      if (e.mixins) {
        e.mixins.forEach(s);
      }
    }
    if (!o && !l) {
      if (W(e)) {
        s.set(e, T);
      }
      return T;
    }
    if ($(o)) {
      for (let u = 0; u < o.length; u++) {
        const e = Q(o[u]);
        if (Ws(e)) {
          i[e] = E;
        }
      }
    } else if (o) {
      for (const u in o) {
        const e = Q(u);
        if (Ws(e)) {
          const t = o[u];
          const n = i[e] = $(t) || V(t) ? {
            type: t
          } : j({}, t);
          const s = n.type;
          let r = false;
          let l = true;
          if ($(s)) {
            for (let e = 0; e < s.length; ++e) {
              const t = s[e];
              const n = V(t) && t.name;
              if (n === "Boolean") {
                r = true;
                break;
              }
              if (n === "String") {
                l = false;
              }
            }
          } else {
            r = V(s) && s.name === "Boolean";
          }
          n[0] = r;
          n[1] = l;
          if (r || D(n, "default")) {
            a.push(e);
          }
        }
      }
    }
    const c = [i, a];
    if (W(e)) {
      s.set(e, c);
    }
    return c;
  }
  function Ws(e) {
    return e[0] !== "$" && !Z(e);
  }
  const Hs = e => e === "_" || e === "_ctx" || e === "$stable";
  const zs = e => $(e) ? e.map(Sr) : [Sr(e)];
  const Ks = (e, t, n) => {
    if (t._n) {
      return t;
    }
    const s = function (e, t = wn) {
      if (!t) {
        return e;
      }
      if (e._n) {
        return e;
      }
      const n = (...s) => {
        if (n._d) {
          gr(-1);
        }
        const r = _n(t);
        let o;
        try {
          o = e(...s);
        } finally {
          _n(r);
          if (n._d) {
            gr(1);
          }
        }
        return o;
      };
      n._n = true;
      n._c = true;
      n._d = true;
      return n;
    }((...e) => zs(t(...e)), n);
    s._c = false;
    return s;
  };
  const Js = (e, t, n) => {
    const s = e._ctx;
    for (const r in e) {
      if (Hs(r)) {
        continue;
      }
      const n = e[r];
      if (V(n)) {
        t[r] = Ks(0, n, s);
      } else if (n != null) {
        const e = zs(n);
        t[r] = () => e;
      }
    }
  };
  const Gs = (e, t) => {
    const n = zs(t);
    e.slots.default = () => n;
  };
  const Zs = (e, t, n) => {
    for (const s in t) {
      if (!!n || !Hs(s)) {
        e[s] = t[s];
      }
    }
  };
  const Ys = function (e, t) {
    if (t && t.pendingBranch) {
      if ($(e)) {
        t.effects.push(...e);
      } else {
        t.effects.push(e);
      }
    } else {
      if ($(n = e)) {
        cn.push(...n);
      } else if (un && n.id === -1) {
        un.splice(dn + 1, 0, n);
      } else if (!(n.flags & 1)) {
        cn.push(n);
        n.flags |= 1;
      }
      mn();
    }
    var n;
  };
  function Xs(e) {
    return function (e) {
      ce().__VUE__ = true;
      const {
        insert: t,
        remove: n,
        patchProp: s,
        createElement: r,
        createText: o,
        createComment: i,
        setText: a,
        setElementText: l,
        parentNode: c,
        nextSibling: u,
        setScopeId: d = M,
        insertStaticContent: f
      } = e;
      const p = (e, t, n, s = null, r = null, o = null, i = undefined, a = null, l = !!t.dynamicChildren) => {
        if (e === t) {
          return;
        }
        if (e && !yr(e, t)) {
          s = z(e);
          U(e, r, o, true);
          e = null;
        }
        if (t.patchFlag === -2) {
          l = false;
          t.dynamicChildren = null;
        }
        const {
          type: c,
          ref: u,
          shapeFlag: d
        } = t;
        switch (c) {
          case ar:
            g(e, t, n, s);
            break;
          case lr:
            h(e, t, n, s);
            break;
          case cr:
            if (e == null) {
              m(t, n, s, i);
            }
            break;
          case ir:
            S(e, t, n, s, r, o, i, a, l);
            break;
          default:
            if (d & 1) {
              b(e, t, n, s, r, o, i, a, l);
            } else if (d & 6) {
              P(e, t, n, s, r, o, i, a, l);
            } else if (d & 64 || d & 128) {
              c.process(e, t, n, s, r, o, i, a, l, G);
            }
        }
        if (u != null && r) {
          Ln(u, e && e.ref, o, t || e, !t);
        } else if (u == null && e && e.ref != null) {
          Ln(e.ref, null, o, e, true);
        }
      };
      const g = (e, n, s, r) => {
        if (e == null) {
          t(n.el = o(n.children), s, r);
        } else {
          const t = n.el = e.el;
          if (n.children !== e.children) {
            a(t, n.children);
          }
        }
      };
      const h = (e, n, s, r) => {
        if (e == null) {
          t(n.el = i(n.children || ""), s, r);
        } else {
          n.el = e.el;
        }
      };
      const m = (e, t, n, s) => {
        [e.el, e.anchor] = f(e.children, t, n, s, e.el, e.anchor);
      };
      const v = ({
        el: e,
        anchor: n
      }, s, r) => {
        let o;
        while (e && e !== n) {
          o = u(e);
          t(e, s, r);
          e = o;
        }
        t(n, s, r);
      };
      const y = ({
        el: e,
        anchor: t
      }) => {
        let s;
        while (e && e !== t) {
          s = u(e);
          n(e);
          e = s;
        }
        n(t);
      };
      const b = (e, t, n, s, r, o, i, a, l) => {
        if (t.type === "svg") {
          i = "svg";
        } else if (t.type === "math") {
          i = "mathml";
        }
        if (e == null) {
          x(t, n, s, r, o, i, a, l);
        } else {
          const n = e.el && e.el._isVueCE ? e.el : null;
          try {
            if (n) {
              n._beginPatch();
            }
            _(e, t, r, o, i, a, l);
          } finally {
            if (n) {
              n._endPatch();
            }
          }
        }
      };
      const x = (e, n, o, i, a, c, u, d) => {
        let f;
        let p;
        const {
          props: g,
          shapeFlag: h,
          transition: m,
          dirs: v
        } = e;
        f = e.el = r(e.type, c, g && g.is, g);
        if (h & 8) {
          l(f, e.children);
        } else if (h & 16) {
          A(e.children, f, null, i, a, Qs(e, c), u, d);
        }
        if (v) {
          Cn(e, null, i, "created");
        }
        w(f, e, e.scopeId, u, i);
        if (g) {
          for (const e in g) {
            if (e !== "value" && !Z(e)) {
              s(f, e, null, g[e], c, i);
            }
          }
          if ("value" in g) {
            s(f, "value", null, g.value, c);
          }
          if (p = g.onVnodeBeforeMount) {
            Mr(p, i, e);
          }
        }
        if (v) {
          Cn(e, null, i, "beforeMount");
        }
        const y = function (e, t) {
          return (!e || e && !e.pendingBranch) && t && !t.persisted;
        }(a, m);
        if (y) {
          m.beforeEnter(f);
        }
        t(f, n, o);
        if ((p = g && g.onVnodeMounted) || y || v) {
          Ys(() => {
            try {
              if (p) {
                Mr(p, i, e);
              }
              if (y) {
                m.enter(f);
              }
              if (v) {
                Cn(e, null, i, "mounted");
              }
            } finally {}
          }, a);
        }
      };
      const w = (e, t, n, s, r) => {
        if (n) {
          d(e, n);
        }
        if (s) {
          for (let o = 0; o < s.length; o++) {
            d(e, s[o]);
          }
        }
        if (r) {
          let n = r.subTree;
          if (t === n || or(n.type) && (n.ssContent === t || n.ssFallback === t)) {
            const t = r.vnode;
            w(e, t, t.scopeId, t.slotScopeIds, r.parent);
          }
        }
      };
      const A = (e, t, n, s, r, o, i, a, l = 0) => {
        for (let c = l; c < e.length; c++) {
          const l = e[c] = a ? Er(e[c]) : Sr(e[c]);
          p(null, l, t, n, s, r, o, i, a);
        }
      };
      const _ = (e, t, n, r, o, i, a) => {
        const c = t.el = e.el;
        let {
          patchFlag: u,
          dynamicChildren: d,
          dirs: f
        } = t;
        u |= e.patchFlag & 16;
        const p = e.props || E;
        const g = t.props || E;
        let h;
        if (n) {
          er(n, false);
        }
        if (h = g.onVnodeBeforeUpdate) {
          Mr(h, n, t, e);
        }
        if (f) {
          Cn(t, e, n, "beforeUpdate");
        }
        if (n) {
          er(n, true);
        }
        if (p.innerHTML && g.innerHTML == null || p.textContent && g.textContent == null) {
          l(c, "");
        }
        if (d) {
          k(e.dynamicChildren, d, c, n, r, Qs(t, o), i);
        } else if (!a) {
          R(e, t, c, null, n, r, Qs(t, o), i, false);
        }
        if (u > 0) {
          if (u & 16) {
            C(c, p, g, n, o);
          } else {
            if (u & 2 && p.class !== g.class) {
              s(c, "class", null, g.class, o);
            }
            if (u & 4) {
              s(c, "style", p.style, g.style, o);
            }
            if (u & 8) {
              const e = t.dynamicProps;
              for (let t = 0; t < e.length; t++) {
                const r = e[t];
                const i = p[r];
                const a = g[r];
                if (a !== i || r === "value") {
                  s(c, r, i, a, o, n);
                }
              }
            }
          }
          if (u & 1 && e.children !== t.children) {
            l(c, t.children);
          }
        } else if (!a && d == null) {
          C(c, p, g, n, o);
        }
        if ((h = g.onVnodeUpdated) || f) {
          Ys(() => {
            if (h) {
              Mr(h, n, t, e);
            }
            if (f) {
              Cn(t, e, n, "updated");
            }
          }, r);
        }
      };
      const k = (e, t, n, s, r, o, i) => {
        for (let a = 0; a < t.length; a++) {
          const l = e[a];
          const u = t[a];
          const d = l.el && (l.type === ir || !yr(l, u) || l.shapeFlag & 198) ? c(l.el) : n;
          p(l, u, d, null, s, r, o, i, true);
        }
      };
      const C = (e, t, n, r, o) => {
        if (t !== n) {
          if (t !== E) {
            for (const i in t) {
              if (!Z(i) && !(i in n)) {
                s(e, i, t[i], null, o, r);
              }
            }
          }
          for (const i in n) {
            if (Z(i)) {
              continue;
            }
            const a = n[i];
            const l = t[i];
            if (a !== l && i !== "value") {
              s(e, i, l, a, o, r);
            }
          }
          if ("value" in n) {
            s(e, "value", t.value, n.value, o);
          }
        }
      };
      const S = (e, n, s, r, i, a, l, c, u) => {
        const d = n.el = e ? e.el : o("");
        const f = n.anchor = e ? e.anchor : o("");
        let {
          patchFlag: p,
          dynamicChildren: g,
          slotScopeIds: h
        } = n;
        if (h) {
          c = c ? c.concat(h) : h;
        }
        if (e == null) {
          t(d, s, r);
          t(f, s, r);
          A(n.children || [], s, f, i, a, l, c, u);
        } else if (p > 0 && p & 64 && g && e.dynamicChildren && e.dynamicChildren.length === g.length) {
          k(e.dynamicChildren, g, s, i, a, l, c);
          if (n.key != null || i && n === i.subTree) {
            tr(e, n, true);
          }
        } else {
          R(e, n, s, f, i, a, l, c, u);
        }
      };
      const P = (e, t, n, s, r, o, i, a, l) => {
        t.slotScopeIds = a;
        if (e == null) {
          if (t.shapeFlag & 512) {
            r.ctx.activate(t, n, s, i, l);
          } else {
            F(t, n, s, r, o, i, l);
          }
        } else {
          O(e, t, l);
        }
      };
      const F = (e, t, n, s, r, o, i) => {
        const a = e.component = function (e, t, n) {
          const s = e.type;
          const r = (t ? t.appContext : e.appContext) || Pr;
          const o = {
            uid: Fr++,
            vnode: e,
            type: s,
            parent: t,
            appContext: r,
            root: null,
            next: null,
            subTree: null,
            effect: null,
            update: null,
            job: null,
            scope: new Se(true),
            render: null,
            proxy: null,
            exposed: null,
            exposeProxy: null,
            withProxy: null,
            provides: t ? t.provides : Object.create(r.provides),
            ids: t ? t.ids : ["", 0, 0],
            accessCache: null,
            renderCache: [],
            components: null,
            directives: null,
            propsOptions: qs(s, r),
            emitsOptions: Ps(s, r),
            emit: null,
            emitted: null,
            propsDefaults: E,
            inheritAttrs: s.inheritAttrs,
            ctx: E,
            data: E,
            props: E,
            attrs: E,
            slots: E,
            refs: E,
            setupState: E,
            setupContext: null,
            suspense: n,
            suspenseId: n ? n.pendingId : 0,
            asyncDep: null,
            asyncResolved: false,
            isMounted: false,
            isUnmounted: false,
            isDeactivated: false,
            bc: null,
            c: null,
            bm: null,
            m: null,
            bu: null,
            u: null,
            um: null,
            bum: null,
            da: null,
            a: null,
            rtg: null,
            rtc: null,
            ec: null,
            sp: null
          };
          o.ctx = {
            _: o
          };
          o.root = t ? t.root : o;
          o.emit = Ts.bind(null, o);
          if (e.ce) {
            e.ce(o);
          }
          return o;
        }(e, s, r);
        if (Bn(e)) {
          a.ctx.renderer = G;
        }
        (function (e, t = false, n = false) {
          if (t) {
            Rr(t);
          }
          const {
            props: s,
            children: r
          } = e.vnode;
          const o = Nr(e);
          (function (e, t, n, s = false) {
            const r = {};
            const o = Ns();
            e.propsDefaults = Object.create(null);
            Us(e, t, r, o);
            for (const i in e.propsOptions[0]) {
              if (!(i in r)) {
                r[i] = undefined;
              }
            }
            if (n) {
              e.props = s ? r : It(r);
            } else if (e.type.props) {
              e.props = r;
            } else {
              e.props = o;
            }
            e.attrs = o;
          })(e, s, o, t);
          ((e, t, n) => {
            const s = e.slots = Ns();
            if (e.vnode.shapeFlag & 32) {
              const e = t._;
              if (e) {
                Zs(s, t, n);
                if (n) {
                  ie(s, "_", e, true);
                }
              } else {
                Js(t, s);
              }
            } else if (t) {
              Gs(e, t);
            }
          })(e, r, n || t);
          const i = o ? function (e, t) {
            const n = e.type;
            e.accessCache = Object.create(null);
            e.proxy = new Proxy(e.ctx, us);
            const {
              setup: s
            } = n;
            if (s) {
              qe();
              const n = e.setupContext = s.length > 1 ? function (e) {
                const t = t => {
                  e.exposed = t || {};
                };
                return {
                  attrs: new Proxy(e.attrs, Br),
                  slots: e.slots,
                  emit: e.emit,
                  expose: t
                };
              }(e) : null;
              const r = Dr(e);
              const o = sn(s, e, 0, [e.props, n]);
              const i = H(o);
              We();
              r();
              if ((!!i || !!e.sp) && !Vn(e)) {
                Dn(e);
              }
              if (i) {
                o.then($r, $r);
                if (t) {
                  return o.then(t => {
                    Ur(e, t);
                  }).catch(t => {
                    on(t, e, 0);
                  });
                }
                e.asyncDep = o;
              } else {
                Ur(e, o);
              }
            } else {
              Vr(e);
            }
          }(e, t) : undefined;
          if (t) {
            Rr(false);
          }
        })(a, false, i);
        if (a.asyncDep) {
          if (r) {
            r.registerDep(a, j, i);
          }
          if (!e.el) {
            const s = a.subTree = Ar(lr);
            h(null, s, t, n);
            e.placeholder = s.el;
          }
        } else {
          j(a, e, t, n, r, o, i);
        }
      };
      const O = (e, t, n) => {
        const s = t.component = e.component;
        if (function (e, t, n) {
          const {
            props: s,
            children: r,
            component: o
          } = e;
          const {
            props: i,
            children: a,
            patchFlag: l
          } = t;
          const c = o.emitsOptions;
          if (t.dirs || t.transition) {
            return true;
          }
          if (!n || !(l >= 0)) {
            return (!!r || !!a) && (!a || !a.$stable) || s !== i && (s ? !i || Rs(s, i, c) : !!i);
          }
          if (l & 1024) {
            return true;
          }
          if (l & 16) {
            if (s) {
              return Rs(s, i, c);
            } else {
              return !!i;
            }
          }
          if (l & 8) {
            const e = t.dynamicProps;
            for (let t = 0; t < e.length; t++) {
              const n = e[t];
              if (Ds(i, s, n) && !Fs(c, n)) {
                return true;
              }
            }
          }
          return false;
        }(e, t, n)) {
          if (s.asyncDep && !s.asyncResolved) {
            I(s, t, n);
            return;
          }
          s.next = t;
          s.update();
        } else {
          t.el = e.el;
          s.vnode = t;
        }
      };
      const j = (e, t, n, s, r, o, i) => {
        const a = () => {
          if (e.isMounted) {
            let {
              next: t,
              bu: n,
              u: s,
              parent: a,
              vnode: l
            } = e;
            {
              const n = nr(e);
              if (n) {
                if (t) {
                  t.el = l.el;
                  I(e, t, i);
                }
                n.asyncDep.then(() => {
                  Ys(() => {
                    if (!e.isUnmounted) {
                      u();
                    }
                  }, r);
                });
                return;
              }
            }
            let d;
            let f = t;
            er(e, false);
            if (t) {
              t.el = l.el;
              I(e, t, i);
            } else {
              t = l;
            }
            if (n) {
              oe(n);
            }
            if (d = t.props && t.props.onVnodeBeforeUpdate) {
              Mr(d, a, t, l);
            }
            er(e, true);
            const g = Os(e);
            const h = e.subTree;
            e.subTree = g;
            p(h, g, c(h.el), z(h), e, r, o);
            t.el = g.el;
            if (f === null) {
              (function ({
                vnode: e,
                parent: t,
                suspense: n
              }, s) {
                while (t) {
                  const n = t.subTree;
                  if (n.suspense && n.suspense.activeBranch === e) {
                    n.suspense.vnode.el = n.el = s;
                    e = n;
                  }
                  if (n !== e) {
                    break;
                  }
                  (e = t.vnode).el = s;
                  t = t.parent;
                }
                if (n && n.activeBranch === e) {
                  n.vnode.el = s;
                }
              })(e, g.el);
            }
            if (s) {
              Ys(s, r);
            }
            if (d = t.props && t.props.onVnodeUpdated) {
              Ys(() => Mr(d, a, t, l), r);
            }
          } else {
            let i;
            const {
              el: a,
              props: l
            } = t;
            const {
              bm: c,
              m: u,
              parent: d,
              root: f,
              type: g
            } = e;
            const h = Vn(t);
            er(e, false);
            if (c) {
              oe(c);
            }
            if (!h && (i = l && l.onVnodeBeforeMount)) {
              Mr(i, d, t);
            }
            er(e, true);
            {
              if (f.ce && f.ce._hasShadowRoot()) {
                f.ce._injectChildStyle(g, e.parent ? e.parent.type : undefined);
              }
              const i = e.subTree = Os(e);
              p(null, i, n, s, e, r, o);
              t.el = i.el;
            }
            if (u) {
              Ys(u, r);
            }
            if (!h && (i = l && l.onVnodeMounted)) {
              const e = t;
              Ys(() => Mr(i, d, e), r);
            }
            if ((t.shapeFlag & 256 || d && Vn(d.vnode) && d.vnode.shapeFlag & 256) && e.a) {
              Ys(e.a, r);
            }
            e.isMounted = true;
            t = n = s = null;
          }
        };
        e.scope.on();
        const l = e.effect = new Te(a);
        e.scope.off();
        const u = e.update = l.run.bind(l);
        const d = e.job = l.runIfDirty.bind(l);
        d.i = e;
        d.id = e.uid;
        l.scheduler = () => hn(d);
        er(e, true);
        u();
      };
      const I = (e, t, n) => {
        t.component = e;
        const s = e.vnode.props;
        e.vnode = t;
        e.next = null;
        (function (e, t, n, s) {
          const {
            props: r,
            attrs: o,
            vnode: {
              patchFlag: i
            }
          } = e;
          const a = Vt(r);
          const [l] = e.propsOptions;
          let c = false;
          if (!s && !(i > 0) || i & 16) {
            let s;
            if (Us(e, t, r, o)) {
              c = true;
            }
            for (const o in a) {
              if (!t || !D(t, o) && ((s = te(o)) === o || !D(t, s))) {
                if (l) {
                  if (!!n && (n[o] !== undefined || n[s] !== undefined)) {
                    r[o] = Vs(l, a, o, undefined, e, true);
                  }
                } else {
                  delete r[o];
                }
              }
            }
            if (o !== a) {
              for (const e in o) {
                if (!t || !D(t, e)) {
                  delete o[e];
                  c = true;
                }
              }
            }
          } else if (i & 8) {
            const n = e.vnode.dynamicProps;
            for (let s = 0; s < n.length; s++) {
              let i = n[s];
              if (Fs(e.emitsOptions, i)) {
                continue;
              }
              const u = t[i];
              if (l) {
                if (D(o, i)) {
                  if (u !== o[i]) {
                    o[i] = u;
                    c = true;
                  }
                } else {
                  const t = Q(i);
                  r[t] = Vs(l, a, t, u, e, false);
                }
              } else if (u !== o[i]) {
                o[i] = u;
                c = true;
              }
            }
          }
          if (c) {
            tt(e.attrs, "set", "");
          }
        })(e, t.props, s, n);
        ((e, t, n) => {
          const {
            vnode: s,
            slots: r
          } = e;
          let o = true;
          let i = E;
          if (s.shapeFlag & 32) {
            const e = t._;
            if (e) {
              if (n && e === 1) {
                o = false;
              } else {
                Zs(r, t, n);
              }
            } else {
              o = !t.$stable;
              Js(t, r);
            }
            i = t;
          } else if (t) {
            Gs(e, t);
            i = {
              default: 1
            };
          }
          if (o) {
            for (const a in r) {
              if (!Hs(a) && i[a] == null) {
                delete r[a];
              }
            }
          }
        })(e, t.children, n);
        qe();
        vn(e);
        We();
      };
      const R = (e, t, n, s, r, o, i, a, c = false) => {
        const u = e && e.children;
        const d = e ? e.shapeFlag : 0;
        const f = t.children;
        const {
          patchFlag: p,
          shapeFlag: g
        } = t;
        if (p > 0) {
          if (p & 128) {
            N(u, f, n, s, r, o, i, a, c);
            return;
          }
          if (p & 256) {
            $(u, f, n, s, r, o, i, a, c);
            return;
          }
        }
        if (g & 8) {
          if (d & 16) {
            W(u, r, o);
          }
          if (f !== u) {
            l(n, f);
          }
        } else if (d & 16) {
          if (g & 16) {
            N(u, f, n, s, r, o, i, a, c);
          } else {
            W(u, r, o, true);
          }
        } else {
          if (d & 8) {
            l(n, "");
          }
          if (g & 16) {
            A(f, n, s, r, o, i, a, c);
          }
        }
      };
      const $ = (e, t, n, s, r, o, i, a, l) => {
        t = t || T;
        const c = (e = e || T).length;
        const u = t.length;
        const d = Math.min(c, u);
        let f;
        for (f = 0; f < d; f++) {
          const s = t[f] = l ? Er(t[f]) : Sr(t[f]);
          p(e[f], s, n, null, r, o, i, a, l);
        }
        if (c > u) {
          W(e, r, o, true, false, d);
        } else {
          A(t, n, s, r, o, i, a, l, d);
        }
      };
      const N = (e, t, n, s, r, o, i, a, l) => {
        let c = 0;
        const u = t.length;
        let d = e.length - 1;
        let f = u - 1;
        while (c <= d && c <= f) {
          const s = e[c];
          const u = t[c] = l ? Er(t[c]) : Sr(t[c]);
          if (!yr(s, u)) {
            break;
          }
          p(s, u, n, null, r, o, i, a, l);
          c++;
        }
        while (c <= d && c <= f) {
          const s = e[d];
          const c = t[f] = l ? Er(t[f]) : Sr(t[f]);
          if (!yr(s, c)) {
            break;
          }
          p(s, c, n, null, r, o, i, a, l);
          d--;
          f--;
        }
        if (c > d) {
          if (c <= f) {
            const e = f + 1;
            const d = e < u ? t[e].el : s;
            while (c <= f) {
              p(null, t[c] = l ? Er(t[c]) : Sr(t[c]), n, d, r, o, i, a, l);
              c++;
            }
          }
        } else if (c > f) {
          while (c <= d) {
            U(e[c], r, o, true);
            c++;
          }
        } else {
          const g = c;
          const h = c;
          const m = new Map();
          for (c = h; c <= f; c++) {
            const e = t[c] = l ? Er(t[c]) : Sr(t[c]);
            if (e.key != null) {
              m.set(e.key, c);
            }
          }
          let v;
          let y = 0;
          const b = f - h + 1;
          let x = false;
          let w = 0;
          const A = new Array(b);
          for (c = 0; c < b; c++) {
            A[c] = 0;
          }
          for (c = g; c <= d; c++) {
            const s = e[c];
            if (y >= b) {
              U(s, r, o, true);
              continue;
            }
            let u;
            if (s.key != null) {
              u = m.get(s.key);
            } else {
              for (v = h; v <= f; v++) {
                if (A[v - h] === 0 && yr(s, t[v])) {
                  u = v;
                  break;
                }
              }
            }
            if (u === undefined) {
              U(s, r, o, true);
            } else {
              A[u - h] = c + 1;
              if (u >= w) {
                w = u;
              } else {
                x = true;
              }
              p(s, t[u], n, null, r, o, i, a, l);
              y++;
            }
          }
          const _ = x ? function (e) {
            const t = e.slice();
            const n = [0];
            let s;
            let r;
            let o;
            let i;
            let a;
            const l = e.length;
            for (s = 0; s < l; s++) {
              const l = e[s];
              if (l !== 0) {
                r = n[n.length - 1];
                if (e[r] < l) {
                  t[s] = r;
                  n.push(s);
                  continue;
                }
                o = 0;
                i = n.length - 1;
                while (o < i) {
                  a = o + i >> 1;
                  if (e[n[a]] < l) {
                    o = a + 1;
                  } else {
                    i = a;
                  }
                }
                if (l < e[n[o]]) {
                  if (o > 0) {
                    t[s] = n[o - 1];
                  }
                  n[o] = s;
                }
              }
            }
            o = n.length;
            i = n[o - 1];
            while (o-- > 0) {
              n[o] = i;
              i = t[i];
            }
            return n;
          }(A) : T;
          v = _.length - 1;
          c = b - 1;
          for (; c >= 0; c--) {
            const e = h + c;
            const d = t[e];
            const f = t[e + 1];
            const g = e + 1 < u ? f.el || rr(f) : s;
            if (A[c] === 0) {
              p(null, d, n, g, r, o, i, a, l);
            } else if (x) {
              if (v < 0 || c !== _[v]) {
                L(d, n, g, 2);
              } else {
                v--;
              }
            }
          }
        }
      };
      const L = (e, s, r, o, i = null) => {
        const {
          el: a,
          type: l,
          transition: c,
          children: u,
          shapeFlag: d
        } = e;
        if (d & 6) {
          L(e.component.subTree, s, r, o);
          return;
        }
        if (d & 128) {
          e.suspense.move(s, r, o);
          return;
        }
        if (d & 64) {
          l.move(e, s, r, G);
          return;
        }
        if (l === ir) {
          t(a, s, r);
          for (let e = 0; e < u.length; e++) {
            L(u[e], s, r, o);
          }
          t(e.anchor, s, r);
          return;
        }
        if (l === cr) {
          v(e, s, r);
          return;
        }
        if (o !== 2 && d & 1 && c) {
          if (o === 0) {
            if (c.persisted && !a[jn]) {
              t(a, s, r);
            } else {
              c.beforeEnter(a);
              t(a, s, r);
              Ys(() => c.enter(a), i);
            }
          } else {
            const {
              leave: o,
              delayLeave: i,
              afterLeave: l
            } = c;
            const u = () => {
              if (e.ctx.isUnmounted) {
                n(a);
              } else {
                t(a, s, r);
              }
            };
            const d = () => {
              const e = a._isLeaving || !!a[jn];
              if (a._isLeaving) {
                a[jn](true);
              }
              if (c.persisted && !e) {
                u();
              } else {
                o(a, () => {
                  u();
                  if (l) {
                    l();
                  }
                });
              }
            };
            if (i) {
              i(a, u, d);
            } else {
              d();
            }
          }
        } else {
          t(a, s, r);
        }
      };
      const U = (e, t, n, s = false, r = false) => {
        const {
          type: o,
          props: i,
          ref: a,
          children: l,
          dynamicChildren: c,
          shapeFlag: u,
          patchFlag: d,
          dirs: f,
          cacheIndex: p,
          memo: g
        } = e;
        if (d === -2) {
          r = false;
        }
        if (a != null) {
          qe();
          Ln(a, null, n, e, true);
          We();
        }
        if (p != null) {
          t.renderCache[p] = undefined;
        }
        if (u & 256) {
          t.ctx.deactivate(e);
          return;
        }
        const h = u & 1 && f;
        const m = !Vn(e);
        let v;
        if (m && (v = i && i.onVnodeBeforeUnmount)) {
          Mr(v, t, e);
        }
        if (u & 6) {
          q(e.component, n, s);
        } else {
          if (u & 128) {
            e.suspense.unmount(n, s);
            return;
          }
          if (h) {
            Cn(e, null, t, "beforeUnmount");
          }
          if (u & 64) {
            e.type.remove(e, t, n, G, s);
          } else if (c && !c.hasOnce && (o !== ir || d > 0 && d & 64)) {
            W(c, t, n, false, true);
          } else if (o === ir && d & 384 || !r && u & 16) {
            W(l, t, n);
          }
          if (s) {
            V(e);
          }
        }
        const y = g != null && p == null;
        if (m && (v = i && i.onVnodeUnmounted) || h || y) {
          Ys(() => {
            if (v) {
              Mr(v, t, e);
            }
            if (h) {
              Cn(e, null, t, "unmounted");
            }
            if (y) {
              e.el = null;
            }
          }, n);
        }
      };
      const V = e => {
        const {
          type: t,
          el: s,
          anchor: r,
          transition: o
        } = e;
        if (t === ir) {
          B(s, r);
          return;
        }
        if (t === cr) {
          y(e);
          return;
        }
        const i = () => {
          n(s);
          if (o && !o.persisted && o.afterLeave) {
            o.afterLeave();
          }
        };
        if (e.shapeFlag & 1 && o && !o.persisted) {
          const {
            leave: t,
            delayLeave: n
          } = o;
          const r = () => t(s, i);
          if (n) {
            n(e.el, i, r);
          } else {
            r();
          }
        } else {
          i();
        }
      };
      const B = (e, t) => {
        let s;
        while (e !== t) {
          s = u(e);
          n(e);
          e = s;
        }
        n(t);
      };
      const q = (e, t, n) => {
        const {
          bum: s,
          scope: r,
          job: o,
          subTree: i,
          um: a,
          m: l,
          a: c
        } = e;
        sr(l);
        sr(c);
        if (s) {
          oe(s);
        }
        r.stop();
        if (o) {
          o.flags |= 8;
          U(i, e, t, n);
        }
        if (a) {
          Ys(a, t);
        }
        Ys(() => {
          e.isUnmounted = true;
        }, t);
      };
      const W = (e, t, n, s = false, r = false, o = 0) => {
        for (let i = o; i < e.length; i++) {
          U(e[i], t, n, s, r);
        }
      };
      const z = e => {
        if (e.shapeFlag & 6) {
          return z(e.component.subTree);
        }
        if (e.shapeFlag & 128) {
          return e.suspense.next();
        }
        const t = u(e.anchor || e.el);
        const n = t && t[On];
        if (n) {
          return u(n);
        } else {
          return t;
        }
      };
      let K = false;
      const J = (e, t, n) => {
        let s;
        if (e == null) {
          if (t._vnode) {
            U(t._vnode, null, null, true);
            s = t._vnode.component;
          }
        } else {
          p(t._vnode || null, e, t, null, null, null, n);
        }
        t._vnode = e;
        if (!K) {
          K = true;
          vn(s);
          yn();
          K = false;
        }
      };
      const G = {
        p: p,
        um: U,
        m: L,
        r: V,
        mt: F,
        mc: A,
        pc: R,
        pbc: k,
        n: z,
        o: e
      };
      let Y;
      return {
        render: J,
        hydrate: Y,
        createApp: Ss(J)
      };
    }(e);
  }
  function Qs({
    type: e,
    props: t
  }, n) {
    if (n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html")) {
      return undefined;
    } else {
      return n;
    }
  }
  function er({
    effect: e,
    job: t
  }, n) {
    if (n) {
      e.flags |= 32;
      t.flags |= 4;
    } else {
      e.flags &= -33;
      t.flags &= -5;
    }
  }
  function tr(e, t, n = false) {
    const s = e.children;
    const r = t.children;
    if ($(s) && $(r)) {
      for (let o = 0; o < s.length; o++) {
        const e = s[o];
        let t = r[o];
        if (t.shapeFlag & 1 && !t.dynamicChildren) {
          if (t.patchFlag <= 0 || t.patchFlag === 32) {
            t = r[o] = Er(r[o]);
            t.el = e.el;
          }
          if (!n && t.patchFlag !== -2) {
            tr(e, t);
          }
        }
        if (t.type === ar) {
          if (t.patchFlag === -1) {
            t = r[o] = Er(t);
          }
          t.el = e.el;
        }
        if (t.type === lr && !t.el) {
          t.el = e.el;
        }
      }
    }
  }
  function nr(e) {
    const t = e.subTree.component;
    if (t) {
      if (t.asyncDep && !t.asyncResolved) {
        return t;
      } else {
        return nr(t);
      }
    }
  }
  function sr(e) {
    if (e) {
      for (let t = 0; t < e.length; t++) {
        e[t].flags |= 8;
      }
    }
  }
  function rr(e) {
    if (e.placeholder) {
      return e.placeholder;
    }
    const t = e.component;
    if (t) {
      return rr(t.subTree);
    } else {
      return null;
    }
  }
  const or = e => e.__isSuspense;
  const ir = Symbol.for("v-fgt");
  const ar = Symbol.for("v-txt");
  const lr = Symbol.for("v-cmt");
  const cr = Symbol.for("v-stc");
  const ur = [];
  let dr = null;
  function fr(e = false) {
    ur.push(dr = e ? null : []);
  }
  let pr = 1;
  function gr(e, t = false) {
    pr += e;
    if (e < 0 && dr && t) {
      dr.hasOnce = true;
    }
  }
  function hr(e) {
    e.dynamicChildren = pr > 0 ? dr || T : null;
    ur.pop();
    dr = ur[ur.length - 1] || null;
    if (pr > 0 && dr) {
      dr.push(e);
    }
    return e;
  }
  function mr(e, t, n, s, r, o) {
    return hr(wr(e, t, n, s, r, o, true));
  }
  function vr(e) {
    return !!e && e.__v_isVNode === true;
  }
  function yr(e, t) {
    return e.type === t.type && e.key === t.key;
  }
  const br = ({
    key: e
  }) => e ?? null;
  const xr = ({
    ref: e,
    ref_key: t,
    ref_for: n
  }) => {
    if (typeof e == "number") {
      e = "" + e;
    }
    if (e != null) {
      if (B(e) || Wt(e) || V(e)) {
        return {
          i: wn,
          r: e,
          k: t,
          f: !!n
        };
      } else {
        return e;
      }
    } else {
      return null;
    }
  };
  function wr(e, t = null, n = null, s = 0, r = null, o = e === ir ? 0 : 1, i = false, a = false) {
    const l = {
      __v_isVNode: true,
      __v_skip: true,
      type: e,
      props: t,
      key: t && br(t),
      ref: t && xr(t),
      scopeId: An,
      slotScopeIds: null,
      children: n,
      component: null,
      suspense: null,
      ssContent: null,
      ssFallback: null,
      dirs: null,
      transition: null,
      el: null,
      anchor: null,
      target: null,
      targetStart: null,
      targetAnchor: null,
      staticCount: 0,
      shapeFlag: o,
      patchFlag: s,
      dynamicProps: r,
      dynamicChildren: null,
      appContext: null,
      ctx: wn
    };
    if (a) {
      Tr(l, n);
      if (o & 128) {
        e.normalize(l);
      }
    } else if (n) {
      l.shapeFlag |= B(n) ? 8 : 16;
    }
    if (pr > 0 && !i && dr && (l.patchFlag > 0 || o & 6) && l.patchFlag !== 32) {
      dr.push(l);
    }
    return l;
  }
  const Ar = function (e, t = null, n = null, s = 0, r = null, o = false) {
    if (!e || e === os) {
      e = lr;
    }
    if (vr(e)) {
      const s = _r(e, t, true);
      if (n) {
        Tr(s, n);
      }
      if (pr > 0 && !o && dr) {
        if (s.shapeFlag & 6) {
          dr[dr.indexOf(e)] = s;
        } else {
          dr.push(s);
        }
      }
      s.patchFlag = -2;
      return s;
    }
    i = e;
    if (V(i) && "__vccOpts" in i) {
      e = e.__vccOpts;
    }
    var i;
    if (t) {
      t = function (e) {
        if (e) {
          if (Ut(e) || Ls(e)) {
            return j({}, e);
          } else {
            return e;
          }
        } else {
          return null;
        }
      }(t);
      let {
        class: e,
        style: n
      } = t;
      if (e && !B(e)) {
        t.class = he(e);
      }
      if (W(n)) {
        if (Ut(n) && !$(n)) {
          n = j({}, n);
        }
        t.style = ue(n);
      }
    }
    const a = B(e) ? 1 : or(e) ? 128 : (e => e.__isTeleport)(e) ? 64 : W(e) ? 4 : V(e) ? 2 : 0;
    return wr(e, t, n, s, r, a, o, true);
  };
  function _r(e, t, n = false, s = false) {
    const {
      props: r,
      ref: o,
      patchFlag: i,
      children: a,
      transition: l
    } = e;
    const c = t ? function (...e) {
      const t = {};
      for (let n = 0; n < e.length; n++) {
        const s = e[n];
        for (const e in s) {
          if (e === "class") {
            if (t.class !== s.class) {
              t.class = he([t.class, s.class]);
            }
          } else if (e === "style") {
            t.style = ue([t.style, s.style]);
          } else if (F(e)) {
            const n = t[e];
            const r = s[e];
            if (!r || n === r || $(n) && n.includes(r)) {
              if (r == null && n == null && !O(e)) {
                t[e] = r;
              }
            } else {
              t[e] = n ? [].concat(n, r) : r;
            }
          } else if (e !== "") {
            t[e] = s[e];
          }
        }
      }
      return t;
    }(r || {}, t) : r;
    const u = {
      __v_isVNode: true,
      __v_skip: true,
      type: e.type,
      props: c,
      key: c && br(c),
      ref: t && t.ref ? n && o ? $(o) ? o.concat(xr(t)) : [o, xr(t)] : xr(t) : o,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: a,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== ir ? i === -1 ? 16 : i | 16 : i,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: l,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && _r(e.ssContent),
      ssFallback: e.ssFallback && _r(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce
    };
    if (l && s) {
      In(u, l.clone(u));
    }
    return u;
  }
  function kr(e = " ", t = 0) {
    return Ar(ar, null, e, t);
  }
  function Cr(e = "", t = false) {
    if (t) {
      fr();
      return hr(Ar(lr, null, e, n, s, true));
    } else {
      return Ar(lr, null, e);
    }
    var n;
    var s;
  }
  function Sr(e) {
    if (e == null || typeof e == "boolean") {
      return Ar(lr);
    } else if ($(e)) {
      return Ar(ir, null, e.slice());
    } else if (vr(e)) {
      return Er(e);
    } else {
      return Ar(ar, null, String(e));
    }
  }
  function Er(e) {
    if (e.el === null && e.patchFlag !== -1 || e.memo) {
      return e;
    } else {
      return _r(e);
    }
  }
  function Tr(e, t) {
    let n = 0;
    const {
      shapeFlag: s
    } = e;
    if (t == null) {
      t = null;
    } else if ($(t)) {
      n = 16;
    } else if (typeof t == "object") {
      if (s & 65) {
        const n = t.default;
        if (n) {
          if (n._c) {
            n._d = false;
          }
          Tr(e, n());
          if (n._c) {
            n._d = true;
          }
        }
        return;
      }
      {
        n = 32;
        const s = t._;
        if (s || Ls(t)) {
          if (s === 3 && wn) {
            if (wn.slots._ === 1) {
              t._ = 1;
            } else {
              t._ = 2;
              e.patchFlag |= 1024;
            }
          }
        } else {
          t._ctx = wn;
        }
      }
    } else if (V(t)) {
      t = {
        default: t,
        _ctx: wn
      };
      n = 32;
    } else {
      t = String(t);
      if (s & 64) {
        n = 16;
        t = [kr(t)];
      } else {
        n = 8;
      }
    }
    e.children = t;
    e.shapeFlag |= n;
  }
  function Mr(e, t, n, s = null) {
    rn(e, t, 7, [n, s]);
  }
  const Pr = ks();
  let Fr = 0;
  let Or = null;
  const jr = () => Or || wn;
  let Ir;
  let Rr;
  {
    const e = ce();
    const t = (t, n) => {
      let s;
      if (!(s = e[t])) {
        s = e[t] = [];
      }
      s.push(n);
      return e => {
        if (s.length > 1) {
          s.forEach(t => t(e));
        } else {
          s[0](e);
        }
      };
    };
    Ir = t("__VUE_INSTANCE_SETTERS__", e => Or = e);
    Rr = t("__VUE_SSR_SETTERS__", e => Lr = e);
  }
  const Dr = e => {
    const t = Or;
    Ir(e);
    e.scope.on();
    return () => {
      e.scope.off();
      Ir(t);
    };
  };
  const $r = () => {
    if (Or) {
      Or.scope.off();
    }
    Ir(null);
  };
  function Nr(e) {
    return e.vnode.shapeFlag & 4;
  }
  let Lr = false;
  function Ur(e, t, n) {
    if (V(t)) {
      if (e.type.__ssrInlineRender) {
        e.ssrRender = t;
      } else {
        e.render = t;
      }
    } else if (W(t)) {
      e.setupState = Gt(t);
    }
    Vr(e);
  }
  function Vr(e, t, n) {
    const s = e.type;
    e.render ||= s.render || M;
    {
      const t = Dr(e);
      qe();
      try {
        ps(e);
      } finally {
        We();
        t();
      }
    }
  }
  const Br = {
    get: (e, t) => {
      et(e, 0, "");
      return e[t];
    }
  };
  function qr(e) {
    if (e.exposed) {
      return e.exposeProxy ||= new Proxy(Gt((t = e.exposed, !D(t, "__v_skip") && Object.isExtensible(t) && ie(t, "__v_skip", true), t)), {
        get: (t, n) => n in t ? t[n] : n in ls ? ls[n](e) : undefined,
        has: (e, t) => t in e || t in ls
      });
    } else {
      return e.proxy;
    }
    var t;
  }
  const Wr = (e, t) => Yt(e, 0, Lr);
  const Hr = "3.5.35";
  let zr;
  const Kr = typeof window != "undefined" && window.trustedTypes;
  if (Kr) {
    try {
      zr = Kr.createPolicy("vue", {
        createHTML: e => e
      });
    } catch (fl) {}
  }
  const Jr = zr ? e => zr.createHTML(e) : e => e;
  const Gr = typeof document != "undefined" ? document : null;
  const Zr = Gr && Gr.createElement("template");
  const Yr = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null);
    },
    remove: e => {
      const t = e.parentNode;
      if (t) {
        t.removeChild(e);
      }
    },
    createElement: (e, t, n, s) => {
      const r = t === "svg" ? Gr.createElementNS("http://www.w3.org/2000/svg", e) : t === "mathml" ? Gr.createElementNS("http://www.w3.org/1998/Math/MathML", e) : n ? Gr.createElement(e, {
        is: n
      }) : Gr.createElement(e);
      if (e === "select" && s && s.multiple != null) {
        r.setAttribute("multiple", s.multiple);
      }
      return r;
    },
    createText: e => Gr.createTextNode(e),
    createComment: e => Gr.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: e => e.parentNode,
    nextSibling: e => e.nextSibling,
    querySelector: e => Gr.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    insertStaticContent(e, t, n, s, r, o) {
      const i = n ? n.previousSibling : t.lastChild;
      if (r && (r === o || r.nextSibling)) {
        while (t.insertBefore(r.cloneNode(true), n), r !== o && (r = r.nextSibling));
      } else {
        Zr.innerHTML = Jr(s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e);
        const r = Zr.content;
        if (s === "svg" || s === "mathml") {
          const e = r.firstChild;
          while (e.firstChild) {
            r.appendChild(e.firstChild);
          }
          r.removeChild(e);
        }
        t.insertBefore(r, n);
      }
      return [i ? i.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
    }
  };
  const Xr = Symbol("_vtc");
  const Qr = Symbol("_vod");
  const eo = Symbol("_vsh");
  const to = Symbol("");
  const no = /(?:^|;)\s*display\s*:/;
  const so = /\s*!important$/;
  function ro(e, t, n) {
    if ($(n)) {
      n.forEach(n => ro(e, t, n));
    } else {
      if (n == null) {
        n = "";
      }
      if (t.startsWith("--")) {
        e.setProperty(t, n);
      } else {
        const s = function (e, t) {
          const n = io[t];
          if (n) {
            return n;
          }
          let s = Q(t);
          if (s !== "filter" && s in e) {
            return io[t] = s;
          }
          s = ne(s);
          for (let r = 0; r < oo.length; r++) {
            const n = oo[r] + s;
            if (n in e) {
              return io[t] = n;
            }
          }
          return t;
        }(e, t);
        if (so.test(n)) {
          e.setProperty(te(s), n.replace(so, ""), "important");
        } else {
          e[s] = n;
        }
      }
    }
  }
  const oo = ["Webkit", "Moz", "ms"];
  const io = {};
  function ao(e, t, n, s) {
    return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && B(s) && n === s;
  }
  const lo = "http://www.w3.org/1999/xlink";
  function co(e, t, n, s, r, o = me(t)) {
    if (s && t.startsWith("xlink:")) {
      if (n == null) {
        e.removeAttributeNS(lo, t.slice(6, t.length));
      } else {
        e.setAttributeNS(lo, t, n);
      }
    } else if (n == null || o && !ve(n)) {
      e.removeAttribute(t);
    } else {
      e.setAttribute(t, o ? "" : q(n) ? String(n) : n);
    }
  }
  function uo(e, t, n, s, r) {
    if (t === "innerHTML" || t === "textContent") {
      if (n != null) {
        e[t] = t === "innerHTML" ? Jr(n) : n;
      }
      return;
    }
    const o = e.tagName;
    if (t === "value" && o !== "PROGRESS" && !o.includes("-")) {
      const s = o === "OPTION" ? e.getAttribute("value") || "" : e.value;
      const r = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
      if (s !== r || !("_value" in e)) {
        e.value = r;
      }
      if (n == null) {
        e.removeAttribute(t);
      }
      e._value = n;
      return;
    }
    let i = false;
    if (n === "" || n == null) {
      const s = typeof e[t];
      if (s === "boolean") {
        n = ve(n);
      } else if (n == null && s === "string") {
        n = "";
        i = true;
      } else if (s === "number") {
        n = 0;
        i = true;
      }
    }
    try {
      e[t] = n;
    } catch (fl) {}
    if (i) {
      e.removeAttribute(r || t);
    }
  }
  function fo(e, t, n, s) {
    e.addEventListener(t, n, s);
  }
  const po = Symbol("_vei");
  function go(e, t, n, s, r = null) {
    const o = e[po] ||= {};
    const i = o[t];
    if (s && i) {
      i.value = s;
    } else {
      const [n, a] = function (e) {
        let t;
        if (ho.test(e)) {
          let n;
          for (t = {}; n = e.match(ho);) {
            e = e.slice(0, e.length - n[0].length);
            t[n[0].toLowerCase()] = true;
          }
        }
        const n = e[2] === ":" ? e.slice(3) : te(e.slice(2));
        return [n, t];
      }(t);
      if (s) {
        const i = o[t] = function (e, t) {
          const n = e => {
            if (e._vts) {
              if (e._vts <= n.attached) {
                return;
              }
            } else {
              e._vts = Date.now();
            }
            const s = n.value;
            if ($(s)) {
              const n = e.stopImmediatePropagation;
              e.stopImmediatePropagation = () => {
                n.call(e);
                e._stopped = true;
              };
              const r = s.slice();
              const o = [e];
              for (let s = 0; s < r.length && !e._stopped; s++) {
                const e = r[s];
                if (e) {
                  rn(e, t, 5, o);
                }
              }
            } else {
              rn(s, t, 5, [e]);
            }
          };
          n.value = e;
          n.attached = yo();
          return n;
        }(s, r);
        fo(e, n, i, a);
      } else if (i) {
        (function (e, t, n, s) {
          e.removeEventListener(t, n, s);
        })(e, n, i, a);
        o[t] = undefined;
      }
    }
  }
  const ho = /(?:Once|Passive|Capture)$/;
  let mo = 0;
  const vo = Promise.resolve();
  const yo = () => mo || (vo.then(() => mo = 0), mo = Date.now());
  const bo = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123;
  const xo = e => {
    const t = e.props["onUpdate:modelValue"] || false;
    if ($(t)) {
      return e => oe(t, e);
    } else {
      return t;
    }
  };
  const wo = Symbol("_assign");
  const Ao = {
    deep: true,
    created(e, {
      value: t,
      modifiers: {
        number: n
      }
    }, s) {
      const r = L(t);
      fo(e, "change", () => {
        const t = Array.prototype.filter.call(e.options, e => e.selected).map(e => n ? ae(ko(e)) : ko(e));
        e[wo](e.multiple ? r ? new Set(t) : t : t[0]);
        e._assigning = true;
        gn(() => {
          e._assigning = false;
        });
      });
      e[wo] = xo(s);
    },
    mounted(e, {
      value: t
    }) {
      _o(e, t);
    },
    beforeUpdate(e, t, n) {
      e[wo] = xo(n);
    },
    updated(e, {
      value: t
    }) {
      if (!e._assigning) {
        _o(e, t);
      }
    }
  };
  function _o(e, t) {
    const n = e.multiple;
    const s = $(t);
    if (!n || s || L(t)) {
      for (let r = 0, o = e.options.length; r < o; r++) {
        const o = e.options[r];
        const i = ko(o);
        if (n) {
          if (s) {
            const e = typeof i;
            o.selected = e === "string" || e === "number" ? t.some(e => String(e) === String(i)) : be(t, i) > -1;
          } else {
            o.selected = t.has(i);
          }
        } else if (ye(ko(o), t)) {
          if (e.selectedIndex !== r) {
            e.selectedIndex = r;
          }
          return;
        }
      }
      if (!n && e.selectedIndex !== -1) {
        e.selectedIndex = -1;
      }
    }
  }
  function ko(e) {
    if ("_value" in e) {
      return e._value;
    } else {
      return e.value;
    }
  }
  const Co = j({
    patchProp: (e, t, n, s, r, o) => {
      const i = r === "svg";
      if (t === "class") {
        (function (e, t, n) {
          const s = e[Xr];
          if (s) {
            t = (t ? [t, ...s] : [...s]).join(" ");
          }
          if (t == null) {
            e.removeAttribute("class");
          } else if (n) {
            e.setAttribute("class", t);
          } else {
            e.className = t;
          }
        })(e, s, i);
      } else if (t === "style") {
        (function (e, t, n) {
          const s = e.style;
          const r = B(n);
          let o = false;
          if (n && !r) {
            if (t) {
              if (B(t)) {
                for (const e of t.split(";")) {
                  const t = e.slice(0, e.indexOf(":")).trim();
                  if (n[t] == null) {
                    ro(s, t, "");
                  }
                }
              } else {
                for (const e in t) {
                  if (n[e] == null) {
                    ro(s, e, "");
                  }
                }
              }
            }
            for (const r in n) {
              if (r === "display") {
                o = true;
              }
              const i = n[r];
              if (i != null) {
                if (!ao(e, r, !B(t) && t ? t[r] : undefined, i)) {
                  ro(s, r, i);
                }
              } else {
                ro(s, r, "");
              }
            }
          } else if (r) {
            if (t !== n) {
              const e = s[to];
              if (e) {
                n += ";" + e;
              }
              s.cssText = n;
              o = no.test(n);
            }
          } else if (t) {
            e.removeAttribute("style");
          }
          if (Qr in e) {
            e[Qr] = o ? s.display : "";
            if (e[eo]) {
              s.display = "none";
            }
          }
        })(e, n, s);
      } else if (F(t)) {
        if (!O(t)) {
          go(e, t, 0, s, o);
        }
      } else if (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : function (e, t, n, s) {
        if (s) {
          return t === "innerHTML" || t === "textContent" || !!(t in e) && !!bo(t) && !!V(n);
        }
        if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect") {
          return false;
        }
        if (t === "sandbox" && e.tagName === "IFRAME") {
          return false;
        }
        if (t === "form") {
          return false;
        }
        if (t === "list" && e.tagName === "INPUT") {
          return false;
        }
        if (t === "type" && e.tagName === "TEXTAREA") {
          return false;
        }
        if (t === "width" || t === "height") {
          const t = e.tagName;
          if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") {
            return false;
          }
        }
        if (bo(t) && B(n)) {
          return false;
        }
        return t in e;
      }(e, t, s, i)) {
        uo(e, t, s);
        if (!e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected")) {
          co(e, t, s, i, 0, t !== "value");
        }
      } else if (e._isVueCE && (function (e, t) {
        const n = e._def.props;
        if (!n) {
          return false;
        }
        const s = Q(t);
        if (Array.isArray(n)) {
          return n.some(e => Q(e) === s);
        } else {
          return Object.keys(n).some(e => Q(e) === s);
        }
      }(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !B(s)))) {
        uo(e, Q(t), s, 0, t);
      } else {
        if (t === "true-value") {
          e._trueValue = s;
        } else if (t === "false-value") {
          e._falseValue = s;
        }
        co(e, t, s, i);
      }
    }
  }, Yr);
  let So;
  const Eo = (...e) => {
    const t = (So ||= Xs(Co)).createApp(...e);
    const {
      mount: n
    } = t;
    t.mount = e => {
      const s = function (e) {
        if (B(e)) {
          return document.querySelector(e);
        }
        return e;
      }(e);
      if (!s) {
        return;
      }
      const r = t._component;
      if (!V(r) && !r.render && !r.template) {
        r.template = s.innerHTML;
      }
      if (s.nodeType === 1) {
        s.textContent = "";
      }
      const o = n(s, false, function (e) {
        if (e instanceof SVGElement) {
          return "svg";
        }
        if (typeof MathMLElement == "function" && e instanceof MathMLElement) {
          return "mathml";
        }
      }(s));
      if (s instanceof Element) {
        s.removeAttribute("v-cloak");
        s.setAttribute("data-v-app", "");
      }
      return o;
    };
    return t;
  };
  class To extends Error {
    static wrap(e, t) {
      if (e instanceof To) {
        return e;
      } else {
        return new To(t || e.message);
      }
    }
    static unsupportedTab(e) {
      return new To(Mo.UNSUPPORTED_TAB(e));
    }
    static environmentError() {
      return new To("【环境异常】请尝试点面板右上角刷新按钮修复");
    }
  }
  const Mo = {
    UNSUPPORTED_TAB: e => `不支持对当前页面进行${e}操作`,
    INVALID_RANGE: (e, t) => `输入值必须在 ${e} 到 ${t} 之间。`,
    FETCH_FAILED: (e, t) => `请求接口 ${e} 失败，错误码：${t}`
  };
  const Po = {
    try: "https://pwwjpto7tva.feishu.cn/wiki/M9WYwT13eiqIhvk3sSFcdzHonRh",
    qa: "https://pwwjpto7tva.feishu.cn/wiki/KbF4wQdAsioJkzkTaJtcZezznxe",
    valid: "https://pwwjpto7tva.feishu.cn/wiki/CvLdwi6Z7i9OpzkvqUfcuxFQn7G",
    up_browser: "https://pwwjpto7tva.feishu.cn/wiki/J1TTwVl0IiaHyQkgZUecx6NKnyc",
    deduction: "https://pwwjpto7tva.feishu.cn/wiki/ELFHwqunJi1gzik1ZyCcZxsXnef#share-YrhOdHrBloxzOfxPStVcGlg4nLg",
    price: "https://pwwjpto7tva.feishu.cn/wiki/ELFHwqunJi1gzik1ZyCcZxsXnef#share-RB6VdRn7CoLPxzxclXrci2amnfg",
    collect: "https://pwwjpto7tva.feishu.cn/wiki/XPrlw7Vh7iQdTwkn8kXcRJECnxb",
    setting: "https://pwwjpto7tva.feishu.cn/wiki/OwxHwsvUIiwCUqkAgkncv7KjnMd"
  };
  async function Fo(e, t) {
    let n;
    try {
      const s = e();
      n = t && t > 0 ? await async function (e, t, n = "操作超时") {
        let s;
        const r = new Promise((e, r) => {
          s = setTimeout(() => {
            const e = new To(n);
            e.name = "TimeoutError";
            r(e);
          }, t);
        });
        try {
          return await Promise.race([e, r]);
        } finally {
          clearTimeout(s);
        }
      }(s, t, "[通信异常] 操作超时，请稍后重试") : await s;
    } catch (s) {
      const e = s.name === "TimeoutError";
      const t = e ? new To(s.message) : To.communicationError();
      t.name = e ? "TimeoutError" : "CommunicationError";
      t.stack = s.stack;
      throw t;
    }
    if (!n || typeof n != "object") {
      throw To.environmentError();
    }
    if (n.success === false) {
      const {
        name: e,
        message: t,
        stack: s
      } = n.error;
      const r = new To(t);
      r.name = `[RPCError] ${e}`;
      if (s) {
        r.stack = s;
      }
      throw r;
    }
    return n.data;
  }
  function Oo(e, t = {}) {
    return new Proxy({}, {
      get: (n, s) => async n => await Fo(() => e.sendMessage(s, n), t.timeout)
    });
  }
  function jo(e, t = {}) {
    return new Proxy({}, {
      get: (n, s) => async (...n) => {
        const r = n.pop();
        const o = n[0] || null;
        return await Fo(() => t.forward ? e.sendMessage("FORWARD_TO_CONTENT", {
          method: s,
          data: o,
          tab: r
        }) : e.sendMessage(s, o, r), t.timeout);
      }
    });
  }
  function Io(e, t) {
    Object.keys(t).forEach(n => {
      e.onMessage(n, async ({
        data: e,
        sender: s
      }) => {
        e = {
          ...e,
          sender: s
        };
        return await async function (e) {
          try {
            return {
              success: true,
              data: await e()
            };
          } catch (t) {
            return {
              success: false,
              error: {
                name: t.name,
                message: t.message,
                stack: t.stack
              }
            };
          }
        }(() => t[n](e));
      });
    });
  }
  var Ro;
  var Do = {
    exports: {}
  };
  const $o = b((Ro || (Ro = 1, typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" && self, function (e) {
    if (!globalThis.chrome || !globalThis.chrome.runtime || !globalThis.chrome.runtime.id) {
      throw new Error("This script should only be loaded in a browser extension.");
    }
    if (globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id) {
      e.exports = globalThis.browser;
    } else {
      const t = "The message port closed before a response was received.";
      const n = e => {
        const n = {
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
        if (Object.keys(n).length === 0) {
          throw new Error("api-metadata.json has not been included in browser-polyfill");
        }
        class s extends WeakMap {
          constructor(e, t = undefined) {
            super(t);
            this.createItem = e;
          }
          get(e) {
            if (!this.has(e)) {
              this.set(e, this.createItem(e));
            }
            return super.get(e);
          }
        }
        const r = e => e && typeof e == "object" && typeof e.then == "function";
        const o = (t, n) => (...s) => {
          if (e.runtime.lastError) {
            t.reject(new Error(e.runtime.lastError.message));
          } else if (n.singleCallbackArg || s.length <= 1 && n.singleCallbackArg !== false) {
            t.resolve(s[0]);
          } else {
            t.resolve(s);
          }
        };
        const i = e => e == 1 ? "argument" : "arguments";
        const a = (e, t) => function (n, ...s) {
          if (s.length < t.minArgs) {
            throw new Error(`Expected at least ${t.minArgs} ${i(t.minArgs)} for ${e}(), got ${s.length}`);
          }
          if (s.length > t.maxArgs) {
            throw new Error(`Expected at most ${t.maxArgs} ${i(t.maxArgs)} for ${e}(), got ${s.length}`);
          }
          return new Promise((r, i) => {
            if (t.fallbackToNoCallback) {
              try {
                n[e](...s, o({
                  resolve: r,
                  reject: i
                }, t));
              } catch (a) {
                n[e](...s);
                t.fallbackToNoCallback = false;
                t.noCallback = true;
                r();
              }
            } else if (t.noCallback) {
              n[e](...s);
              r();
            } else {
              n[e](...s, o({
                resolve: r,
                reject: i
              }, t));
            }
          });
        };
        const l = (e, t, n) => new Proxy(t, {
          apply: (t, s, r) => n.call(s, e, ...r)
        });
        let c = Function.call.bind(Object.prototype.hasOwnProperty);
        const u = (e, t = {}, n = {}) => {
          let s = Object.create(null);
          let r = {
            has: (t, n) => n in e || n in s,
            get(r, o, i) {
              if (o in s) {
                return s[o];
              }
              if (!(o in e)) {
                return;
              }
              let d = e[o];
              if (typeof d == "function") {
                if (typeof t[o] == "function") {
                  d = l(e, e[o], t[o]);
                } else if (c(n, o)) {
                  let t = a(o, n[o]);
                  d = l(e, e[o], t);
                } else {
                  d = d.bind(e);
                }
              } else if (typeof d == "object" && d !== null && (c(t, o) || c(n, o))) {
                d = u(d, t[o], n[o]);
              } else {
                if (!c(n, "*")) {
                  Object.defineProperty(s, o, {
                    configurable: true,
                    enumerable: true,
                    get: () => e[o],
                    set(t) {
                      e[o] = t;
                    }
                  });
                  return d;
                }
                d = u(d, t[o], n["*"]);
              }
              s[o] = d;
              return d;
            },
            set: (t, n, r, o) => {
              if (n in s) {
                s[n] = r;
              } else {
                e[n] = r;
              }
              return true;
            },
            defineProperty: (e, t, n) => Reflect.defineProperty(s, t, n),
            deleteProperty: (e, t) => Reflect.deleteProperty(s, t)
          };
          let o = Object.create(e);
          return new Proxy(o, r);
        };
        const d = e => ({
          addListener(t, n, ...s) {
            t.addListener(e.get(n), ...s);
          },
          hasListener: (t, n) => t.hasListener(e.get(n)),
          removeListener(t, n) {
            t.removeListener(e.get(n));
          }
        });
        const f = new s(e => typeof e != "function" ? e : function (t) {
          const n = u(t, {}, {
            getContent: {
              minArgs: 0,
              maxArgs: 0
            }
          });
          e(n);
        });
        const p = new s(e => typeof e != "function" ? e : function (t, n, s) {
          let o;
          let i;
          let a = false;
          let l = new Promise(e => {
            o = function (t) {
              a = true;
              e(t);
            };
          });
          try {
            i = e(t, n, o);
          } catch (d) {
            i = Promise.reject(d);
          }
          const c = i !== true && r(i);
          if (i !== true && !c && !a) {
            return false;
          }
          const u = e => {
            e.then(e => {
              s(e);
            }, e => {
              let t;
              t = e && (e instanceof Error || typeof e.message == "string") ? e.message : "An unexpected error occurred";
              s({
                __mozWebExtensionPolyfillReject__: true,
                message: t
              });
            }).catch(e => {});
          };
          u(c ? i : l);
          return true;
        });
        const g = ({
          reject: n,
          resolve: s
        }, r) => {
          if (e.runtime.lastError) {
            if (e.runtime.lastError.message === t) {
              s();
            } else {
              n(new Error(e.runtime.lastError.message));
            }
          } else if (r && r.__mozWebExtensionPolyfillReject__) {
            n(new Error(r.message));
          } else {
            s(r);
          }
        };
        const h = (e, t, n, ...s) => {
          if (s.length < t.minArgs) {
            throw new Error(`Expected at least ${t.minArgs} ${i(t.minArgs)} for ${e}(), got ${s.length}`);
          }
          if (s.length > t.maxArgs) {
            throw new Error(`Expected at most ${t.maxArgs} ${i(t.maxArgs)} for ${e}(), got ${s.length}`);
          }
          return new Promise((e, t) => {
            const r = g.bind(null, {
              resolve: e,
              reject: t
            });
            s.push(r);
            n.sendMessage(...s);
          });
        };
        const m = {
          devtools: {
            network: {
              onRequestFinished: d(f)
            }
          },
          runtime: {
            onMessage: d(p),
            onMessageExternal: d(p),
            sendMessage: h.bind(null, "sendMessage", {
              minArgs: 1,
              maxArgs: 3
            })
          },
          tabs: {
            sendMessage: h.bind(null, "sendMessage", {
              minArgs: 2,
              maxArgs: 3
            })
          }
        };
        const v = {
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
        n.privacy = {
          network: {
            "*": v
          },
          services: {
            "*": v
          },
          websites: {
            "*": v
          }
        };
        return u(e, m, n);
      };
      e.exports = n(chrome);
    }
  }(Do)), Do.exports));
  const No = [Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError, AggregateError, globalThis.DOMException, globalThis.AssertionError, globalThis.SystemError].filter(Boolean).map(e => [e.name, e]);
  const Lo = new Map(No);
  class Uo extends Error {
    name = "NonError";
    constructor(e) {
      super(Uo._prepareSuperMessage(e));
    }
    static _prepareSuperMessage(e) {
      try {
        return JSON.stringify(e);
      } catch {
        return String(e);
      }
    }
  }
  const Vo = [{
    property: "name",
    enumerable: false
  }, {
    property: "message",
    enumerable: false
  }, {
    property: "stack",
    enumerable: false
  }, {
    property: "code",
    enumerable: true
  }, {
    property: "cause",
    enumerable: false
  }, {
    property: "errors",
    enumerable: false
  }];
  const Bo = new WeakSet();
  const qo = e => {
    const t = Lo.get(e) ?? Error;
    if (t === AggregateError) {
      return new t([]);
    } else {
      return new t();
    }
  };
  const Wo = ({
    from: e,
    seen: t,
    to: n,
    forceEnumerable: s,
    maxDepth: r,
    depth: o,
    useToJSON: i,
    serialize: a
  }) => {
    n ||= Array.isArray(e) ? [] : !a && Ko(e) ? qo(e.name) : {};
    t.push(e);
    if (o >= r) {
      return n;
    }
    if (i && typeof e.toJSON == "function" && !Bo.has(e)) {
      return (e => {
        Bo.add(e);
        const t = e.toJSON();
        Bo.delete(e);
        return t;
      })(e);
    }
    const l = e => Wo({
      from: e,
      seen: [...t],
      forceEnumerable: s,
      maxDepth: r,
      depth: o,
      useToJSON: i,
      serialize: a
    });
    for (const [c, u] of Object.entries(e)) {
      if (u && u instanceof Uint8Array && u.constructor.name === "Buffer") {
        n[c] = "[object Buffer]";
      } else if (u === null || typeof u != "object" || typeof u.pipe != "function") {
        if (typeof u != "function") {
          if (u && typeof u == "object") {
            if (t.includes(e[c])) {
              n[c] = "[Circular]";
            } else {
              o++;
              n[c] = l(e[c]);
            }
          } else {
            try {
              n[c] = u;
            } catch {}
          }
        }
      } else {
        n[c] = "[object Stream]";
      }
    }
    if (a || n instanceof Error) {
      for (const {
        property: c,
        enumerable: u
      } of Vo) {
        if (e[c] !== undefined && e[c] !== null) {
          Object.defineProperty(n, c, {
            value: Ko(e[c]) || Array.isArray(e[c]) ? l(e[c]) : e[c],
            enumerable: !!s || u,
            configurable: true,
            writable: true
          });
        }
      }
    }
    return n;
  };
  function Ho(e, t = {}) {
    const {
      maxDepth: n = Number.POSITIVE_INFINITY,
      useToJSON: s = true
    } = t;
    if (typeof e == "object" && e !== null) {
      return Wo({
        from: e,
        seen: [],
        forceEnumerable: true,
        maxDepth: n,
        depth: 0,
        useToJSON: s,
        serialize: true
      });
    } else if (typeof e == "function") {
      return `[Function: ${e.name || "anonymous"}]`;
    } else {
      return e;
    }
  }
  function zo(e, t = {}) {
    const {
      maxDepth: n = Number.POSITIVE_INFINITY
    } = t;
    if (e instanceof Error) {
      return e;
    } else if (function (e) {
      return Boolean(e) && typeof e == "object" && typeof e.message == "string" && !Array.isArray(e);
    }(e)) {
      return Wo({
        from: e,
        seen: [],
        to: qo(e.name),
        maxDepth: n,
        depth: 0,
        serialize: false
      });
    } else {
      return new Uo(e);
    }
  }
  function Ko(e) {
    return Boolean(e) && typeof e == "object" && typeof e.name == "string" && typeof e.message == "string" && typeof e.stack == "string";
  }
  function Jo(e) {
    let t;
    let n = {};
    function s() {
      if (Object.entries(n).length === 0) {
        t?.();
        t = undefined;
      }
    }
    let r = Math.floor(Math.random() * 10000);
    return {
      async sendMessage(t, n, ...s) {
        const o = {
          id: r++,
          type: t,
          data: n,
          timestamp: Date.now()
        };
        const i = (await e.verifyMessageData?.(o)) ?? o;
        e.logger?.debug(`[messaging] sendMessage {id=${i.id}} ─ᐅ`, i, ...s);
        const a = await e.sendMessage(i, ...s);
        const {
          res: l,
          err: c
        } = a ?? {
          err: new Error("No response")
        };
        e.logger?.debug(`[messaging] sendMessage {id=${i.id}} ᐊ─`, {
          res: l,
          err: c
        });
        if (c != null) {
          throw zo(c);
        }
        return l;
      },
      onMessage(r, o) {
        if (t == null) {
          e.logger?.debug(`[messaging] "${r}" initialized the message listener for this context`);
          t = e.addRootListener(t => {
            if (typeof t.type != "string" || typeof t.timestamp != "number") {
              if (e.breakError) {
                return;
              }
              const n = Error(`[messaging] Unknown message format, must include the 'type' & 'timestamp' fields, received: ${JSON.stringify(t)}`);
              e.logger?.error(n);
              throw n;
            }
            e?.logger?.debug("[messaging] Received message", t);
            const s = n[t.type];
            if (s == null) {
              return;
            }
            const r = s(t);
            return Promise.resolve(r).then(t => e.verifyMessageData?.(t) ?? t).then(n => {
              e?.logger?.debug(`[messaging] onMessage {id=${t.id}} ─ᐅ`, {
                res: n
              });
              return {
                res: n
              };
            }).catch(n => {
              e?.logger?.debug(`[messaging] onMessage {id=${t.id}} ─ᐅ`, {
                err: n
              });
              return {
                err: Ho(n)
              };
            });
          });
        }
        if (n[r] != null) {
          const t = Error(`[messaging] In this JS context, only one listener can be setup for ${r}`);
          e.logger?.error(t);
          throw t;
        }
        n[r] = o;
        e.logger?.log(`[messaging] Added listener for ${r}`);
        return () => {
          delete n[r];
          s();
        };
      },
      removeAllListeners() {
        Object.keys(n).forEach(e => {
          delete n[e];
        });
        s();
      }
    };
  }
  function Go(e) {
    return Jo({
      ...e,
      sendMessage(e, t) {
        if (t == null) {
          return $o.runtime.sendMessage(e);
        }
        const n = typeof t == "number" ? {
          tabId: t
        } : t;
        return $o.tabs.sendMessage(n.tabId, e, n.frameId != null ? {
          frameId: n.frameId
        } : undefined);
      },
      addRootListener(e) {
        const t = (t, n, s) => {
          const r = e(typeof t == "object" ? {
            ...t,
            sender: n
          } : t);
          if (r instanceof Promise) {
            r.then(s);
            return true;
          } else {
            return r;
          }
        };
        $o.runtime.onMessage.addListener(t);
        return () => $o.runtime.onMessage.removeListener(t);
      }
    });
  }
  class Zo {
    static $id = "offscreen";
  }
  const Yo = Go();
  class Xo {
    static $id = "content";
  }
  const Qo = Go();
  class ei {
    static $id = "storage";
  }
  const ti = Go();
  class ni {
    static $id = "copy";
  }
  const si = Go();
  class ri {
    static $id = "sw";
  }
  const oi = Go({
    logger: console
  });
  class ii {
    static $id = "sw-page";
  }
  const ai = Go();
  var li;
  for (var ci = 256, ui = []; ci--;) {
    ui[ci] = (ci + 256).toString(16).substring(1);
  }
  const di = "@webext-core/messaging/window";
  const fi = "@webext-core/messaging/window/response";
  function pi(e) {
    const t = e.namespace;
    const n = function () {
      var e = 0;
      if (!li || ci + 11 > 512) {
        li = "";
        ci = 0;
        for (; e < 256; e++) {
          li += ui[Math.random() * 256 | 0];
        }
      }
      return li.substring(ci, 11 + ci++);
    }();
    let s = [];
    const r = Jo({
      ...e,
      sendMessage: (e, r) => ((e, r) => new Promise(o => {
        const i = s => {
          if (s.data.type === fi && s.data.namespace === t && s.data.instanceId !== n && s.data.message.type === e.type && s.data.message.id === e.id) {
            o(s.data.response);
            a();
          }
        };
        const a = () => window.removeEventListener("message", i);
        s.push(a);
        window.addEventListener("message", i);
        const l = r?.window ?? window;
        const c = r?.origin;
        l.postMessage({
          type: di,
          message: e,
          senderOrigin: location.origin,
          namespace: t,
          instanceId: n
        }, c ?? "*");
      }))(e, r),
      addRootListener(e) {
        const s = async s => {
          if (s.data.type !== di || s.data.namespace !== t || s.data.instanceId === n) {
            return;
          }
          let r;
          try {
            r = await e(s.data.message);
          } catch (i) {
            r = {
              err: i
            };
          }
          const o = {
            type: fi,
            response: r,
            instanceId: n,
            message: {
              ...s.data.message,
              data: "ignored"
            },
            namespace: t
          };
          s.source?.postMessage(o, s.data.senderOrigin);
        };
        window.addEventListener("message", s);
        return () => window.removeEventListener("message", s);
      },
      verifyMessageData: e => structuredClone(e)
    });
    return {
      ...r,
      removeAllListeners() {
        r.removeAllListeners();
        s.forEach(e => e());
        s = [];
      }
    };
  }
  class gi {
    static $id = "win";
  }
  const hi = pi({
    namespace: "yx-fs-cliper-ui"
  });
  pi({
    namespace: "yx-fs-copy"
  });
  class mi {
    static $id = "updater";
  }
  const vi = new Map();
  function yi(e, t) {
    vi.set(e, t);
  }
  function bi(e) {
    return vi.get(e);
  }
  function xi(e) {
    return vi.get(e);
  }
  const wi = new class {
    get bgProxy() {
      return xi(ri);
    }
    get pageProxy() {
      return xi(ii);
    }
    get contentProxy() {
      return bi(Xo);
    }
    get storageProxy() {
      return bi(ei);
    }
    get offscreenProxy() {
      return xi(Zo);
    }
    get windowProxy() {
      return xi(gi);
    }
    get updater() {
      return xi(mi);
    }
    get copyProxy() {
      return bi(ni);
    }
    timeout = 30000;
    addContentService(e = false) {
      const t = jo(Qo, {
        forward: e,
        timeout: this.timeout
      });
      yi(Xo, t);
      const n = jo(ti, {
        forward: e,
        timeout: 5000
      });
      yi(ei, n);
      const s = jo(si, {
        timeout: 5000
      });
      yi(ni, s);
    }
    addOffscreenService() {
      const e = Oo(Yo, {
        timeout: this.timeout
      });
      yi(Zo, e);
    }
    addBgService() {
      const e = Oo(oi, {
        timeout: this.timeout
      });
      yi(ri, e);
      this.addPageService();
    }
    addPageService() {
      const e = Oo(ai, {
        timeout: this.timeout
      });
      yi(ii, e);
    }
    addWindowService() {
      const e = Oo(hi, {
        timeout: this.timeout
      });
      yi(gi, e);
    }
  }();
  const Ai = Ht("hide");
  const _i = Ht(null);
  const ki = Ht(null);
  let Ci = "";
  let Si = "";
  const Ei = t => {
    for (let [n, {
      oldValue: s,
      newValue: r
    }] of Object.entries(t)) {
      if (n === Ci) {
        Mi(r || s);
        Pi();
        if (s && !r) {
          e.storage.session.onChanged.removeListener(Ei);
        }
      }
    }
  };
  const Ti = async t => {
    Si = t;
    Ci = `task-${Si}`;
    await async function () {
      try {
        const t = await e.storage.session.get(Ci);
        Mi(t[Ci]);
        Pi();
      } catch (t) {}
    }();
    e.storage.session.onChanged.addListener(Ei);
  };
  const Mi = e => {
    e = e || _i.value || {
      status: "RUNNING",
      progress: 0,
      message: "正在分析页面...",
      showAtt: false,
      segments: []
    };
    _i.value = e;
  };
  const Pi = async () => {
    if (_i.value?.showAtt && _i.value.attachmentCnt !== ki.value?.length) {
      ki.value = await wi.offscreenProxy.getAtts({
        id: Si
      });
    }
  };
  const Fi = () => ({
    panel: Ai,
    state: _i,
    atts: ki,
    startListen: Ti,
    updateState: Mi
  });
  const Oi = {
    clip: {
      label: "转存",
      icon: "i-lucide-download"
    },
    collect: {
      label: "采集",
      icon: "i-lucide-share"
    },
    meta: {
      label: "元数据",
      icon: "i-meta"
    },
    test: {
      label: "测试",
      icon: "i-test"
    }
  };
  const ji = {
    fs: {
      label: "飞书",
      icon: "i-feishu"
    },
    yt: {
      label: "一堂",
      icon: "i-yitang"
    },
    sc: {
      label: "生财",
      icon: "i-shengcai"
    },
    qq: {
      label: "腾讯",
      icon: "i-qqdocs"
    },
    ks: {
      label: "金山",
      icon: "i-ks"
    }
  };
  function Ii(e, t) {
    return `${e}-${t}`;
  }
  const Ri = {
    waiting: "等待下载",
    downloading: "下载中",
    success: "已完成",
    failed: "已失败"
  };
  const Di = new class {
    ensureFileExtension = (e, t) => {
      if ((e = e.replace(" - 飞书云文档", "")).includes(".")) {
        return e;
      }
      const n = t.split(/[#?]/)[0].split(".");
      if (n.length > 1) {
        const t = n.pop()?.toLowerCase();
        if (t && t.length <= 5) {
          return `${e}.${t}`;
        }
      }
      return e;
    };
    itemToTask(e) {
      const t = e.index ? `${e.index}-` : "";
      const n = `${t}${this.ensureFileExtension(e.name, e.url)}`.replace(new RegExp("\\p{Cf}", "gu"), "").replace(/[\x00-\x1f\x7f]/g, "").replace(/[<>:"/\\|?*]/g, "").trim();
      return {
        id: e.id,
        options: {
          url: e.url,
          filename: `MyClipDocs/attachments/${n}`,
          saveAs: false,
          headers: e.jssdkSession ? [{
            name: "jssdk-session",
            value: e.jssdkSession
          }] : []
        }
      };
    }
    async download(e) {
      const t = e.map(e => this.itemToTask(e));
      wi.pageProxy.addDownloadTasks({
        tasks: t
      });
    }
    async downloadSync(e) {
      const t = this.itemToTask(e);
      return await wi.pageProxy.download({
        src: t.options.url,
        filename: t.options.filename,
        headers: t.options.headers
      });
    }
  }();
  const $i = {
    key: 0,
    class: "flex-1 flex flex-col min-h-0 bg-base-100"
  };
  const Ni = {
    class: "px-5 py-3 flex justify-between items-center border-b border-base-200 bg-base-200/30"
  };
  const Li = {
    class: "flex items-center gap-3"
  };
  const Ui = {
    class: "flex items-center gap-2"
  };
  const Vi = {
    key: 0,
    class: "badge badge-success"
  };
  const Bi = {
    key: 0,
    class: "px-5 gap-2 flex items-center justify-between"
  };
  const qi = {
    class: "flex items-center w-fit flex-none gap-2"
  };
  const Wi = {
    class: "shrink-0"
  };
  const Hi = {
    value: "waiting"
  };
  const zi = {
    value: "downloading"
  };
  const Ki = {
    value: "success"
  };
  const Ji = {
    value: "failed"
  };
  const Gi = {
    key: 0,
    class: "flex items-center gap-3"
  };
  const Zi = {
    class: "join border border-base-300 rounded-lg overflow-hidden bg-base-100 shadow-sm"
  };
  const Yi = ["disabled"];
  const Xi = {
    class: "join-item btn btn-xs btn-ghost no-animation text-[10px] font-bold border-x border-base-200"
  };
  const Qi = ["disabled"];
  const ea = ["disabled"];
  const ta = {
    class: "flex-1 overflow-y-auto scrollbar-thin"
  };
  const na = {
    class: "table table-xs w-full"
  };
  const sa = {
    key: 0,
    class: "bg-base-100 sticky top-0 z-10"
  };
  const ra = {
    class: "divide-y divide-base-100"
  };
  const oa = {
    class: "text-center font-mono text-[10px] opacity-30"
  };
  const ia = {
    class: "max-w-0"
  };
  const aa = {
    class: "flex items-center gap-2"
  };
  const la = ["title"];
  const ca = {
    class: "text-center"
  };
  const ua = {
    key: 0,
    class: "loading loading-infinity loading-xs text-primary"
  };
  const da = {
    key: 1,
    class: "text-success font-bold text-[10px]"
  };
  const fa = {
    key: 2,
    class: "text-error font-bold text-[10px]"
  };
  const pa = {
    key: 3,
    class: "opacity-80 text-[10px]"
  };
  const ga = {
    class: "text-center"
  };
  const ha = ["onClick", "disabled"];
  const ma = {
    key: 0,
    class: "flex flex-col items-center justify-center py-5 opacity-20"
  };
  const va = {
    class: "text-sm font-bold"
  };
  const ya = ((e, t) => {
    const n = e.__vccOpts || e;
    for (const [s, r] of t) {
      n[s] = r;
    }
    return n;
  })(Rn({
    __name: "attachment",
    emits: ["att-update"],
    setup(e, {
      emit: t
    }) {
      const {
        atts: n,
        state: s
      } = Fi();
      const r = Wr(() => n.value == null ? "正在提取文件列表..." : n.value.length === 0 ? "文档中没有附件" : i.value.length === 0 ? "没有符合条件的附件" : "");
      const o = Ht("all");
      const i = Wr(() => n.value ? o.value === "all" ? n.value : n.value.filter(e => (e.status || "waiting") === o.value) : []);
      const a = Ht(1);
      const l = Wr(() => Math.ceil(i.value.length / 15));
      const c = Wr(() => {
        const e = (a.value - 1) * 15;
        return i.value.slice(e, e + 15);
      });
      Tn(o, () => a.value = 1);
      const u = e => (n.value?.findIndex(t => t.id === e.id) ?? -1) + 1;
      const d = () => {
        Di.download(i.value);
      };
      return (e, t) => Kt(s)?.showAtt ? (fr(), mr("div", $i, [wr("div", Ni, [wr("div", Li, [t[5] ||= wr("div", {
        class: "p-2 bg-primary/10 rounded-xl"
      }, [wr("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        class: "h-5 w-5 text-primary",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor"
      }, [wr("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      })])], -1), wr("div", Ui, [t[3] ||= wr("h3", {
        class: "text-sm font-black tracking-wide text-base-content/90"
      }, "附件中心", -1), Kt(n)?.length ? (fr(), mr("span", Vi, "共" + we(Kt(n).length) + "条", 1)) : Cr("", true)]), Kt(n)?.length > 0 ? (fr(), mr("div", Bi, [wr("div", qi, [wr("div", Wi, we(Kt(i).length) + "条", 1), kn(wr("select", {
        "onUpdate:modelValue": t[0] ||= e => Wt(o) ? o.value = e : null,
        class: "select select-ghost select-xs select-success"
      }, [t[4] ||= wr("option", {
        value: "all"
      }, "全部状态", -1), wr("option", Hi, we(Kt(Ri).waiting), 1), wr("option", zi, we(Kt(Ri).downloading), 1), wr("option", Ki, we(Kt(Ri).success), 1), wr("option", Ji, we(Kt(Ri).failed), 1)], 512), [[Ao, Kt(o)]])]), Kt(l) > 1 ? (fr(), mr("div", Gi, [wr("div", Zi, [wr("button", {
        class: "join-item btn btn-xs btn-ghost hover:bg-base-200 px-3",
        disabled: Kt(a) === 1,
        onClick: t[1] ||= e => a.value--
      }, " < ", 8, Yi), wr("span", Xi, we(Kt(a)) + " / " + we(Kt(l)), 1), wr("button", {
        class: "join-item btn btn-xs btn-ghost hover:bg-base-200 px-3",
        disabled: Kt(a) === Kt(l),
        onClick: t[2] ||= e => a.value++
      }, " > ", 8, Qi)])])) : Cr("", true)])) : Cr("", true)]), Kt(n)?.length > 0 ? (fr(), mr("button", {
        key: 0,
        onClick: d,
        class: "btn btn-primary btn-sm shadow-lg shadow-primary/20 gap-2 text-xs",
        disabled: Kt(i).length === 0 || Kt(o) === "downloading"
      }, [t[6] ||= wr("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        class: "h-4 w-4",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor"
      }, [wr("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      })], -1), kr(" " + we(Kt(o) === "all" ? "下载全部" : `下载所有"${Kt(Ri)[Kt(o)]}"附件`), 1)], 8, ea)) : Cr("", true)]), wr("div", ta, [wr("table", na, [Kt(n)?.length > 0 ? (fr(), mr("thead", sa, [...(t[7] ||= [wr("tr", {
        class: "border-b border-base-200"
      }, [wr("th", {
        class: "bg-base-100 text-center w-12 opacity-40"
      }, "#"), wr("th", {
        class: "bg-base-100"
      }, "文件名"), wr("th", {
        class: "bg-base-100 w-24 text-center"
      }, "状态"), wr("th", {
        class: "bg-base-100 w-20 text-center"
      }, "操作")], -1)])])) : Cr("", true), wr("tbody", ra, [(fr(true), mr(ir, null, is(Kt(c), e => {
        fr();
        return mr("tr", {
          key: e.id,
          class: "hover:bg-primary/5 transition-colors group"
        }, [wr("td", oa, we(u(e)), 1), wr("td", ia, [wr("div", aa, [t[8] ||= wr("span", {
          class: "text-base"
        }, "📄", -1), wr("span", {
          class: "truncate font-semibold text-base-content/80",
          title: e.name
        }, we(e.name), 9, la)])]), wr("td", ca, [e.status === "downloading" ? (fr(), mr("span", ua)) : e.status === "success" ? (fr(), mr("div", da, we(Kt(Ri).success), 1)) : e.status === "failed" ? (fr(), mr("div", fa, we(Kt(Ri).failed), 1)) : (fr(), mr("div", pa, we(Kt(Ri).waiting), 1))]), wr("td", ga, [wr("button", {
          class: "btn btn-ghost btn-xs text-primary font-bold",
          onClick: t => (async e => {
            Di.download([e]);
          })(e),
          disabled: e.status === "downloading"
        }, we(e.status === "success" ? "重下" : "下载"), 9, ha)])]);
      }), 128))])]), Kt(i).length === 0 ? (fr(), mr("div", ma, [t[9] ||= wr("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        class: "h-12 w-12 mb-2",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor"
      }, [wr("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "1",
        d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
      })], -1), wr("p", va, we(Kt(r)), 1)])) : Cr("", true)])])) : Cr("", true);
    }
  }), [["__scopeId", "data-v-23c8a850"]]);
  const ba = {
    key: 0,
    class: "p-4 bg-white border-b border-gray-100 shrink-0"
  };
  const xa = {
    class: "flex justify-between items-center mb-3 gap-3"
  };
  const wa = {
    class: "flex-1"
  };
  const Aa = ["innerHTML"];
  const _a = {
    key: 0
  };
  const ka = ["href"];
  const Ca = {
    key: 1,
    class: "flex gap-2"
  };
  const Sa = {
    key: 1
  };
  const Ea = ["href"];
  const Ta = {
    key: 0,
    class: "text-xl font-bold text-primary font-mono"
  };
  const Ma = {
    key: 0,
    class: "w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-4"
  };
  const Pa = {
    key: 1,
    class: "transition-all duration-500"
  };
  const Fa = {
    class: "flex justify-between text-[11px] font-bold text-gray-500 mb-2"
  };
  const Oa = {
    class: "grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto scrollbar-thin pr-1"
  };
  const ja = {
    class: "flex justify-between text-[11px] font-bold"
  };
  const Ia = {
    key: 0
  };
  const Ra = ["href"];
  const Da = {
    key: 1,
    class: "flex gap-2"
  };
  const $a = ["onClick"];
  const Na = {
    key: 1,
    class: "text-blue-500 prog-text"
  };
  const La = {
    class: "h-1 bg-gray-100 rounded-full overflow-hidden bar-container"
  };
  const Ua = Rn({
    __name: "clip",
    setup(e) {
      const {
        state: t
      } = Fi();
      const n = Wr(() => t.value.segments.find(e => e.index === 0));
      const s = e => {
        wi.pageProxy.openDir({
          id: e
        });
      };
      const r = Wr(() => t.value.segments.filter(e => e.index !== 0).sort((e, t) => e.index - t.index));
      const o = Wr(() => r.value.length > 0);
      return (e, i) => Kt(t) ? (fr(), mr("div", ba, [wr("div", xa, [wr("div", wa, [wr("p", {
        class: he(["text-sm mt-1 flex justify-between items-center", {
          "text-red-600": Kt(t).status === "FAILED",
          "text-green-600": Kt(t).status === "SUCCESS",
          "text-blue-600": Kt(t).status === "RUNNING"
        }])
      }, [wr("span", {
        innerHTML: Kt(t).message
      }, null, 8, Aa), Kt(n)?.result ? (fr(), mr("span", _a, [typeof Kt(n).result == "string" ? (fr(), mr("a", {
        key: 0,
        href: Kt(n)?.result,
        target: "_blank",
        class: "text-[10px] text-green-600 font-bold hover:underline italic"
      }, "🔗 打开结果", 8, ka)) : (fr(), mr("span", Ca, [wr("a", {
        onClick: i[0] ||= e => {
          t = Kt(n).result;
          wi.pageProxy.openFile({
            id: t
          });
          return;
          var t;
        },
        href: "#",
        class: "text-[10px] text-green-600 font-bold hover:underline italic"
      }, "🔗 打开文件"), wr("a", {
        onClick: i[1] ||= e => s(Kt(n).result),
        href: "#",
        class: "text-[10px] text-green-600 font-bold hover:underline italic"
      }, "🔗 打开目录")]))])) : Cr("", true), Kt(t).status === "FAILED" ? (fr(), mr("span", Sa, [wr("a", {
        class: "text-blue-700 px-2",
        target: "_blank",
        href: ("helps" in e ? e.helps : Kt(Po)).qa
      }, "寻求帮助?", 8, Ea)])) : Cr("", true)], 2)]), Kt(t).progress ? (fr(), mr("div", Ta, we(Kt(t).progress) + "% ", 1)) : Cr("", true)]), Kt(t).progress ? (fr(), mr("div", Ma, [wr("div", {
        class: "bg-blue-500 h-full w-0 transition-all duration-300 ease-out",
        style: ue({
          width: Kt(t).progress + "%"
        })
      }, null, 4)])) : Cr("", true), Kt(o) ? (fr(), mr("div", Pa, [wr("div", Fa, [wr("span", null, "大文档拆分为 " + we(Kt(r).length) + " 个分段", 1)]), wr("div", Oa, [(fr(true), mr(ir, null, is(Kt(r), e => {
        fr();
        return mr("div", {
          key: e.index,
          class: "bg-gray-50 border border-gray-100 p-2 rounded-lg flex flex-col gap-2"
        }, [wr("div", ja, [wr("span", {
          class: he(["text-blue-600", {
            "text-red-600": e.isFailed,
            "text-green-600": !e.isFailed
          }])
        }, "Part #" + we(e.index) + " " + we(e.message), 3), e.result ? (fr(), mr("span", Ia, [typeof e.result == "string" ? (fr(), mr("a", {
          key: 0,
          href: e.result,
          target: "_blank",
          class: "text-[10px] text-green-600 font-bold hover:underline italic"
        }, "🔗 打开结果", 8, Ra)) : (fr(), mr("span", Da, [wr("a", {
          onClick: t => s(e.result),
          href: "#",
          class: "text-[10px] text-green-600 font-bold hover:underline italic"
        }, "🔗 打开目录", 8, $a)]))])) : (fr(), mr("span", Na, we(e.progress) + "%", 1))]), wr("div", La, [wr("div", {
          class: "bg-blue-500 h-full w-0 bar-fill transition-all",
          style: ue({
            width: e.progress + "%"
          })
        }, null, 4)])]);
      }), 128))])])) : Cr("", true)])) : Cr("", true);
    }
  });
  const Va = {
    class: "container"
  };
  const Ba = ["src"];
  const qa = {
    key: 1,
    class: "fixed inset-0 bg-black/50 flex items-start justify-center pt-[10vh] animate-[fadeIn_0.2s_ease]"
  };
  const Wa = {
    class: "w-[650px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
  };
  const Ha = Rn({
    __name: "App",
    setup(e) {
      const {
        panel: t
      } = Fi();
      const n = e => {
        t.value = "minimize";
      };
      const s = () => {
        t.value = "show";
      };
      return (e, r) => {
        fr();
        return mr("div", Va, [Kt(t) === "minimize" ? (fr(), mr("div", {
          key: 0,
          class: "fixed top-[150px] right-[100px] w-12 h-12 bg-white text-primary rounded-2xl cursor-pointer flex items-center justify-center shadow-lg transition-all duration-200 border border-gray-200 select-none hover:bg-primary/5 hover:shadow-xl hover:scale-105",
          onClick: s
        }, [wr("img", {
          src: Kt("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20version='1.1'%20id='Layer_1'%20x='0px'%20y='0px'%20width='100%25'%20viewBox='0%200%20512%20512'%20enable-background='new%200%200%20512%20512'%20xml:space='preserve'%3e%3cpath%20fill='currentColor'%20opacity='1.000000'%20stroke='currentColor'%20d='%20M188.057037,483.999695%20C168.486206,481.525909%20149.539078,478.247253%20132.107376,469.526398%20C110.397110,458.665070%2095.750061,441.306122%2087.057198,418.823151%20C80.562782,402.026154%2076.563171,384.622314%2074.981720,366.671326%20C74.001419,355.543915%2072.968925,344.421112%2072.003395,333.292419%20C68.520477,293.148438%2070.171532,252.912094%2070.168411,212.718323%20C70.167068,195.426544%2071.316132,178.059265%2073.190567,160.862305%20C75.412331,140.478745%2078.543503,120.157440%2085.955284,100.800346%20C94.852867,77.562813%20109.366180,59.290180%20131.750916,47.609768%20C146.672852,39.823467%20162.517136,35.157291%20179.092957,33.069725%20C192.759796,31.348511%20206.496613,30.074291%20220.237030,29.081141%20C230.639069,28.329287%20241.097137,28.371721%20251.527512,27.986372%20C258.629211,27.723999%20265.723755,27.124161%20272.825806,27.040653%20C291.409546,26.822144%20307.266479,32.890053%20320.319855,46.664612%20C337.589142,64.888039%20355.449158,82.550972%20373.010498,100.498611%20C383.579010,111.299576%20394.203827,122.051094%20404.543427,133.068710%20C414.477783,143.654480%20424.661499,154.093887%20433.630585,165.468918%20C440.271973,173.891754%20442.944092,184.327560%20443.039062,195.296127%20C443.246277,219.226685%20443.711029,243.154892%20443.978180,267.085114%20C444.086090,276.751495%20437.412781,283.655884%20428.626526,284.073364%20C416.561981,284.646606%20411.134460,275.328064%20411.055206,267.173615%20C410.878784,249.024246%20411.000183,230.871979%20411.000183,212.021973%20C407.841919,211.669937%20404.837158,211.049301%20401.831543,211.045105%20C377.443359,211.011032%20353.363525,208.650711%20329.953400,201.454895%20C299.611298,192.128281%20279.924408,171.913834%20271.219879,141.623093%20C267.688416,129.333923%20265.720276,116.492645%20264.175598,103.764862%20C262.687866,91.506065%20262.707794,79.066917%20261.954895,66.713745%20C261.828003,64.631691%20261.141602,62.583736%20260.813232,60.999939%20C250.802933,60.999939%20240.902618,60.598419%20231.045609,61.081242%20C208.639755,62.178749%20186.227814,63.560299%20164.534866,70.017998%20C153.008698,73.449181%20142.341904,78.309433%20133.465454,86.902031%20C122.572960,97.446175%20116.418137,110.554596%20113.222870,124.815369%20C109.915207,139.577713%20107.910881,154.676544%20106.130676,169.722183%20C104.776245,181.169418%20104.282005,192.756775%20104.073959,204.293869%20C103.522285,234.885818%20102.909676,265.487732%20103.157196,296.078918%20C103.307968,314.714020%20104.183456,333.429138%20106.264175,351.936218%20C108.003311,367.405151%20111.274109,382.799255%20115.099907,397.914307%20C121.500298,423.201050%20137.872757,439.381989%20163.186249,445.846710%20C172.619247,448.255798%20182.341003,449.821442%20192.028641,450.871185%20C203.329971,452.095764%20214.731094,452.516724%20226.101685,452.954773%20C239.856400,453.484650%20253.623291,453.740356%20267.387299,453.973297%20C276.048889,454.119904%20283.542297,460.562195%20284.044373,468.140411%20C284.845428,480.230438%20277.111511,486.402283%20268.392242,486.840637%20C256.091644,487.459045%20243.729630,487.254364%20231.406937,486.919891%20C219.699203,486.602081%20208.006287,485.697479%20196.311569,484.974548%20C193.703079,484.813324%20191.114319,484.333160%20188.057037,483.999695%20M346.526978,121.019516%20C329.013184,104.391945%20311.499390,87.764374%20294.522827,71.646873%20C295.242004,80.216766%20295.590637,90.722130%20297.132263,101.049408%20C298.854218,112.584679%20300.942535,124.164856%20304.167908,135.351700%20C308.509491,150.410110%20318.491364,160.936707%20333.131470,167.107513%20C353.932922,175.875320%20375.900055,177.247498%20398.006287,177.975021%20C398.838593,178.002411%20399.682495,177.678482%20400.849335,177.455521%20C386.815155,163.045822%20373.122955,149.038147%20359.496918,134.966385%20C355.246796,130.577255%20351.175568,126.014900%20346.526978,121.019516%20z'/%3e%3cpath%20fill='currentColor'%20opacity='1.000000'%20stroke='currentColor'%20d='%20M348.042480,328.922028%20C345.667480,319.253052%20342.635773,310.093201%20341.230347,300.690308%20C340.185394,293.698944%20346.558960,287.489685%20354.146667,286.044128%20C361.155182,284.708923%20369.844543,289.310333%20371.996246,295.820190%20C379.334656,318.021912%20386.907196,340.158112%20393.578308,362.561096%20C395.492096,368.988098%20399.462097,370.425140%20404.689087,371.435699%20C404.897125,352.903656%20418.768799,334.096069%20439.654510,329.693695%20C463.433990,324.681366%20487.747620,337.263336%20493.930847,362.918945%20C497.816132,379.039764%20493.982178,393.783813%20482.582184,405.638885%20C474.782959,413.749481%20464.734131,418.336029%20452.981781,419.121429%20C438.622894,420.080994%20426.394012,413.128998%20413.234039,409.645081%20C411.713165,409.242462%20410.250977,408.618347%20408.476074,407.996979%20C411.806061,419.101868%20415.673431,429.745392%20418.112946,440.706726%20C421.135406,454.287445%20418.338837,467.019745%20409.416260,478.097321%20C395.894867,494.884338%20375.271606,499.264618%20355.917511,491.818329%20C341.377625,486.224243%20330.115509,470.820038%20328.855682,455.015045%20C327.595398,439.204346%20332.221619,426.103607%20343.961426,415.585022%20C351.772247,408.586792%20361.004517,404.858307%20371.576324,404.807068%20C371.225220,396.758972%20369.871674,394.781250%20362.911102,392.456116%20C342.424103,385.612549%20321.903076,378.870178%20301.438507,371.960327%20C293.060883,369.131622%20287.686005,364.179230%20287.864685,355.046143%20C288.089874,343.538361%20298.599213,336.257141%20309.234467,339.705383%20C324.657593,344.705933%20340.036652,349.842346%20356.459015,355.258728%20C353.509827,346.127167%20350.796844,337.726990%20348.042480,328.922028%20M443.839325,363.036560%20C442.850098,363.901398%20441.827057,364.730743%20440.877411,365.637054%20C436.375366,369.933563%20436.565857,377.662781%20440.343689,381.839386%20C444.659821,386.611176%20451.619904,387.444458%20456.687622,383.815277%20C462.000610,380.010345%20463.566925,374.126343%20460.775146,368.459503%20C457.657928,362.132019%20452.491608,360.343109%20443.839325,363.036560%20M378.315338,461.210144%20C383.672211,458.644043%20386.545593,454.613556%20386.010284,448.457214%20C385.507538,442.675720%20378.761475,436.403015%20373.456696,437.258667%20C364.220062,438.748535%20360.551453,445.612244%20361.949799,451.976410%20C363.650940,459.718536%20368.085052,462.490082%20378.315338,461.210144%20z'/%3e%3c/svg%3e"),
          alt: "logo",
          width: "24",
          height: "24",
          class: "animate-spin filter brightness-0 opacity-80",
          style: {
            "animation-duration": "4s"
          }
        }, null, 8, Ba)])) : Cr("", true), Kt(t) === "show" ? (fr(), mr("div", qa, [wr("div", Wa, [wr("div", {
          class: "bg-white px-5 py-2 flex justify-between items-center shrink-0 border-b border-gray-100"
        }, [r[1] ||= wr("div", null, [wr("h1", {
          class: "font-bold text-gray-800 text-[12px] flex items-center gap-1.5"
        }, "任务面板")], -1), wr("button", {
          class: "text-gray-400 hover:text-gray-700 text-xl rounded-full w-6 h-6 flex items-center justify-center transition-colors hover:bg-gray-100",
          onClick: n
        }, [...(r[0] ||= [wr("svg", {
          class: "w-5 h-5",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [wr("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": "2",
          d: "M20 12H4"
        })], -1)])])]), Ar(Ua), Ar(ya)])])) : Cr("", true)]);
      };
    }
  });
  const za = new class {
    instances = new Map();
    register(e, t) {
      if (!e.$id) {
        throw new To(`模块 ${e} 必须定义静态属性 $id`);
      }
      this.instances.set(e.$id, t);
    }
    getImplementation(e) {
      const t = this.instances.get(e);
      if (!t) {
        throw new To(`未找到模块 "${e}" 的实现`);
      }
      return t;
    }
    async handleCall(e) {
      const {
        module: t,
        method: n,
        data: s
      } = e;
      const r = this.getImplementation(t);
      if (typeof r[n] != "function") {
        throw new To(`模块 "${t}" 未实现方法 "${n}"`);
      }
      return await r[n](s);
    }
  }();
  class Ka {
    static $id = "fs";
  }
  class Ja {
    static $id = "fs-inject";
  }
  const Ga = new class {
    getApi(e) {
      const t = e.$id;
      return new Proxy({}, {
        get: (e, n) => async e => await wi.windowProxy.callMain({
          module: t,
          method: n,
          data: e
        })
      });
    }
  }();
  class Za extends Ka {
    inject;
    constructor() {
      super();
      this.inject = Ga.getApi(Ja);
    }
    getJssdk() {
      let e = Array.from(document.scripts).map(e => e.innerText).filter(e => e.includes("__jssdkSession__"));
      const t = (e.length > 0 ? e[0] : "").match(/__jssdkSession__\s*=\s*['"]([^'"]+)['"]/);
      if (t) {
        return t[1];
      } else {
        return null;
      }
    }
    async getWhiteboard(e) {
      return this.inject.getWhiteboard(e);
    }
  }
  const Ya = new class extends mi {
    async updateAttStatus(e) {
      const {
        atts: t
      } = Fi();
      const {
        id: n,
        status: s
      } = e;
      const r = t.value?.find(e => e.id === n);
      if (r) {
        r.status = s;
      }
    }
  }();
  class Xa {
    static $id = "qq";
  }
  class Qa {
    static $id = "qq-inject";
  }
  class el extends Xa {
    inject;
    constructor() {
      super();
      this.inject = Ga.getApi(Qa);
    }
    async getDocx() {
      return await this.inject.getDocx();
    }
  }
  function tl() {
    za.register(Ka, new Za());
    za.register(Xa, new el());
    za.register(mi, Ya);
  }
  const nl = {
    getStorage: () => Object.entries(localStorage).reduce((e, [t, n]) => {
      if (n.length <= 200) {
        e[t] = n;
      }
      return e;
    }, {})
  };
  const sl = {
    ping: async () => await wi.windowProxy.ping(),
    startListen: async e => {
      const {
        panel: t,
        startListen: n
      } = Fi();
      t.value = "show";
      n(e.id);
    },
    callGuest: e => za.handleCall(e)
  };
  function rl() {
    Io(ti, nl);
    Io(Qo, sl);
    tl();
    wi.addBgService();
    wi.addOffscreenService();
    wi.addWindowService();
  }
  const ol = new class {
    sites = {
      fs: {
        domains: [".feishu-boe.cn", ".feishu-staging.cn", ".feishu-pre.cn", ".feishu.cn", ".larksuite-boe.com", ".larksuite-staging.com", ".larksuite-pre.com", ".larksuite.com", ".larkoffice.com"],
        paths: [{
          pattern: "/base/:id",
          docType: "base"
        }, {
          pattern: "/file/:id",
          docType: "file"
        }, {
          pattern: "/docx/:id",
          docType: "docx"
        }, {
          pattern: "/wiki/:id",
          docType: "wiki"
        }, {
          pattern: "/sheets/:id",
          docType: "sheets"
        }, {
          pattern: "/minutes/embed/:id",
          docType: "minutes"
        }, {
          pattern: "/minutes/:id",
          docType: "minutes"
        }, {
          pattern: "/mindnotes/:id",
          docType: "mindmap"
        }, {
          pattern: "/docs/:id",
          docType: "docs"
        }, {
          pattern: "/drive/folder/:id",
          tasks: ["collect"],
          docType: "folder"
        }]
      },
      yt: {
        domains: ["yitang.top", "air.yitang.top"],
        paths: [{
          pattern: "/fs-doc/:folder/:id",
          docType: "docx"
        }, {
          pattern: "/live/:id",
          docType: "video"
        }]
      },
      sc: {
        domains: ["scys.com"],
        paths: [{
          pattern: "/view/docx/:id",
          docType: "docx"
        }, {
          pattern: "/course/detail/:id",
          docType: "course"
        }, {
          pattern: "/deepsea/:year/course/:id",
          docType: "course"
        }]
      },
      qq: {
        domains: ["docs.qq.com", "doc.weixin.qq.com"],
        paths: [{
          pattern: "/doc/:id",
          docType: "docx"
        }, {
          pattern: "/pdf/:id",
          docType: "file"
        }, {
          pattern: "/aio/:id",
          docType: "aio"
        }]
      },
      ks: {
        domains: ["www.kdocs.cn"],
        paths: [{
          pattern: "/l/:id",
          docType: "docx"
        }]
      }
    };
    match(e, t) {
      const n = (e, t, n) => ({
        success: e,
        message: t,
        data: n
      });
      const s = ["clip", "collect"];
      try {
        const r = new URL(e);
        for (const [e, o] of Object.entries(this.sites)) {
          const i = e;
          const a = o.domains.find(e => r.hostname.endsWith(e));
          if (a) {
            for (const e of o.paths) {
              const o = e.pattern;
              const l = new URLPattern({
                pathname: o
              });
              if (l.test(r)) {
                const o = l.exec(r);
                const c = o?.pathname.groups.id;
                if (!c) {
                  continue;
                }
                const u = e.tasks ? e.tasks : s;
                const d = {
                  id: c,
                  type: i,
                  docType: e.docType,
                  domain: r.hostname,
                  matchedDomain: a,
                  unionId: Ii(i, c)
                };
                if (e.message) {
                  return n(false, e.message, d);
                }
                if (t && !u.includes(t)) {
                  const e = Oi[t].label;
                  return n(false, `当前${ji[i].label}页面不支持${e}功能`, d);
                }
                return n(true, `成功识别${ji[i].label}页面`, d);
              }
            }
          }
        }
      } catch {
        return n(false, "请先打开插件支持的文档页再进行操作");
      }
      return n(false, "请先打开插件支持的文档页再进行操作");
    }
    matchSite(e, t, n) {
      const s = this.match(e, n);
      if (s.success && s.data.type !== t) {
        return {
          success: false,
          message: `该页面属于${ji[s.data.type].label}，而非预期的${ji[t].label}`,
          data: s.data
        };
      } else {
        return s;
      }
    }
    matchMultiple(e, t) {
      const n = [];
      for (const s of e) {
        const e = this.match(s);
        if (e.success && e.data && (!t || t.includes(e.data.type))) {
          n.push({
            url: s,
            result: e
          });
        }
      }
      return n;
    }
    generateMatches() {
      const e = new Set();
      for (const t of Object.values(this.sites)) {
        for (const n of t.domains) {
          for (const s of t.paths) {
            const t = (typeof s == "string" ? s : s.pattern).replace(/:[^\/]+/g, "*");
            const r = n.startsWith(".") ? `*${n}` : n;
            e.add(`*://${r}${t}`);
          }
        }
      }
      return Array.from(e);
    }
    getTask(e) {
      return Oi[e];
    }
    getSite(e) {
      return ji[e];
    }
    getAllDomains() {
      const e = new Map();
      Object.values(this.sites).forEach(t => {
        t.domains.forEach(t => {
          const n = t.startsWith(".");
          const s = n ? `my${t}` : t;
          const r = n ? t.substring(1) : t;
          e.set(r, s);
        });
      });
      return Array.from(e.entries());
    }
    async updateRefererRules() {
      const t = this.getAllDomains();
      const n = e.runtime.id;
      const s = t.map(([t, s], r) => ({
        id: r + 1,
        priority: 1,
        action: {
          type: e.declarativeNetRequest.RuleActionType.MODIFY_HEADERS,
          requestHeaders: [{
            header: "Referer",
            operation: e.declarativeNetRequest.HeaderOperation.SET,
            value: `https://${s}/`
          }, {
            header: "Origin",
            operation: e.declarativeNetRequest.HeaderOperation.SET,
            value: `https://${s}`
          }]
        },
        condition: {
          urlFilter: `||${t}`,
          initiatorDomains: [n],
          resourceTypes: [e.declarativeNetRequest.ResourceType.XMLHTTPREQUEST, e.declarativeNetRequest.ResourceType.WEBSOCKET, e.declarativeNetRequest.ResourceType.SUB_FRAME, e.declarativeNetRequest.ResourceType.OTHER]
        }
      }));
      try {
        const t = (await e.declarativeNetRequest.getDynamicRules()).map(e => e.id);
        await e.declarativeNetRequest.updateDynamicRules({
          removeRuleIds: t,
          addRules: s
        });
      } catch (r) {}
    }
  }();
  const il = {
    registration: "runtime",
    cssInjectionMode: "ui",
    async main(e) {
      rl();
      if (ol.match(location.href)) {
        await t("/platform-ui.js", {
          keepInDom: true
        });
      }
      (await C(e, {
        name: "yx-clip-ui",
        position: "modal",
        zIndex: 10000,
        anchor: "body",
        onMount(e, t, n) {
          const s = Eo(Ha);
          s.mount(e);
          return s;
        },
        onRemove(e) {
          e?.unmount();
        }
      })).autoMount();
    }
  };
  var al = class e extends Event {
    static EVENT_NAME = ll("wxt:locationchange");
    constructor(t, n) {
      super(e.EVENT_NAME, {});
      this.newUrl = t;
      this.oldUrl = n;
    }
  };
  function ll(t) {
    return `${e?.runtime?.id}:content:${t}`;
  }
  const cl = typeof globalThis.navigation?.addEventListener == "function";
  var ul = class t {
    static SCRIPT_STARTED_MESSAGE_TYPE = ll("wxt:content-script-started");
    id;
    abortController;
    locationWatcher = function (e) {
      let t;
      let n = false;
      return {
        run() {
          if (!n) {
            n = true;
            t = new URL(location.href);
            if (cl) {
              globalThis.navigation.addEventListener("navigate", e => {
                const n = new URL(e.destination.url);
                if (n.href !== t.href) {
                  window.dispatchEvent(new al(n, t));
                  t = n;
                }
              }, {
                signal: e.signal
              });
            } else {
              e.setInterval(() => {
                const e = new URL(location.href);
                if (e.href !== t.href) {
                  window.dispatchEvent(new al(e, t));
                  t = e;
                }
              }, 1000);
            }
          }
        }
      };
    }(this);
    constructor(e, t) {
      this.contentScriptName = e;
      this.options = t;
      this.id = Math.random().toString(36).slice(2);
      this.abortController = new AbortController();
      this.stopOldScripts();
      this.listenForNewerScripts();
    }
    get signal() {
      return this.abortController.signal;
    }
    abort(e) {
      return this.abortController.abort(e);
    }
    get isInvalid() {
      if (e.runtime?.id == null) {
        this.notifyInvalidated();
      }
      return this.signal.aborted;
    }
    get isValid() {
      return !this.isInvalid;
    }
    onInvalidated(e) {
      this.signal.addEventListener("abort", e);
      return () => this.signal.removeEventListener("abort", e);
    }
    block() {
      return new Promise(() => {});
    }
    setInterval(e, t) {
      const n = setInterval(() => {
        if (this.isValid) {
          e();
        }
      }, t);
      this.onInvalidated(() => clearInterval(n));
      return n;
    }
    setTimeout(e, t) {
      const n = setTimeout(() => {
        if (this.isValid) {
          e();
        }
      }, t);
      this.onInvalidated(() => clearTimeout(n));
      return n;
    }
    requestAnimationFrame(e) {
      const t = requestAnimationFrame((...t) => {
        if (this.isValid) {
          e(...t);
        }
      });
      this.onInvalidated(() => cancelAnimationFrame(t));
      return t;
    }
    requestIdleCallback(e, t) {
      const n = requestIdleCallback((...t) => {
        if (!this.signal.aborted) {
          e(...t);
        }
      }, t);
      this.onInvalidated(() => cancelIdleCallback(n));
      return n;
    }
    addEventListener(e, t, n, s) {
      if (t === "wxt:locationchange" && this.isValid) {
        this.locationWatcher.run();
      }
      e.addEventListener?.(t.startsWith("wxt:") ? ll(t) : t, n, {
        ...s,
        signal: this.signal
      });
    }
    notifyInvalidated() {
      this.abort("Content script context invalidated");
      n(`Content script "${this.contentScriptName}" context invalidated`);
    }
    stopOldScripts() {
      document.dispatchEvent(new CustomEvent(t.SCRIPT_STARTED_MESSAGE_TYPE, {
        detail: {
          contentScriptName: this.contentScriptName,
          messageId: this.id
        }
      }));
      if (!this.options?.noScriptStartedPostMessage) {
        window.postMessage({
          type: t.SCRIPT_STARTED_MESSAGE_TYPE,
          contentScriptName: this.contentScriptName,
          messageId: this.id
        }, "*");
      }
    }
    verifyScriptStartedEvent(e) {
      const t = e.detail?.contentScriptName === this.contentScriptName;
      const n = e.detail?.messageId === this.id;
      return t && !n;
    }
    listenForNewerScripts() {
      const e = e => {
        if (e instanceof CustomEvent && this.verifyScriptStartedEvent(e)) {
          this.notifyInvalidated();
        }
      };
      document.addEventListener(t.SCRIPT_STARTED_MESSAGE_TYPE, e);
      this.onInvalidated(() => document.removeEventListener(t.SCRIPT_STARTED_MESSAGE_TYPE, e));
    }
  };
  const dl = (...e) => {
    console.error;
  };
  return (async () => {
    try {
      const {
        main: e,
        ...t
      } = il;
      return await e(new ul("content", t));
    } catch (e) {
      dl("The content script \"content\" crashed on startup!", e);
      throw e;
    }
  })();
}();
content;
