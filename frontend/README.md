# Voggu Akshaya — AI & ML Engineer Portfolio

Personal portfolio built with React, Vite, Framer Motion, Lucide React, and React Icons.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Customization

- Personal info, bio, CGPA, and navigation: `src/data/profile.js`
- Portrait image: replace `public/images/profile.jpg`
- Education timeline: `src/data/education.js`
- Technical skills: `src/data/skills.js`
- Leadership & internships: `src/data/experience.js`
- Projects & walkthrough modals: `src/data/projects.js`
- Honors & achievements: `src/data/achievements.js`
- Certifications & verification URLs: `src/data/certifications.js`

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel and set **Root Directory** to `frontend` (or deploy directly from `frontend/`).
3. Vercel automatically uses `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`).
