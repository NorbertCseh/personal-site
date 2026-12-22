# Agent Instructions

## Project Shape

- This is an Astro CV site: a single-page CV plus long-form writing pages. The CV entry point is [src/pages/index.astro](src/pages/index.astro); articles live under `src/pages/writing/`.
- CV content is centralized in [src/data/resume.ts](src/data/resume.ts). Update that data source instead of hardcoding profile, contact, experience, or skills text in components.
- [src/layouts/CvLayout.astro](src/layouts/CvLayout.astro) owns document metadata and the global stylesheet.
- [src/components/Header.astro](src/components/Header.astro), [src/components/ResumeSections.astro](src/components/ResumeSections.astro), and [src/components/Footer.astro](src/components/Footer.astro) render the page sections and receive the inferred `Resume` type as props.
- [src/scripts/interactions.ts](src/scripts/interactions.ts) owns theme persistence, print behavior, and section reveal animations.

## Development

- Install reproducibly with `npm ci`.
- Use Node.js 24, matching the GitHub Actions workflows.
- Run locally with `npm run dev`.
- Validate production output with `npm run build`; this runs `astro check` and `astro build`.
- Preview the built site with `npm run preview`.
- Format files with `npm run format` and verify formatting with `npm run format:check`.
- Tests use Node's built-in runner (`node --test`, native TypeScript on Node 24) in `test/`: data-integrity tests for `resume.ts`, smoke tests on the built `dist/` output, and print-CSS regression tests. Run everything with `npm test` (builds first); CI runs it on pull requests. There is no ESLint script. Follow the Prettier configuration in [.prettierrc](.prettierrc).
- `@astrojs/check` is intentionally held at `^0.9.10` with an npm `overrides` pin of `@astrojs/language-server` to `2.16.16`: the newer WASM-based `@astrojs/astro2tsx` (pulled in by `@astrojs/check` 0.9.12+) fails silently on Windows. Revisit when upstream fixes it.
- TypeScript is capped at v6 because `@astrojs/check` peer-depends on `^5.0.0 || ^6.0.0`; v7 is not supported yet.
- On Windows with `core.autocrlf=true`, prettier's default LF line endings cause phantom "modified" files and local `format:check` failures; content diffs are empty and CI is unaffected. Do not reformat files to "fix" this.

## Editing Rules

- Global styles live in [public/style.css](public/style.css); preserve its light/dark theme, responsive, reduced-motion, and print behavior when changing the UI.
- Keep public assets and root-relative URLs consistent with [astro.config.mjs](astro.config.mjs). Preserve [public/CNAME](public/CNAME), the custom-domain setting, and the existing profile-image dimensions unless the hosting or loading behavior is intentionally changing.
- Sections depend on `src/scripts/interactions.ts` to receive the `visible` class. Ensure content remains usable if client-side enhancement is unavailable, and keep print output working.
- Do not edit generated `.astro/` or `dist/` output.
- Keep unrelated user changes intact when working in a dirty tree.
- Do not commit or push unless the user explicitly asks. When asked, create a branch, push it, and open a pull request targeting `main` — the repository ruleset requires PRs and direct pushes to `main` are not allowed.

## CI and Deployment

- Pull requests targeting `main` run the build in [.github/workflows/pr-build.yml](.github/workflows/pr-build.yml).
- Merges to `main` (via pull request) and manual dispatch deploy `dist/` through [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
- See [README.md](README.md) for project context and user-facing setup details.
