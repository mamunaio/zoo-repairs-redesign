<div align="center">

<img src="./public/images/zoo-logo.png" alt="Zoo Computer Repairs Brisbane" width="220" />

<br />
<br />

# Zoo Computer Repairs — Brisbane Redesign Prototype

**Light-Mode Editorial & Scroll-Driven Hardware Blueprint Experience**

<p>
  <img src="https://img.shields.io/badge/Astro-5.6-0f172a?style=for-the-badge&logo=astro&logoColor=white" alt="Astro 5.6" />
  <img src="https://img.shields.io/badge/Output-Static_HTML-dc2626?style=for-the-badge" alt="Static Output" />
  <img src="https://img.shields.io/badge/Palette-Porcelain_%C2%B7_Slate_%C2%B7_Crimson-b91c1c?style=for-the-badge" alt="Color System" />
  <img src="https://img.shields.io/badge/Runtime_Deps-Zero-0f172a?style=for-the-badge" alt="Zero Runtime Dependencies" />
</p>

<p>
  A modern, high-craft static redesign prototype for <strong>Zoo Computer Repairs (Brisbane, QLD)</strong> — combining editorial Light Mode typography, clear-glass cards over a live scroll-driven motherboard blueprint, verified customer proof, and zero external runtime frameworks.
</p>

</div>

---

## Visual Design System

| Token | Value | Role |
| :--- | :--- | :--- |
| **Canvas (Porcelain)** | `#f5f7fa` | Primary Light Mode page background |
| **Primary Ink (Dark Slate)** | `#0f172a` | Headlines, authority panels, dark callout cards |
| **Muted Slate** | `#475569` | Body copy, metadata, secondary labels |
| **Primary Accent (Crimson)** | `#dc2626` | Primary CTAs, hover glows, scroll progress ring, PCB highlights |
| **Accessible Text Accent** | `#b91c1c` | Kickers, inline links, calligraphy signature |
| **Dark-Surface Accent** | `#f87171` | Pills, icons, and highlights on dark-slate panels |

**Typography:** `Plus Jakarta Sans` (editorial headings & wordmark) · `IBM Plex Sans` (body) · `IBM Plex Mono` (kickers & technical labels) · `Pinyon Script` (animated footer signature).

---

## Homepage Architecture (`/`)

The redesigned homepage (`src/pages/index.astro`) is composed of modular Astro sections layered over a fixed, scroll-driven blueprint motherboard & particle canvas (`CinemaBgStage.astro`):

1. **Sticky Navigation (`CinemaHeader.astro`)** — Official Zoo Computer Repairs badge, section links (`About Us`, `Computer Services`, `Remote`, `Reviews`, `Blog`, `Contact`), direct phone button (`0477 319 160`), `Laptop/Mac Quote` CTA, live top scroll bar, and responsive mobile drawer.
2. **Hero & Official Trust Dock (`CinemaHero.astro`)** — Balanced 3-line editorial headline, crimson-glow workshop technician hero photo, 4 official review/award badges (`Word of Mouth 2024`, `700+ Reviews`, `True Local`, `Yellow Pages`), and Greater Brisbane region bar (`Logan`, `Ipswich`, `Moreton Bay`, `Redland City`).
3. **Authority Intro (`CinemaAbout.astro`)** — High-contrast dark-slate pillar (`1,000+ Verified Customer Reviews`, `20 Yrs`, `7 Days`, `$0 Call-Out Fee`, Microsoft Certified & ex-IBM Director, Channel 9 News) paired with the Brisbane editorial story.
4. **Hardware Upgrades & Pricing (`CinemaHighlights.astro`)** — Alternating glass editorial cards for **PC and Hardware Upgrade** and **Best Computer Repair Prices Guaranteed!** (including 7-day onsite/remote support and storm/water damage insurance reports).
5. **Our Services (`CinemaServices.astro`)** — Full-width dark-slate header + all **12 featured visual photo cards** immediately visible in a 3-column grid across two clear groups:
   - *01 — Repairs, Speed & Security*: Computer Repair, Computer Speed Up, Computer Upgrade, Virus Removal, Internet Security, File Recovery.
   - *02 — Setup, Hardware & Networking*: Setup New Device, New Computer, Software Installation, Hardware Installation, Setup Email, Setup Network.
6. **About Us — Head Technician (`CinemaFounder.astro`)** — Greater Brisbane local promise paired with Robert K.’s ex-IBM quote and portrait.
7. **Supported Laptop Brands (`CinemaBrands.astro`)** — 8 official laptop brand tiles (`ASUS`, `Razer`, `Toshiba`, `HP`, `Acer`, `Dell`, `Lenovo`, `Sony`) + featured **Laptop Battery Replacement** callout.
8. **Channel 9 News Feature (`CinemaMediaFeature.astro`)** — Broadcast-style dark-slate media showcase linking directly to the 9News Queensland internet speed interview.
9. **Why Choose Us & FAQ (`CinemaWhyChoose.astro`)** — 4 authority pillars + single-open animated FAQ accordion (`grid-template-rows` smooth transitions).
10. **Verified Google Reviews (`CinemaPrecision.astro`)** — `4.7 ★` (`227 reviews`) summary pill + container-aligned seamless infinite right-to-left marquee (pauses on hover) showcasing real verified Google reviews.
11. **Greater Brisbane Coverage (`CinemaCoverage.astro`)** — 6 regional service zones with direct link to the local Calamvale (4116) page.
12. **Closing CTA, Footer & Interactive Signature (`CinemaFinalCta.astro`)** — High-contrast closing CTA (`0477 319 160`), 4-column footer, scroll-triggered animated `Pinyon Script` signature, auto-fitted full-width recessed `ZOO REPAIRS` wordmark with cursor-tracking crimson glow, plus a floating **Back to Top** button with live SVG scroll progress ring.

---

## Routes Included

| Route | Purpose |
| :--- | :--- |
| `/` | Active Light-Mode Redesign Homepage (`ZooCinemaLayout` + `zoo-cinema/*`) |
| `/computer-repairs-calamvale/` | Local suburb landing page for Calamvale (4116) |
| `/v4/` | Preserved V4 Light rollback prototype (`ZooHomeLayout` + `zoo-home/*`) |

---

## Project Structure

```text
├── public/
│   └── images/
│       ├── badges/           # Official Word of Mouth, True Local & Yellow Pages badges
│       ├── brands/           # 8 official laptop manufacturer logos
│       ├── services/         # 12 optimized service card photographs
│       ├── hero-technician.jpg
│       ├── hardware-upgrade.jpg
│       ├── repair-workshop.jpg
│       ├── robert-k.png
│       └── zoo-logo.png
├── src/
│   ├── components/
│   │   ├── zoo-cinema/       # Active homepage sections & scroll-driven background stage
│   │   └── zoo-home/         # Preserved V4 prototype components
│   ├── data/
│   │   ├── cinema-homepage.ts
│   │   └── calamvale.ts
│   ├── layouts/
│   │   ├── ZooCinemaLayout.astro
│   │   └── ZooHomeLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── computer-repairs-calamvale/index.astro
│   │   └── v4/index.astro
│   └── styles/
│       └── zoo-cinema.css
├── astro.config.mjs
└── package.json
```

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build static production bundle to ./dist/
npm run build

# Preview production build locally
npm run preview
```

---

<div align="center">
  <sub>Built with Astro 5 · Zero runtime frameworks · Designed for Zoo Computer Repairs, Greater Brisbane QLD</sub>
</div>
