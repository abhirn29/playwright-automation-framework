const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const { CartPage } = require('./CartPage');
const { CheckoutPage } = require('./CheckoutPage');
const { ConfirmationPage } = require('./ConfirmationPage');
const { OrdersPage } = require('./OrdersPage');

/**
 * POManager - Factory class for Page Object instantiation
 * 
 * This manager provides a single point of access to all page objects.
 * It simplifies test code by centralizing page object creation and management.
 * 
 * Usage:
 * ```javascript
 * const po = new POManager(page);
 * const loginPage = po.getLoginPage();
 * ```
 */
class POManager {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Get LoginPage instance
   * @returns {LoginPage}
   */
  getLoginPage() {
    return new LoginPage(this.page);
  }

  /**
   * Get DashboardPage instance
   * @returns {DashboardPage}
   */
  getDashboardPage() {
    return new DashboardPage(this.page);
  }

  /**
   * Get CartPage instance
   * @returns {CartPage}
   */
  getCartPage() {
    return new CartPage(this.page);
  }

  /**
   * Get CheckoutPage instance
   * @returns {CheckoutPage}
   */
  getCheckoutPage() {
    return new CheckoutPage(this.page);
  }

  /**
   * Get ConfirmationPage instance
   * @returns {ConfirmationPage}
   */
  getConfirmationPage() {
    return new ConfirmationPage(this.page);
  }

  /**
   * Get OrdersPage instance
   * @returns {OrdersPage}
   */
  getOrdersPage() {
    return new OrdersPage(this.page);
  }
}

module.exports = { POManager };