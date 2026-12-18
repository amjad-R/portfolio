# Portfolio

My personal site: AI evaluation work, web development work, three case studies and a contact page.

Static site built with [Astro](https://astro.build). No client-side JavaScript, images are converted to WebP at build time, fonts are self-hosted.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
npm run preview    # serve dist/ locally
```

Needs Node 20 or later.

## Where things are

```
src/site.ts            name, email, links, CV file names
src/pages/             one file per page
src/pages/work/        case studies
src/components/        the check panel on the home page, the closing call to action
src/layouts/Base.astro head tags, header, footer
src/styles/global.css  all styles
src/assets/sites/      screenshots of client sites
public/cv/             the two CV files (PDF)
public/og.png          image used in link previews
```

## Before deploying

1. Set the real domain in `astro.config.mjs` (`site`) and in `public/robots.txt`.
2. Put the two CV files in `public/cv/` with the names listed in `src/site.ts`.

## Deploy

Any static host works. On Vercel or Netlify, import the repository and keep the defaults: build command `npm run build`, output directory `dist`.
