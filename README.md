# Kenny Kreative

A premium, animated one-page marketing site for **Kenny Kreative**, a creative and digital
solutions studio. The site is built to feel cinematic and tactile — a glossy animated hero
sculpture, glassmorphism service and portfolio cards with 3D tilt, a magnetic call-to-action
button, a custom glowing cursor, scroll-triggered reveals, and a running stats counter.

## Tech stack

- **TanStack Start** (React 19 + TanStack Router) for routing and SSR
- **Vite 7** for the dev/build pipeline
- **Tailwind CSS 4** for utility styling
- **lucide-react** for iconography
- Hand-written CSS keyframes/animations for the floating 3D sculpture, glass cards, marquee
  text and scroll reveals (no animation library dependency required)
- **Netlify** for deployment

## Project structure

- `src/routes/index.tsx` — the full one-page site: nav, hero, services, portfolio, about,
  stats, process and final CTA sections
- `src/components/` — reusable pieces: `Preloader`, `CustomCursor`, `LiquidSculpture` (the
  hero's animated 3D-style object), `TiltCard`, `MagneticButton`, `Reveal`
- `src/lib/useScrollFx.ts` — `useReveal` (IntersectionObserver-based scroll reveal) and
  `useCountUp` (animated number counter) hooks
- `src/styles.css` — Tailwind entry point plus all custom CSS variables, keyframes and
  glassmorphism/glow utility classes

## Running locally

```bash
npm install
npm run dev
```

The dev server starts on port 3000 (Netlify CLI proxies it on 8888 when using `netlify dev`).

```bash
npm run build    # production build
npm run preview  # preview the production build
```
