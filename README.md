# OFIS DESKPAL // Adaptive Offline AI Workspace for Office, Students & Ops

![Version](https://img.shields.io/badge/version-1.3.0-38bdf8?style=flat-square)
![AI](https://img.shields.io/badge/AI-Local%20Adaptive%20Copilot-a78bfa?style=flat-square)
![Architecture](https://img.shields.io/badge/architecture-Offline%20PWA%20%2F%20Zero--Server-10b981?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-94a3b8?style=flat-square)

**Ofis DeskPal** (`v1.3.0`) is a zero-server, installable Progressive Web App (PWA) with a built-in **Adaptive Local AI Copilot** designed for **busy office teams, students scheduling homework and group projects, and IT/Operations leads** across **laptops, tablets, and phones**.

---

## Core Capabilities (`v1.3.0`)

- **DeskPal Adaptive AI Copilot (`ofisdeskpal_ai_memory_v1`):**
  - Learns your preferred sprint length (`25m`/`45m`/`60m`), top courses/teams, and active hours 100% locally in your browser.
  - Converts rough notes into structured, numbered action checklists (`✨ AI Structure & Polish Notes`), recommends your next priority, splits work into sprint blocks, and adapts summary brief tone to your active persona.
  - Supports optional neural WebGPU/WASM modules (`Transformers.js`) via `window.OfisDeskPalPlugins` without slowing down mobile devices.
- **Interactive ❓ How-To / Help Guide:** Built-in 60-second walkthrough modal so first-time office users and students know every click immediately.
- **Mobile QR Handoff (`#import=` + `jsQR`):** Transfer tasks, study schedules, or status briefs between laptop, tablet, and phone via URL-hash QR codes with zero cloud accounts.
- **Client-Side OCR Intake (`Tesseract.js`):** Snap or upload photos of **Whiteboards / Class Handouts**, **Business Cards**, or **Receipts** to extract text locally in WASM.
- **Study & Deep Work Focus Timer:** 25m (Pomodoro), 45m, 60m, or custom sprint durations with Web Audio completion chime and cumulative `Xh Ym` telemetry.

---

## Local Storage & Plugin Bridge Schema

| Namespace / Hook | Purpose |
| :--- | :--- |
| `ofisdeskpal_session_v1` | Active Profile (Name, Team/School, Persona Mode, optional Shortcut URL). |
| `ofisdeskpal_items_v1` | Saved Tasks, Homework, Schedules, SOPs, and Project Outlines. |
| `ofisdeskpal_focus_v1` | Cumulative Focus Time minutes logged in the browser. |
| `ofisdeskpal_ai_memory_v1` | Local Adaptive AI habit signals (preferred sprint duration, top contexts, brief tone, interaction level). |
| `ofisdeskpal_onboarded_v1` | Tracks whether the first-time `❓ How-To / Help` guide was dismissed. |
| `ofis_plugin_<name>_v1` | Isolated toggle & state storage for external plugins registered via `window.OfisDeskPalPlugins.register(...)`. |

---

## License

Distributed under the **MIT License**.