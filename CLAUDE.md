# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test suite configured.

## Architecture

**Next.js 16 App Router** portfolio with TypeScript, Tailwind CSS 4, Framer Motion, and `next-themes`.

### Routing

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/page.tsx` | Home — Hero, projects list, skills, experience, about section |
| `/about` | `app/about/page.tsx` | Detailed about page (education, values, community) |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | Project detail — dynamic from slug |

### Data layer

All project data lives in [app/data/projects.ts](app/data/projects.ts) as a typed static array. No external CMS or API. Adding or editing a project means editing that file only.

Key types: `Project`, `ProjectVisibility` (`"public" | "private"`), `ProjectLink`, `ProjectImage`.

Projects with `visibility: "private"` suppress repo/demo links and show a `privateNote` instead. Detail pages are gated behind `showDetailsPage: boolean`.

### Component model

- **Shared UI components**: `Navbar`, `Hero`, `ExperienceSection`, `SkillsSection`, `ThemeToggle` all live directly under `app/` (not a `components/` folder).
- Interactive components use `"use client"`. Server components are the default (layout, about, project detail).
- `app/providers.tsx` wraps the tree with `ThemeProvider` (next-themes, default `"light"`, class-based, no system detection).

### Styling

- Tailwind CSS 4 via `@tailwindcss/postcss` (no `tailwind.config.js` — config is inline/default).
- Custom animations (`fadeUp`, `shine`, `blink`) and gradient backgrounds are defined in [app/globals.css](app/globals.css).
- Section anchors need `scroll-margin-top: 90px` to clear the sticky navbar — already set globally.
- Glassmorphism pattern used on cards: `backdrop-blur` + semi-transparent background.

### Theme

Dark/light mode toggled via `ThemeToggle.tsx` using `useTheme()` from `next-themes`. Hydration guard (`mounted` state check) is required for components reading the current theme.

### Fonts & Metadata

Geist fonts loaded in [app/layout.tsx](app/layout.tsx). Site metadata (`title`, `description`) is set there too.

### Path alias

`@/*` resolves to the project root (set in `tsconfig.json`).
