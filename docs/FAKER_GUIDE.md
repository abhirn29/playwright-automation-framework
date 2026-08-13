# Faker Data Generation Guide

## Overview

This framework integrates **@faker-js/faker** for generating realistic, randomized test data. Faker helps create:

- ✅ **Realistic test data** — Names, emails, addresses, phone numbers
- ✅ **Varied scenarios** — Test with different data each run
- ✅ **Reproducible tests** — Use seeds for consistent results when needed
- ✅ **Automated data creation** — No manual data setup
- ✅ **Edge case testing** — Generate diverse payment cards, addresses, etc.

## Installation

Already included! Faker is installed as a dev dependency:

```bash
npm install --save-dev @faker-js/faker
```

## Core Components

### 1. DataGenerator Class (`utils/dataGenerator.js`)

Generates realistic fake data using Faker.

**Available Methods:**

```javascript
const { DataGenerator } = require('../utils/dataGenerator');
const generator = new DataGenerator();

// Generate users
generator.generateUser()                    // Single user
generator.generateMultipleUsers(5)          // 5 different users

// Generate payment data
generator.generatePaymentCard()             // Visa by default
generator.generatePaymentCard({ cardType: 'mastercard' })
generator.generateMultipleCards(3)          // 3 different cards

// Generate addresses
generator.generateAddress()                 // Random address

// Generate products
generator.generateProduct()                 // Random product

// Generate orders
generator.generateOrder()                   // Random order

// Generate complete bundle
generator.generateTestDataBundle()          // All data together

// Control randomness
generator.setSeed(12345)                    // Reproducible results
generator.reset()                           // Generate new random data
```

### 2. TestDataManager (`utils/testDataManager.js`)

Combines static and dynamic data, providing a unified interface.

```javascript
const testDataManager = require('../utils/testDataManager');

// Static data - always the same (for regression tests)
testDataManager.getStandardUser()           // Known credentials
testDataManager.getProduct('zaraCoat')      // Known product
testDataManager.getStandardPayment()        // Known payment

// Dynamic data - random each time (for variety)
testDataManager.getRandomUser()             // Random user
testDataManager.getRandomPaymentCard()      // Random card
testDataManager.getRandomBundle()           // Everything random

// Control randomness
testDataManager.setRandomSeed(12345)        // Reproducible
testDataManager.resetRandomData()           // New random data
```

## Usage Examples

### Example 1: Random User Credentials

```javascript
const testDataManager = require('../utils/testDataManager');

test('register new user', async ({ page }) => {
  const randomUser = testDataManager.getRandomUser();
  
  console.log('Email:', randomUser.email);        // random@testautomation.com
  console.log('Password:', randomUser.password);  // Secure password with uppercase, lowercase, numbers, special chars
  console.log('Phone:', randomUser.phone);        // +1 (555) 123-4567
  
  await page.locator('#email').fill(randomUser.email);
  await page.locator('#password').fill(randomUser.password);
  await page.locator('#register').click();
});
```

### Example 2: Multiple Payment Cards

```javascript
test('test checkout with different cards', async ({ page }) => {
  const cards = testDataManager.generator.generateMultipleCards(3);
  
  for (const card of cards) {
    console.log(`Testing ${card.cardType}: ${card.cardNumber}`);
    
    await fillPaymentForm({
      cardNumber: card.cardNumber,
      expiry: `${card.expiryMonth}/${card.expiryYear}`,
      cvv: card.cvv,
      holder: card.cardHolder,
    });
    
    await submitOrder();
    await verifySuccess();
    await clearForm();
  }
});
```

### Example 3: Reproducible Test (Always Same Data)

```javascript
test('order flow with reproducible data', async ({ page }) => {
  // Set seed - same seed = same data every run
  testDataManager.setRandomSeed(42);
  
  const user = testDataManager.getRandomUser();
  const card = testDataManager.getRandomPaymentCard();
  
  // First run: generates user1 and card1 (seed 42)
  // Second run: generates same user1 and card1 (seed 42)
  // Third run: generates same user1 and card1 (seed 42)
  
  // ... test code ...
  
  testDataManager.resetRandomData();  // Reset for next test
});
```

### Example 4: Complete Data Bundle

```javascript
test('order with complete random data', async ({ page }) => {
  const bundle = testDataManager.getRandomBundle();
  
  // Access all generated data
  const { user, billingAddress, shippingAddress, paymentCard, products, order } = bundle;
  
  console.log('User:', user.firstName, user.lastName);
  console.log('Email:', user.email);
  console.log('Address:', billingAddress.streetAddress, billingAddress.city);
  console.log('Card:', paymentCard.cardNumber);
  console.log('Order Total:', order.totalAmount);
});
```

