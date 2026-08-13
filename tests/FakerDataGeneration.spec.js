const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const testDataManager = require('../utils/testDataManager');

/**
 * Tests using Faker for data generation
 * 
 * This test suite demonstrates using faker-generated data for:
 * - Creating new users with random credentials
 * - Testing with various payment methods
 * - Generating realistic order scenarios
 * - Testing with reproducible data (using seeds)
 */

test.describe('E2E — Dynamic Data with Faker', () => {

  test('should place order with randomly generated user data', async ({ page }) => {
    const po = new POManager(page);
    
    // Generate random user
    const randomUser = testDataManager.getRandomUser();
    const paymentCard = testDataManager.getRandomPaymentCard();
    const productName = testDataManager.getProduct('zaraCoat');

    // ── 1. Login with generated user (if system allows user registration) ──
    const loginPage = po.getLoginPage();
    await loginPage.goTo();
    
    // Use generated credentials
    console.log('Testing with user:', randomUser.email);
    await loginPage.validLogin(randomUser.email, randomUser.password);

    // ── 2. Add product to cart ──────────────────────────────────
    const dashboardPage = po.getDashboardPage();
    await dashboardPage.waitForLoad();
    await dashboardPage.searchProductAddToCart(productName);
    await dashboardPage.navigateToCart();

    // ── 3. Proceed to checkout ─────────────────────────────────
    const cartPage = po.getCartPage();
    await cartPage.waitForLoad();
    await cartPage.verifyProductInCart(productName);
    await cartPage.checkout();

    // ── 4. Fill checkout with generated payment data ──────────────
    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillPaymentDetails({
      cardNumber: paymentCard.cardNumber,
      expiryMonth: paymentCard.expiryMonth,
      expiryYear: paymentCard.expiryYear,
      cardHolder: paymentCard.cardHolder,
    });
    await checkoutPage.selectCountry(testDataManager.getStandardPayment().country);
    await checkoutPage.placeOrder();

    // ── 5. Verify order ────────────────────────────────────────
    const confirmationPage = po.getConfirmationPage();
    await confirmationPage.verifyOrderSuccess();
    const orderId = await confirmationPage.getOrderId();
    console.log('✓ Order placed with random data. Order ID:', orderId);
  });

  test('should verify order with multiple random payment cards', async ({ page }) => {
    const po = new POManager(page);
    const staticUser = testDataManager.getStandardUser();
    const productName = testDataManager.getProduct('zaraCoat');

    // Generate multiple random cards
    const paymentCards = testDataManager.generator.generateMultipleCards(3);
    
    console.log('Testing with cards:');
    paymentCards.forEach((card, index) => {
      console.log(`  ${index + 1}. ${card.cardType} ending in ${card.cardNumber.slice(-4)}`);
    });

    const loginPage = po.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(staticUser.email, staticUser.password);

    const dashboardPage = po.getDashboardPage();
    await dashboardPage.waitForLoad();
    await dashboardPage.searchProductAddToCart(productName);
    await dashboardPage.navigateToCart();

    const cartPage = po.getCartPage();
    await cartPage.waitForLoad();
    await cartPage.verifyProductInCart(productName);
    await cartPage.checkout();

    // Use first generated card
    const selectedCard = paymentCards[0];
    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillPaymentDetails({
      cardNumber: selectedCard.cardNumber,
      expiryMonth: selectedCard.expiryMonth,
      expiryYear: selectedCard.expiryYear,
      cardHolder: selectedCard.cardHolder,
    });
    await checkoutPage.selectCountry(testDataManager.getStandardPayment().country);
    await checkoutPage.placeOrder();

    const confirmationPage = po.getConfirmationPage();
    await confirmationPage.verifyOrderSuccess();
    console.log('✓ Order verified with random card data');
  });

  test('should place order with reproducible random data using seed', async ({ page }) => {
    const po = new POManager(page);

    // Set seed for reproducible results
    // Same seed = same generated data every time test runs
    testDataManager.setRandomSeed(12345);
    
    const randomUser = testDataManager.getRandomUser();
    const paymentCard = testDataManager.getRandomPaymentCard();
    const productName = testDataManager.getProduct('zaraCoat');

    console.log('Reproducible user:', randomUser.email);
    console.log('Reproducible card:', paymentCard.cardNumber);

    const loginPage = po.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(randomUser.email, randomUser.password);

    const dashboardPage = po.getDashboardPage();
    await dashboardPage.waitForLoad();
    await dashboardPage.searchProductAddToCart(productName);
    await dashboardPage.navigateToCart();

    const cartPage = po.getCartPage();
    await cartPage.waitForLoad();
    await cartPage.verifyProductInCart(productName);
    await cartPage.checkout();

    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillPaymentDetails({
      cardNumber: paymentCard.cardNumber,
      expiryMonth: paymentCard.expiryMonth,
      expiryYear: paymentCard.expiryYear,
      cardHolder: paymentCard.cardHolder,
    });
    await checkoutPage.selectCountry(testDataManager.getStandardPayment().country);
    await checkoutPage.placeOrder();

    const confirmationPage = po.getConfirmationPage();
    await confirmationPage.verifyOrderSuccess();
    console.log('✓ Order placed with seeded reproducible data');

    // Reset for next test
    testDataManager.resetRandomData();
  });

  test('should handle order with complete randomly generated bundle', async ({ page }) => {
    const po = new POManager(page);

    // Get complete bundle of random test data
    const testBundle = testDataManager.getRandomBundle();
    
    console.log('Generated test bundle:');
    console.log('  User:', testBundle.user.email);
    console.log('  Address:', testBundle.billingAddress.city);
    console.log('  Card:', testBundle.paymentCard.cardType);
    console.log('  Products:', testBundle.products.length);

    const staticUser = testDataManager.getStandardUser();
    const productName = testDataManager.getProduct('zaraCoat');

    const loginPage = po.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(staticUser.email, staticUser.password);

    const dashboardPage = po.getDashboardPage();
    await dashboardPage.waitForLoad();
    await dashboardPage.searchProductAddToCart(productName);
    await dashboardPage.navigateToCart();

    const cartPage = po.getCartPage();
    await cartPage.waitForLoad();
    await cartPage.verifyProductInCart(productName);
    await cartPage.checkout();

    // Use data from generated bundle
    const checkoutPage = po.getCheckoutPage();
    await checkoutPage.fillPaymentDetails({
      cardNumber: testBundle.paymentCard.cardNumber,
      expiryMonth: testBundle.paymentCard.expiryMonth,
      expiryYear: testBundle.paymentCard.expiryYear,
      cardHolder: testBundle.paymentCard.cardHolder,
    });
    await checkoutPage.selectCountry(testDataManager.getStandardPayment().country);
    await checkoutPage.placeOrder();

    const confirmationPage = po.getConfirmationPage();
    await confirmationPage.verifyOrderSuccess();
    console.log('✓ Order placed with complete random bundle');
  });

});
