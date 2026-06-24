# Disha Bisht — Portfolio

A premium, animated personal portfolio built with React, Tailwind CSS, and Framer Motion.

## Features
- Animated loading screen
- Custom cursor (desktop only — auto-disabled on mobile/touch)
- Scroll progress indicator
- Glassmorphism cards, gradient text, glow effects
- Animated gradient blob background
- Smooth-scroll navigation
- Fully responsive

## Before you deploy

1. **Add your resume.** Drop a file named `resume.pdf` into the `public/` folder.
   The "Download Resume" button on the Hero section links to `/resume.pdf`.
   Without this file, that button will 404.

The Contact section is info-only (email, phone, location cards) — no form,
so there's nothing else to wire up.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo
2. Go to vercel.com → Add New Project → import the repo
3. Framework preset: **Vite** (should auto-detect)
4. Build command: `npm run build` (default)
5. Output directory: `dist` (default)
6. Deploy

---

Built by **Disha Bisht** — bishtdisha9779@gmail.com
