const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const testData = require('../utils/testData.json');

test.describe('E2E — Order Flow', () => {

  test('should place an order and verify it in order history', async ({ page }) => {
    const po = new POManager(page);
    const { email, password } = testData.users.standard;
    const { cardNumber, expiryMonth, expiryYear, cardHolder, country } = testData.payment;

    // ── 1. Login ──────────────────────────────────────────────────
    const loginPage = po.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(email, password);

    // ── 2. Add product to cart ────────────────────────────────────
    const dashboardPage = po.getDashboardPage();
    await dashboardPage.searchProductAddToCart(testData.products.zaraCoat);
    await dashboardPage.navigateToCart();

    // ── 3. Verify cart ────────────────────────────────────────────
    const cartPage = po.getCartPage();
    await cartPage.waitForLoad();
    await cartPage.verifyProductInCart(testData.products.zaraCoat);
    await cartPage.checkout();

    // ── 4. Fill checkout details ──────────────────────────────────
    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillPaymentDetails({ cardNumber, expiryMonth, expiryYear, cardHolder });
    await checkoutPage.selectCountry(country);
    await checkoutPage.verifyEmail(email);
    await checkoutPage.placeOrder();

    // ── 5. Confirm order ──────────────────────────────────────────
    const confirmationPage = po.getConfirmationPage();
    await confirmationPage.verifyOrderSuccess();
    const orderId = await confirmationPage.getOrderId();
    console.log('Placed Order ID:', orderId);
    await confirmationPage.goToOrderHistory();

    // ── 6. Verify order in history ────────────────────────────────
    const ordersPage = po.getOrdersPage();
    await ordersPage.openOrderById(orderId);
    await ordersPage.verifyOrderIdOnDetailPage(orderId);
  });

});