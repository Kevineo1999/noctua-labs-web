# Noctua Labs — Web

Landing page for **Noctua Labs**, a software engineering and QA consultancy focused on zero-defect production releases, test automation, and technical precision.

## Technical Highlights

- **Zero Heavy Animation/3D Dependencies:** Built with Astro, Tailwind CSS, strict TypeScript, and native HTML5 Canvas 2D + CSS transitions.
- **Native Canvas 2D Starfield:** Multi-layered space backdrop with 4,000 stars, galaxy clusters, and scroll-reactive motion isolated in pure TypeScript modules (`src/lib/starfield.ts`).
- **Interactive Owl Constellation & QA Bug Scan:** Scroll-evolving owl constellation derived from the brand silhouette with an interactive "QA scan" mode that highlights and resolves simulated defects on click (`src/lib/owl-constellation.ts`).
- **Interactive QA Sections:**
  - Services grid with an interactive live QA mini-console.
  - 4-phase QA methodology timeline.
  - Real-world case study (**Anele Repostería**) with screenshot gallery modal and keyboard navigation.
  - Manifesto modal and direct lead conversion flows (WhatsApp & interactive contact form).
- **Accessibility & Performance:** Full keyboard navigation, focus-visible styling, `prefers-reduced-motion` support across animations/canvas, and minimal shipped client JavaScript.
- **Automated Quality Gate:** Type-checked via `astro check` and verified with a 30-test Playwright E2E suite covering layout, interactive canvas states, responsiveness, and accessibility.

## Stack

- **Framework:** [Astro](https://astro.build/)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS
- **Graphics:** Native Canvas 2D
- **E2E Testing:** Playwright

## Commands

```bash
# Start local development server
npm run dev

# Run Astro & TypeScript diagnostics
npx astro check

# Build production static bundle (outputs to dist/)
npm run build

# Run full Playwright E2E suite
npx playwright test
```

## Project Structure

```text
├── public/                 # Static assets (favicon.svg, logo, case study screenshots)
├── src/
│   ├── lib/                # Pure TypeScript domain data, particle math & constellation logic
│   └── pages/              # Astro entry page and section markup
├── tests/                  # Playwright E2E specs (smoke, canvas, sections, a11y/responsive)
├── AGENTS.md               # Engineering rules and QA standards
├── BRAND_TOKENS.md         # Color, surface, and typography specification
└── playwright.config.ts    # Playwright test runner configuration
```

## Deployment (Vercel / Cloudflare Pages)

The project builds to a static output directory (`dist/`) with no server runtime required:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 20+
