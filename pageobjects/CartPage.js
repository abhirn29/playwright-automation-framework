const { expect } = require('@playwright/test');

/**
 * CartPage - Handles shopping cart interactions
 * 
 * This page object manages operations on the shopping cart page,
 * including verifying items and proceeding to checkout.
 */
class CartPage {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('div li');
    this.checkoutButton = page.locator('text=Checkout');
  }

  /**
   * Wait for cart items to load
   * 
   * @returns {Promise<void>}
   */
  async waitForLoad() {
    await this.cartItems.first().waitFor({ state: 'visible' });
  }

  /**
   * Verify that a specific product is visible in the cart
   * 
   * @param {string} productName - The exact product name to verify
   * @returns {Promise<void>}
   */
  async verifyProductInCart(productName) {
    const item = this.page.locator(`h3:has-text('${productName}')`);
    await expect(item).toBeVisible();
  }

  /**
   * Click the checkout button
   * 
   * @returns {Promise<void>}
   */
  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };