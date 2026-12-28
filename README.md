# r11s.com.br

Source repository for the personal website of **Raphael Borges** — DevOps, Observability & Cloud Infrastructure Engineer — live at [https://r11s.com.br/](https://r11s.com.br/).

Designed as an **Editorial Monograph** (`04 · Blend`), the site ships pure static HTML with zero client-side UI frameworks, zero third-party CDNs, zero trackers, and self-hosted typography.

## Architecture Overview

```mermaid
flowchart LR
  subgraph Sources["Source & Content"]
    Data["src/data/profile.ts (EN / PT-BR)"]
    Tokens["src/styles/tokens.css (Light / Dark)"]
    Assets["public/ (CNAME, robots, favicon)"]
  end

  subgraph Build["Astro 7 Static Build"]
    Astro["Astro + Vite + Tailwind v4"]
    Fonts["@fontsource (Inter, Mono, Newsreader)"]
    Sitemap["@astrojs/sitemap (i18n)"]
  end

  subgraph Pipeline["GitHub Actions (Node 24)"]
    Check["npm ci + npm run check + build"]
    Pages["actions/deploy-pages@v5"]
  end

  Data --> Astro
  Tokens --> Astro
  Assets --> Astro
  Fonts --> Astro
  Astro --> Sitemap
  Sitemap --> Check
  Check --> Pages
  Pages --> Live["GitHub Pages (r11s.com.br · HTTPS)"]
```

## Stack & Technical Decisions

| Layer | Choice | Why |
| :--- | :--- | :--- |
| **Framework** | Astro 7 (`output: "static"`) | Pre-renders all routes to static HTML with zero UI framework runtime shipped to the browser. |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties | Compiles utility classes at build time alongside semantic design tokens for instant Light/Dark theming. |
| **Type Safety** | TypeScript (`astro/tsconfigs/strict`) | Typed bilingual data model (`Locale`, `Copy`, `ProjectItem`, `JobItem`, `CertItem`, `ProgramItem`) verified by `astro check`. |
| **Typography** | `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@fontsource/newsreader` | Self-hosted fonts bundled into the build: zero external CDN requests and consistent rendering across macOS, Linux, and Windows. |
| **Interactivity** | External vanilla JS (`public/scripts/`) | Zero executable inline JS; handles FOUC-free theme init (`r11s_theme` in `localStorage`), theme toggle, clipboard copy toast, language-switch hash preservation, and `IntersectionObserver` scroll-spy. |
| **Security & Privacy** | Strict `<meta>` CSP + `Referrer-Policy` + optional Cloudflare Web Analytics | No `'unsafe-inline'` in `script-src`, `strict-origin-when-cross-origin` referrer policy, zero cookies, zero ad-tech; optional cookieless analytics via `vars.PUBLIC_CF_BEACON_TOKEN` restricted to `r11s.com.br` and respecting GPC/DNT. |

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # CI/CD: check, build & deploy to GitHub Pages (Node 24)
├── astro.config.mjs               # Static output, site URL, i18n routing, sitemap & Tailwind Vite plugin
├── tsconfig.json                  # Strict Astro TypeScript configuration
├── docs/visual-identity.md        # Approved "Editorial Monograph · Blend" visual specification
├── public/
│   ├── .nojekyll                  # Prevents Jekyll processing on GitHub Pages
│   ├── CNAME                      # Custom domain mapping (r11s.com.br)
│   ├── favicon.svg                # Vector favicon
│   ├── robots.txt                 # Crawler policy & sitemap reference
│   └── scripts/
│       ├── analytics.js           # Optional cookieless Cloudflare Web Analytics loader (hostname + GPC/DNT guard)
│       ├── site.js                # Theme toggle, clipboard toast, language hash & scroll-spy
│       └── theme-init.js          # Synchronous FOUC-free theme initialization
└── src/
    ├── components/
    │   ├── LandingPage.astro      # Main responsive editorial layout, controls & inline JS
    │   └── OkeDiagram.astro       # Theme-aware inline SVG architecture blueprint for oke-free
    ├── data/
    │   └── profile.ts             # Single source of truth for EN & PT-BR content
    ├── layouts/
    │   └── BaseLayout.astro       # Fonts, tokens, SEO tags, hreflang, JSON-LD & pre-paint theme script
    ├── pages/
    │   ├── 404.astro              # Branded bilingual 404 page (noindex, excluded from sitemap)
    │   ├── index.astro            # / (English, default)
    │   ├── pt-br/index.astro      # /pt-br/ (Português - Brasil)
    │   └── pt/index.astro         # /pt/ (canonical redirect to /pt-br/)
    └── styles/
        └── tokens.css             # Blend Light/Dark palette, typography scale & editorial utilities
```

## Routing, i18n & SEO

Configured in [`astro.config.mjs`](./astro.config.mjs) (`prefixDefaultLocale: false`):

| Route | Locale | Role |
| :--- | :--- | :--- |
| `/` | `en` | Default English page |
| `/pt-br/` | `pt-BR` | Portuguese (Brazil) page |
| `/pt/` | `pt-BR` | Legacy alias redirecting to `/pt-br/` via meta refresh and canonical link |

- **Sitemap:** Generated automatically by `@astrojs/sitemap` with `en` and `pt-BR` i18n entries, excluding `/pt/`.
- **Metadata (`BaseLayout.astro`):** Emits canonical URL, `hreflang` (`en`, `pt-BR`, `x-default`), Open Graph / Twitter tags, and a Schema.org `@graph` containing `WebSite` and `Person` entities.

## Design System (`Editorial Monograph · Blend`)

Full specification and color rationale live in [`docs/visual-identity.md`](./docs/visual-identity.md). Architectural highlights in [`src/styles/tokens.css`](./src/styles/tokens.css):

- **Theme tokens:** Controlled via `data-theme="light" | "dark"` on `<html>`, initialized synchronously in `<head>` before first paint to prevent FOUC.
- **Borderless editorial grid:** 12-column desktop layout (`lg:grid-cols-12`) pairing a quiet sticky sidebar with double-rule section dividers (`section.rule`).
- **Theme-aware SVG diagrams:** [`OkeDiagram.astro`](./src/components/OkeDiagram.astro) references CSS custom properties directly so the blueprint adapts automatically between Light and Dark themes.
- **Motion discipline:** Respects `@media (prefers-reduced-motion: reduce)`.

## CI/CD Pipeline

Defined in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) running on `ubuntu-latest` with **Node.js 24**:

- **Pull requests to `main`:** Runs `npm ci`, `npm run check`, and `npm run build` as validation gates.
- **Pushes to `main` / manual dispatch:** Runs the same build job, uploads `./dist` via `actions/upload-pages-artifact@v5`, and deploys via `actions/deploy-pages@v5` to the `github-pages` environment (`https://r11s.com.br/`).
- **Concurrency:** Uses the `pages` concurrency group with `cancel-in-progress: false` so active deployments complete cleanly.
- **Analytics token (optional):** Set the repository variable `PUBLIC_CF_BEACON_TOKEN` under **Settings → Secrets and variables → Actions → Variables** to enable cookieless Cloudflare Web Analytics in production builds. When unset, builds omit `analytics.js` and keep `script-src`/`connect-src` restricted strictly to `'self'`.

## Local Development

**Prerequisite:** Node.js 24 LTS.

```bash
npm ci
npm run dev       # Local dev server at http://localhost:4321
npm run check     # TypeScript + Astro diagnostics (astro check)
npm run build     # Builds static output into dist/
npm run preview   # Serves dist/ locally for final verification
```

### Updating Content

All bilingual copy, projects, career entries, education, certifications, technical programs, writing links, and tool stacks live in a single typed module: [`src/data/profile.ts`](./src/data/profile.ts). Update both `en` and `pt-BR` entries there and run `npm run check && npm run build` to verify.

## Archived v1

The previous Hugo-based site and legacy `/cv/*.pdf` artifacts remain preserved in backup branches:

- `backup/v1-source` (former `main`)
- `backup/v1-gh-page` (former `gh-page`)
