@AGENTS.md

# dilengovin.com

Personal professional site for Dilen Govin, to be served at https://dilengovin.com.
It replaces an old single-page Flask app that was hosted on Heroku (no longer live).

## Stack

- Next.js 16 (App Router, Turbopack, `cacheComponents` + `partialPrefetching` on),
  React 19, TypeScript, Tailwind CSS v4, MDX via `@next/mdx`.
- Hosting target: Vercel (not yet connected). Every page is prerendered at build time.
- This Next.js version is newer than most training data: check the bundled docs in
  `node_modules/next/dist/docs/` before using an API you're unsure of (see AGENTS.md).

## Layout

- `src/content/site.ts`: all personal content (profile, links, experience, skills,
  projects, education). Content updates go here, not in components.
- `src/content/posts/<slug>.mdx`: blog posts. Each starts with
  `export const metadata = { title, date: "YYYY-MM-DD", summary }`.
  The file name is the URL slug.
- `src/lib/posts.ts`: reads posts (`"use cache"` + `cacheLife("max")`).
- `src/lib/github.ts`: recent commits and repo freshness from the public GitHub
  API (`"use cache"` + `cacheLife("hours")`; returns null on failure so the UI
  hides). Optional `GITHUB_TOKEN` env var raises the rate limit.
- `src/app/`: `page.tsx` (home: hero, About + skills, Experience, Education, Projects,
  Recently shipped, Writing, Contact), `blog/`, `blog/[slug]/`, `not-found.tsx`,
  `sitemap.ts`, `robots.ts`, `icon.svg`, `opengraph-image.tsx`, `layout.tsx`,
  `globals.css` (theme tokens, scroll reveal, view transitions, `.prose`).
- `src/components/`: header, footer, section + tags, inline SVG icons,
  `spotlight.tsx` (cursor glow, client), `post-title.tsx` (view-transition
  morph), `github-activity.tsx`.
- `public/resume.pdf`, `public/profile.jpg`.

## Conventions

- Theme colors are CSS variables in `globals.css`, exposed to Tailwind as
  `bg`, `surface`, `fg`, `muted`, `subtle`, `border`, `accent`, `accent-soft`,
  `on-accent`. Light/dark follows the OS `prefers-color-scheme`; no toggle.
- Motion is CSS-first (no animation library): `.reveal` scroll animations,
  React `<ViewTransition>`, and `.dim-siblings` hover lists. All respect
  `prefers-reduced-motion`.
- The Honeywell/ServiceNow role is shown compact (`compact` in `site.ts`): the
  site focuses on software engineering.
- Keep content factual and sourced from Dilen's resume. Don't put his phone
  number on the site.
- Before committing, run `npm run lint` and `npm run build`; both must pass.

## Commands

- `npm run dev`: local dev server at http://localhost:3000
- `npm run build`: production build (what Vercel runs)
- `npm run lint`: ESLint

## Status (as of Dec 2026)

Live at https://www.dilengovin.com (apex redirects to www). `main` deploys to
production on Vercel; other branches get preview URLs.

Done:
- Rebuilt the site in Next.js with all sections and an MDX blog (one starter post,
  `rebuilding-this-site.mdx`, drafted in Dilen's voice: he should review it).
- Content updated from his Nov 2026 resume: AVANA Companies (Apr 2024 – present),
  Honeywell ServiceNow Engineer, U of A Eller College, D&D Campaign Manager and
  HWC projects, skills groups, education honors. Internships were dropped to
  match the resume.
- Runs locally on Windows (Node.js v26 LTS in `C:\Program Files\nodejs`);
  `npm run lint` and `npm run build` pass.
- Merged into `main` (PR #1). GitHub Pages turned off for the repo.
- Deployed on Vercel. Domain is registered at Porkbun; its DNS has an `A` record
  on the apex and a `www` CNAME pointing to Vercel (parking records removed,
  Porkbun email-forwarding MX/SPF records kept).

- UI overhaul on branch `redesign-v2` (Dec 2026): single-column layout with a
  larger hero, card lists, project cards, cursor spotlight, scroll reveals,
  post-title view transitions, live GitHub activity, and a generated OG image.
  Design mockup: https://claude.ai/artifact/5cpBfJgyRRNcHySEx4V5Df

Next steps:
1. Review the `redesign-v2` Vercel preview, then open a PR to `main`.
2. Add `GITHUB_TOKEN` (read-only, public repos) in Vercel env vars.
3. Review the About copy and the starter blog post.

Ideas not yet done: a light/dark toggle, analytics (e.g. Vercel Analytics),
⌘K command palette, project case-study pages, more blog posts.
