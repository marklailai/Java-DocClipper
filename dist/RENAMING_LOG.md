# Project Renaming & Restructuring Log

This document details the refactoring process performed to differentiate this standalone version ("Doc Clipper") from the original extension ("游侠飞书剪存"). 

---

## 1. Directory Renaming

| Original Directory Path | New Directory Path | Purpose / Description |
| :--- | :--- | :--- |
| `/chunks/` | `/modules/` | Holds Vue components and shared helper modules. |
| `/assets/` | `/styles/` | Holds CSS styling sheets and assets. |
| `/content-scripts/` | `/client/` | Holds content scripts injected into client web pages. |

---

## 2. File Renaming & Relocations

### Extension Core Files
| Original File Path | New File Path | Description |
| :--- | :--- | :--- |
| `background.js` | `worker.js` | Main Extension Service Worker (handles message routing, tabs). |
| `inject.js` | `core-inject.js` | Injected bypass script (clears copy restriction handlers on DOM). |
| `ui.js` | `platform-ui.js` | Helper modules to register and initialize platform modules. |
| `popup.html` | `panel.html` | The main popup user interface shown when clicking the extension icon. |
| `batch.html` | `bulk.html` | Batch processing page for managing queued document transfers. |
| `upload.html` | `sync.html` | Page for uploading offline HTML files to perform cross-account sync. |
| `setting.html` | `options.html` | Global user configuration and preset locations page. |
| `offscreen.html` | `worker-dom.html` | Behind-the-scenes DOM parsing helper document. |

### Client-Side Injection Scripts (in `/client/` folder)
| Original File Path (relative to `content-scripts`) | New File Path (relative to `client`) | Description |
| :--- | :--- | :--- |
| `copy.js` | `loader.js` | Registers the initial page-load hooks and injects `core-inject.js`. |
| `content.js` | `runtime.js` | The main runtime controller injected in standard frame scopes. |
| `top.js` | `bridge.js` | Communicates back-and-forth between inner iframe layers and the top scope. |
| `content.css` | `runtime.css` | Styling variables and layouts for UI widgets overlay. |

---

## 3. Reference Updates

The following cross-references were modified to match the new file structure:

* **`manifest.json`**:
  * Updated `background.service_worker` to `worker.js`.
  * Updated `action.default_popup` to `panel.html`.
  * Updated `content_scripts.js` path to `client/loader.js`.
  * Updated `web_accessible_resources` path to `client/runtime.css`.
* **HTML Pages (`panel.html`, `bulk.html`, `sync.html`, `options.html`, `worker-dom.html`)**:
  * Replaced all script sources starting with `/chunks/` with `/modules/`.
  * Replaced all stylesheet links starting with `/assets/` with `/styles/`.
* **Service Worker (`worker.js`)**:
  * Changed the offscreen document path parameter `offscreen.html` to `worker-dom.html`.
* **Popup Runtime (`modules/popup-DKsE9797.js`)**:
  * Updated offscreen document creation target to `worker-dom.html`.
  * Updated configuration settings link URL to `/options.html`.
  * Updated batch page redirect target link to `/bulk.html`.
  * Updated upload redirect target link to `/sync.html`.
* **Preset Configuration View (`modules/price-CQlYQ-AW.js`)**:
  * Updated settings page path link target from `/setting.html` to `/options.html`.
* **DOM Client Runtime (`client/runtime.js`)**:
  * Updated platform helper registry script injection path from `/ui.js` to `/platform-ui.js`.
* **Page Injector Launcher (`client/loader.js`)**:
  * Updated bypass handler injection path target from `/inject.js` to `/core-inject.js`.
