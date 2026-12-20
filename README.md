# Akshay Merchant — Personal Website

An editorial personal website covering work, places, interests, projects, travel and social links.

## Develop

```sh
cd site-src
npm ci
npm run dev
```

## Build and publish

```sh
cd site-src
npm run build
npm run verify
```

The build checks TypeScript, bundles scripts and styles with Vite, and copies the complete output to the repository root, which GitHub Pages serves. Commit both source changes and the generated root files. `npm run verify` checks that the published files match the build and that HTML/CSS asset references exist. Old hashed bundles in `assets/` are replaced automatically. `site-src/published-files.json` records generated files so later builds can remove obsolete outputs without touching unrelated paths.

## Edit the site

- `site-src/src/App.tsx`: page navigation and the React shell.
- `site-src/src/components/`: the seven page components (Projects and Socials share `showcase.js`).
- `site-src/src/styles.css`: shared shell and typography.
- `site-src/src/styles/`: page styles and shared editorial refinements, imported in order from `main.tsx`.
- `site-src/public/`: images, illustrations, JSON content, CV, sitemap and Google verification file. Vite copies these unchanged.

Treat `site-src/` as the editable source. The root `index.html`, `assets/` and copied public files are generated output; avoid editing them directly. `site-src/dist/`, dependencies and TypeScript build metadata are ignored.

Project links to Thesis Stack and Everyday Economics point to their own repositories; this build does not modify them.
