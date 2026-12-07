\# OFIS DESKPAL // Executive \& IT Operations Productivity Workspace



!\[Version](https://img.shields.io/badge/Version-1.0.0\_Standalone-38bdf8?style=flat-square)

!\[Hosting](https://img.shields.io/badge/Hosting-Cloudflare\_Pages-f97316?style=flat-square)

!\[Architecture](https://img.shields.io/badge/Architecture-Zero--Dependency\_HTML5%2FJS-10b981?style=flat-square)

!\[Privacy](https://img.shields.io/badge/Privacy-100%25\_Client--Side\_Isolated-8b5cf6?style=flat-square)

!\[Export](https://img.shields.io/badge/Export-JSON\_%7C\_CSV\_%7C\_PDF-64748b?style=flat-square)

!\[License](https://img.shields.io/badge/License-MIT-6b7280?style=flat-square)



\*\*Ofis DeskPal\*\* (`v1.0.0`) is a standalone, zero-dependency, browser-based productivity workspace built for \*\*Executive Operations, Service Desk / NOC Leads, and Project Coordinators\*\*. It streamlines \*\*SOP \& Root Cause Analysis (RCA) drafting\*\*, \*\*Meeting Prep agendas\*\*, \*\*Presentation Deck outlines\*\*, \*\*Deep Work focus sprints\*\*, and \*\*one-click Executive Status Reports\*\*—running 100% locally in your browser with zero external servers or tracking cookies.



\---



\## Core Capabilities



\* \*\*Multi-Mode Executive \& IT Operations Builder:\*\* Create, classify (`P1 / Executive`, `P2 / Operations`, `Standard`), and manage \*\*SOP / RCA Runbooks\*\*, \*\*Meeting Prep Agendas\*\*, and \*\*Presentation Deck Outlines\*\* with built-in starter presets.

\* \*\*Deep Work Focus Sprint Timer:\*\* Configurable `25m`, `45m`, and `60m` focus timer with cumulative hours-and-minutes telemetry (`Xh Ym`).

\* \*\*One-Click Executive Status Report:\*\* Automatically compiles active deliverables, stakeholder assignments, and Deep Work focus metrics into a ready-to-copy or print-ready status brief (`@media print`).

\* \*\*White-Label Workspace Credentials Switcher:\*\* Customize Display Name, Department, Role, and an optional external Hub URL (`My Hub ↗`) stored strictly under isolated `ofisdeskpal\_\*` `localStorage` keys.

\* \*\*Portable Data Ownership:\*\* Bidirectional \*\*Export / Import JSON Backup\*\* for transferring workspaces across computers, plus spreadsheet-ready \*\*CSV Export\*\*.



\---



\## Local Storage Schema (100% Client-Side Isolated)



| Storage Key | Purpose |

| :--- | :--- |

| `ofisdeskpal\_session\_v1` | Active Workspace Credentials (Name, Department, Role, optional Hub URL). |

| `ofisdeskpal\_items\_v1` | Saved SOPs, RCA runbooks, Meeting Agendas, and Deck Outlines. |

| `ofisdeskpal\_focus\_v1` | Cumulative Deep Work focus minutes logged in the browser. |



\---



\## Zero-Cost Deployment on Cloudflare Pages (`$0/mo`)



1\. Push this repository (`reginaldcoronado/ofisdesk-pal`) to GitHub on the `main` branch.

2\. In \*\*Cloudflare Dashboard → Workers \& Pages → Create → Pages → Import an existing Git repository\*\*, select \*\*`ofisdesk-pal`\*\*.

3\. Leave \*\*Build command\*\* blank and set \*\*Build output directory\*\* to `/`.

4\. Click \*\*Save and Deploy\*\* to publish at `https://ofisdesk-pal.pages.dev/`.



\---



\## License

Distributed under the \*\*MIT License\*\*.

