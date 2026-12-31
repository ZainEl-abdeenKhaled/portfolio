# Zain Elabedeen Khaled — portfolio

Live: https://zainel-abdeenkhaled.github.io/portfolio/

Alternate deployment: https://portfolio-zain-elabedeen.vercel.app/

A single-page portfolio for a frontend developer, built with React and Vite. Dark by default,
with a light theme one click away.

## Stack

- React 19 + Vite 7
- Hand-written CSS (design tokens, no UI framework)
- Self-hosted fonts: Inter Tight, Instrument Serif, JetBrains Mono
- No runtime dependencies beyond React

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Where the content lives

Everything textual sits in `src/data.js`: profile and contact details, the project list with
its links and screenshots, skills, experience and education. Sections are plain components in
`src/components/`, so adding a project is a matter of adding an object to the `projects` array.

## Structure

```
public/
  fonts/            woff2 subsets, preloaded in index.html
  img/portrait.*    about-section portrait (webp + jpg fallback)
  work/*            project screenshots (webp + jpg fallback)
  zainelabedeen-khaled-cv.pdf
src/
  data.js           all page content
  hooks.js          theme, active-section and scroll hooks
  styles.css        design tokens and layout
  components/       header, hero, sections, browser frame, code card
```

## Performance and accessibility notes

- Screenshots are exported at display size as WebP with a JPEG fallback, and lazy-loaded below
  the fold. The hero image is eager and preloaded through its markup.
- Fonts are subset woff2 files served from the same origin, with the two display faces preloaded.
- Motion is limited to scroll reveals, a marquee and a pointer tilt; all of it is disabled under
  `prefers-reduced-motion`.
- Semantic landmarks, a skip link, visible focus states and 4.5:1 contrast on body text.

## Deploying

The site is built with a relative `base` (`./`), so the same `dist/` works at a domain root
(Vercel) or under a repository path (GitHub Pages).

**GitHub Pages** — push to `main`; `.github/workflows/deploy.yml` builds and publishes `dist/`
once Pages is set to deploy from GitHub Actions (Settings → Pages → Source: GitHub Actions).

**Vercel** — import the repository and keep the detected settings (framework: Vite, build
command `npm run build`, output directory `dist`). No extra configuration needed.

After the first deploy, add the final URL to `index.html` as an absolute `og:image`
(for example `https://<domain>/work/golden-table.jpg`) so link previews carry an image.
