# Notes (For Beginners / MERN Learners)

This project is a portfolio website with a blog. It uses Next.js (React framework) with the App Router, TypeScript, Tailwind CSS, and MDX for articles.

## 1) How To Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 2) Folder Tour

- `app/` = pages and routes (file-based routing)
  - `app/layout.tsx` = shared layout (Navbar/Footer), metadata, theme provider
  - `app/page.tsx` = home page
  - `app/blog/[slug]/page.tsx` = dynamic route (one page per blog post)
  - `app/rss.xml/route.ts` = generates RSS feed
- `components/` = UI building blocks (Navbar, cards, sections, form)
- `content/blog/` = your blog posts (`.md`/`.mdx`)
- `lib/` = utilities and data
  - `lib/blog.ts` reads blog files and parses frontmatter
  - `lib/constants.ts` stores name/links/projects/skills

## 3) Key Next.js Ideas Used Here

- File-based routing: create a folder + `page.tsx` to make a route.
- Layouts: `app/layout.tsx` wraps every page.
- Server vs Client Components:
  - Most files in `app/` can run on the server by default.
  - Components that use React hooks/events need `"use client"` (see `components/ContactForm.tsx`).

## 4) Blog System (MDX)

- Posts live in `content/blog/*.mdx`.
- Each post should start with frontmatter like:

```mdx
---
title: My Post Title
date: 2026-03-11
excerpt: A short summary shown in cards.
tags: [Next.js, React]
---

Your content here...
```

- The loader `lib/blog.ts` reads files from disk, extracts frontmatter, and sorts posts by date.

## 5) MERN Mapping (How This Relates)

- React: same as the "R" in MERN.
- Node: Next.js runs on Node in dev/SSR.
- Express: in this project, you can use Next Route Handlers instead of Express routes:
  - Express `app.get('/api/x', ...)` ~= Next `app/api/x/route.ts` exporting `GET()`.
- MongoDB: this repo currently uses file-based content (MDX), not a database.
  - If you want to practice MongoDB, a good beginner feature is a "Guestbook" or "Contact submissions" API route backed by Mongo.

## 6) Easy Practice Tasks

1. Add a new page: `app/learning/page.tsx`.
2. Add a new post: `content/blog/my-first-post.mdx`.
3. Replace the simulated contact submit in `components/ContactForm.tsx` with a real API route (`app/api/contact/route.ts`).
4. Add a simple data store (MongoDB) and save contact messages.

## 7) Helpful Commands

- `npm run dev` start dev server
- `npm run lint` check code quality
- `npm run build` verify production build
