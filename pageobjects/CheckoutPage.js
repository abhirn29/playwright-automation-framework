const { expect } = require('@playwright/test');

/**
 * CheckoutPage - Handles payment and shipping information
 * 
 * This page object encapsulates all checkout-related interactions including
 * payment details, country selection, email verification, and order placement.
 */
class CheckoutPage {
  /**
   * Constructor
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.cardNumberInput = page.locator("input[value='4542 9931 9292 2293']");
    this.expiryMonthSelect = page.locator('select.ddl').nth(0);
    this.expiryYearSelect = page.locator('select.ddl').nth(1);
    this.cardHolderInput = page.locator("//div[@class='payment__info']//div[3]//div[1]//input[1]");
    this.countryInput = page.locator("[placeholder='Select Country']");
    this.countryDropdown = page.locator('.ta-results');
    this.emailLabel = page.locator("label[type='text']");
    this.placeOrderButton = page.locator('.action__submit');
  }

  /**
   * Fill in payment card details
   * 
   * @param {Object} details - Payment details object
   * @param {string} details.cardNumber - Credit card number
   * @param {string} details.expiryMonth - Card expiry month (MM)
   * @param {string} details.expiryYear - Card expiry year (YY)
   * @param {string} details.cardHolder - Cardholder name
   * @returns {Promise<void>}
   */
  async fillPaymentDetails({ cardNumber, expiryMonth, expiryYear, cardHolder }) {
    await this.cardNumberInput.fill(cardNumber);
    await this.expiryMonthSelect.selectOption(expiryMonth);
    await this.expiryYearSelect.selectOption(expiryYear);
    await this.cardHolderInput.fill(cardHolder);
  }

  /**
   * Select a country from the dropdown
   * 
   * @param {string} countryName - Full country name
   * @returns {Promise<void>}
   * @throws {Error} If country is not found in dropdown
   */
  async selectCountry(countryName) {
    await this.countryInput.pressSequentially(countryName.substring(0, 3).toLowerCase());
    await this.countryDropdown.waitFor({ state: 'visible' });

    const buttons = this.countryDropdown.locator('button');
    const count = await buttons.count();

    for (let i = 0; i < count; i++) {
      const text = await buttons.nth(i).textContent();
      if (text.trim() === countryName) {
        await buttons.nth(i).click();
        return;
      }
    }
    throw new Error(`Country "${countryName}" not found in dropdown`);
  }

  /**
   * Verify that the correct email is displayed on checkout
   * 
   * @param {string} expectedEmail - The expected email address
   * @returns {Promise<void>}
   */
  async verifyEmail(expectedEmail) {
    await expect(this.emailLabel).toHaveText(expectedEmail);
  }

  /**
   * Click the Place Order button to complete the order
   * 
   * @returns {Promise<void>}
   */
  async placeOrder() {
    await this.placeOrderButton.click();
  }
}

module.exports = { CheckoutPage };