# My Portfolio

Source for my personal portfolio website, built with Next.js (App Router), React, MUI and TypeScript. It showcases my experience, education and projects.

## Getting started

Requires Node 24 and Yarn 4 (vendored in `.yarn/releases`).

```bash
yarn install
yarn dev
```

GitHub-backed content (projects, metrics, version) needs a token. Put it in `.env.local`, which is gitignored:

```
GH_API_TOKEN=<a GitHub personal access token>
```

## Scripts

- `yarn dev`: dev server
- `yarn build`: production build (also the type check)
- `yarn lint`: ESLint, Prettier check and knip
- `yarn lint:fix`: autofix ESLint and Prettier issues

## Content

- The `/about` timeline lives in `src/contents/about.ts`. Each entry points to a markdown file in `src/markdown/`.
- Homepage copy is in `src/app/page.tsx`; site metadata and footer links are in `src/app/layout.tsx`.

## Releases

Commits follow Conventional Commits (enforced by commitlint). Pushes to `release` run semantic-release, which tags a new version; `develop` publishes prereleases. The version shown on the homepage is the latest GitHub release and refreshes hourly.
