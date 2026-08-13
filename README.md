# Playwright Automation Framework

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![Playwright](https://img.shields.io/badge/Playwright-v1.58+-blue)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Tests](https://github.com/abhirn29/playwright-automation-framework/actions/workflows/tests.yml/badge.svg)](https://github.com/abhirn29/playwright-automation-framework/actions)

A production-ready end-to-end testing framework built with [Playwright](https://playwright.dev/) using the **Page Object Model (POM)** pattern. Designed for scalability, maintainability, and seamless CI/CD integration.

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Page Object Model](#page-object-model)
- [Writing Tests](#writing-tests)
- [Test Data & Faker](#test-data--faker)
- [Best Practices](#best-practices)
- [CI/CD Integration](#cicd-integration)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

✅ **Page Object Model Pattern** — Maintainable, scalable test structure  
✅ **Multi-Browser Testing** — Chromium, Firefox support  
✅ **Environment-Based Configuration** — Easy local and CI/CD setup  
✅ **Comprehensive Reporting** — HTML reports with screenshots & videos  
✅ **Parallel Execution** — Run tests efficiently across browsers  
✅ **CI/CD Ready** — GitHub Actions workflow included  
✅ **Retry Mechanism** — Automatic retry for flaky tests  
✅ **Test Data Management** — Centralized credentials and test data  
✅ **Faker Integration** — Realistic dynamic data generation  
✅ **TypeScript Support** — JSDoc comments for intellisense  

## 🏗️ Architecture

```
src/
├── pageobjects/          # Page Object classes
│   ├── POManager.js      # Factory for page object instantiation
│   ├── LoginPage.js      # Login page interactions
│   ├── DashboardPage.js  # Dashboard interactions
│   └── ...
├── tests/                # Test files (spec files)
│   └── POM.spec.js       # E2E test suites
├── utils/                # Utilities & test data
│   └── testData.json     # Centralized test data
├── .env.example          # Environment template
└── playwright.config.js  # Playwright configuration
```

## 📦 Prerequisites

- **Node.js** 18 or higher ([Download](https://nodejs.org/))
- **npm** 8+ or **yarn** 1.22+
- Modern browser (Chrome, Firefox, Safari, or Edge)

Verify installation:
```bash
node --version
npm --version
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/abhirn29/playwright-automation-framework.git
cd playwright-automation-framework
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- `@playwright/test` — Testing framework
- `dotenv` — Environment variable management
- Development dependencies for Node types

### 3. Install Browsers

```bash
npx playwright install
```

## ⚙️ Configuration

### Environment Variables

1. Copy the example file:
```bash
cp .env.example .env
```

2. Update `.env` with your credentials:
```env
BASE_URL=https://rahulshettyacademy.com/client
USER_EMAIL=your-email@example.com
USER_PASSWORD=your-password
CARD_NUMBER=4542 9931 9292 2293
CARD_EXPIRY_MONTH=09
CARD_EXPIRY_YEAR=07
CARD_HOLDER_NAME=Test User
```

### Playwright Configuration

Edit `playwright.config.js` to customize:
- Base URL
- Timeout values
- Reporter options
- Browser profiles
- Trace and screenshot settings

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode
Watch the browser while tests run:
```bash
npm run test:headed
```

### Run Tests with Debugging
Step through tests interactively:
```bash
npm run test:debug
```

### Run Tests with UI Mode
Interactive UI for debugging:
```bash
npm run test:ui
```

### View Test Report
```bash
npm run report
```

### Run Specific Test File
```bash
npm test -- tests/POM.spec.js
```

### Run Tests Matching a Pattern
```bash
npm test -- --grep "Order Flow"
```

## 📁 Project Structure

### `pageobjects/`
Contains Page Object classes representing UI pages. Each class:
- Stores page locators as class properties
- Implements page interactions as methods
- Handles waits and validations
- Returns readable method names

**Example: LoginPage.js**
```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#userEmail');
    this.passwordInput = page.locator('#userPassword');
    this.loginButton = page.locator('[value="Login"]');
  }

  async goTo() {
    await this.page.goto(process.env.BASE_URL);
  }

  async validLogin(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
module.exports = { LoginPage };
```

### `pageobjects/POManager.js`
Factory class that instantiates page objects. Simplifies test readability:

```javascript
const po = new POManager(page);
const loginPage = po.getLoginPage();
const dashboardPage = po.getDashboardPage();
```

### `tests/`
Contains test files (`.spec.js`). Tests use page objects exclusively:

```javascript
test('should place an order successfully', async ({ page }) => {
  const po = new POManager(page);
  const loginPage = po.getLoginPage();
  
  await loginPage.goTo();
  await loginPage.validLogin(email, password);
  // ... more test steps
});
```

### `utils/testData.json`
Centralized test data (credentials, product names, payment info):

```json
{
  "users": {
    "standard": { "email": "test@example.com", "password": "pass123" }
  },
  "products": { "zaraCoat": "ZARA COAT 3" },
  "payment": { "cardNumber": "4542..." }
}
```

## 🎯 Page Object Model

### Benefits
- **Maintainability** — Changes to UI only require updates to page objects
- **Reusability** — Page methods used across multiple tests
- **Readability** — Tests read like natural language specifications
- **Scalability** — Easy to add new pages and tests

### Writing Page Objects

1. **One class per page**
   ```javascript
   class CheckoutPage {
     constructor(page) {
       this.page = page;
     }
   }
   ```

2. **Locators as properties**
   ```javascript
   this.submitButton = page.locator('#submit');
   this.errorMessage = page.locator('.error');
   ```

3. **Methods for interactions**
   ```javascript
   async fillCardDetails(card) {
     await this.cardInput.fill(card.number);
   }
   ```

4. **Add JSDoc comments for IDE support**
   ```javascript
   /**
    * Fills payment card details
    * @param {Object} card - Card object with number, exp, cvv
    */
   async fillCardDetails(card) { ... }
   ```

## ✍️ Writing Tests

### Test Structure
```javascript
import { test, expect } from '@playwright/test';
import { POManager } from '../pageobjects/POManager';

test.describe('Order Flow', () => {
  test('should place an order and verify confirmation', async ({ page }) => {
    // 1. Setup
    const po = new POManager(page);
    
    // 2. Act
    await po.getLoginPage().validLogin(email, password);
    await po.getDashboardPage().searchProductAddToCart('Product Name');
    
    // 3. Assert
    await expect(successMessage).toBeVisible();
  });
});
```

### Best Practices
- ✅ Use meaningful test names describing the scenario
- ✅ Follow Arrange-Act-Assert (AAA) pattern
- ✅ Use page objects for all interactions
- ✅ Extract test data to `testData.json`
- ✅ Group related tests with `test.describe()`
- ✅ Use explicit waits, not `page.waitForTimeout()`
- ❌ Avoid hardcoded values in tests
- ❌ Don't mix page interactions with assertions logic

## 📊 Test Data & Faker

### Overview

This framework integrates **Faker** for generating realistic, dynamic test data:

- **Static Data** — Hardcoded known values for consistent regression tests
- **Dynamic Data** — Randomly generated realistic data for varied test scenarios

### Quick Start

```javascript
const testDataManager = require('../utils/testDataManager');

// Static data - always the same
const user = testDataManager.getStandardUser();  // Consistent credentials

// Dynamic data - random every time
const randomUser = testDataManager.getRandomUser();  // Varied test data
const card = testDataManager.getRandomPaymentCard();  // Random card details
```

### Generated Data Types

**Users**
```javascript
const user = testDataManager.getRandomUser();
// { firstName, lastName, email, password, phone, username }
```

**Payment Cards**
```javascript
const card = testDataManager.getRandomPaymentCard({ cardType: 'mastercard' });
// { cardNumber, cardType, expiryMonth, expiryYear, cvv, cardHolder }
```

**Addresses**
```javascript
const address = testDataManager.generator.generateAddress();
// { firstName, lastName, streetAddress, city, state, postalCode, country, phone }
```

**Complete Bundle**
```javascript
const bundle = testDataManager.getRandomBundle();
// { user, billingAddress, shippingAddress, paymentCard, products, order }
```

### Example: Testing with Random Data

```javascript
test('place order with varied payment methods', async ({ page }) => {
  const po = new POManager(page);
  
  // Use known user, random card
  const user = testDataManager.getStandardUser();
  const card = testDataManager.getRandomPaymentCard();
  
  await po.getLoginPage().validLogin(user.email, user.password);
  await po.getDashboardPage().searchProductAddToCart('Product');
  
  // Checkout with random card details each run
  const checkoutPage = po.getCheckoutPage();
  await checkoutPage.fillPaymentDetails({
    cardNumber: card.cardNumber,
    expiryMonth: card.expiryMonth,
    expiryYear: card.expiryYear,
    cardHolder: card.cardHolder,
  });
  await checkoutPage.placeOrder();
});
```

### Reproducible Tests with Seeds

```javascript
test('reproducible test with seed', async ({ page }) => {
  // Set seed - same seed always produces same data
  testDataManager.setRandomSeed(42);
  
  const user = testDataManager.getRandomUser();
  // First run: generates "john.doe@testautomation.com"
  // Second run with same seed: generates "john.doe@testautomation.com"
  
  // ... test code ...
  
  testDataManager.resetRandomData();  // Reset for next test
});
```

### See [docs/FAKER_GUIDE.md](docs/FAKER_GUIDE.md) for comprehensive documentation

Complete guide covering:
- DataGenerator class API
- All available methods
- Advanced patterns (batching, data-driven tests)
- Performance tips
- Real-world examples

## 🎓 Best Practices

### Locator Selection
```javascript
// ✅ Good: Specific, stable selectors
page.locator('[data-testid="submit-btn"]')
page.locator('#userEmail')

// ⚠️ Avoid: Brittle selectors
page.locator('button:nth-child(3)')  // Depends on DOM order
page.locator('.main > div > button')  // Too specific
```

### Wait Strategies
```javascript
// ✅ Good: Explicit waits
await page.waitForLoadState('networkidle');
await element.waitFor({ state: 'visible' });

// ❌ Bad: Arbitrary delays
await page.waitForTimeout(5000);  // Flaky!
```

### Error Handling
```javascript
// ✅ Good: Meaningful error messages
if (!product) {
  throw new Error(`Product "${name}" not found on dashboard`);
}

// ❌ Bad: Generic errors
throw new Error('Element not found');
```

## 🔄 CI/CD Integration

### GitHub Actions
The included `.github/workflows/tests.yml` runs tests on every push and PR.

**What it does:**
- Installs dependencies
- Runs tests on Chromium and Firefox
- Uploads test reports and videos
- Stores artifacts for 30 days

**Secrets to configure:**
Navigate to your GitHub repo → Settings → Secrets and add:
- `BASE_URL`
- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`
- `TEST_CARD_NUMBER`
- `TEST_CARD_EXPIRY_MONTH`
- `TEST_CARD_EXPIRY_YEAR`

### Running Tests Locally with CI Simulation
```bash
npm test  # Runs with CI settings
```

## 🔧 Troubleshooting

### Tests Timeout
**Problem:** Tests exceed 30 seconds  
**Solution:** 
```javascript
// In playwright.config.js
use: {
  navigationTimeout: 30_000,  // Increase if needed
  actionTimeout: 10_000,
}
```

### Flaky Tests
**Problem:** Tests sometimes pass, sometimes fail  
**Solutions:**
- Replace `waitForTimeout()` with explicit waits
- Use `waitForLoadState('networkidle')`
- Add retry logic in config:
  ```javascript
  retries: process.env.CI ? 2 : 0,
  ```

### Browser Won't Start
**Problem:** "Chromium not found"  
**Solution:**
```bash
npx playwright install chromium
```

### .env File Not Loading
**Problem:** Environment variables undefined  
**Solution:**
- Ensure `.env` file exists in project root
- Verify variables are exported in test files
- Check for typos in variable names

### Screenshot/Video Not Generated
**Problem:** Missing artifacts in test-results/  
**Solution:** Check `playwright.config.js`:
```javascript
use: {
  screenshot: 'only-on-failure',  // or 'on'
  video: 'retain-on-failure',     // or 'on'
}
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on:
- Code style and naming conventions
- Writing tests and page objects
- Commit message format
- Pull request process

## 📄 License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

---

**Ready to get started?** Follow the [Installation](#installation) and [Running Tests](#running-tests) sections above.

For questions or issues, [open an issue](https://github.com/abhirn29/playwright-automation-framework/issues) on GitHub.

