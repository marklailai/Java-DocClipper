import { o as _0x4c3780, N as _0x24ef6a, H as _0x596daa, c as _0x2b0cdc } from "./vendor-modules-Bfm1VIhr.js";
import { d as _0x5bd8e4 } from "./server-1qW-4ieX.js";
const l = {
  name: "Doc Clipper",
  contact: "xuefuta"
};
const o = _0x4c3780("site", () => {
  const _0x54ae0c = _0x596daa(l);
  const _0x26b262 = _0x24ef6a.defineItem("local:site", {
    fallback: l
  });
  _0x26b262.watch(_0x201711 => {
    _0x54ae0c.value = _0x201711;
  });
  const _0xa60683 = _0x596daa(_0x2b0cdc.runtime.getManifest().version);
  const _0x3d957e = _0x596daa(false);
  (async () => {
    _0x54ae0c.value ||= await _0x26b262.getValue();
    if (!_0x3d957e.value) {
      _0x3d957e.value = true;
      try {
        let _0x26a977 = await _0x5bd8e4.getSiteConfig();
        if (_0x26a977.isSuccess()) {
          _0x54ae0c.value = _0x26a977.data;
          await _0x26b262.setValue(_0x26a977.data);
        }
      } catch (_0x14e2d5) {} finally {
        _0x3d957e.value = false;
      }
    }
  })();
  return {
    site: _0x54ae0c,
    version: _0xa60683
  };
});
export { o as u };