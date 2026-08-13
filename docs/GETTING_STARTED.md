# Getting Started with Page Object Model

## What is Page Object Model?

The **Page Object Model (POM)** is a design pattern that creates an abstraction layer between your tests and the UI. Each page has its own class that encapsulates all UI interactions for that page.

### Benefits

1. **Maintainability**: When UI elements change, you only update the page object, not dozens of tests
2. **Reusability**: Page object methods can be used across multiple tests
3. **Readability**: Tests read like specifications rather than automation code
4. **Scalability**: Easy to add new pages and tests as the application grows

## Project Structure

```
playwrightAutomationFramework/
├── pageobjects/          # Page object classes
│   ├── POManager.js      # Factory for page instantiation
│   ├── LoginPage.js      # Login page interactions
│   ├── DashboardPage.js  # Product browsing
│   ├── CartPage.js       # Shopping cart
│   ├── CheckoutPage.js   # Payment & shipping
│   ├── ConfirmationPage.js # Order confirmation
│   └── OrdersPage.js     # Order history
├── tests/                # Test specifications
│   ├── POM.spec.js       # Example end-to-end test
│   └── EndToEnd.spec.js  # Comprehensive flow test
├── utils/
│   └── testData.json     # Test data & credentials
├── .env.example          # Environment variables template
├── playwright.config.js  # Playwright configuration
└── README.md             # Documentation
```

## Writing a Page Object

### Step 1: Identify UI Elements
```javascript
// On the LoginPage, we need:
// - Email input field
// - Password input field
// - Login button
// - Error message (optional)
```

### Step 2: Create the Class
```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    // Store locators as properties
    this.emailInput = page.locator('#userEmail');
    this.passwordInput = page.locator('#userPassword');
    this.loginButton = page.locator('[value="Login"]');
  }
}
```

### Step 3: Add Action Methods
```javascript
async validLogin(email, password) {
  await this.emailInput.fill(email);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
  await this.page.waitForLoadState('networkidle');
}
```

### Step 4: Export the Class
```javascript
module.exports = { LoginPage };
```

### Step 5: Add JSDoc Comments
```javascript
/**
 * Perform a valid login with email and password
 * @param {string} email - User email address
 * @param {string} password - User password
 * @returns {Promise<void>}
 */
async validLogin(email, password) { ... }
```

## Writing Tests

### Using Page Objects

**Bad - Without Page Objects:**
```javascript
test('place order', async ({ page }) => {
  // Test is full of raw Playwright code
  await page.locator('#userEmail').fill('user@test.com');
  await page.locator('#userPassword').fill('password123');
  await page.locator('[value="Login"]').click();
  // ... many more raw locators
});
```

**Good - With Page Objects:**
```javascript
test('should place an order successfully', async ({ page }) => {
  const po = new POManager(page);
  
  // Reads like a specification
  const loginPage = po.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(email, password);
  
  const dashboardPage = po.getDashboardPage();
  await dashboardPage.searchProductAddToCart('ZARA COAT 3');
  await dashboardPage.navigateToCart();
});
```

## Best Practices

### 1. One Class Per Page
```javascript
// ✅ Good
class LoginPage { ... }
class DashboardPage { ... }
class CartPage { ... }

// ❌ Bad - Multiple pages in one class
class AllPages {
  loginTo() { ... }
  addToCart() { ... }
  checkout() { ... }
}
```

### 2. Locators as Properties
```javascript
// ✅ Good
constructor(page) {
  this.submitButton = page.locator('#submit');
  this.errorMessage = page.locator('.error');
}

// ❌ Bad - Locators inside methods
async submit() {
  const button = page.locator('#submit');
  await button.click();
}
```

### 3. Action-Focused Methods
```javascript
// ✅ Good - Method names describe what user does
async fillLoginForm(email, password) { ... }
async addProductToCart(productName) { ... }
async checkout() { ... }

// ❌ Bad - Generic method names
async fillForm() { ... }
async click() { ... }
```

### 4. Return Values When Needed
```javascript
// ✅ Good - Return for verification
async getOrderId() {
  const text = await this.orderIdLabel.textContent();
  return text.match(/[0-9]+/)[0];
}

// In test:
const orderId = await confirmationPage.getOrderId();
```

### 5. Meaningful Error Messages
```javascript
// ✅ Good
throw new Error(`Product "${productName}" not found on dashboard`);

// ❌ Bad
throw new Error('Element not found');
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- tests/POM.spec.js

# Run with specific browser
npm test -- --project chromium

# Run and watch
npm run test:headed

# Debug mode
npm run test:debug
```

## Environment Variables

Create `.env` file (copy from `.env.example`):

```env
BASE_URL=https://rahulshettyacademy.com/client
USER_EMAIL=your-email@example.com
USER_PASSWORD=your-password
CARD_NUMBER=4542 9931 9292 2293
CARD_EXPIRY_MONTH=09
CARD_EXPIRY_YEAR=07
CARD_HOLDER_NAME=Test User
```

Access in page objects:
```javascript
async goTo() {
  const url = process.env.BASE_URL || 'https://default-url.com';
  await this.page.goto(url);
}
```

## Debugging

### Using Debug Mode
```bash
npm run test:debug
```
- Step through tests line by line
- Inspect page state at each step

### Using UI Mode
```bash
npm run test:ui
```
- Interactive mode with live preview
- Easier for development

### Using Logs
```javascript
console.log('Current URL:', await page.url());
console.log('Order ID:', orderId);
```

### Taking Screenshots
```javascript
await page.screenshot({ path: 'screenshot.png' });
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Timeout waiting for element" | Use explicit waits: `await element.waitFor()` |
| "Element not found" | Update locators after UI changes |
| "Flaky test" | Replace `waitForTimeout()` with proper waits |
| "Tests pass locally, fail in CI" | Check environment variables in CI config |

## Next Steps

1. Review the example tests in `tests/` folder
2. Understand each page object in `pageobjects/` folder
3. Modify test data in `utils/testData.json`
4. Run tests: `npm test`
5. Check reports: `npm run report`

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Best Practices Guide](https://playwright.dev/docs/best-practices)
- [Locator Guide](https://playwright.dev/docs/locators)
