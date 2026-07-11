# Feishu Clip Standalone Extension - Project Summary

## Purpose

A Chrome/Edge extension that bypasses copy restrictions on Chinese document platforms (Feishu, QQ Docs, KDocs, YiTang, SCYS) and allows users to save/copy documents that are normally protected.

**Original Extension:** "游侠飞书剪存" (Youxia Feishu Clip)
**Standalone Version:** "Doc Clipper"
**Location:** `E:\3_Code\J_Java\feishuClip_standalone`

---

## How the Original Extension Works

### 1. Copy Restriction Bypass (`inject.js`)

The bypass uses four techniques:

- **CSS Override:** `* { user-select: text !important; }` on all elements
- **Inline Handler Nulling:** Sets `oncopy`, `onselectstart`, `oncontextmenu`, etc. to `null` on all DOM elements
- **Capture-Phase Interception:** Registers `copy`, `selectstart`, `contextmenu` listeners at capture phase with `stopPropagation()` + `returnValue = true`
- **Prototype Hook:** Replaces `EventTarget.prototype.addEventListener` with a wrapper that silently suppresses copy-blocking handlers

### 2. Document Clipping (Complex Pipeline)

```
User clicks "转存" (Clip)
        │
        ▼
  popup.js → bgProxy.startClip()
        │
        ▼
  background.js validates tab URL
  (matches .feishu.cn, .larksuite.com, etc.)
        │
        ▼
  Ensures content.js + ui.js injected
  into the Feishu document iframe
        │
        ▼
  content.js → "enableCopy" → inject.js
  (activates copy bypass)
        │
        ▼
  Adapter extracts document content
  (platform-specific API calls)
        │
        ▼
  Server converts JSON → HTML
  (docu.uibot.cn/api/doc/convert)
        │
        ▼
  Processor wraps HTML in template
        │
        ▼
  Download as HTML/MD or Upload to Feishu
```

### 3. Supported Platforms

| Platform | Domain | Doc Types |
|----------|--------|-----------|
| Feishu/Lark | `.feishu.cn`, `.larksuite.com`, `.larkoffice.com` | docx, sheets, wiki, base, file, minutes, mindmap |
| QQ Docs | `docs.qq.com` | docx, pdf, aio |
| KDocs | `www.kdocs.cn` | docx |
| YiTang | `yitang.top` | docx, video |
| SCYS | `scys.com` | docx, course |

### 4. Export Modes

| Mode | Description | Output |
|------|-------------|--------|
| upfs | Upload to Feishu space | Feishu document |
| html | Download as HTML | `.html` file |
| md | Download as Markdown | `.md` file |
| excel | Download spreadsheet | Excel file |
| local | Download file-type docs | Original format |

---

## Implementation Approach

### What Was Removed

| Component | Reason |
|-----------|--------|
| Backend server (`docu.uibot.cn`) | External dependency |
| RSA/AES crypto layer | Only for backend communication |
| Invite code system | Commercial feature |
| User login/auth store | No login needed |
| Balance/payment UI | Commercial feature |
| Version check | No backend |
| Notice/announcement system | No backend |

### What Was Modified

| Component | Modification |
|-----------|-------------|
| Server methods | Stubbed to return success/defaults |
| `initDocType()` | Added 5-second timeout + try-catch |
| Auth store | Replaced with hardcoded local user |
| Popup UI | Removed commercial elements |
| `getUser()` | Added timeout to Feishu API call |

### What Was Fixed

| Issue | Fix |
|-------|-----|
| Undefined `VW`, `Yt`, `cr` | Added anti-debugging function stubs |
| Vue watcher not triggering | Added `{ immediate: true }` to watcher |
| Temporal dead zone error | Changed stubs to return empty function |
| Brace mismatch in popup | Fixed user-modal component |

---

## Current Progress

### Working ✅

| Feature | Status | Notes |
|---------|--------|-------|
| Extension loads | ✅ | No syntax errors |
| Copy bypass | ✅ | Works on all platforms |
| Document detection | ✅ | URL pattern matching works |
| Platform adapters | ✅ | All 5 platforms supported |
| Popup UI | ✅ | Shows correctly with buttons |
| Upload to Feishu space | ✅ | Uses Feishu's own API |
| Batch processing structure | ✅ | Needs content extraction |

### Not Working ❌

| Feature | Status | Blocker |
|---------|--------|---------|
| Content extraction | ❌ | Feishu produces JSON, not HTML |
| HTML conversion | ❌ | Was done by backend server |
| Download as HTML/MD | ❌ | Needs HTML input |
| Save/export documents | ❌ | Main feature blocked |

### The Core Problem

The Feishu document format is a **proprietary block-based JSON structure**. The original flow was:

```
Feishu API → JSON (block_map) → Backend Server → HTML → Local Processor → Download
```

