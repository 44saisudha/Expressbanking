// Advanced Testing Scenarios
// Common interview topics: complex interactions, browser contexts, mobile testing

const { test, expect, devices } = require('@playwright/test');

test.describe('Advanced Testing Scenarios', () => {
  test('should handle multiple tabs/windows', async ({ context }) => {
    // Create first page
    const page1 = await context.newPage();
    await page1.goto('https://the-internet.herokuapp.com/windows');
    
    // Click link that opens new window
    const [page2] = await Promise.all([
      context.waitForEvent('page'),
      page1.click('a[href="/windows/new"]')
    ]);
    
    // Wait for new page to load
    await page2.waitForLoadState();
    
    // Verify both pages
    await expect(page1.locator('h3')).toContainText('Opening a new window');
    await expect(page2.locator('h3')).toContainText('New Window');
    
    // Switch between pages
    await page1.bringToFront();
    await expect(page1).toHaveTitle(/The Internet/);
    
    await page2.bringToFront();
    await expect(page2).toHaveTitle(/New Window/);
    
    // Close second page
    await page2.close();
    
    // Verify first page is still active
    await expect(page1.locator('h3')).toContainText('Opening a new window');
  });

  test('should handle iframes', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/iframe');
    
    // Wait for iframe to load
    const iframe = page.frameLocator('#mce_0_ifr');
    
    // Clear existing content and type new content
    await iframe.locator('body').clear();
    await iframe.locator('body').fill('Hello from iframe!');
    
    // Verify content in iframe
    await expect(iframe.locator('body')).toContainText('Hello from iframe!');
    
    // Interact with elements outside iframe
    await expect(page.locator('h3')).toContainText('An iFrame containing the TinyMCE WYSIWYG Editor');
  });

  test('should handle drag and drop', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
    
    const sourceElement = page.locator('#column-a');
    const targetElement = page.locator('#column-b');
    
    // Verify initial state
    await expect(sourceElement.locator('header')).toContainText('A');
    await expect(targetElement.locator('header')).toContainText('B');
    
    // Perform drag and drop
    await sourceElement.dragTo(targetElement);
    
    // Verify elements have swapped
    await expect(sourceElement.locator('header')).toContainText('B');
    await expect(targetElement.locator('header')).toContainText('A');
  });

  test('should handle hover actions', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/hovers');
    
    const firstImage = page.locator('.figure').first();
    const firstCaption = firstImage.locator('.figcaption');
    
    // Caption should not be visible initially
    await expect(firstCaption).toBeHidden();
    
    // Hover over image
    await firstImage.hover();
    
    // Caption should now be visible
    await expect(firstCaption).toBeVisible();
    await expect(firstCaption.locator('h5')).toContainText('name: user1');
    
    // Click on profile link
    await firstCaption.locator('a').click();
    await expect(page).toHaveURL(/.*users\/1/);
  });

  test('should handle keyboard interactions', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/key_presses');
    
    const input = page.locator('#target');
    const result = page.locator('#result');
    
    // Test various key presses
    await input.press('Enter');
    await expect(result).toContainText('You entered: ENTER');
    
    await input.press('Tab');
    await expect(result).toContainText('You entered: TAB');
    
    await input.press('Escape');
    await expect(result).toContainText('You entered: ESCAPE');
    
    await input.press('Space');
    await expect(result).toContainText('You entered: SPACE');
    
    // Test letter keys
    await input.press('a');
    await expect(result).toContainText('You entered: A');
  });

  test('should handle context menus', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/context_menu');
    
    const hotSpot = page.locator('#hot-spot');
    
    // Right-click to open context menu
    await hotSpot.click({ button: 'right' });
    
    // Handle the alert dialog
    page.on('dialog', async dialog => {
      expect(dialog.message()).toBe('You selected a context menu');
      await dialog.accept();
    });
  });

  test('should handle file downloads', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/download');
    
    // Start waiting for download before clicking
    const downloadPromise = page.waitForEvent('download');
    
    // Click on any download link
    await page.click('a[href*=".txt"]');
    
    // Wait for download to complete
    const download = await downloadPromise;
    
    // Verify download
    expect(download.suggestedFilename()).toMatch(/\.txt$/);
    
    // Save download to specific path
    await download.saveAs('./downloads/' + download.suggestedFilename());
  });

  test('should handle alerts and dialogs', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    // Handle alert
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });
    
    await page.click('button[onclick="jsAlert()"]');
    await expect(page.locator('#result')).toContainText('You successfully clicked an alert');
    
    // Handle confirm dialog - accept
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('I am a JS Confirm');
      await dialog.accept();
    });
    
    await page.click('button[onclick="jsConfirm()"]');
    await expect(page.locator('#result')).toContainText('You clicked: Ok');
    
    // Handle prompt dialog
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('I am a JS prompt');
      await dialog.accept('Test Input');
    });
    
    await page.click('button[onclick="jsPrompt()"]');
    await expect(page.locator('#result')).toContainText('You entered: Test Input');
  });
});

// Mobile Testing
test.describe('Mobile Testing', () => {
  test('should test on mobile device', async ({ browser }) => {
    // Create mobile context
    const context = await browser.newContext({
      ...devices['iPhone 12']
    });
    
    const page = await context.newPage();
    await page.goto('https://example.com');
    
    // Verify mobile viewport
    const viewport = page.viewportSize();
    expect(viewport.width).toBe(390);
    expect(viewport.height).toBe(844);
    
    // Test mobile-specific interactions
    await page.tap('body'); // Use tap instead of click for mobile
    
    await context.close();
  });

  test('should test responsive design', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Test desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });
    // Add assertions for desktop layout
    
    // Test tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    // Add assertions for tablet layout
    
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    // Add assertions for mobile layout
  });
});

// Performance Testing
test.describe('Performance Testing', () => {
  test('should measure page load performance', async ({ page }) => {
    // Start measuring
    const startTime = Date.now();
    
    await page.goto('https://example.com');
    
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    console.log(`Page load time: ${loadTime}ms`);
    
    // Assert load time is reasonable
    expect(loadTime).toBeLessThan(5000); // 5 seconds
    
    // Measure specific metrics
    const performanceMetrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0];
      return {
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
        firstPaint: performance.getEntriesByType('paint').find(entry => entry.name === 'first-paint')?.startTime,
        firstContentfulPaint: performance.getEntriesByType('paint').find(entry => entry.name === 'first-contentful-paint')?.startTime
      };
    });
    
    console.log('Performance metrics:', performanceMetrics);
  });
});
