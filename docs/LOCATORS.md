# Locator Best Practices

## Overview

Locators are selectors used to find elements on a page. Choosing good locators is crucial for stable, maintainable tests.

## Locator Priority

Use these in order of preference:

### 1. ✅ Test IDs (Best)
```javascript
// Most stable - designed specifically for testing
page.locator('[data-testid="login-button"]')
page.locator('[data-qa="product-card"]')
```

### 2. ✅ Role-Based Locators
```javascript
// Semantic, accessible, reliable
page.locator('button[name="Login"]')
page.locator('input[placeholder="Email"]')
page.locator('a[href="/orders"]')
```

### 3. ✅ ID Selectors
```javascript
// Simple and direct
page.locator('#userEmail')
page.locator('#loginButton')
```

### 4. ✅ Class with Context
```javascript
// Use classes with parent context
page.locator('.payment-form input[name="cardNumber"]')
page.locator('.cart-item:has-text("Product Name")')
```

### 5. ⚠️ XPath (Use Sparingly)
```javascript
// Last resort - brittle and slow
page.locator('//div[@class="payment__info"]//input[1]')
```

### 6. ❌ Generic Class/Tag (Avoid)
```javascript
// Too generic - will break easily
page.locator('.button')  // Which button?
page.locator('div')      // Which div?
page.locator('button:nth-child(3)')  // Depends on DOM order
```

## Common Locator Patterns

### Text-Based Selectors
```javascript
// Exact text match
page.locator('button:has-text("Submit")')
page.locator('h1:has-text("Order Confirmation")')

// Partial text match
page.locator('text=Add To Cart')
page.locator('text=/Error.*occurred/')
```

### Attribute-Based Selectors
```javascript
// Exact attribute
page.locator('button[value="Login"]')
page.locator('input[type="email"]')

// Attribute contains
page.locator('a[href*="/dashboard"]')
page.locator('button[class*="primary"]')

// Attribute starts with
page.locator('button[class^="btn-"]')
```

### Combining Selectors
```javascript
// AND condition
page.locator('select.ddl')  // select element with ddl class
page.locator('input[type="text"][required]')  // text input that's required

// OR condition
page.locator('button, a[role="button"]')  // buttons or elements with button role
```

### Pseudo-Selectors
```javascript
// First/Last
page.locator('.card-body b').first()
page.locator('tr').last()

// nth-child (use with caution)
page.locator('select.ddl').nth(0)  // First select with ddl class
page.locator('select.ddl').nth(1)  // Second select with ddl class

// nth-of-type (more stable)
page.locator('select').nth(0)  // First select, any class
```

### Parent-Child Relationships
```javascript
// Has-text
page.locator('h3:has-text("ZARA COAT 3")')
page.locator('tr:has-text("Order ID")')

// Has (any descendant)
page.locator('div:has(span.error)')
page.locator('form:has(button[type="submit"])')

// > for direct child
page.locator('div.payment-form > input')
```

## Anti-Patterns to Avoid

### ❌ Brittle: Nth-Child with No Context
```javascript
// AVOID - depends on HTML structure
page.locator('div > div > div > button')  // Which button?
page.locator('body > div:nth-child(3) > button:nth-child(2)')  // Very fragile
```

### ❌ Brittle: Index-Based
```javascript
// AVOID - if new elements are added, indices change
page.locator('.card-body').nth(2)  // What if a card is added?
page.locator('button').nth(0)  // Which button is this?
```

### ❌ Slow: Complex XPath
```javascript
// AVOID - XPath is slower and harder to maintain
page.locator('//div[contains(@class, "payment")]//form[1]//input[starts-with(@id, "card")]')
```

### ❌ Fragile: Non-Unique Selectors
```javascript
// AVOID - multiple elements may match
page.locator('.btn')  // Which button?
page.locator('p')     // Which paragraph?
```

## Testing Your Locators

### In Browser Console
```javascript
// Find what your locator matches
document.querySelectorAll('[data-testid="login-button"]')  // Should return 1
document.querySelectorAll('.card-body')  // Returns all product cards
```

### In Playwright Inspector
```bash
npm run test:debug
```
Then test locators in the inspector panel before committing.

## Example: E-commerce Product Card

```html
<div class="product-card" data-testid="product-123">
  <h3>ZARA COAT 3</h3>
  <p class="price">$99.99</p>
  <button class="btn-primary" data-testid="add-to-cart">Add To Cart</button>
</div>
```

### Good Locators (in order of preference)
```javascript
// Best - specific test ID
page.locator('[data-testid="product-123"]')

// Good - test ID for button
page.locator('[data-testid="add-to-cart"]')

// Good - text-based with context
page.locator('[class="product-card"]:has-text("ZARA COAT 3")')

// OK - class with specificity
page.locator('.product-card:has(h3:has-text("ZARA COAT 3"))')
```

### Bad Locators (avoid these)
```javascript
// Too generic
page.locator('.card')
page.locator('button')  // Which button?

// Index-dependent
page.locator('.product-card').nth(2)

// Brittle structure
page.locator('div > div > div > button')
```

## Performance Tips

1. **Be Specific**: Narrow selector scope = faster matching
   ```javascript
   // Slower - searches entire page
   page.locator('button:has-text("Add To Cart")')
   
   // Faster - limits search scope
   page.locator('.product-card').locator('button:has-text("Add To Cart")')
   ```

2. **Avoid Complex XPath**: Use CSS when possible
   ```javascript
   // Slower
   page.locator('//div[@class="payment-form"]//input[@type="text"]')
   
   // Faster
   page.locator('.payment-form input[type="text"]')
   ```

3. **Cache Locators**: Store in page object
   ```javascript
   // Good - defined once in constructor
   this.submitButton = page.locator('[data-testid="submit"]');
   
   // Bad - redefined each time
   async submit() {
     const button = page.locator('[data-testid="submit"]');
   }
   ```

## Cheat Sheet

```javascript
// By Test ID
page.locator('[data-testid="id"]')

// By ID
page.locator('#elementId')

// By Class
page.locator('.className')

// By Attribute
page.locator('[attribute="value"]')
page.locator('[attribute*="contains"]')
page.locator('[attribute^="starts"]')
page.locator('[attribute$="ends"]')

// By Text
page.locator(':has-text("text")')
page.locator('text=Exact text')

// By Role
page.locator('button[role="button"]')

// Multiple Conditions
page.locator('.class[id="id"]:has-text("text")')

// Parent/Child Relationships
page.locator('.parent > .child')
page.locator('.parent .descendant')
page.locator(':has(> .child)')

// Pseudo-Selectors
page.locator('.items').first()
page.locator('.items').last()
page.locator('.items').nth(0)
```
