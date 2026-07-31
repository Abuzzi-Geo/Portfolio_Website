# Abraham George — Linux & Cloud Engineer Portfolio

A production-ready, minimal, fully data-driven portfolio built with Next.js
(App Router), TypeScript, Tailwind CSS v4, shadcn/ui primitives, and Framer
Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding your content

The site ships with **zero placeholder content** by design. Every section
reads from a typed data file — edit these, never the components:

| File | Powers |
|---|---|
| `data/profile.ts` | Hero heading, About section, SEO title/description, JSON-LD |
| `data/projects.ts` | Homepage "Featured work", `/projects`, `/projects/[slug]` case studies |
| `data/skills.ts` | Skills section (grouped by category) |
| `data/experience.ts` | Work history timeline |
| `data/certifications.ts` | Certifications grid |
| `data/socials.ts` | Navbar/Footer social links |

Each file has a matching type in `types/` — TypeScript will catch any shape
mistakes at build time. Adding a project, for example, only ever means
appending an object to the `projects` array in `data/projects.ts`; no
component needs to change.

## Structure

- `app/` — routes. Only `/`, `/projects`, and `/projects/[slug]` exist, per
  the "single homepage + projects case studies" design decision. Everything
  else (About, Skills, Experience, Certifications) is a homepage section.
- `components/sections/` — homepage sections, each pulling from `data/`.
- `components/cards/` — pure presentational cards (`ProjectCard`,
  `SkillCard`, `CertificationCard`).
- `components/shared/` — design-system atoms (`Container`, `SectionHeading`,
  `AnimatedReveal`, `Divider`, `TechIcon`).
- `components/ui/` — hand-adapted shadcn/ui primitives (`Button`, `Badge`).
- `components/theme/` — dark-default theme provider + toggle (`next-themes`).
- `lib/seo.ts` — shared metadata + JSON-LD builders used by every route.
- `app/sitemap.ts` / `app/robots.ts` — generated automatically from
  `data/projects.ts`; new projects appear in the sitemap with no manual step.

## Design system

Tokens live in `app/globals.css` as CSS variables (dark is the default
theme; `.light` is an equally designed alternative, toggled via the navbar).
Fonts are self-hosted from npm (`@fontsource/inter`,
`@fontsource/jetbrains-mono`) rather than fetched from Google Fonts at build
time, so builds are reproducible on any network.

## Before deploying

1. Fill in `data/*.ts` with real content.
2. Set `NEXT_PUBLIC_SITE_URL` (used by `lib/constants.ts` for canonical URLs,
   Open Graph tags, and the sitemap) to your deployed domain.
3. If any project screenshots/diagrams are hosted externally rather than in
   `public/`, add their domain to `images.remotePatterns` in
   `next.config.ts`.
4. Run `npm run build` and `npm run lint` — both are currently clean.
