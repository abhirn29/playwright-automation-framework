/**
 * DashboardPage - Handles product browsing and cart interactions
 * 
 * This page object encapsulates locators and methods for searching products,
 * adding items to cart, and navigating to the cart.
 */
class DashboardPage {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card-body');
    this.productsText = page.locator('.card-body b');
    this.cart = page.locator("[routerlink*='/dashboard/cart']");
  }

  /**
   * Wait for products to load on the dashboard
   * 
   * @returns {Promise<void>}
   */
  async waitForLoad() {
    await this.products.first().waitFor({ state: 'visible' });
  }

  /**
   * Search for a product by name and add it to cart
   * 
   * @param {string} productName - Exact product name to search for
   * @returns {Promise<void>}
   * @throws {Error} If product is not found on the dashboard
   */
  async searchProductAddToCart(productName) {
    await this.waitForLoad();

    const count = await this.products.count();
    for (let i = 0; i < count; i++) {
      const title = await this.products.nth(i).locator('b').textContent();
      if (title.trim() === productName) {
        await this.products.nth(i).locator('text=Add To Cart').click();
        return;
      }
    }
    throw new Error(`Product "${productName}" not found on the dashboard`);
  }

  /**
   * Navigate to the shopping cart
   * 
   * @returns {Promise<void>}
   */
  async navigateToCart() {
    await this.cart.click();
  }
}

module.exports = { DashboardPage };