# Playwright test framework

![Playwright Tests](https://github.com/swatiss87-cmd/playwright-ts-framework/actions/workflows/playwright.yml/badge.svg)

End-to-end and API tests written with Playwright and JavaScript.

## What it covers
- UI tests on SauceDemo with page objects and custom fixtures
- Login once with storageState, data-driven login tests from JSON
- Frames, alerts, new windows and uploads on the-internet
- API tests on Restful Booker: token auth, create, update, delete, negative tests
- A network mock with page.route

## How to run
```bash
npm ci
npx playwright install
npx playwright test
npx playwright test --grep "@smoke"
```

## Report
![Report](docs/report.png)