### Example 5: Direct Generator Usage

```javascript
const { DataGenerator } = require('../utils/dataGenerator');

test('custom data generation', async ({ page }) => {
  const generator = new DataGenerator();
  
  // Generate specific types of data
  const address = generator.generateAddress();
  const product = generator.generateProduct();
  const order = generator.generateOrder();
  
  console.log(`
    Address: ${address.streetAddress}, ${address.city}, ${address.state}
    Product: ${product.name} - $${product.price}
    Order #${order.orderNumber} - Status: ${order.status}
  `);
});
```

## Faker Methods Reference

### User Generation

```javascript
const user = generator.generateUser();
/* Output:
{
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@testautomation.com",
  password: "P@ssw0rd!x8K",
  phone: "+1 (555) 123-4567",
  username: "john_doe_2023"
}
*/
```

**Options:**
```javascript
const user = generator.generateUser({
  email: 'custom@example.com',        // Override email
  domain: 'mycompany.com'             // Custom domain
});
```

### Password Generation

```javascript
const password = generator.generatePassword(16);  // 16 character password
// Output: "A1b@C2d#E3f$G4h%"  (always has uppercase, lowercase, numbers, special chars)
```

### Payment Card Generation

```javascript
const card = generator.generatePaymentCard({ cardType: 'mastercard' });
/* Output:
{
  cardNumber: "5342 1234 5678 9012",
  cardType: "MASTERCARD",
  expiryMonth: "09",
  expiryYear: "25",
  cvv: "123",
  cardHolder: "Jane Smith"
}
*/
```

**Supported Card Types:**
- `'visa'` (default) - Starts with 4
- `'mastercard'` - Starts with 5
- `'amex'` - Starts with 3, 15 digits

### Address Generation

```javascript
const address = generator.generateAddress();
/* Output:
{
  firstName: "Michael",
  lastName: "Johnson",
  streetAddress: "123 Main St",
  city: "New York",
  state: "NY",
  postalCode: "10001",
  country: "United States",
  phone: "+1 (555) 987-6543"
}
*/
```

### Product Generation

```javascript
const product = generator.generateProduct();
/* Output:
{
  name: "Premium Jacket",
  sku: "ABC12345",
  price: 89.99,
  quantity: 3,
  description: "High-quality durable product..."
}
*/
```

### Order Generation

```javascript
const order = generator.generateOrder();
/* Output:
{
  orderId: "ORD123ABC456",
  orderNumber: "87654321",
  orderDate: Date object,
  totalAmount: 299.99,
  status: "shipped",
  trackingNumber: "TRK123ABC45"
}
*/
```

## Static vs Dynamic Data

### Use Static Data When:
- ✅ Testing regression (consistent behavior)
- ✅ Credentials are known/pre-registered
- ✅ Testing specific workflows
- ✅ Comparing against expected results

```javascript
const user = testDataManager.getStandardUser();  // Always: abhirn@gmail.com, Abhi@980
```

### Use Dynamic Data When:
- ✅ Testing new user registration
- ✅ Testing with varied payment methods
- ✅ Testing edge cases
- ✅ Load testing
- ✅ Ensuring tests aren't brittle

```javascript
const user = testDataManager.getRandomUser();  // Different every run
```

## Combining Static and Dynamic

```javascript
test('order with mixed data', async ({ page }) => {
  // Use known user (static)
  const user = testDataManager.getStandardUser();
  
  // Use random payment (dynamic)
  const card = testDataManager.getRandomPaymentCard();
  
  // Use known product (static)
  const product = testDataManager.getProduct('zaraCoat');
  
  // Test with mix of known and varied data
  await login(user.email, user.password);
  await addToCart(product);
  await checkout(card);
});
```

## Seeds for Reproducibility

When you need random data but want reproducible runs:

```javascript
test('reproducible random test', async ({ page }) => {
  // Seed with any number - same seed always produces same data
  testDataManager.setRandomSeed(42);
  
  const user1 = testDataManager.getRandomUser();
  const card1 = testDataManager.getRandomPaymentCard();
  
  console.log(user1.email);  // john.doe@testautomation.com
  
  testDataManager.resetRandomData();
  
  // Later...
  testDataManager.setRandomSeed(42);  // Use same seed
  const user2 = testDataManager.getRandomUser();
  
  console.log(user2.email);  // john.doe@testautomation.com (SAME!)
});
```

