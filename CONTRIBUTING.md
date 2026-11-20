# Contribution guidelines

Hello! Thanks for your interest in contributing to Stellar Photos. Before you open a pull request, please create an issue so that it may be determined if the change is consistent with the goals of the project.

## Development setup

Install Node.js 26+ (see `.node-version`) and npm, then copy `.env.example` to
`.env` and set your Unsplash and Smithsonian API keys.

```bash
$ git clone https://github.com/ayoisaiah/stellar-photos
$ cd stellar-photos
$ npm install
$ cp .env.example .env
$ npm run chrome:dev   # or npm run firefox:dev
```

## Checks & tests

```bash
$ npm run check        # Biome lint + format check (npm run check:fix to auto-fix)
$ npm run typecheck    # WXT type generation + TypeScript compiler check
$ npm test             # full Vitest suite (unit + build tests)
$ npm run test:unit    # fast unit tests only (npm run test:watch for watch mode)
$ npm run test:e2e     # build and run Playwright E2E tests (runs offline)
$ npm run build        # build dist/chrome and dist/firefox
$ npm run lint:firefox # lint dist/firefox with web-ext (after building)
```

Commits run Biome on staged `.ts`, `.css`, and `.json` files, followed by type
checking and the Vitest suite. Pushes run the Playwright E2E suite.

When testing unpacked builds (`dist/chrome` or `dist/firefox`) manually, verify
a fresh tab, repeated tabs, cached offline loading, and several rapidly opened
tabs.
