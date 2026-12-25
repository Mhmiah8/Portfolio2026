# Mohammed Miah – Portfolio

**Live site:** [mohammedmiah.netlify.app](https://mohammedmiah.netlify.app/)

My personal portfolio, built as an interactive channel-grid menu inspired by games-console home screens. Each channel opens a project with a demo video, screenshots, the tech used and links to the code or live app.

## What's on it
- **Projects:** StudentStack, CalQuiz, Unlimited Chrome Shortcuts, BeaconAI, SiteWatch, Atlas, Markdown Engine, RescueRail, DeliveryStats, Trustless Payroll, Life Under the Sea and a podcast
- **Tech stack** channels grouping the languages and tools used across those projects
- **CV** (PDF) and links to all my socials

## Tech stack
- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Motion (animations) and Lucide (icons)
- Hosted on Netlify

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run lint      # type-check with tsc
```

## Project structure
| Path | Purpose |
|---|---|
| `src/App.tsx` | Channel grid, project data and detail views |
| `src/index.css` | Tailwind and global styles |
| `public/videos/` | Project demo videos |
| `public/screenshots/` | Project screenshots, tech icons and the CV PDF |
| `public/audio/` | Menu background music |
