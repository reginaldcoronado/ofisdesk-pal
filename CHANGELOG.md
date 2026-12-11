# Changelog — Ofis DeskPal

All notable changes to **Ofis DeskPal** are documented in this file. This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.1] - 2026-12-11

### Added
- **Interactive `❓ How-To / Help` Guide Modal (Modeled on SiTa):** Added a top-bar **How-To / Help** button and first-visit onboarding walkthrough (`ofisdeskpal_onboarded_v1`) covering the 3-step workflow, cross-device QR handoff, offline PWA installation, and OCR scanning.
- **Everyday Office & Student Project / Homework Support:** Added one-click Quick-Start persona pills and templates for **Office Daily Tasks**, **Student Homework & Exam Study Plans**, and **Group Project Milestones**, plus optional **Due Date** tracking and one-click task completion (`✓`) check-offs.
- **Guided "What to Do Next" Hints & Responsive Touch Layout:** Added numbered step badges (`1`, `2`, `3`), contextual next-action prompts, and touch-friendly controls optimized for laptops, tablets, and phones.

## [1.2.0] - 2026-12-11

### Added
- **Offline Progressive Web App (PWA) Support:** Added `manifest.json` and `sw.js` Service Worker caching for offline execution across desktop and mobile browsers.
- **Desktop ↔ Mobile QR Handoff (`#import=` + `jsQR`):** Added self-contained QR generator for `#import=` Base64URL payloads alongside live camera and image-file QR scanning via `jsQR`.
- **Client-Side OCR Intake (`Tesseract.js`):** Added local WASM optical character recognition with dedicated presets for **Whiteboard Notes**, **Business Cards**, and **Expense Receipts**.
- **Dormant Plugin Bridge (`window.OfisDeskPalPlugins`):** Implemented `register()`, `on()`/`emit()` event bus (`item:created`, `focus:completed`), `ofis_plugin_<name>_v1` storage isolation, and `#ofis-plugin-mount` slot for private `ofisdesk-pal-pro-lab` extensions.
- **Interactive Workspace & Builder Upgrades:** Added live keyword/type/priority search & filter, inline deliverable editing, individual Markdown (`.md`) file export, expanded template selector, custom sprint duration input with Web Audio chime, Open Graph tags, and ecosystem return footer.

## [1.0.0] - 2026-12-07

### Added
- **Standalone Repository Release (`v1.0.0`):** Decoupled Ofis DeskPal from `reginaldcoronado.github.io/ofis-deskpal/` (`v14.0.0`) into its own independent, white-label repository (`reginaldcoronado/ofisdesk-pal`).