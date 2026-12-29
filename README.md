# Ankur Choudhury — Developer Portfolio

A fast, modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **lucide-react**. Configured for static export (`output: "export"`) with no required backend server.

## Features

- **Single source of truth:** Edit all bio, experience, project, skill, education, and social data in `src/data/portfolio.ts`.
- **Dark / Light theme:** Defaults to dark mode with an emerald accent on a zinc palette, persists user preference in `localStorage`, and avoids hydration mismatch / flash of incorrect theme.
- **Filterable Selected Work:** Interactive category pills (`All`, `Frontend`, `Full Stack`, `Dashboards`, `PWA / Mobile`).
- **Accessible & responsive:** Mobile-first layout, sticky navbar with mobile menu, skip-to-content link, keyboard focus rings, smooth scrolling, and copy-to-clipboard email button.
- **Minimal dependencies:** Uses `next/font/google` (`Inter` and `JetBrains Mono`), `lucide-react`, and native CSS transitions.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server on port 3000 |
| `npm run lint` | Run ESLint checks |
| `npm run build` | Generate the production static export in `out/` |

## Updating Content

All personal information, links, metrics, projects, work history, skills, and education live in:

```
src/data/portfolio.ts
```

Update that file and re-run `npm run build` to reflect changes.

## Deployment

This project sets `output: "export"` and `images: { unoptimized: true }` in `next.config.ts`, so `npm run build` outputs pure static HTML/CSS/JS to `out/`.

### Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Next.js and deploys with `npm run build`.

### Firebase App Hosting / Firebase Hosting
- **Firebase Hosting (Static):** Run `npm run build`, initialize Hosting with `firebase init hosting`, set the public directory to `out`, and deploy with `firebase deploy --only hosting`.
- **Firebase App Hosting:** Connect the GitHub repository in the Firebase Console; App Hosting detects Next.js and deploys automatically.

### Any Static Host (Netlify, Cloudflare Pages, GitHub Pages, S3)
- Build command: `npm run build`
- Publish directory: `out`
