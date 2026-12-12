# E-ReStyle

**E-ReStyle** is a circular fashion and second-hand marketplace built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Designed around local commerce in Côte d'Ivoire (priced in FCFA), it brings together second-hand shopping, peer-to-peer listings, charitable donations to local NGOs and orphanages, textile recycling, and live carbon-savings tracking.

---

## Features

- **Bilingual Experience (French / English)**
  Instant `FR` / `EN` switcher in the header that translates navigation, catalog items, categories, forms, impact metrics, modals, and `<title>`, persisted in `localStorage`.
- **Light & Dark Theme**
  Respects `prefers-color-scheme` on first visit and includes a manual theme toggle persisted across sessions.
- **Asymmetric Category Bento & Interactive Catalog**
  Browse five departments (*Shoes*, *Clothing*, *Accessories*, *Toys & Retro*, *Other & Recycling*), search in real time, sort by FCFA price or CO2 saved, inspect items in a quick-view modal with a quantity stepper, and manage orders in a slide-over cart drawer.
- **Second Life Studio**
  Upload up to 4 item photos with instant previews and choose one of three circular actions:
  - **Recycle**: Logs textile recovery and updates CO2 savings.
  - **Donate**: Routes items to partner organizations (*ONG Solidarité Côte d'Ivoire*, *Association Enfance & Avenir*, *Orphelinat Les Petits Espoirs*, *Maison des Enfants Côte d'Ivoire*).
  - **Sell**: Publishes new listings straight into the live catalog.
- **Environmental Impact Dashboard & Eco Quest**
  Tracks total CO2 preserved, recycled/donated/sold breakdowns, a monthly CO2 trend chart, weekly eco quests, an **E-re Score**, and a live community leaderboard.
- **Personal Account Space**
  Client-side registration and profile management stored in `localStorage` with masked payment card digits.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Bundler | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Motion | Motion (`motion/react`) with `useReducedMotion` support |
| Icons | Phosphor Icons (`@phosphor-icons/react`) |
| Typography | Self-hosted `@fontsource/outfit` & `@fontsource/jetbrains-mono` |

---

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   └── images/                  # Product and category assets
└── src/
    ├── App.tsx                  # Root state, theme, language, cart, and impact logic
    ├── main.tsx                 # React entry point
    ├── index.css                # Tailwind v4 setup, self-hosted fonts, marquee styles
    ├── types.ts                 # Shared TypeScript interfaces
    ├── i18n/
    │   └── translations.ts      # Complete French and English dictionaries
    ├── data/
    │   └── mockData.ts          # Initial catalog, partner NGOs, impact stats, leaderboard
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── PartnerMarquee.tsx
        ├── CategoriesBento.tsx
        ├── CatalogueSection.tsx
        ├── SecondeVieSection.tsx
        ├── ImpactDashboardSection.tsx
        ├── CartDrawer.tsx
        ├── ProfileModal.tsx
        └── Footer.tsx
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev
```

Open `http://localhost:5173` (or `http://127.0.0.1:5173`) in your browser.

### Production Build

```bash
# Type-check and build for production
npm run build

# Preview the production bundle locally
npm run preview
```

---

## Authors

Originally created during a hackathon by **Devs 404** and redesigned as a modular React + Tailwind CSS v4 web application.
