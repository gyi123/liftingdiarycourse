# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run lint     # Run ESLint
```

There is no test suite configured yet.

## Stack

- **Next.js 16** with the App Router (`src/app/`)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (PostCSS-based, no `tailwind.config.js`)
- **Geist** font family via `next/font/google`

## Documentation First

**IMPORTANT:** Before generating any code, always consult the relevant documentation file in the `/docs` directory. Currently available:

- `docs/ui.md` — UI guidelines and conventions
- `docs/data-fetching.md` — Data fetching rules (server components only, Drizzle ORM, user-scoped queries)
- `docs/auth.md` — Authentication standards (Clerk, route protection, current user resolution)
- `docs/data-mutations.md` — Data mutation standards (server actions, colocated `actions.ts`, Zod validation, no FormData)
- `docs/server-components.md` — Server component standards (async components, awaiting `params`/`searchParams` in Next.js 15)
- `docs/routing.md` — Routing conventions (all features under `/dashboard`, middleware-based route protection)

Read the applicable doc(s) before writing or modifying any code to ensure consistency with established patterns and decisions.

## Architecture

This is a fresh Next.js App Router project. All routes live under `src/app/`. The root layout (`src/app/layout.tsx`) sets up the Geist font variables and a full-height flex column body. Global styles are in `src/app/globals.css`.

The app is intended to become a **lifting diary** — a workout/exercise logging application. Current code is the default `create-next-app` scaffold; feature development starts from `src/app/page.tsx`.
