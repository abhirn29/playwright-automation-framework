const { expect } = require('@playwright/test');

/**
 * OrdersPage - Handles order history and order detail viewing
 * 
 * This page object manages interactions with the orders history page,
 * including opening orders by ID and verifying order details.
 */
class OrdersPage {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.ordersTable = page.locator('tbody');
    this.rows = page.locator('tbody tr');
  }

  /**
   * Wait for the orders table to load
   * 
   * @returns {Promise<void>}
   */
  async waitForLoad() {
    await this.ordersTable.waitFor({ state: 'visible' });
  }

  /**
   * Open an order by searching for its ID in the orders table
   * 
   * @param {string} orderId - The order ID to search for
   * @returns {Promise<void>}
   * @throws {Error} If order ID is not found in the table
   */
  async openOrderById(orderId) {
    await this.waitForLoad();

    const count = await this.rows.count();
    for (let i = 0; i < count; i++) {
      const rowOrderId = await this.rows.nth(i).locator('th').textContent();
      if (orderId.includes(rowOrderId.trim())) {
        await this.rows.nth(i).locator('button').first().click();
        return;
      }
    }
    throw new Error(`Order ID "${orderId}" not found in orders table`);
  }

  /**
   * Verify that the correct order ID is displayed on the order detail page
   * 
   * @param {string} orderId - The expected order ID
   * @returns {Promise<void>}
   */
  async verifyOrderIdOnDetailPage(orderId) {
    const detailId = this.page.locator('th').first();
    await detailId.waitFor({ state: 'visible' });
    const text = await detailId.textContent();
    expect(orderId.includes(text.trim())).toBeTruthy();
  }
}

module.exports = { OrdersPage };