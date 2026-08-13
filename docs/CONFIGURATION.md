# Playwright Configuration Guide

## Overview

The `playwright.config.js` file contains all configuration settings for your tests.

## Key Settings

### Base Configuration

```javascript
module.exports = defineConfig({
  // Where test files are located
  testDir: './tests',

  // Run tests sequentially or in parallel
  fullyParallel: false,

  // Fail if a test is marked as only()
  forbidOnly: !!process.env.CI,

  // Number of times to retry failed tests
  retries: process.env.CI ? 2 : 0,

  // Maximum number of parallel worker threads
  workers: process.env.CI ? 1 : undefined,
});
```

### Reporters

```javascript
reporter: [
  ['list'],  // Simple list format in console
  ['html', { outputFolder: 'playwright-report', open: 'never' }],  // HTML report
],
```

**Available Reporters:**
- `list` - Console output
- `html` - Interactive HTML report
- `json` - JSON format for CI integration
- `junit` - For CI/CD systems

View reports:
```bash
npm run report
```

### Browser Configuration

```javascript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
],
```

**Available Devices:**
- `Desktop Chrome`, `Desktop Firefox`, `Desktop Safari`, `Desktop Edge`
- `iPhone 12`, `iPhone 13 Pro`, `Galaxy S5`, etc.
- `iPad`, `iPad Pro`, etc.

### Test Timeouts

```javascript
use: {
  // Timeout for page navigation
  navigationTimeout: 30_000,  // 30 seconds

  // Timeout for actions (click, fill, etc.)
  actionTimeout: 10_000,  // 10 seconds

  // Global test timeout (can be overridden per test)
  // timeout: 60000,  // 60 seconds
},
```

### Screenshots & Videos

```javascript
use: {
  // Screenshots
  screenshot: 'only-on-failure',  // Options: 'on', 'off', 'only-on-failure'

  // Videos
  video: 'retain-on-failure',  // Options: 'on', 'off', 'retain-on-failure'

  // Traces for debugging
  trace: 'on-first-retry',  // Options: 'on', 'off', 'on-first-retry'
},
```

### Viewport and Device Settings

```javascript
use: {
  // Browser viewport size
  viewport: { width: 1280, height: 720 },

  // Simulate mobile device
  deviceScaleFactor: 1,
  isMobile: false,
  hasTouch: false,
},
```

## Common Customizations

### Increase Timeout for Slow Apps

```javascript
use: {
  navigationTimeout: 60_000,  // 60 seconds
  actionTimeout: 15_000,      // 15 seconds
  timeout: 120_000,           // 120 seconds per test
},
```

### Always Record Videos

```javascript
use: {
  video: 'on',  // Record all videos
  // or: video: { dir: 'videos' }  // Custom folder
},
```

### Add More Browsers

```javascript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
  {
    name: 'mobile-chrome',
    use: { ...devices['Galaxy S5'] },
  },
],
```

### Setup and Teardown

```javascript
module.exports = defineConfig({
  // Global setup script
  globalSetup: './tests/global-setup.js',
  
  // Global teardown script
  globalTeardown: './tests/global-teardown.js',
});
```

**global-setup.js example:**
```javascript
async function globalSetup() {
  console.log('Running global setup...');
  // Setup database, start server, etc.
}
module.exports = globalSetup;
```

### Environment-Based Configuration

```javascript
const baseURL = process.env.BASE_URL || 'https://example.com';

module.exports = defineConfig({
  use: {
    baseURL,
  },
});
```

Run tests against different environments:
```bash
BASE_URL=https://staging.example.com npm test
BASE_URL=https://production.example.com npm test
```

### Filtered Browsers in CI

```javascript
// playwright.config.js
const isCI = !!process.env.CI;

module.exports = defineConfig({
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Only run Firefox in CI
    ...(isCI ? [{
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    }] : []),
  ],
});
```

## Running Tests with Config

```bash
# Run all browsers
npm test

# Run specific browser
npm test -- --project chromium

# Run single test file
npm test -- tests/POM.spec.js

# Run tests with pattern
npm test -- --grep "Order"

# Run with specific configuration
npm test -- --config custom-config.js
```

## Debugging Configuration

```bash
# Show configuration
npm test -- --config playwright.config.js --debug

# List all projects
npm test -- --project list

# Run with verbose output
npm test -- --reporter verbose
```

## CI/CD Integration

### GitHub Actions Example

```yaml
- name: Run Playwright tests
  run: npm test
  env:
    CI: true
    BASE_URL: https://staging.example.com
```

The `CI` environment variable triggers:
- `forbidOnly: true` (fail if .only() used)
- `retries: 2` (retry failed tests)
- `workers: 1` (single worker to save resources)

## Best Practices

1. **Use Test IDs for Selectors** - More stable than classes or indices
2. **Set Appropriate Timeouts** - Too short = flaky, too long = slow feedback
3. **Record Videos in CI** - Helps debug failures
4. **Use Different Configs** - Separate local vs CI settings
5. **Document Custom Settings** - Explain why changes were made

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Tests timeout | Increase `navigationTimeout` or `actionTimeout` |
| Flaky tests | Add `retries`, use explicit waits |
| Videos not saved | Ensure `video` is not set to `'off'` |
| Tests run slowly | Reduce `fullyParallel: true` or decrease `workers` |
| Screenshots huge | Reduce `viewport` size |
