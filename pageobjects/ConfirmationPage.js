const { expect } = require('@playwright/test');

/**
 * ConfirmationPage - Handles order confirmation and history navigation
 * 
 * This page object manages the order confirmation page, extracting order IDs
 * and navigating to order history.
 */
class ConfirmationPage {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.successHeading = page.locator('h1');
    this.orderIdLabel = page.locator('.ng-star-inserted').filter({ hasText: /[a-f0-9]{24}/i }).first();
    this.viewOrdersButton = page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']");
  }

  /**
   * Verify that the order success message is displayed
   * 
   * @returns {Promise<void>}
   */
  async verifyOrderSuccess() {
    await expect(this.successHeading).toHaveText('Thankyou for the order.', { timeout: 10000 });
  }

  /**
   * Extract and return the order ID from the confirmation page
   * 
   * @returns {Promise<string>} The extracted order ID
   * @throws {Error} If order ID cannot be parsed from the page
   */
  async getOrderId() {
    await this.orderIdLabel.waitFor({ state: 'visible', timeout: 15000 });
    const raw = await this.orderIdLabel.textContent();
    const match = raw.match(/([a-f0-9]{24})/i);
    if (!match) throw new Error(`Could not parse order ID from: "${raw}"`);
    return match[1];
  }

  /**
   * Navigate to the order history page
   * 
   * @returns {Promise<void>}
   */
  async goToOrderHistory() {
    await this.viewOrdersButton.click();
  }
}

module.exports = { ConfirmationPage };