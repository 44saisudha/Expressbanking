// Async Operations and Wait Strategies
// Common interview topics: handling dynamic content, waits, timeouts

const { test, expect } = require('@playwright/test');

test.describe('Async Operations and Waits', () => {
  test('should handle dynamic content loading', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    
    // Click start button
    await page.click('#start button');
    
    // Wait for loading to complete and element to be visible
    await expect(page.locator('#finish')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#finish h4')).toContainText('Hello World!');
  });

  test('should wait for element to appear', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
    
    // Element is not visible initially
    await expect(page.locator('#finish')).toBeHidden();
    
    // Click start button
    await page.click('#start button');
    
    // Wait for element to appear
    await page.waitForSelector('#finish', { state: 'visible', timeout: 10000 });
    await expect(page.locator('#finish h4')).toContainText('Hello World!');
  });

  test('should handle AJAX requests', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
    
    // Remove checkbox
    await page.click('#checkbox-example button');
    
    // Wait for loading to complete
    await page.waitForSelector('#loading', { state: 'hidden' });
    
    // Verify checkbox is gone
    await expect(page.locator('#checkbox')).toBeHidden();
    await expect(page.locator('#checkbox-example #message')).toContainText("It's gone!");
    
    // Add checkbox back
    await page.click('#checkbox-example button');
    await page.waitForSelector('#loading', { state: 'hidden' });
    
    // Verify checkbox is back
    await expect(page.locator('#checkbox')).toBeVisible();
    await expect(page.locator('#checkbox-example #message')).toContainText("It's back!");
  });

  test('should wait for network requests', async ({ page }) => {
    // Listen for network requests
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('dynamic_controls') && response.status() === 200
    );
    
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
    
    // Wait for the page to load completely
    await responsePromise;
    
    // Verify page loaded
    await expect(page.locator('h4')).toContainText('Dynamic Controls');
  });

  test('should handle custom wait conditions', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    
    // Click start
    await page.click('#start button');
    
    // Custom wait function
    await page.waitForFunction(() => {
      const element = document.querySelector('#finish');
      return element && element.style.display !== 'none';
    }, { timeout: 10000 });
    
    // Verify content
    await expect(page.locator('#finish h4')).toContainText('Hello World!');
  });

  test('should handle timeouts gracefully', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    
    // Test with shorter timeout to demonstrate timeout handling
    try {
      await expect(page.locator('#finish')).toBeVisible({ timeout: 1000 });
    } catch (error) {
      console.log('Expected timeout occurred:', error.message);
      // Element should not be visible yet
      await expect(page.locator('#finish')).toBeHidden();
    }
    
    // Now click start and wait properly
    await page.click('#start button');
    await expect(page.locator('#finish')).toBeVisible({ timeout: 10000 });
  });
});
