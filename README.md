# Personal Portfolio — Jandir Gregorio

A minimalist, clean, modern personal portfolio built with **React + Vite** and plain CSS.

- **Sections:** Hero, Projects, About, Contact (single-page, with a sticky nav).
- **Design:** bento-grid card layout, monochrome + blue accent, Archivo / Space Grotesk type.
- **Theme:** dark/light toggle (persisted to `localStorage`, defaults to your OS preference).
- **Brand:** a minimal jolly roger logo that flips color with the theme.
- **Backdrop:** an interactive flower field that blooms toward your cursor (a nod to Clair Obscur: Expedition 33).
- **Accessible & responsive:** semantic HTML, keyboard-friendly, `prefers-reduced-motion` aware, works 375px → desktop.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Make it yours

All content lives in two files — no need to touch components:

- **`src/data/profile.js`** — name, role, bio, skills, stats, socials, email, "now playing", résumé link.
- **`src/data/projects.js`** — your projects (the first `featured: true` gets the large tile).

Search the repo for `TODO` to find every placeholder (links, email, photo, etc.).

### Contact form (Formspree)

The contact form posts to [Formspree](https://formspree.io). Until you configure it, the form is
disabled and the direct email link is used instead.

1. Create a free form at Formspree and copy your form ID (the part after `/f/`).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=your_id`.
3. Restart the dev server.

### Profile photo

`src/components/About.jsx` renders an initials avatar by default. Drop a photo in `public/` and
swap the avatar `div` for an `<img src="/your-photo.jpg" alt="Jandir Gregorio" />` (see the `TODO`).

## Tech

React 18 · Vite 5 · CSS Modules + CSS custom properties · no UI framework.
