# Playwright Interview Preparation Scripts

This repository contains comprehensive Playwright test scripts designed to help you prepare for technical interviews. Each file covers different aspects of Playwright testing that are commonly discussed in interviews.

## 📁 File Structure

### 1. `basic-navigation.spec.js`
**Interview Topics Covered:**
- Page navigation and URL handling
- Element selection strategies (CSS selectors, text, role-based)
- Basic assertions and expectations
- Different locator methods

**Key Concepts:**
- `page.goto()` for navigation
- Multiple locator strategies: `page.locator()`, `page.getByRole()`, `page.locator('text=')`
- Assertions with `expect()`
- URL and title verification

### 2. `form-handling.spec.js`
**Interview Topics Covered:**
- Form interactions (input fields, checkboxes, dropdowns)
- File uploads
- Form validation and submission
- Different input types handling

**Key Concepts:**
- `page.fill()` vs `page.type()`
- Checkbox and radio button interactions
- Dropdown selection methods
- File upload with `page.setInputFiles()`

### 3. `async-waits.spec.js`
**Interview Topics Covered:**
- Handling dynamic content and AJAX
- Different wait strategies
- Timeout handling
- Network request waiting

**Key Concepts:**
- `page.waitForSelector()`
- `page.waitForResponse()`
- `page.waitForFunction()`
- Custom wait conditions
- Timeout configuration

### 4. `page-object-model.spec.js`
**Interview Topics Covered:**
- Design patterns in test automation
- Code organization and reusability
- Inheritance in Page Object Model
- Maintainable test structure

**Key Concepts:**
- Page Object Model implementation
- Class-based page representations
- Inheritance with BasePage
- Encapsulation of page elements and actions

### 5. `api-testing.spec.js`
**Interview Topics Covered:**
- API testing with Playwright
- Request/Response handling
- API mocking and interception
- Different HTTP methods

**Key Concepts:**
- `request.get()`, `request.post()`, `request.put()`, `request.delete()`
- Response validation
- Request headers and authentication
- API mocking with `page.route()`

### 6. `advanced-scenarios.spec.js`
**Interview Topics Covered:**
- Complex browser interactions
- Multi-tab/window handling
- iFrame interactions
- Mobile testing
- Performance testing

**Key Concepts:**
- Multiple browser contexts
- Drag and drop operations
- Keyboard interactions
- File downloads
- Alert and dialog handling
- Mobile device emulation

## 🎯 Common Interview Questions & Answers

### Q: What are the different ways to locate elements in Playwright?
**A:** Playwright offers multiple locator strategies:
```javascript
// CSS Selector
page.locator('#username')
page.locator('.button-class')

// Text-based
page.locator('text=Login')
page.getByText('Login')

// Role-based
page.getByRole('button', { name: 'Submit' })

// Attribute-based
page.locator('[data-testid="submit-btn"]')

// XPath
page.locator('xpath=//button[@type="submit"]')
```

### Q: How do you handle dynamic content in Playwright?
**A:** Use various wait strategies:
```javascript
// Wait for element to be visible
await expect(page.locator('#dynamic-content')).toBeVisible();

// Wait for specific selector
await page.waitForSelector('#loading', { state: 'hidden' });

// Wait for network response
await page.waitForResponse(response => response.url().includes('/api/data'));

// Custom wait condition
await page.waitForFunction(() => document.querySelector('#content').textContent.includes('Loaded'));
```

### Q: Explain the Page Object Model pattern.
**A:** POM is a design pattern that:
- Encapsulates page elements and actions in classes
- Improves code reusability and maintainability
- Separates test logic from page structure
- Makes tests more readable and easier to maintain

### Q: How do you handle multiple browser contexts?
**A:** 
```javascript
// Create new context
const context = await browser.newContext();
const page = await context.newPage();

// Handle multiple tabs
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('a[target="_blank"]')
]);
```

### Q: What's the difference between `page.fill()` and `page.type()`?
**A:**
- `page.fill()`: Clears the field and sets the value directly (faster)
- `page.type()`: Simulates actual typing character by character (slower but more realistic)

## 🚀 Running the Tests

### Prerequisites
```bash
npm init -y
npm install @playwright/test
npx playwright install
```

### Run All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test basic-navigation.spec.js
```

### Run Tests in Headed Mode
```bash
npx playwright test --headed
```

### Generate Test Report
```bash
npx playwright show-report
```

## 📝 Study Tips for Interviews

1. **Understand the Basics**: Master element selection, navigation, and assertions
2. **Practice Async Handling**: Be comfortable with different wait strategies
3. **Know Design Patterns**: Understand POM and when to use it
4. **API Testing**: Be familiar with request/response handling
5. **Configuration**: Understand how to set up and configure Playwright
6. **Debugging**: Know how to debug tests and handle failures
7. **Best Practices**: Understand maintainable test writing principles

## 🔧 Common Debugging Commands

```javascript
// Take screenshot
await page.screenshot({ path: 'debug.png' });

// Pause execution for debugging
await page.pause();

// Get element information
const element = page.locator('#my-element');
console.log(await element.textContent());
console.log(await element.isVisible());

// Wait for debugger
await page.waitForTimeout(5000);
```

## 📚 Additional Resources

- [Playwright Official Documentation](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)

Good luck with your interview preparation! 🎉
