const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const testData = require('../utils/testData.json');

/**
 * End-to-End Test Suite
 * Tests complete order flow from login to order verification
 */
test.describe('E2E — Complete Order Flow', () => {

  test('should successfully place an order with all payment details', async ({ page }) => {
    const po = new POManager(page);
    const { email, password } = testData.users.standard;
    const productToOrder = testData.products.zaraCoat;
    const { cardNumber, expiryMonth, expiryYear, cardHolder, country } = testData.payment;

    // ── 1. Login to application ───────────────────────────────────
    const loginPage = po.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(email, password);

    // ── 2. Browse and add product to cart ─────────────────────────
    const dashboardPage = po.getDashboardPage();
    await dashboardPage.waitForLoad();
    await dashboardPage.searchProductAddToCart(productToOrder);
    await dashboardPage.navigateToCart();

    // ── 3. Verify product in cart ─────────────────────────────────
    const cartPage = po.getCartPage();
    await cartPage.waitForLoad();
    await cartPage.verifyProductInCart(productToOrder);
    await cartPage.checkout();

    // ── 4. Enter payment and shipping details ─────────────────────
    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillPaymentDetails({
      cardNumber,
      expiryMonth,
      expiryYear,
      cardHolder
    });
    await checkoutPage.selectCountry(country);
    await checkoutPage.verifyEmail(email);
    await checkoutPage.placeOrder();

    // ── 5. Verify order confirmation ──────────────────────────────
    const confirmationPage = po.getConfirmationPage();
    await confirmationPage.verifyOrderSuccess();
    const orderId = await confirmationPage.getOrderId();
    console.log('✓ Order placed successfully. Order ID:', orderId);
    await confirmationPage.goToOrderHistory();

    // ── 6. Verify order appears in order history ──────────────────
    const ordersPage = po.getOrdersPage();
    await ordersPage.openOrderById(orderId);
    await ordersPage.verifyOrderIdOnDetailPage(orderId);
    console.log('✓ Order verified in order history');
  });

});