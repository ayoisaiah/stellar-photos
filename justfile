set shell := ["bash", "-euo", "pipefail", "-c"]

# List available recipes
[private]
default:
    @just --list --unsorted

# Install dependencies, Playwright Chromium, and initialize .env if missing
[group('setup')]
setup:
    npm install
    npx playwright install chromium
    @if [ ! -f .env ]; then cp .env.example .env && echo "Created .env from .env.example — fill in your API keys."; fi

# Remove generated build, WXT, and test artifacts
[group('setup')]
clean:
    rm -rf dist .wxt .wxt-e2e-dist .wxt-test-dist playwright-report test-results coverage

# Start extension dev server (chrome or firefox)
[group('dev')]
dev browser="chrome":
    npm run {{ browser }}:dev

# Build production packages for Chrome and Firefox
[group('build')]
build:
    npm run build

# Build production package for Chrome
[group('build')]
build-chrome:
    npm run chrome:prod

# Build production package for Firefox
[group('build')]
build-firefox:
    npm run firefox:prod

# Run Biome lint and format checks
[group('quality')]
check:
    npm run check

# Auto-fix Biome lint and formatting issues
[group('quality')]
fix:
    npm run check:fix

# Format files with Biome
[group('quality')]
fmt:
    npm run fmt

# Run Biome linter
[group('quality')]
lint:
    npm run lint

# Lint the built Firefox extension with web-ext
[group('quality')]
lint-firefox:
    npm run lint:firefox

# Generate WXT types and run TypeScript type checking
[group('quality')]
typecheck:
    npm run typecheck

# Run full Vitest suite (unit + build tests)
[group('test')]
test *args:
    npm test -- {{ args }}

# Run fast unit tests only
[group('test')]
unit *args:
    npm run test:unit -- {{ args }}

# Run unit tests in watch mode
[group('test')]
watch *args:
    npm run test:watch -- {{ args }}

# Run WXT build verification tests
[group('test')]
test-build *args:
    npm run test:build -- {{ args }}

# Build and run Playwright E2E tests
[group('test')]
e2e *args:
    npm run test:e2e -- {{ args }}

# Run Playwright E2E tests without rebuilding
[group('test')]
e2e-only *args:
    npm run test:e2e:only -- {{ args }}

# Open Playwright UI mode without rebuilding
[group('test')]
e2e-ui *args:
    npm run test:e2e:ui -- {{ args }}

# Run the full local CI pipeline
[group('ci')]
ci: check typecheck test e2e build lint-firefox