Without the backend server:

```
Feishu API → JSON (block_map) → ??? → HTML needed by processor
```

The processor expects HTML with class `youxia-page-block`, but the adapter extracts JSON from Feishu's API. Converting this JSON to HTML requires implementing a renderer for all block types.

---

## File Structure

```
feishuClip_standalone/
├── manifest.json              # MV3 manifest
├── background.js              # Service worker
├── inject.js                  # Copy bypass engine
├── ui.js                      # Platform module registry
├── popup.html                 # Popup UI
├── batch.html                 # Batch processing
├── upload.html                # Upload page
├── setting.html               # Settings page
├── offscreen.html             # Offscreen document
├── content-scripts/
│   ├── content.js             # Shadow DOM UI
│   ├── copy.js                # Injects inject.js
│   ├── top.js                 # Top-level messaging
│   └── content.css
├── chunks/
│   ├── server-1qW-4ieX.js     # Site matching, proxy registry
│   ├── adapter-factory-C_YhyefJ.js  # Platform adapters
│   ├── processor-factory-CFMQmpqK.js # Export pipeline
│   ├── popup-DKsE9797.js      # Popup Vue components
│   ├── price-CQlYQ-AW.js      # Price components (stubbed)
│   ├── pro-Dc6CYB7U.js        # Settings/pro features
│   ├── task-Bqnnoby-.js       # Task management
│   ├── vendor-modules-Bfm1VIhr.js # Vue.js, dependencies
│   └── ...
├── assets/                    # CSS files
├── icon/                      # Extension icons
└── _locales/zh_CN/            # i18n
```

---

## Next Steps (When Ready)

### Option A: Implement Feishu Block → HTML Converter

- Parse `block_map` JSON structure
- Render each block type (text, headings, images, tables, code, lists, etc.)
- Handle inline styles, links, mentions
- Process nested blocks
- **Effort:** Significant (essentially reimplementing the backend server's renderer)
- **Pros:** Fully standalone, no external dependencies
- **Cons:** May not cover all block types, requires deep understanding of Feishu's format

### Option B: Restore Backend Server Call

- Restore the `clip()` method to call `docu.uibot.cn/api/doc/convert`
- Keep the server stubs for other methods (login, balance, etc.)
- **Effort:** Minimal (revert one change)
- **Pros:** Works immediately, full feature support
- **Cons:** Requires the backend server to be running

### Option C: DOM-Based Content Extraction

- Instead of using Feishu's API, scrape the rendered DOM directly
- Use `document.querySelector` to extract visible content
- Convert DOM elements to HTML
- **Effort:** Medium
- **Pros:** No API dependency, works with any rendered content
- **Cons:** May miss content not visible in viewport, fragile if DOM structure changes

### Recommended Approach

**Option C** is the most practical for a standalone extension:
- The copy bypass already works, so the DOM is accessible
- The rendered HTML is already available in the page
- No need to understand Feishu's internal JSON format
- More resilient to API changes

---

## Key Technical Details

### Communication Architecture

```
popup.js ←→ background.js ←→ content.js ←→ inject.js
              ↕
         offscreen.js
```

- `yx-fs-copy`: content script ↔ inject.js (page context)
- `yx-fs-cliper-ui`: popup ↔ content script (iframe)
- `@webext-core/messaging`: background ↔ all components (RPC proxy)

### Manifest Permissions

| Permission | Purpose |
|-----------|---------|
| `downloads` | Save exported files |
| `webNavigation` | Detect page navigation |
| `tabs` | Query active tab |
| `scripting` | Inject content scripts |
| `offscreen` | DOM parsing in background |
| `declarativeNetRequest` | Modify Referer headers |
| `cookies` | Read Feishu auth cookies |
| `storage` | Store settings |

### Key Anti-Debugging Stubs

The deobfuscation process left some anti-debugging functions undefined. These were fixed by adding no-op stubs:

- `VW` in `content-scripts/copy.js`
- `Yt` in `content-scripts/top.js`
- `cr` in `ui.js`
- `zn` in `inject.js`

All set to: `function(n, r) { return function(){}; }`

---

## Timeline

| Date | Progress |
|------|----------|
| Day 1 | Explored original extension, understood architecture |
| Day 2 | Created standalone version, removed commercial features |
| Day 3 | Fixed syntax errors, deobfuscation bugs |
| Day 4 | Fixed detection (Vue watcher), copy bypass working |
| Day 5 | Discovered content extraction blocker (JSON vs HTML) |

---

## Conclusion

The extension's **copy bypass** works perfectly on all supported platforms. The **document saving** feature is blocked because Feishu's API returns JSON, not HTML, and the original extension relied on a backend server to convert between formats. Implementing a standalone Feishu block renderer or using DOM-based extraction are the two viable paths forward.
