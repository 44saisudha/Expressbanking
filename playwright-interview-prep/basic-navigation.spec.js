// Basic Navigation and Page Interactions
// Common interview topics: page navigation, element selection, assertions

const { test, expect } = require('@playwright/test');

test.describe('Basic Navigation Tests', () => {
  test('should navigate to a page and verify title', async ({ page }) => {
    // Navigate to a webpage
    await page.goto('https://example.com');
    
    // Verify page title
    await expect(page).toHaveTitle(/Example Domain/);
    
    // Verify URL
    expect(page.url()).toBe('https://example.com/');
  });

  test('should interact with basic elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    // Fill input fields
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    
    // Click button
    await page.click('button[type="submit"]');
    
    // Verify successful login
    await expect(page.locator('.flash.success')).toBeVisible();
    await expect(page.locator('.flash.success')).toContainText('You logged into a secure area!');
  });

  test('should handle different locator strategies', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    
    // Different ways to locate elements (common interview question)
    const linkByText = page.locator('text=A/B Testing');
    const linkByRole = page.getByRole('link', { name: 'A/B Testing' });
    const linkByCSS = page.locator('a[href="/abtest"]');
    
    // Verify all locators find the same element
    await expect(linkByText).toBeVisible();
    await expect(linkByRole).toBeVisible();
    await expect(linkByCSS).toBeVisible();
    
    // Click using one of the locators
    await linkByText.click();
    await expect(page).toHaveURL(/.*abtest/);
  });
});
