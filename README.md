# Manoj Gowda N — Developer Portfolio

A multi-page, glassmorphism portfolio customized from the supplied React Bits Pro starter. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion.

## Pages
- `/` — Home and selected work
- `/about` — Profile, skills, education, certifications and awards
- `/experience` — Professional experience
- `/projects` — Project case studies
- `/contact` — Contact links and resume

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Personalization before publishing

- Replace the GitHub profile placeholder (`https://github.com/`) with the correct profile URL.
- Set `NEXT_PUBLIC_SITE_URL` to the final deployed domain for sitemap, robots and canonical metadata.
- The supplied resume is served from `/manoj-gowda-resume.pdf`.
- Review the resume PDF before public deployment if you do not want your phone number or email address displayed in the downloadable document.

All role, project, education and award details currently come from the resume supplied for this portfolio. The 98% Lighthouse improvement and 35% performance improvement are represented as resume-reported outcomes.
