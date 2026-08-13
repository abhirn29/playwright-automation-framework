/**
 * LoginPage - Handles login interactions
 * 
 * This page object encapsulates all locators and actions related to the login page.
 * Methods follow the action-focused naming pattern (e.g., validLogin, getErrorMessage).
 */
class LoginPage {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#userEmail');
    this.passwordInput = page.locator('#userPassword');
    this.loginButton = page.locator('[value="Login"]');
    this.loginError = page.locator('.error');
  }

  /**
   * Navigate to the login page
   * @returns {Promise<void>}
   */
  async goTo() {
    await this.page.goto(process.env.BASE_URL || 'https://rahulshettyacademy.com/client');
  }

  /**
   * Perform a valid login with email and password
   * 
   * @param {string} email - User email address
   * @param {string} password - User password
   * @returns {Promise<void>}
   */
  async validLogin(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Retrieve error message if login fails
   * 
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    return await this.loginError.textContent();
  }
}

module.exports = { LoginPage };