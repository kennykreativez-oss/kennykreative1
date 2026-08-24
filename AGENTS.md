# AGENTS.md

Project overview for AI agents and developers working on this codebase.

## What this is

A single-page marketing site for Kenny Kreative, a creative and digital solutions studio.
Dark, purple-and-orange, glassmorphism-and-glow aesthetic with scroll-driven reveals, a
custom cursor, an animated hero "liquid sculpture," 3D-tilting cards and a magnetic CTA
button. Everything lives on the `/` route — there is no multi-page flow or backend data.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (`src/styles.css`) |
| Icons | lucide-react |
| Fonts | Bricolage Grotesque (display), Manrope (body) via Google Fonts, loaded in `src/routes/__root.tsx` |
| Deployment | Netlify |

## Directory structure

```
├── public/                      # favicon, static assets
├── src
│   ├── components
│   │   ├── Preloader.tsx        # "KENNY / KREATIVE" intro animation, self-dismisses
│   │   ├── CustomCursor.tsx     # glowing dot cursor; expands + shows label over [data-cursor] elements
│   │   ├── LiquidSculpture.tsx  # the hero's floating gradient "3D" object, tilts toward the mouse
│   │   ├── TiltCard.tsx         # glassmorphism card with a mouse-driven 3D tilt + sheen sweep
│   │   ├── MagneticButton.tsx   # button that eases toward the cursor within its bounds
│   │   └── Reveal.tsx           # wraps children, adds a fade/slide-up class once scrolled into view
│   ├── lib
│   │   └── useScrollFx.ts       # useReveal (IntersectionObserver) + useCountUp (animated counters)
│   ├── routes
│   │   ├── __root.tsx           # HTML shell, meta tags, Google Fonts links
│   │   └── index.tsx            # the entire page: Nav, Hero, Marquee, Services, Portfolio,
│   │                             #   About, Stats, Process, FinalCta, Footer
│   ├── router.tsx
│   └── styles.css               # Tailwind import + all CSS variables/keyframes/utility classes
├── netlify.toml
└── vite.config.ts
```

## Conventions

- **No animation library dependency.** Motion (float, rotate, morph, marquee, glow pulse,
  reveal-on-scroll) is done with plain CSS `@keyframes`/transitions plus small React hooks
  driven by `IntersectionObserver` and `requestAnimationFrame`. There was no need to pull in
  Framer Motion / GSAP / Three.js for this scope — keep it that way unless a section needs
  genuine WebGL.
- **Interactive primitives are components, not one-offs.** `TiltCard`, `MagneticButton` and
  `Reveal` are reused across every section; extend those rather than writing new hover/scroll
  logic inline in `index.tsx`.
- **Custom cursor targeting.** Any element that should expand/label the custom cursor gets
  `data-cursor="LABEL"`. `CustomCursor` listens for this via event delegation on `mouseover`/
  `mouseout`, so no per-element listeners are needed.
- **Styling** uses Tailwind utility classes for layout/spacing/typography, and the `kk-*`
  classes in `styles.css` for anything that needs custom gradients, blur, or keyframe
  animation that Tailwind can't express cleanly.
- **Reduced motion**: `styles.css` has a `prefers-reduced-motion` block that collapses all
  animations/transitions — keep new animations as CSS `animation`/`transition` properties so
  they're automatically covered by it, rather than JS-driven loops that would need their own
  guard.
- Routes use file-based routing (TanStack Router). `index.tsx` is the `/` route; add new
  routes as new files under `src/routes/`.
- TypeScript strict mode is on with `noUnusedLocals`/`noUnusedParameters` — import event types
  (e.g. `MouseEvent`) from `'react'` explicitly rather than referencing the `React` namespace.

## Non-obvious decisions

- The hero's "3D visual" is a layered CSS `conic-gradient` blob with `border-radius` morphing
  keyframes and a mouse-tracked `rotateX/rotateY` tilt, rather than a WebGL/Three.js scene —
  it reads as glossy and dimensional without the bundle size, GPU cost, or SSR complications
  of a 3D engine, and stays smooth on low-powered devices.
- Portfolio device mockups (`DeviceFrame` in `index.tsx`) are drawn entirely in CSS/JSX
  (bezel, screen, UI skeleton) instead of using image screenshots, so there are no broken
  image links and every mockup matches the brand palette automatically.
- Cursor and heavy hover-tilt effects are disabled on touch/coarse-pointer devices and small
  viewports via `@media (pointer: coarse)` / `max-width` checks in `styles.css`, since those
  interactions assume a mouse.

## Commands

```bash
npm run dev      # start dev server (port 3000)
npm run build    # production build
npm run preview  # preview production build
```
