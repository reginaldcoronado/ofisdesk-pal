# Changelog — Ofis DeskPal

All notable changes to **Ofis DeskPal** are documented in this file. This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-11

### Added
- **Offline Progressive Web App (PWA) Support:** Added `manifest.json` and `sw.js` Service Worker caching for offline execution across desktop and mobile browsers.
- **Desktop ↔ Mobile QR Handoff (`#import=` + `jsQR`):** Added self-contained QR generator for `#import=` Base64URL payloads alongside live camera and image-file QR scanning via `jsQR`.
- **Client-Side OCR Intake (`Tesseract.js`):** Added local WASM optical character recognition with dedicated presets for **Whiteboard Notes**, **Business Cards**, and **Expense Receipts**.
- **Dormant Plugin Bridge (`window.OfisDeskPalPlugins`):** Implemented `register()`, `on()`/`emit()` event bus (`item:created`, `focus:completed`), `ofis_plugin_<name>_v1` storage isolation, and `#ofis-plugin-mount` slot for private `ofisdesk-pal-pro-lab` extensions.
- **Interactive Workspace & Builder Upgrades:** Added live keyword/type/priority search & filter, inline deliverable editing, individual Markdown (`.md`) file export, expanded 5-preset IT/Executive template selector, custom Deep Work sprint duration input with Web Audio chime, Open Graph tags, and ecosystem return footer.

## [1.0.0] - 2026-12-07

### Added
- **Standalone Repository Release (`v1.0.0`):** Decoupled Ofis DeskPal from `reginaldcoronado.github.io/ofis-deskpal/` (`v14.0.0`) into its own independent, white-label repository (`reginaldcoronado/ofisdesk-pal`).
- **Executive & IT Operations Builder:** Added multi-mode drafting and preset templates for **SOP / RCA Runbooks**, **Meeting Prep Agendas**, and **Presentation Deck Outlines**.
- **Deep Work Focus Timer & Telemetry:** Added 25m / 45m / 60m focus sprints with cumulative `Xh Ym` duration tracking and one-click **Executive Status Report** generation.
- **White-Label Credentials & Portable Backups:** Implemented isolated `ofisdeskpal_*` `localStorage` keys, customizable Workspace Credentials modal with neutral defaults, bidirectional **Export / Import JSON Backup**, **CSV Export**, and `@media print` PDF styling.