### Seed Use Cases:
- CI/CD pipelines - ensure consistent test results
- Bug reproduction - generate same data to confirm fix
- Performance testing - consistent data for benchmarking
- A/B testing - same conditions for both branches

## Performance Considerations

### Caching Generated Data

```javascript
// ❌ Bad - generates new data for each assertion
test('verify address', async ({ page }) => {
  const address1 = generator.generateAddress();
  const address2 = generator.generateAddress();
  expect(address1).not.toBe(address2);  // Different every time
});

// ✅ Good - generate once, use multiple times
test('verify address', async ({ page }) => {
  const address = generator.generateAddress();
  await fillBillingAddress(address);
  await fillShippingAddress(address);
  await expect(billingMatches(address)).toBeTruthy();
});
```

### Batch Generation

```javascript
// ✅ Good - generate all data upfront
const users = testDataManager.generator.generateMultipleUsers(100);
const cards = testDataManager.generator.generateMultipleCards(50);

test.describe('bulk operations', () => {
  users.forEach((user, idx) => {
    test(`create user ${idx}`, async ({ page }) => {
      // Use pre-generated user
      await createUser(user);
    });
  });
});
```

## Common Patterns

### Data-Driven Tests

```javascript
const users = testDataManager.generator.generateMultipleUsers(5);

test.describe('user registration', () => {
  users.forEach((user) => {
    test(`register ${user.email}`, async ({ page }) => {
      await registerUser(user);
      await verifyEmailSent(user.email);
    });
  });
});
```

### Testing Error Scenarios

```javascript
test('handle invalid card', async ({ page }) => {
  const card = testDataManager.getRandomPaymentCard();
  const invalidCard = {
    ...card,
    cardNumber: '0000 0000 0000 0000',  // Invalid
  };
  
  await fillPayment(invalidCard);
  await expect(errorMessage).toContain('Invalid card');
});
```

### A/B Testing with Same Data

```javascript
test('compare checkout flows', async ({ browser }) => {
  const testData = testDataManager.getRandomBundle();
  testDataManager.setRandomSeed(99);  // Lock seed
  
  // Test flow A
  const context1 = await browser.newContext();
  await testFlowA(context1, testData);
  
  // Test flow B with same data
  testDataManager.setRandomSeed(99);  // Reset to same seed
  const context2 = await browser.newContext();
  const testData2 = testDataManager.getRandomBundle();
  await testFlowB(context2, testData2);
  
  // Both flows tested with identical data
});
```

## Troubleshooting

### Data Not Changing

```javascript
// ❌ Problem: Seed is set and never reset
testDataManager.setRandomSeed(42);
const user1 = testDataManager.getRandomUser();
const user2 = testDataManager.getRandomUser();  // SAME as user1!

// ✅ Solution: Reset between tests
testDataManager.setRandomSeed(42);
const user1 = testDataManager.getRandomUser();
testDataManager.resetRandomData();
const user2 = testDataManager.getRandomUser();  // Different
```

### Invalid Card Numbers

```javascript
// Faker generates valid card formats but may not pass real payment processors
// For testing payment validation logic:
const card = testDataManager.getRandomPaymentCard();
// card.cardNumber format is valid (proper length, starts with correct digit)
// but won't charge real money (test/dummy numbers)
```

### Password Not Meeting Requirements

```javascript
// If your app has specific password requirements:
const generator = new DataGenerator();
const password = generator.generatePassword(16);
// Always contains: UPPERCASE + lowercase + numbers + special chars
// Adjust length as needed: generatePassword(20), generatePassword(12)
```

## Best Practices

1. **Use Static Data for Regression** — Ensures consistent results for known scenarios
2. **Use Dynamic Data for Coverage** — Tests edge cases and varied inputs
3. **Set Seeds in CI/CD** — Makes builds reproducible and debuggable
4. **Document Test Data Strategy** — Mark if test uses static or dynamic data
5. **Cache Generated Data** — Generate once, reuse in test
6. **Reset Between Tests** — Avoid data leaking between test runs
7. **Combine Both Approaches** — Use known user with random payment, etc.

## Real-World Examples

See `tests/FakerDataGeneration.spec.js` for comprehensive examples including:
- Random user registration
- Multiple payment cards testing
- Seeded reproducible tests
- Complete data bundles

Run these examples:
```bash
npm test -- tests/FakerDataGeneration.spec.js
```

## Additional Resources

- [Faker.js Documentation](https://fakerjs.dev/)
- [Faker API Reference](https://fakerjs.dev/api/)
- [Seeding for Reproducibility](https://fakerjs.dev/guide/seeding.html)
