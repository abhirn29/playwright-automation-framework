const { DataGenerator } = require('./dataGenerator');

/**
 * Predefined test data for standard test scenarios
 * Mix of static data for consistency and dynamic generation for variety
 */

// Static test data for reproducible tests
const staticTestData = {
  users: {
    standard: {
      email: 'abhirn@gmail.com',
      password: 'Abhi@980',
    },
    alternate: {
      email: 'testuser@gmail.com',
      password: 'Test@123',
    },
  },
  products: {
    zaraCoat: 'ZARA COAT 3',
    adidas: 'ADIDAS ORIGINAL',
    iphone: 'iphone 13 pro',
  },
  payment: {
    cardNumber: '4542 9931 9292 2293',
    expiryMonth: '09',
    expiryYear: '07',
    cardHolder: 'Abhishek Tiwari',
    country: 'India',
  },
};

// Dynamic data generator instance
const dataGenerator = new DataGenerator();

/**
 * Test data with both static and dynamic options
 * 
 * Usage:
 * - Use staticTestData for consistent, reproducible tests
 * - Use dataGenerator for randomized, varied test scenarios
 */
module.exports = {
  // Static data - use for regression tests needing consistency
  static: staticTestData,

  // Dynamic data generator - use for variety and edge case testing
  generator: dataGenerator,

  /**
   * Get standard user credentials (static - reproducible)
   */
  getStandardUser() {
    return staticTestData.users.standard;
  },

  /**
   * Get random user from generator (dynamic - varied)
   */
  getRandomUser() {
    return dataGenerator.generateUser();
  },

  /**
   * Get specific product name
   */
  getProduct(productKey) {
    return staticTestData.products[productKey] || 'ZARA COAT 3';
  },

  /**
   * Get standard payment details (static)
   */
  getStandardPayment() {
    return staticTestData.payment;
  },

  /**
   * Get random payment card (dynamic)
   */
  getRandomPaymentCard() {
    return dataGenerator.generatePaymentCard();
  },

  /**
   * Get complete test data bundle with random values
   */
  getRandomBundle() {
    return dataGenerator.generateTestDataBundle();
  },

  /**
   * Set seed for reproducible random data
   */
  setRandomSeed(seed) {
    dataGenerator.setSeed(seed);
  },

  /**
   * Reset random data generator
   */
  resetRandomData() {
    dataGenerator.reset();
  },

  // Direct access to generator for custom usage
  DataGenerator,
};
