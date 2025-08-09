# Playwright Test Automation Project

This project contains end-to-end tests using Playwright Test framework.

## Prerequisites

- Node.js 14 or higher
- npm (Node Package Manager)

## Setup

1. Clone this repository
2. Install dependencies:
```bash
npm install
```
3. Install Playwright browsers:
```bash
npx playwright install
```

## Project Structure

```
.
├── tests/                  # Test files
├── tests-examples/         # Example test files
├── playwright.config.js    # Playwright configuration
├── package.json           # Project dependencies
└── README.md             # Project documentation
```

## Running Tests

Run all tests:
```bash
npx playwright test
```

Run tests in UI mode:
```bash
npx playwright test --ui
```

Run tests in specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run tests in debug mode:
```bash
npx playwright test --debug
```

Generate tests using Codegen:
```bash
npx playwright codegen
```

## Reports

Test reports are automatically generated after test execution. You can find them in the `playwright-report` directory.

## Additional Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Test Examples](https://github.com/microsoft/playwright/tree/main/tests/library/inspector)
