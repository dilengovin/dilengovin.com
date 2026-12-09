# dilengovin.com

Personal site for Dilen Govin: about, experience, projects, and writing.

Built with [Next.js](https://nextjs.org) (App Router, TypeScript), Tailwind CSS
and MDX, and deployed on [Vercel](https://vercel.com). Every page is prerendered
at build time.

## Editing content

- **Profile, links, experience, skills, projects, education:** `src/content/site.ts`
- **Blog posts:** add `src/content/posts/<slug>.mdx`, starting with:

  ```mdx
  export const metadata = {
    title: "Post title",
    date: "2026-12-08",
    summary: "One-sentence summary shown in lists and link previews.",
  };
  ```

  The file name becomes the URL: `/blog/<slug>`.
- **Resume / photo:** replace `public/resume.pdf` and `public/profile.jpg`.

## Running locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes a production build and
`npm run lint` runs ESLint.

## Deployment

The repository is connected to Vercel: pushes to `main` deploy to production,
and every other branch gets its own preview URL. The `dilengovin.com` domain is
pointed at Vercel through DNS records set in the domain registrar.
