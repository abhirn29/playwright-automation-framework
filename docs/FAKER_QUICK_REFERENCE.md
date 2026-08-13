# Faker Quick Reference

## Installation (Already Done ✅)

```bash
npm install --save-dev @faker-js/faker
```

## Import

```javascript
const testDataManager = require('../utils/testDataManager');
// OR for direct generator access:
const { DataGenerator } = require('../utils/dataGenerator');
```

## One-Line Usage Examples

```javascript
// Static data (consistent)
testDataManager.getStandardUser()           // → { email: 'abhirn@gmail.com', password: '...' }
testDataManager.getStandardPayment()        // → { cardNumber: '4542...', ... }
testDataManager.getProduct('zaraCoat')      // → 'ZARA COAT 3'

// Dynamic data (random)
testDataManager.getRandomUser()             // → { email: 'random@...', password: '...', ... }
testDataManager.getRandomPaymentCard()      // → { cardNumber: '...', cardType: 'VISA', ... }
testDataManager.getRandomBundle()           // → { user, billingAddress, shippingAddress, ... }

// Direct generator
testDataManager.generator.generateUser()    // → Full user object with firstName, lastName, etc.
testDataManager.generator.generateAddress() // → Full address object
testDataManager.generator.generateProduct() // → Full product object
testDataManager.generator.generateOrder()   // → Full order object

// Batch generation
testDataManager.generator.generateMultipleUsers(5)
testDataManager.generator.generateMultipleCards(3)

// Control randomness
testDataManager.setRandomSeed(42)           // Same data every run (reproducible)
testDataManager.resetRandomData()           // Back to random
```

## Common Test Patterns

### Pattern 1: Random User Test

```javascript
test('register new user', async ({ page }) => {
  const user = testDataManager.getRandomUser();
  
  await page.locator('#email').fill(user.email);
  await page.locator('#password').fill(user.password);
  await page.locator('#phone').fill(user.phone);
  await page.locator('#register').click();
});
```

### Pattern 2: Reproducible Test (CI/CD)

```javascript
test('order flow - reproducible', async ({ page }) => {
  testDataManager.setRandomSeed(99);  // CI pipeline uses fixed seed
  
  const user = testDataManager.getRandomUser();
  const card = testDataManager.getRandomPaymentCard();
  
  // ... test code ...
  
  testDataManager.resetRandomData();
});
```

### Pattern 3: Mixed Static & Dynamic

```javascript
test('checkout flow', async ({ page }) => {
  const user = testDataManager.getStandardUser();  // Known user
  const card = testDataManager.getRandomPaymentCard();  // Random card
  
  await login(user.email, user.password);
  await checkout(card);
});
```

### Pattern 4: Data-Driven Test

```javascript
const cards = testDataManager.generator.generateMultipleCards(5);

cards.forEach((card) => {
  test(`checkout with ${card.cardType}`, async ({ page }) => {
    await addToCart('Product');
    await fillPayment(card);
    await verifySuccess();
  });
});
```

### Pattern 5: Complete Bundle

```javascript
test('full order with all random data', async ({ page }) => {
  const { user, billingAddress, shippingAddress, paymentCard, products } = testDataManager.getRandomBundle();
  
  await fillUser(user);
  await fillBilling(billingAddress);
  await fillShipping(shippingAddress);
  await fillPayment(paymentCard);
  products.forEach(p => await addToCart(p));
});
```

## Generated Data Examples

### User Object
```javascript
{
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@testautomation.com",
  password: "A1b@C2d#E3f$",
  phone: "+1 (555) 123-4567",
  username: "john_doe_2023"
}
```

### Payment Card
```javascript
{
  cardNumber: "4234 1234 5678 9012",
  cardType: "VISA",
  expiryMonth: "09",
  expiryYear: "25",
  cvv: "123",
  cardHolder: "Jane Smith"
}
```

### Address
```javascript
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
```

### Product
```javascript
{
  name: "Premium Jacket",
  sku: "ABC12345",
  price: 89.99,
  quantity: 3,
  description: "High-quality durable product..."
}
```

### Order
```javascript
{
  orderId: "ORD123ABC456",
  orderNumber: "87654321",
  orderDate: Date,
  totalAmount: 299.99,
  status: "shipped",
  trackingNumber: "TRK123ABC45"
}
```

## File Reference

| File | Purpose |
|------|---------|
| `utils/dataGenerator.js` | DataGenerator class with all generation methods |
| `utils/testDataManager.js` | Unified interface combining static + dynamic data |
| `tests/FakerDataGeneration.spec.js` | Complete working examples |
| `docs/FAKER_GUIDE.md` | Comprehensive guide with advanced patterns |
| `docs/GETTING_STARTED.md` | General framework tutorial |

## Pro Tips

1. **Use static for regression**, dynamic for variety
2. **Set seed in CI/CD** for reproducible builds
3. **Cache generated data** in test variables
4. **Generate once**, reuse across test
5. **Reset after each test** to avoid data leaking
6. **Combine approaches** — known user + random card

## Running Faker Examples

```bash
# Run all faker tests
npm test -- tests/FakerDataGeneration.spec.js

# Run specific faker test
npm test -- tests/FakerDataGeneration.spec.js --grep "random user"

# Run with debug
npm run test:debug -- tests/FakerDataGeneration.spec.js
```

## Troubleshooting

**Problem:** Same data on every run
```javascript
// ❌ Seed is locked
testDataManager.setRandomSeed(42);
const user1 = testDataManager.getRandomUser();
const user2 = testDataManager.getRandomUser();  // SAME as user1

// ✅ Reset between data
testDataManager.resetRandomData();
const user2 = testDataManager.getRandomUser();  // Different
```

**Problem:** Card number format incorrect
```javascript
// All card numbers are properly formatted and valid
const card = testDataManager.getRandomPaymentCard();
// cardNumber: "4234 1234 5678 9012" ✅ (valid Visa format)
```

**Problem:** Need custom card type
```javascript
const amexCard = testDataManager.getRandomPaymentCard({ cardType: 'amex' });
// Options: 'visa' (default), 'mastercard', 'amex'
```

## More Info

- See **[docs/FAKER_GUIDE.md](../docs/FAKER_GUIDE.md)** for complete documentation
- See **[tests/FakerDataGeneration.spec.js](../tests/FakerDataGeneration.spec.js)** for working examples
- Visit **[Faker.js docs](https://fakerjs.dev/)** for more methods

---

**Ready to use Faker in your tests?** Start with the examples above! 🎉
