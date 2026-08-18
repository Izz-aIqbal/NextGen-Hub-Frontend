# NextGen Hub — Web Frontend

The frontend for **NextGen Hub**, the AI career co-pilot described in the PRD /
Business Model / Web Implementation Plan docs — built to the exact color,
type, and component tokens in `DESIGN.md`.

## Stack

- **React 19 + Vite** — app shell and routing (`react-router-dom`)
- **Tailwind CSS v4** — design tokens wired in directly from `DESIGN.md`
  (`src/index.css`, `@theme` block)
- **Framer Motion** — page transitions, reveal animations, hover/tap states
- **Three.js** — the "Thinking Neuron" signature 3D visualization (hero,
  auth screen, and the dedicated Skill Tree page)
- **Lucide React** — icons
- **Geist** — typeface, via `@fontsource/geist-sans`

This is a **frontend-only prototype with mock data** (`src/lib/data.js`).
It's built to swap cleanly onto the real Node/Express + MongoDB API once
Modules 1-7 from the Web Implementation Plan land - the shapes in
`data.js` mirror what those endpoints will return.

## Getting started

```bash
npm install
npm run dev
```

Open the printed `http://localhost:5173` URL.

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  assets/         brand logo
  components/     Button, Card/Pill/ProgressBar, nav bars, NeuronCanvas (3D), AuthShell, Field
  layouts/        PublicLayout (marketing), AppLayout (logged-in shell)
  lib/data.js     mock data - jobs, skill gaps, notifications, pricing, etc.
  pages/          one file per route (see below)
```

## Routes

**Public / marketing**
- `/` - Landing (hero, problem statement, 4-stage journey, USPs, competitive
  positioning, pricing, CTA)
- `/product` - feature breakdown
- `/journey` - the 4-stage journey, deep dive
- `/pricing` - Explorer / Pro / Enterprise tiers
- `/about`
- `/login`, `/signup`

**Product (logged-in shell - sidebar on desktop, bottom tabs on mobile)**
- `/app/dashboard`
- `/app/jobs` - Opportunity Radar (search + stage filters)
- `/app/jobs/:id` - job detail with match breakdown
- `/app/skills` - AI Skill Report
- `/app/skill-tree` - full-page interactive 3D Thinking Neuron graph
- `/app/notifications`
- `/app/settings`
- `/app/profile`

## Design system

All colors, radii, spacing, and type live as CSS variables in
`src/index.css` under the `@theme` block, copied directly from
`DESIGN.md` - Tailwind auto-generates utility classes from them
(`bg-primary-container`, `text-on-surface-variant`, `border-brand-border`,
etc.), so there's a single source of truth to edit if the palette changes.

## Notes for the next dev

- Wire `src/lib/data.js` calls to real API endpoints as Modules 4-7 (job
  scraping, matching engine, notifications, admin panel) come online -
  the shapes were written to match what those endpoints will return.
- `NeuronCanvas` (`src/components/NeuronCanvas.jsx`) is a plain Three.js
  component (no React-Three-Fiber dependency) so it's easy to drop into
  any page; it respects `prefers-reduced-motion`.
- Auth screens currently fake a network delay and redirect - swap
  `handleSubmit` in `Login.jsx` / `Signup.jsx` for real calls to the
  JWT-cookie auth API once Module 1 is live.
