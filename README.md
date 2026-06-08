# EventHub Playwright Project

This is a Playwright end-to-end testing project for EventHub using JavaScript.

## Installation

Install dependencies using npm:

```bash
npm install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests in debug mode:

```bash
npm run test:debug
```

Run tests in UI mode:

```bash
npm run test:ui
```

Run tests in headed mode (visible browser):

```bash
npm run test:headed
```

## Test Structure

Tests are organized in the `tests/` directory with `.spec.js` extension.

## Configuration

- **playwright.config.js** - Main Playwright configuration file
- **package.json** - Project dependencies and scripts

## Browsers

The project is configured to run tests on:

- Chromium
- Firefox
- WebKit
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

## Reports

After running tests, an HTML report is generated in the `playwright-report/` directory.

## Codegen

Generate test code by recording interactions:

```bash
npm run codegen
```
