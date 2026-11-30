# Usman Tahir — Personal Portfolio

My personal portfolio, featuring selected projects, software engineering experience, undergraduate research, education, and ways to get in touch.

**Website:** https://usmant12.github.io/

## Stack

- React and TypeScript for reusable components and typed portfolio content
- Vite for local development and production builds
- Plain CSS for the responsive layout, accessibility, and print styles
- GitHub Pages for static hosting, deployed through GitHub Actions

The design follows the supplied minimalist portfolio reference: a narrow white page, blue accents, a small portrait, project rows, experience, and a research highlight. Content is updated from the Fall 2026 resume. The production build pre-renders the React page so the portfolio is readable before JavaScript loads and with JavaScript disabled. React hydrates that HTML in the browser; no backend is required.

## Local development

Use Node.js 22.12 or later (Node.js 22 LTS is used in CI).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To verify and preview the production build:

```sh
npm test
npm run preview
```

`npm test` checks TypeScript, builds and pre-renders the site, and verifies navigation targets, local assets, resume delivery, readable HTML, and redirects from previous page URLs. `npm run check` runs only the TypeScript check; `npm run build` generates `dist/` without running the regression tests.

## Editing the portfolio

| File | Purpose |
| --- | --- |
| `src/data.ts` | Projects, experience, education, skills, and contact links |
| `src/App.tsx` | Bio, page structure, and research overview |
| `src/components/` | Reusable project, illustration, experience, and heading components |
| `src/styles.css` | Desktop, mobile, reduced-motion, focus, and print styles |
| `public/IMG_1317.jpg` | Cropped profile photo, displayed at its natural proportions with rounded corners |
| `public/resume/Usman_Tahir_FA26.pdf` | Downloadable resume |
| `index.html` | Page title, description, and social metadata |
| `scripts/prerender.mjs` | Static React rendering and legacy URL redirects |
| `tests/portfolio.test.mjs` | Production-output regression checks |

When replacing the resume, update `profile.resume` in `src/data.ts` if the filename changes. Project illustrations are decorative diagrams adapted from the design reference, not screenshots or research results. Live and repository links for Interview Max and WNBA Stats Tracker come from the resume.

## Deployment

The workflow in `.github/workflows/deploy.yml` builds and tests pull requests. Pushes to `main` and manual workflow runs also deploy `dist/` to GitHub Pages.

In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. This is required because the site now has a React build step. The Vite base path is `/` for the root-level `usmant12.github.io` site. See the [Vite GitHub Pages guide](https://vite.dev/guide/static-deploy#github-pages).

This migration does not publish until its changes are committed and pushed. The old page URLs redirect to the relevant sections of the new portfolio; the previous tutorial posts and project writeups have been retired. Prior content remains available in Git history. Generated files and dependencies are ignored rather than committed.
