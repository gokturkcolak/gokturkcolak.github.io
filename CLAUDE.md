# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site for Göktürk Çolak, served at https://gokturkcolak.github.io.

## Stack

- Next.js 15 (App Router) with React 19 and TypeScript
- Tailwind CSS v4 (configured in `src/app/globals.css` via `@theme`, no `tailwind.config`)
- shadcn/ui-style components (Radix primitives, `class-variance-authority`, `cn()` in `src/lib/utils.ts`)
- framer-motion for animation, lucide-react for icons, @nivo for charts
- next-themes for light/dark mode

## Commands

```bash
npm run dev     # local dev server at http://localhost:3000
npm run build   # static export to ./out
npm run lint
```

There are no tests. Run `npm run build` to check a change: it type-checks, lints, and runs the static export.

## Structure

- `src/app/` holds routes: `/`, `/about`, `/projects`, `/certifications`, `/finance`
- `src/components/sections/` holds the homepage sections (Hero, About, Experience, Projects, Skills, Competitions, Contact)
- `src/components/ui/` holds the shared primitives (button, card, badge, sheet, navigation-menu, theme toggle)
- `public/` holds static assets, including `cv.pdf` and the favicons
- `public/photos/` holds the photos for the banner under the hero (`PhotoBanner.tsx`). They're read at build time: the filename sets the order and the caption (`01-Tübingen-Neckar.jpg` becomes "Tübingen Neckar"). Use JPG or WebP about 1600px wide.

## Architecture

- Site content (projects, experience, skills, competitions, contact links) is hard-coded as arrays at the top of each section component, e.g. `const projects = [...]` in `ProjectsSection.tsx`. To change text, edit those arrays. There's no CMS or data folder.
- The sections are client components (`"use client"`) because they use framer-motion. `PhotoBanner.tsx` is the exception: it's a server component that reads `public/photos/` with `fs` at build time, so it must not get `"use client"`.
- `layout.tsx` wraps every page in `ThemeProvider` (next-themes, `attribute="class"`) and renders `Navbar`, with `MobileNav` for small screens. Dark mode works through the `.dark` class: `globals.css` overrides the tokens under `.dark` and declares `@custom-variant dark`.
- Imports use the `@/*` alias, which points to `src/*`. `components.json` is the shadcn config (new-york style), so add new primitives to `src/components/ui/`.
- The theme switch is `src/components/ui/theme-toggle.tsx`, used by `Navbar`. `README.md` only links to the live site, on purpose. Don't add repo docs there.

## Deployment

- The site is a static export (`output: 'export'`, `trailingSlash: true`, unoptimized images). Don't use features that need a server: no API routes, no server actions, no middleware, no runtime `next/image` optimization.
- `.github/workflows/deploy.yml` builds and deploys `./out` to GitHub Pages on every push to `main`, using Node 18. It also runs on pull requests to `main`, including the deploy step.
- `next.config.js` and `next.config.ts` both exist. Next.js loads the `.js` one, so keep the two in sync or remove one.

## Design

**All UI work must follow `DESIGN.md`.** It defines the color tokens, typography, spacing, components, and the do's and don'ts. Read it before touching styles.

- Implement its tokens as CSS variables in `src/app/globals.css` and expose them through Tailwind's `@theme`. Don't hard-code hex values in components.
- Fonts (both loaded in `src/app/layout.tsx`):
  - Geist (`font-sans`, the default) for headings, body, nav and buttons. Weights stop at 590: `@theme` maps Tailwind's `font-medium` to 510 and `font-semibold`/`font-bold` to 590. Headings are 510 with tight tracking, colored `text-strong`.
  - Geist Mono (`font-mono`) for metadata only: badges and `eyebrow` labels. The user rejected JetBrains Mono, Instrument Serif and Inter (DESIGN.md's font).
- Colors: pure black + neutral greys + one brand color (amber, warm brown greys and green-tinted greys were tried and dropped). DESIGN.md still governs type scale, weights, radii and spacing. Dark is the default theme (pure black canvas, near-black glass cards, neutral hairlines, paper headings via `--strong`); light is white with neutral greys. The brand color is the only color: accent button, glows, gradients, icon tiles. Components use `brand` classes (`bg-brand`, `text-brand`, `bg-brand-light`, `bg-brand-dark`), never a palette name. Switch palettes by repointing the `--color-brand*` tokens in `globals.css` `@theme`: emerald (approved) and blue (being tried) are both defined there.
- Radii come from tokens: `rounded-cards` (12px), `rounded-buttons` (6px, also icon tiles and small panels), `rounded-badges` (4px). The page container is capped at 1200px.
- `DESIGN.md` describes a dark theme only. The site keeps a light/dark toggle, so the light values in `:root` use a pale green-grey paper canvas from the same palette.
- Keep it a personal portfolio: DESIGN.md's product-screenshot and customer-logo patterns don't apply.
- Skills section: one card with the CV's groups as rows (label + tag chips), no proficiency labels like Advanced/Intermediate (user preference). Experience entries have no one-line description, only bullets (user preference).
- Hero: large blurred emerald blobs that drift slowly (JetBrains-style glow, user request; `animate-drift` in `globals.css`, off under reduced motion).
- Background: a soft emerald radial glow at the top center plus a faint emerald wash in the middle of the viewport (`--glow`, `--glow-soft`, set on `body` in `globals.css`), requested by the user as an exception to DESIGN.md's no-decorative-gradients rule.
- AI-startup look on every section (user request, both themes): each homepage section has `relative isolate overflow-hidden` and a `<SectionGlow side=...>` (`src/components/ui/section-glow.tsx`: a brand glow, dark mode only), and its `h2` uses `text-gradient`. Also `glass` cards and scrolled navbar, `icon-tile` for icons, a status pill and gradient name in the hero, and `shadow-glow` on the accent button. A dot pattern on `body` (`--dot`, in `globals.css`) covers every page evenly; dots, not squares (user preference). Utilities live in `globals.css`.
- Light mode has no glow at all (user preference): background light, hero blobs, section glows, button and card-hover glows are dark-only. Light mode keeps the dots, gradients and brand-colored icons.
