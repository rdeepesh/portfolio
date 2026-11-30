<div align="center">

# Deepesh Rohilla — Portfolio

**Full-Stack Software Engineer · React, Next.js, NestJS, PostgreSQL, MongoDB, AWS & LLM/RAG Applications**

<p>
  <a href="https://rdeepesh.github.io/portfolio" target="_blank" rel="noopener noreferrer">Live Site</a>
  ·
  <a href="https://www.linkedin.com/in/irdeepesh/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
  ·
  <a href="https://github.com/rdeepesh" target="_blank" rel="noopener noreferrer">GitHub</a>
  ·
  <a href="mailto:deepeshrohilla211@gmail.com">Email</a>
</p>

<a href="https://rdeepesh.github.io/portfolio" target="_blank" rel="noopener noreferrer">
  <img src="./docs/preview.png" alt="Deepesh Rohilla Portfolio — Light & Dark Theme Preview" width="100%" />
</a>

<sub>Light &amp; Dark mode preview — click the image above to open the <a href="https://rdeepesh.github.io/portfolio" target="_blank" rel="noopener noreferrer">live portfolio website</a>.</sub>

</div>

---

## Overview

Personal developer portfolio built with **Vite**, **React 19**, **TypeScript**, and **Tailwind CSS v4** (converted from the Maria theme). Designed with editorial typography, light/dark theming, and configuration-driven sections.

### Highlights

- **Adaptive Light & Dark Theme** — Detects system preference (`prefers-color-scheme`) before first paint (`index.html`) to avoid flash of unstyled content, with a header toggle persisted to `localStorage` (`deepesh-theme`).
- **Editorial Typography & Design Tokens** — Self-hosted `Hanken Grotesk` and `Instrument Serif` webfonts (`public/fonts/`) paired with custom CSS variables (`src/styles/global.css`).
- **Featured Work Showcase** — Highlights full-stack projects including **FynDecor**, **Jal Dhara Supply**, and **ImprimisRx Prescriber Portal** (`src/data/work.ts`).
- **Config-Driven Content** — Centralized content and metadata across `src/config/site.ts`, `src/config/home.ts`, `src/config/about.ts`, and `src/config/resume.ts`.
- **Résumé & Contact** — Direct PDF résumé access (`/deepesh-rohilla-resume.pdf`) and quick contact links in both the hero and closing footer.
- **Smooth Navigation** — Client-side routing via `react-router-dom` with hash-anchor smooth scrolling (`src/App.tsx`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [React 19](https://react.dev/) + [Vite 6](https://vite.dev/) |
| Language | [TypeScript 5.8](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| Routing | [React Router v7](https://reactrouter.com/) |
| Fonts & Icons | Hanken Grotesk, Instrument Serif, Lucide & Bootstrap SVG icons |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and `npm`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/rdeepesh/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Type-check and build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
portfolio/
├── docs/
│   └── preview.png               # Light/Dark split preview used in README
├── public/
│   ├── fonts/                    # Self-hosted Hanken Grotesk & Instrument Serif fonts
│   ├── deepesh-rohilla-resume.pdf
│   ├── deepesh.jpg               # Social / Open Graph image
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/                   # Portrait images, project covers, and logos
│   ├── components/
│   │   ├── chrome/               # SiteHeader, SiteFooter, ThemeToggle
│   │   ├── home/                 # Hero, WorkSection, AboutSection, ResumeSection, Services
│   │   ├── ui/                   # Icon, Logomark, SectionHead
│   │   └── work/                 # ProjectCard
│   ├── config/                   # Site metadata & section copy (site, home, about, resume)
│   ├── data/                     # Case study / project entries (work.ts)
│   ├── icons/                    # Bundled Lucide & Bootstrap SVGs
│   ├── layouts/                  # BaseLayout
│   ├── lib/                      # Theme, scroll, and social helpers
│   ├── pages/                    # HomePage, NotFoundPage
│   ├── styles/                   # Tailwind v4 theme & global styles
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Configuration

Update portfolio copy, links, and projects without touching layout components:

- **Site metadata, availability pill, email & social links**: `src/config/site.ts`
- **Hero, work section intro, services & contact copy**: `src/config/home.ts`
- **About & Resume sections**: `src/config/about.ts`, `src/config/resume.ts`
- **Selected projects**: `src/data/work.ts`

---

## License

Licensed under the [MIT License](./LICENSE). Bundled third-party fonts and icon sets retain their respective licenses as noted in `LICENSE`.
