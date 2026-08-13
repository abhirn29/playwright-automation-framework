const { faker } = require('@faker-js/faker');

/**
 * DataGenerator - Generates realistic fake data using Faker
 * 
 * Provides methods to generate consistent test data including:
 * - User credentials
 * - Payment information
 * - Product data
 * - Order information
 * 
 * Usage:
 * ```javascript
 * const generator = new DataGenerator();
 * const user = generator.generateUser();
 * const card = generator.generatePaymentCard();
 * ```
 */
class DataGenerator {
  /**
   * Generate a test user with email and password
   * 
   * @param {Object} options - Generation options
   * @param {string} options.email - Custom email (optional, generates if not provided)
   * @param {string} options.domain - Email domain (default: 'testautomation.com')
   * @returns {Object} User object with email and password
   */
  generateUser(options = {}) {
    const { domain = 'testautomation.com' } = options;
    
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: options.email || faker.internet.email({ provider: domain }),
      password: this.generatePassword(),
      phone: faker.phone.number('+1 (###) ###-####'),
      username: faker.internet.username(),
    };
  }

  /**
   * Generate a secure password
   * 
   * @param {number} length - Password length (default: 12)
   * @returns {string} Secure password with uppercase, lowercase, numbers, and special chars
   */
  generatePassword(length = 12) {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '@#$%^&*!';
    
    const allChars = uppercase + lowercase + numbers + special;
    let password = '';
    
    // Ensure at least one of each type
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];
    
    // Fill the rest
    for (let i = password.length; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Shuffle
    return password.split('').sort(() => Math.random() - 0.5).join('');
  }

  /**
   * Generate payment card information
   * 
   * @param {Object} options - Generation options
   * @param {string} options.cardType - Card type: 'visa', 'mastercard', 'amex' (default: 'visa')
   * @returns {Object} Payment card details
   */
  generatePaymentCard(options = {}) {
    const { cardType = 'visa' } = options;
    
    const cardMappings = {
      visa: { prefix: '4', length: 16 },
      mastercard: { prefix: '5', length: 16 },
      amex: { prefix: '3', length: 15 },
    };
    
    const config = cardMappings[cardType] || cardMappings.visa;
    
    // Generate card number
    let cardNumber = config.prefix;
    for (let i = 1; i < config.length; i++) {
      cardNumber += Math.floor(Math.random() * 10);
    }
    
    return {
      cardNumber: cardNumber.match(/.{1,4}/g).join(' '), // Format: XXXX XXXX XXXX XXXX
      cardType: cardType.toUpperCase(),
      expiryMonth: String(faker.number.int({ min: 1, max: 12 })).padStart(2, '0'),
      expiryYear: String(faker.date.future().getFullYear()).slice(-2),
      cvv: String(faker.number.int({ min: 100, max: 999 })),
      cardHolder: faker.person.fullName(),
    };
  }

  /**
   * Generate shipping/billing address
   * 
   * @returns {Object} Address information
   */
  generateAddress() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      streetAddress: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state({ abbreviated: true }),
      postalCode: faker.location.zipCode('#####'),
      country: faker.location.country(),
      phone: faker.phone.number('+1 (###) ###-####'),
    };
  }

  /**
   * Generate product information
   * 
   * @returns {Object} Product details
   */
  generateProduct() {
    const adjectives = ['Premium', 'Deluxe', 'Exclusive', 'Classic', 'Modern'];
    const types = ['Jacket', 'Coat', 'Shirt', 'Pants', 'Dress', 'Shoes', 'Hat'];
    
    return {
      name: `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${types[Math.floor(Math.random() * types.length)]}`,
      sku: faker.string.alphaNumeric({ length: 8 }).toUpperCase(),
      price: parseFloat((Math.random() * 300 + 20).toFixed(2)),
      quantity: faker.number.int({ min: 1, max: 10 }),
      description: faker.commerce.productDescription(),
    };
  }

  /**
   * Generate order information
   * 
   * @returns {Object} Order details
   */
  generateOrder() {
    return {
      orderId: faker.string.alphaNumeric({ length: 12 }).toUpperCase(),
      orderNumber: faker.string.numeric({ length: 8 }),
      orderDate: faker.date.past(),
      totalAmount: parseFloat((Math.random() * 500 + 50).toFixed(2)),
      status: faker.helpers.arrayElement(['pending', 'shipped', 'delivered', 'cancelled']),
      trackingNumber: faker.string.alphaNumeric({ length: 10 }).toUpperCase(),
    };
  }

  /**
   * Generate multiple unique users
   * 
   * @param {number} count - Number of users to generate
   * @param {Object} options - Generation options
   * @returns {Array} Array of user objects
   */
  generateMultipleUsers(count = 5, options = {}) {
    const users = [];
    for (let i = 0; i < count; i++) {
      users.push(this.generateUser(options));
    }
    return users;
  }

  /**
   * Generate multiple unique payment cards
   * 
   * @param {number} count - Number of cards to generate
   * @param {Object} options - Generation options
   * @returns {Array} Array of payment card objects
   */
  generateMultipleCards(count = 5, options = {}) {
    const cards = [];
    for (let i = 0; i < count; i++) {
      cards.push(this.generatePaymentCard(options));
    }
    return cards;
  }

  /**
   * Generate test data bundle with all necessary information
   * 
   * @returns {Object} Complete test data bundle
   */
  generateTestDataBundle() {
    return {
      user: this.generateUser(),
      billingAddress: this.generateAddress(),
      shippingAddress: this.generateAddress(),
      paymentCard: this.generatePaymentCard(),
      order: this.generateOrder(),
      products: [this.generateProduct(), this.generateProduct()],
    };
  }

  /**
   * Seed the faker instance for reproducible results
   * 
   * @param {number} seed - Seed value
   */
  setSeed(seed) {
    faker.seed(seed);
  }

  /**
   * Reset faker to generate new random data
   */
  reset() {
    faker.seed();
  }
}

module.exports = { DataGenerator };
