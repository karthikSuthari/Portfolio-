# Karthik Suthari — Portfolio Website

Personal portfolio for **Karthik Suthari**, a pre-final-year B.Tech Computer Science and Engineering student at CMR Engineering College, Hyderabad (2024–2028), founder of [EventBridge](https://www.eventbridge.tech/), and aspiring software engineer.

Live site: **https://karthiksuthari.github.io/Portfolio-/**

---

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** + PostCSS
- **Lucide React** icons

---

## Sections

1. **Hero** — Positioning, key verified metrics (572 EventBridge users, 15 events, 250 LeetCode solved, 10+ hackathons participated in, 8.36 CGPA, 1st-place hackathon win), resume view/download, and contact links.
2. **EventBridge (Flagship Project)** — Problem, solution, impact, contribution, system architecture, AI matching and PostgreSQL job queues, security/payments, and implemented vs planned status.
   - `EVENTBRIDGE`, `eventbridge_backend`, and `EB-APP` are presented as components of one unified product. Source repositories are private.
3. **Selected Projects** — Filterable showcase:
   - **OppFlux** — AI Opportunity Discovery ([Live site](https://www.eventbridge.tech/oppflux))
   - **GiGPoint** — B2B & Retail Commerce PWA (1st place at a hackathon)
   - **InsureIQ** — Insurance Policy RAG Assistant
   - **HexNil** — Android Device Diagnostics (*In Progress*)
4. **Technical Skills** — Transparently separated into **Core Technical Skills** (personally known) and **Technologies Used in Projects** (used with AI-assisted development).
5. **Achievements & Community Snapshots** — Verified outcomes and developer event photographs.
6. **Leadership & Community** — Cloud Junction Campus Lead, IIT Roorkee E-Summit ’27 Campus Ambassador, and GeeksforGeeks Campus Mantri.
7. **Education** — CMR Engineering College (B.Tech CSE, 2024–2028, CGPA 8.36/10) and Alphores Junior College (Intermediate, 2022–2024, 97.4%).
8. **Contact** — Copyable email address, `mailto:` draft composer modal, resume PDF viewer/download, and online profiles.

---

## Local Setup

```bash
npm ci
npm run dev
```

Vite serves the source entry (`dev.html`) at `http://localhost:3000/Portfolio-/` (and automatically rewrites `/` to `/Portfolio-/dev.html`).

---

## Production Build & Preview

```bash
npm run build
npm run preview
```

### How the Build Works

- Source HTML entry is `dev.html` (Vite `base: '/Portfolio-/'`).
- `npm run build` runs `vite build` into `docs/`, then executes `scripts/finalize-build.mjs`, which:
  1. Renames `docs/dev.html` to `docs/index.html`.
  2. Generates a styled `docs/404.html` (`noindex`) pointing back to `/Portfolio-/`.
  3. Writes `docs/.nojekyll`.
  4. Removes stale hashed Vite bundle files from root `assets/` and syncs compiled output from `docs/` to the repository root so GitHub Pages continues serving cleanly from branch `main` (`/`).

---

## GitHub Pages Deployment

This repository deploys to GitHub Pages directly from branch `main` (root `/`) with `.nojekyll` enabled, and also keeps a complete mirror in `docs/`.

1. Update source files under `src/`, `public/`, or `dev.html` — never edit minified files in `assets/` or `docs/assets/` directly.
2. Run `npm ci` and `npm run build`.
3. Verify the site locally with `npm run preview` (open `http://localhost:4173/Portfolio-/`).
4. Commit and push the updated source files alongside regenerated `docs/` and root deployment files.

*Optional cleanup:* If you later change GitHub Pages settings (**Settings → Pages → Build and deployment → Source**) to `main` / `/docs` (or a GitHub Actions workflow), you can stop syncing compiled files to the repository root.

---

## Repository Structure

```text
├── dev.html                      # Vite HTML source entry (SEO, OG, JSON-LD)
├── vite.config.js                # Vite config (base: '/Portfolio-/', outDir: 'docs')
├── scripts/
│   └── finalize-build.mjs        # Post-build rename, 404.html, and Pages sync
├── public/
│   ├── Karthik_Suthari_Resume.pdf
│   ├── assets/                   # Authentic portrait & event photos
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── data/portfolioData.js     # Centralized portfolio content
│   ├── components/               # Reusable accessible UI components
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── docs/                         # Generated production build output
```

---

## Updating the Resume

Replace `public/Karthik_Suthari_Resume.pdf` with the exported PDF from Google Docs, update `siteConfig.resumeSizeLabel` in `src/data/portfolioData.js` if the file size changes, and re-run `npm run build`.
