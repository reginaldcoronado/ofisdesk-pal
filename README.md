# OFIS DESKPAL // Offline Executive & IT Operations Productivity Workspace

![Version](https://img.shields.io/badge/version-1.2.0-38bdf8?style=flat-square)
![Architecture](https://img.shields.io/badge/architecture-Offline%20PWA%20%2F%20Zero--Server-10b981?style=flat-square)
![Hosting](https://img.shields.io/badge/hosting-Cloudflare%20Pages-f59e0b?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-94a3b8?style=flat-square)

**Ofis DeskPal** (`v1.2.0`) is a zero-server, installable Progressive Web App (PWA) built for **Executive Operations, Service Desk / NOC Leads, and Project Coordinators**. Modeled on our **SiTa v1.6.0** offline-first architecture, it pairs client-side SOP/RCA drafting, Meeting Prep, and Deep Work telemetry with **mobile QR `#import=` handoff (`jsQR`)**, **client-side OCR (`Tesseract.js`)**, and a dormant **`window.OfisDeskPalPlugins`** extension bridge—running 100% locally in your browser.

---

## Core Capabilities (`v1.2.0`)

- **Offline-First PWA (`manifest.json` + `sw.js`):** Caches core HTML/CSS/JS and WASM/JS libraries locally so the entire workspace runs in airplane mode or air-gapped environments.
- **Mobile QR Handoff (`#import=` + `jsQR`):** Generate instant `#import=` URL-hash QR codes on desktop to beam SOPs, agendas, or Executive Status Briefs to your phone with zero cloud servers—or scan QR codes back via webcam or image upload.
- **Client-Side OCR Intake (`Tesseract.js`):** Snap or upload photos of **Whiteboards**, **Business Cards**, or **Expense Receipts** to extract text locally in WASM and route directly into your workspace.
- **Multi-Mode Executive & IT Operations Builder:** Draft, search, filter, edit inline, and export **SOP / RCA Runbooks**, **Meeting Prep Agendas**, and **Presentation Deck Outlines** (`.md`, `.csv`, `.json`, and `@media print` PDF).
- **Deep Work Focus Sprint Timer:** 25m, 45m, 60m, or custom sprint durations with Web Audio completion chime and cumulative `Xh Ym` telemetry.
- **Dormant Pro-Lab Plugin Bridge (`window.OfisDeskPalPlugins`):** Clean event-bus and `localStorage` contract (`ofis_plugin_<name>_v1`) ready for private modules in `ofisdesk-pal-pro-lab` without exposing API keys in the public repository.

---

## Local Storage & Plugin Bridge Schema

| Namespace / Hook | Purpose |
| :--- | :--- |
| `ofisdeskpal_session_v1` | Active Workspace Credentials (Display Name, Department, Role, optional Hub URL). |
| `ofisdeskpal_items_v1` | Saved SOPs, RCA runbooks, Meeting Agendas, and Deck Outlines. |
| `ofisdeskpal_focus_v1` | Cumulative Deep Work focus minutes logged in the browser. |
| `ofis_plugin_<name>_v1` | Isolated toggle & state storage for external plugins registered via `window.OfisDeskPalPlugins.register(...)`. |

### Registering a Private Pro-Lab Module (`ofisdesk-pal-pro-lab`)
```javascript
window.OfisDeskPalPlugins.register({
  id: 'ai-brief-polisher',
  name: 'Local Brief Polisher',
  version: '1.0.0',
  init(ctx) {
    // ctx provides getSession(), getItems(), addItem(), mountSlot(), and toast()
    window.OfisDeskPalPlugins.on('item:created', item => {
      console.log('Pro-Lab hook received:', item.id);
    });
  }
});