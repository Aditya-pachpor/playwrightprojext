## Purpose
This file tells AI coding agents how this repository is structured and how to run, test, and change the code safely and productively.

## Quick summary (big picture)
- This is a Playwright test repository. Tests live in `./tests` and are configured via `playwright.config.js`.
- CI runs the same test commands from `.github/workflows/playwright.yml` and uploads the `playwright-report/` artifact.
- There is no application server in this repo — tests are end-to-end UI checks against external pages (see `tests/example.spec.js`).

## How to run locally (PowerShell / Windows)
- Install node deps: `npm ci`
- Install browsers required by Playwright: `npx playwright install --with-deps`
- Run the full test suite: `npx playwright test`
- Run a single file: `npx playwright test tests/example.spec.js`
- Run a single project/browser: `npx playwright test --project=chromium`
- Open the HTML report: `npx playwright show-report` (opens `playwright-report/`)

These are the exact commands used by CI (see `.github/workflows/playwright.yml`).

## Key files to read first
- `playwright.config.js` — global test options: `testDir`, parallelism, retries, `use.trace`, and `projects` (chromium, firefox, webkit).
- `tests/example.spec.js` — canonical example showing the Playwright fixtures (`page`), role-based selectors (`getByRole`) and expectations (`expect(...).toHaveTitle`).
- `package.json` — lists devDependencies (`@playwright/test`). Note: there are currently no npm scripts defined.
- `.github/workflows/playwright.yml` — CI steps to reproduce in GitHub Actions.

## Project-specific patterns & conventions (do not invent)
- Tests use Playwright Test fixtures (test, expect) and the `page` fixture: signature `test('name', async ({ page }) => { ... })`.
- Prefer role-based selectors (example: `page.getByRole('link', { name: 'Get started' })`) rather than brittle CSS/XPath selectors where possible.
- The config sets `trace: 'on-first-retry'` — when creating or updating tests, keep traces in mind: failures will produce traces on retry and an HTML report is generated in `playwright-report/`.
- Multiple browser projects are defined in `playwright.config.js`. When making browser-specific fixes, run the failing `--project` locally to reproduce.
- CI guard: `forbidOnly: !!process.env.CI` is enabled — do not commit `test.only` (CI will fail the run).

## Artifacts, debugging and CI notes
- CI flow (exact): `npm ci` -> `npx playwright install --with-deps` -> `npx playwright test` -> upload `playwright-report/`.
- Use `npx playwright show-report` to inspect failures locally.
- For interactive debugging, run `npx playwright test --debug` or run single tests with `--project` and `--headed` if you need a visible browser.

## Merge/update guidance for AI agents
- If you update tests or the config, run the local commands above and generate the HTML report. Add tests-only changes in small commits and avoid changing CI unless necessary.
- If this file already exists, preserve any human-written guidance at the top and append/replace outdated run commands with the CI-authored steps above.

## Small repo-specific gotchas discovered
- `tests/example.spec.js` contains an extra trailing token (`cons a`) at the file end — check for accidental stray text in test files.
- `package.json` contains devDependencies but no npm scripts; CI relies on explicit `npx` commands.

## Where to look for follow-ups
- Add or update `package.json` scripts only if we want `npm test` to wrap `npx playwright test` (not present today).
- If tests need a base URL or a local web server, `playwright.config.js` already has a `webServer` block commented out — enable and configure if necessary.

If anything in this file is unclear or you'd like extra examples (debugging sessions, common refactors, or example fixes), tell me what to expand.
