# Farhan Ali — Portfolio

A React + Vite portfolio site.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to Vercel

**Option A — via GitHub (recommended)**
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects Vite. Framework preset: "Vite". Build command: `npm run build`. Output directory: `dist`.
4. Click Deploy.

**Option B — via Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the prompts (accept the auto-detected Vite settings).

## Editing content

All page copy — projects, skills, certifications, contact links — lives in
`src/App.jsx` in a few small arrays/objects near the top of each section
(e.g. `PROJECTS`, `SKILLS`, `CERTS`, `LINKS`). Edit those directly; no need
to touch the JSX structure.

To swap your CV, replace `public/Farhan_Ali_CV.pdf` with your latest file
(keep the same filename, or update the `cv` path in `LINKS` in `App.jsx`).
