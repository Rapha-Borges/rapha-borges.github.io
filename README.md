# r11s.com.br (v2)

Personal website of **Raphael Borges** — DevOps, Observability & Cloud Infrastructure Engineer.

Built with **Astro 5**, **Tailwind CSS v4**, and **TypeScript**, featuring the **Editorial Monograph · Blend** visual identity (documented in [`docs/visual-identity.md`](./docs/visual-identity.md)).

## Routes

- `/` — English (default)
- `/pt-br/` — Português (Brasil)
- `/pt/` — Redirects to `/pt-br/`

## Local Development

```bash
npm ci
npm run dev       # http://localhost:4321
npm run check     # astro check (TypeScript + Astro diagnostics)
npm run build     # generates static output in dist/
npm run preview   # previews dist/ locally
```

## Architecture

```text
.
├── .github/workflows/deploy.yml  # Typecheck, build & deploy via actions/deploy-pages@v4
├── docs/visual-identity.md       # Approved Blend design system & tokens
├── public/                       # CNAME, .nojekyll, robots.txt, favicon.svg
└── src/
    ├── components/               # LandingPage.astro, OkeDiagram.astro
    ├── data/profile.ts           # Typed EN & PT-BR content
    ├── layouts/BaseLayout.astro  # SEO, canonical, hreflang, JSON-LD, FOUC-free theme init
    ├── pages/                    # index.astro (en), pt-br/index.astro, pt/index.astro
    └── styles/tokens.css         # Blend light/dark tokens & editorial utilities
```

## Switching GitHub Pages Source (One-Time Setup)

After merging this v2 into `main`:

1. Open **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions**.
3. Trigger or wait for the `Build & Deploy GitHub Pages` workflow on `main`.

## Archived v1

The previous Hugo-based site and legacy `/cv/*.pdf` files remain preserved in:

- `backup/v1-source` (previous `main` branch)
- `backup/v1-gh-page` (previous `gh-page` branch)
