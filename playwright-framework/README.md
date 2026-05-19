# Playwright Automation Framework

A professional end-to-end and API test automation framework built with **TypeScript**, **Playwright Test**, and **npm**. It uses the Page Object Model, reusable fixtures, environment configuration, and rich failure artifacts (HTML reports, screenshots, videos, traces).

## Folder structure

```
playwright-framework/
├── tests/ui/          # UI tests
├── tests/api/         # API tests
├── pages/             # Page Object classes
├── fixtures/          # Custom Playwright fixtures
├── utils/             # Config, API, DB, screenshot helpers
├── constants/         # Shared constants
├── test-data/         # JSON test data
├── screenshots/       # Manual screenshots (ScreenshotUtil)
├── test-results/      # Per-run artifacts (screenshots, videos, traces on failure)
└── playwright-report/ # HTML report output
```

## Install

```bash
cd playwright-framework
npm install
npm run install:browsers
```

## Run tests

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests headless |
| `npm run test:headed` | Run with visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:debug` | Debug with Playwright Inspector |
| `npm run report` | Open HTML report |
| `npm run codegen` | Record actions to generate code |

## View HTML report

After a test run:

```bash
npm run report
```

Report folder: `playwright-report/`

## View trace

Traces are saved on failure under `test-results/`. Open with:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

Or use the HTML report — failed tests link to the trace.

## Video recordings (all UI runs)

Every **browser/UI** test is recorded when `VIDEO_MODE=on` (default in `.env`).

| Location | Contents |
|----------|----------|
| `videos/latest/` | **Start here** — copy of the most recent run’s videos |
| `videos/<timestamp>/` | Archived run with `manifest.json` listing each file |
| `test-results/<test-folder>/video.webm` | Raw Playwright output per test |
| HTML report | `npm run report` — video player on each UI test |

Open the latest recordings:

```bash
npm run videos
npm run videos:list
```

API-only tests (`tests/api/*`) have no browser, so they do not produce video files.

Set `VIDEO_MODE=retain-on-failure` in `.env` to only keep videos when a test fails.

## Other artifacts

| Artifact | Location |
|----------|----------|
| Screenshots | `test-results/<test-run>/` (on failure) |
| Traces | `test-results/<test-run>/trace.zip` (on failure) |
| Manual screenshots | `screenshots/` (via `ScreenshotUtil`) |

## Add a new page class

1. Create `pages/MyPage.ts` with locators and methods.
2. Register it in `fixtures/testFixtures.ts` if you want it as a fixture.
3. Use it in specs under `tests/ui/`.

## Add a new test

- UI: `tests/ui/myFeature.spec.ts` — import `test` and `expect` from `fixtures/testFixtures.ts`.
- API: `tests/api/myApi.spec.ts` — use `ApiUtil` with the `request` fixture.

## API authentication tests

`tests/api/authApi.spec.ts` exercises real auth against free public APIs (no API key signup):

| Provider | Auth type | What it proves |
|----------|-----------|----------------|
| [httpbin.org](https://httpbin.org) | Basic + Bearer | Credentials sent in headers are accepted or rejected |
| [dummyjson.com](https://dummyjson.com/docs/auth) | JWT login | `POST /auth/login` → `accessToken` → `GET /auth/me` with Bearer |
| [postman-echo.com](https://postman-echo.com) | Basic auth | Echo service validates `Authorization: Basic` |
| [dummyjson.com](https://dummyjson.com/docs/auth) | Refresh token | `POST /auth/refresh` with `refreshToken` from login |

Credentials live in `.env` (copy from `.env.example`). Override with your own values when needed.

Run only API tests:

```bash
npx playwright test tests/api
```

`ApiUtil` helpers: `getWithBasicAuth()`, `getWithBearer()`, `postJson()`, `buildBasicAuthHeader()`, `buildBearerAuthHeader()`.

## Extend database utility

Edit `utils/DbUtil.ts` and add a real client (`pg` or `mysql2`). Store credentials in `.env` (never commit `.env`).

## Environment variables

Copy `.env` and set:

- `BASE_URL` — default app URL
- `ENV` — environment name (qa, staging, prod)
- `BROWSER` — preferred browser label
- `HEADLESS` — `true` or `false`
