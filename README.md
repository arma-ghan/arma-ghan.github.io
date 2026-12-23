# Armaghan Hasan, portfolio

React, TypeScript and Vite. Live at <https://arma-ghan.github.io>.

```bash
npm install
npm run dev      # work on it
npm run build    # type-check, build, and write every page as HTML into dist/
npm run preview  # look at the built site
```

Pushing to `main` deploys through GitHub Actions.

## Where things are

- `src/lib/data.ts` holds all the words, links, project colours and pictures. Most edits happen here.
- `src/components/Hero.tsx` is the opening scene, including the zoom through the glasses.
- `src/components/live/` has one hands-on piece per project.
- `src/index.css` has all the styles, with colours and sizes at the top.
- `src/generated/face.ts` is the self-portrait as vector strokes, traced from `public/favicon-light-ui.png`. Run `npm run generate:face` after changing the drawing.
- `scripts/prerender.mjs` gives each page its own HTML, title, description and share image, plus the sitemap.
- `originals/` keeps full-quality source pictures that are not published.

## Adding graphic design work

1. Put a picture up to 1600px wide in `public/graphic/<name>.webp`, and an 800px copy next to it as `<name>-800.webp`.
2. Add it to `graphic` in `src/lib/data.ts` and place it in `src/pages/GraphicPage.tsx`.
3. Add it to `pieces` in `src/components/GraphicPanel.tsx` to include it in the home page preview.

## Updating the résumé

Change `resume` in `src/lib/data.ts`, and replace `public/resume.pdf` so the download matches.

## Adding a project

1. Put its pictures in `public/projects/<slug>/`, its simple mark (the thumbnail) in `public/marks/`, that mark on the field colour in `public/lens/<slug>.webp` and a 1200 × 630 share image in `public/og/<slug>.jpg`.
2. Add the slug and an entry in `src/lib/data.ts`.
3. Add its hands-on piece to `src/components/live/index.ts`.
4. Style its home panel in `src/index.css` with `.panel--<slug>`.
