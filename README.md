# Manoj Gowda N — Portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Pages
- `/` — Home: intro, highlights, links to every page, selected work
- `/about` — Profile, skills, education, certifications and awards
- `/experience` — Professional experience
- `/projects` — Projects with links to the live sites
- `/contact` — Contact links and resume

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

Almost all content lives in one file: `lib/site-data.ts` (profile, stats, projects, experience, skills, education).

- **Portrait:** set `profile.photo` to an image in `public/` (a transparent PNG blends best).
- **Add a project:** copy a block in `projects`. `liveUrl` adds a "Visit website" button, `repoUrl` adds a "Code" button, `image` adds a screenshot.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

## Deploy

Deploy on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the final site address.
