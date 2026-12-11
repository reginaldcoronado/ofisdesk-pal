# OFIS DESKPAL // Offline Everyday Office, Student & Operations Workspace

![Version](https://img.shields.io/badge/version-1.2.1-38bdf8?style=flat-square)
![Architecture](https://img.shields.io/badge/architecture-Offline%20PWA%20%2F%20Zero--Server-10b981?style=flat-square)
![Devices](https://img.shields.io/badge/devices-Laptop%20%7C%20Tablet%20%7C%20Phone-a78bfa?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-94a3b8?style=flat-square)

**Ofis DeskPal** (`v1.2.1`) is a zero-server, installable Progressive Web App (PWA) built for **busy office staff, students scheduling homework and group projects, and IT/Operations leads** across **laptops, tablets, and phones**. Modeled on our **SiTa** offline-first architecture, it includes an interactive **❓ How-To / Help Guide**, one-click persona templates, **mobile QR `#import=` handoff (`jsQR`)**, **client-side OCR (`Tesseract.js`)**, and a dormant **`window.OfisDeskPalPlugins`** extension hook.

---

## Who It's Built For & Core Capabilities (`v1.2.1`)

- **Interactive ❓ How-To / Help Guide (Modeled on SiTa):** Built-in 60-second visual onboarding modal (with first-visit auto-welcome and anytime top-bar access) so new users never feel lost.
- **Everyday Office, Student & Operations Modes:**
  - **Busy Office Staff:** Track daily action checklists, client follow-ups, meeting agendas, and expense receipts.
  - **Students:** Schedule homework assignments, exam study plans, due dates, and group project presentation outlines across laptop, tablet, and phone.
  - **IT & Operations:** Draft P1/P2 SOPs, Incident RCA runbooks, and maintenance checklists.
- **Mobile QR Handoff (`#import=` + `jsQR`):** Transfer tasks, study schedules, or status briefs between laptop, tablet, and phone via URL-hash QR codes with zero cloud accounts.
- **Client-Side OCR Intake (`Tesseract.js`):** Snap or upload photos of **Whiteboards / Class Handouts**, **Business Cards**, or **Receipts** to extract editable text locally in WASM.
- **Study & Deep Work Focus Timer:** 25m (Pomodoro), 45m, 60m, or custom sprint durations with Web Audio completion chime and cumulative `Xh Ym` telemetry.
- **Dormant Pro-Lab Plugin Bridge (`window.OfisDeskPalPlugins`):** Clean event-bus and `localStorage` contract (`ofis_plugin_<name>_v1`) ready for private extensions in `ofisdesk-pal-pro-lab`.

---

## Local Storage & Plugin Bridge Schema

| Namespace / Hook | Purpose |
| :--- | :--- |
| `ofisdeskpal_session_v1` | Active Profile (Name, Team/School, Role, optional Shortcut URL). |
| `ofisdeskpal_items_v1` | Saved Tasks, Homework, Schedules, SOPs, and Project Outlines (including `dueDate` and `done` status). |
| `ofisdeskpal_focus_v1` | Cumulative Focus Time minutes logged in the browser. |
| `ofisdeskpal_onboarded_v1` | Tracks whether the first-time `❓ How-To / Help` guide was dismissed. |
| `ofis_plugin_<name>_v1` | Isolated toggle & state storage for external plugins registered via `window.OfisDeskPalPlugins.register(...)`. |

---

## Zero-Cost Deployment on Cloudflare Pages (`$0/mo`)

1. Push `reginaldcoronado/ofisdesk-pal` to GitHub on the `main` branch.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select **`ofisdesk-pal`**.
3. Leave **Build command** blank and set **Build output directory** to `/`.
4. Deploy live at `https://ofisdesk-pal.pages.dev/`.

---

## License

Distributed under the **MIT License**.