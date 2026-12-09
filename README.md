# Fatimah K. Hassan — Portfolio

Personal portfolio built with Vite, React 19, React Router, and Tailwind CSS 4.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # type-check + production build to dist/
npm run preview   # serve the build locally
```

## Editing content

All copy (profile, projects, experience, skills, education, certifications) lives in
`src/lib/data.ts`. Project architecture diagrams are configured in
`src/components/ProjectDiagram.tsx`. Theme colors and fonts are CSS variables at the
top of `src/index.css`.

Set `VITE_SITE_URL` to the deployed URL so canonical and Open Graph links are correct.
`vercel.json` is included for one-step deployment on Vercel.
