# Ankit — Developer Portfolio

A responsive, single-page developer portfolio built with **Next.js 15 (App Router)**, **TypeScript (strict)**, **Tailwind CSS v4**, **shadcn/ui**, and **Framer Motion**.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + `shadcn/ui`
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** `lucide-react` & `react-icons`
- **Font:** `Plus Jakarta Sans` via `next/font/google`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Type-check, lint, and build for production**

   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   npm start
   ```

## Customizing Content (`data/portfolio.ts`)

All portfolio text, links, skills, projects, education, and certifications live in [`data/portfolio.ts`](data/portfolio.ts):

- **`profile`**: Name, role, tagline, email, phone, location, CGPA, and hero floating cards.
- **`navLinks` / `socials`**: Navigation items and GitHub / LinkedIn / Email URLs.
- **`about`**: About paragraph and the 6 info cards.
- **`skills`**: 15 technical skill chips with `SkillIconKey` mappings and optional `level` labels (`"Basic"`, `"Learning"`).
- **`projects`**: Project cards (`title`, `badge`, `description`, `bullets`, `image`, `liveUrl`, `codeUrl`). Leaving `liveUrl` or `codeUrl` empty disables that button visually.
- **`education` / `certifications`**: Academic cards and data-driven certificate list.
- **`cta` / `footer`**: Call-to-action copy and footer copyright holder.

### Replacing Placeholder Assets

Replace the placeholder files in `public/` with your own:

- `public/ankit.png` — Profile portrait
- `public/resume.pdf` — Downloadable CV
- `public/projects/skillpath.png` — Project 1 screenshot
- `public/projects/result-system.png` — Project 2 screenshot

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. *(Optional)* Add an environment variable `NEXT_PUBLIC_SITE_URL` set to your production domain (e.g. `https://your-portfolio.vercel.app`) so Open Graph and Twitter metadata resolve to your live URL.
5. Click **Deploy**.
