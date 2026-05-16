# Agent Guide (Repository Context)

This repo is a personal portfolio + MDX blog built with Next.js (App Router), React, TypeScript, Tailwind CSS, and `motion` for animations.

## Quick Start

- Requirements: Node.js 18.17+ (recommended)
- Install: `npm install`
- Dev server: `npm run dev` (http://localhost:3000)
- Lint: `npm run lint`
- Production build check: `npm run build`

## Architecture Map

- Routing (App Router): `app/`
- Global layout / metadata / providers: `app/layout.tsx`
- Global styles: `app/globals.css`
- Reusable components: `components/`
- UI primitives: `components/ui/` (class utilities + variants)
- Site data (name/links/projects/skills): `lib/constants.ts`
- Blog content (MD/MDX): `content/blog/`
- Blog loader (filesystem + frontmatter): `lib/blog.ts`
- Blog pages: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`
- RSS route: `app/rss.xml/route.ts`

## Conventions (Important)

- TypeScript is `strict`; keep props and return types clean.
- App Router defaults to Server Components; add `"use client"` only when needed (hooks, event handlers, client-only libs).
- Blog post frontmatter expected by `lib/blog.ts`: `title`, `date`, optional `excerpt`, optional `tags`.
- Prefer the existing import alias: `@/*` (see `tsconfig.json`).
- Avoid editing build artifacts: `.next/`, `node_modules/`.

## Common Tasks

- Add a page:
  - Create `app/<route>/page.tsx`.
  - Add a navigation entry in `components/layout/Navbar.tsx` if needed.

- Add a blog post:
  - Add `content/blog/<slug>.mdx` with frontmatter.
  - Ensure `date` is parseable by `new Date(date)` (used by RSS).

- Add an API endpoint (Next Route Handler):
  - Create `app/api/<name>/route.ts` and export `GET`/`POST`.
  - Keep secrets in `.env.local` (do not commit).

## Guardrails

- Do not commit or modify secrets (keys, tokens, `.env*`).
- Prefer minimal, targeted changes; keep the visual style consistent.
- If you must introduce a new dependency, justify it and keep it small.
