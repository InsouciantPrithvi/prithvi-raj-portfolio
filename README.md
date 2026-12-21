# React UI Engineer Portfolio (Next.js 16 · TypeScript · CSS Modules)

A recruiter-focused, editorial portfolio built for a **2026 UI / Frontend job switch**, engineered for maximum performance, accessibility (WCAG 2.2 AA), SEO, and one-click **Vercel** deployment.

## Highlights

- **Single Source of Truth (`src/data/portfolio.ts`)** — Update your name, links, experience, case studies, skills, and education in one typed file. It updates the home page, case studies, 30-second recruiter brief, Open Graph preview card, sitemap, and `/resume` PDF automatically.
- **Interactive UI Craft Lab (`/#craft-lab`)** — Live working proof of React engineering depth:
  - **Design Token Studio** (live accent, radius, density controls + copyable CSS tokens + inline `aria-invalid` validation + accessible toggle switch)
  - **Sortable & Searchable Data Table** (`aria-sort`, filtering, skeleton loading state, zero-match recovery)
  - **WCAG Contrast & Landmark Audit** (real luminance contrast ratio calculator synced to light/dark themes + semantic outline toggle)
- **30-Second Recruiter Brief** & **Accessible `⌘K` Command Palette**
- **Deep Case Study Pages (`/projects/[slug]`)** with architecture notes, trade-offs, metrics, and code highlights
- **Print / Save as PDF Resume (`/resume`)** with clean ATS-friendly `@media print` styling
- **Full Vercel & SEO Spec** — `vercel.json` security/caching headers, AVIF/WebP image optimization, dynamic `opengraph-image.tsx`, dynamic monogram `icon.tsx`, `sitemap.xml`, `robots.txt`, and JSON-LD `Person` structured data.

## Customize in 5 Minutes

1. Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) with your real:
   - `siteUrl` (your final Vercel domain, e.g. `https://yourname.vercel.app`)
   - `profile` (name, initials, role, location, notice period, email, LinkedIn, GitHub)
   - `experience`, `projects`, `skills`, and `education`
2. *(Optional)* Replace the generated preview images in `public/images/` with screenshots of your own shipped projects (keep the same filenames or update paths in `src/data/portfolio.ts`).
3. Verify locally:
   ```bash
   npm run dev
   ```

## Deploy to Vercel

### Option A — GitHub → Vercel (Recommended)
1. Push this `portfolio` folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects **Next.js**. Add an optional environment variable:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-project.vercel.app` (or your custom domain)
4. Click **Deploy**.

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Production build & type verification
- `npm run lint` — ESLint check
