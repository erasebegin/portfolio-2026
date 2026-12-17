# Chris Haupt — Portfolio

Personal portfolio for Chris Haupt, built as a static site with Astro.

## Requirements

- Node.js `>=22.23.4`
- npm

## Development

```sh
npm install
npm run dev
```

Astro serves the site locally at `http://localhost:4321`.

## Build and preview

```sh
npm run build
npm run preview
```

The static site is generated in `dist/`. No server-side runtime is required.

## Content and assets

- Experience, selected work, skills, and languages: `src/data/portfolio.ts`
- Homepage: `src/pages/index.astro`
- Public CV: `public/cv/Chris_Haupt_CV_2026.pdf`
- Original CV source: `Chris_Haupt_CV_2026.pdf`

Keep career claims and dates aligned with the CV. Update both CV copies when the source document changes.

## Deployment

The site is configured for `https://portfolio.thinkdrops.co.uk/`. Hosting and machine ingress are not configured in this repository yet.
