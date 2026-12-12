# Sankara Narayanan — Portfolio

Personal portfolio and research journal of **Sankara Narayanan**, a student
researcher working across AI, computational physics, robotics, and practical
engineering.

Live sections: Home (interactive Three.js flow-field), Selected Work (8 case
studies), Research & Experience, About, Contact, and a printable CV (`/cv`)
with a downloadable resume PDF (`/cv/sankara-narayanan-resume.pdf`).

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript
- Tailwind CSS v4
- Three.js (custom GLSL flow-field on the home page), GSAP + ScrollTrigger,
  Lenis smooth scrolling, Lucide icons

## Run locally

Requires Node.js >= 20.9 (see `.nvmrc` / `engines` in `package.json`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Verify before deploying

```bash
npm run lint
npm run typecheck
npm run build
npm audit
npm run analyze    # bundle composition (next analyze, Turbopack)
```

Production behaviour is baked into `next.config.ts`: security headers
(CSP frame/object restrictions, HSTS, nosniff, Permissions-Policy) on every
route, week-long caching for `/images/*` and `/cv/*`, AVIF/WebP image
variants with a 30-day optimizer cache, and compression on. The Three.js
home scene is lazy-loaded client-only so it never blocks the hero paint.

## Environment

| Variable               | Purpose                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for `sitemap.xml`, `robots.txt`, and Open Graph metadata. Optional on Vercel (the platform's `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` are used automatically). See `.env.example`. |

## Deploy (Vercel)

1. Push to GitHub and import the repository at
   [vercel.com/new](https://vercel.com/new) — framework defaults
   (Next.js, build `npm run build`) are correct, no extra config needed.
2. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` to that domain in
   the project's Environment Variables and redeploy.
3. The root route, `/work`, all eight `/work/[slug]` case studies, `/research`,
   `/about`, `/contact`, and `/cv` are statically generated.

Any other Node.js host works the same way: `npm ci && npm run build &&
npm start` (honours `PORT`). No server-side secrets or databases are used,
so there is nothing else to provision.

## Editing content

All copy and links live in two files — no component edits needed:

- `src/config/site.ts` — nav, hero, metrics, experience, about, contact links
- `src/config/projects.ts` — the six projects, specs, case-study text, links

Links marked `isPlaceholder: true` (or containing `YOUR_` / `example.com`)
are never rendered, so work-in-progress links can't ship as dead links.

### Project media / asset slots

Each project defines asset slots with an `expectedPath` under `public/images/`.
To publish a real screenshot/photo: drop the file at that path and set
`isAvailable: true` on the slot in `src/config/projects.ts`. Until then a
labelled placeholder frame is shown by design.

## License

All rights reserved © Sankara Narayanan.
