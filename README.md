# Nezar Web Studio

A static, responsive portfolio built with HTML, CSS and JavaScript. The homepage presents four featured projects, an expandable archive, an introduction, services and contact links. Project details and navigation use native dialogs.

## Local preview

Serve the repository root with any static file server. For example, with Node.js installed:

```sh
npx --yes serve . -l 4173
```

Open http://localhost:4173. The site has no build step or runtime package dependencies.

## Content and assets

- `projects.js` contains project descriptions, status and links.
- `assets/work/` contains the supplied project screenshots, converted to WebP. The NovaDental screenshot was cropped to remove browser and desktop chrome.
- `assets/studio/nezar-portrait.webp` is the supplied portrait, converted without changing the subject. The page applies a monochrome treatment.
- The architectural photograph is from [Mike Hindle on Unsplash](https://unsplash.com/photos/kw_6koaT6F8).
- Archivo is bundled locally under the SIL Open Font License in `assets/fonts/OFL-Archivo.txt`.

The project subpages remain in `projects/`. Senioro is marked coming soon and does not link to an unavailable storefront. MJ Events is described as a developed project awaiting official handover. The other featured sites are labeled as concepts.

## Checks

```sh
node --check main.js
node --check projects.js
```

Check the homepage at desktop, tablet and mobile widths. Open each project dialog, use the menu and service disclosures, and expand the project archive. Reduced-motion preferences are respected.

Work on `redesign/four-rooms` only. Production deployment and merges to `main` require the owner's review.
