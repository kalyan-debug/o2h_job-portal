# Registry — Job Opportunities Portal

A fully responsive, accessible front-end for a job listings platform, built with **vanilla HTML5, CSS3, and ES6 JavaScript** — no frameworks. Built for the O2H front-end developer assessment (Advanced Industry-Level Alternative).

**Live demo:** _add your Netlify/Vercel URL here after deploying_
**Repo:** _add your GitHub repo URL here_

---

## Features

- 🔍 **Live search** across job title and tags, debounced for performance
- 📍 **Filter by location** and **filter by company**, combinable with search
- 📄 **Pagination** (6 jobs per page)
- 📱 **Fully responsive** — single column on mobile (hamburger nav), two-column on tablet, three-column on desktop
- 🌗 **Dark mode** toggle, preference persisted via `localStorage`, respects system preference on first visit
- 💀 **Loading skeletons** with shimmer animation while data is "fetched"
- ⚠️ **Error state** with retry, plus an **empty state** when filters return nothing
- ♿ **Accessible by default** — semantic landmarks, ARIA labels/live regions, visible keyboard focus, skip-to-content link
- ⚡ **Performance-conscious** — minified CSS/JS production build, `DocumentFragment` batching to avoid layout thrashing, debounced input handling, font preconnect

## Tech stack

- HTML5 (semantic landmarks: `header`, `nav`, `main`, `section`, `footer`)
- CSS3 — custom properties for theming, Flexbox + CSS Grid, mobile-first media queries
- JavaScript (ES6+) — modules pattern via IIFE, no external dependencies
- Fonts: Sora (display), Inter (body), JetBrains Mono (metadata/data)

## Project structure

```
job-portal/
├── index.html            # Development entry point (unminified assets)
├── index.prod.html       # Production entry point (minified assets)
├── css/
│   ├── style.css         # Design tokens, components, base layout
│   ├── style.min.css     # Minified build
│   ├── responsive.css    # Mobile/tablet/desktop breakpoints
│   └── responsive.min.css
├── js/
│   ├── app.js             # All application logic (readable source)
│   └── app.min.js         # Minified build
├── scripts/
│   └── minify.py          # Build script used to generate the .min files
├── images/                # (reserved for any static image assets)
├── README.md
└── .gitignore
```

## Running locally

No build step is required to view the dev version.

```bash
# Clone the repo
git clone <your-repo-url>
cd job-portal

# Option A: just open it
open index.html        # macOS
start index.html       # Windows

# Option B: serve it (recommended, avoids any local-file quirks)
python3 -m http.server 8080
# then visit http://localhost:8080
```

To view the **production (minified)** build, serve the folder and open `index.prod.html` instead.

### Re-running the minifier

If you edit `css/style.css`, `css/responsive.css`, or `js/app.js`, regenerate the minified files:

```bash
python3 scripts/minify.py css css/style.css css/style.min.css
python3 scripts/minify.py css css/responsive.css css/responsive.min.css
python3 scripts/minify.py js js/app.js js/app.min.js
```

## Deploying

This is a static site — drag-and-drop the folder onto [Netlify](https://app.netlify.com/drop) or run `vercel` in this directory. Set `index.html` (or `index.prod.html`) as the entry point.

## Data note

Job listings are served from an in-memory mock dataset (`JOBS_DATA` in `js/app.js`) behind a simulated async `fetchJobs()` call, so loading and error states are real and demonstrable without depending on a third-party API's uptime. Swapping in a real API only requires replacing the body of `fetchJobs()` with an actual `fetch()` call — the rest of the app (loading/error/empty states, filtering, pagination) already expects a Promise that resolves to an array of job objects shaped like the ones in `JOBS_DATA`.

## Accessibility checklist

- [x] Semantic HTML landmarks throughout
- [x] Skip-to-content link
- [x] All interactive controls keyboard-reachable with visible focus rings
- [x] ARIA labels on icon-only buttons (theme toggle, hamburger, pagination arrows)
- [x] `aria-live="polite"` region announces result counts to screen readers
- [x] Color contrast checked in both light and dark themes
- [x] `prefers-reduced-motion` respected — animations disabled when set

## Git workflow

See commit history for the staged implementation: initial layout → responsive nav → job listing/filtering → search & pagination → dark mode & accessibility → performance optimization & cleanup.
