// Form Handling and Input Validation
// Common interview topics: form interactions, file uploads, dropdowns

const { test, expect } = require('@playwright/test');

test.describe('Form Handling Tests', () => {
  test('should handle various form inputs', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/inputs');
    
    // Number input
    await page.fill('input[type="number"]', '12345');
    await expect(page.locator('input[type="number"]')).toHaveValue('12345');
    
    // Clear and enter new value
    await page.fill('input[type="number"]', '');
    await page.type('input[type="number"]', '67890');
    await expect(page.locator('input[type="number"]')).toHaveValue('67890');
  });

  test('should handle checkboxes and radio buttons', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    
    // Handle checkboxes
    const checkbox1 = page.locator('input[type="checkbox"]').first();
    const checkbox2 = page.locator('input[type="checkbox"]').last();
    
    // Check if checkbox is checked
    const isChecked1 = await checkbox1.isChecked();
    console.log('Checkbox 1 initial state:', isChecked1);
    
    // Toggle checkboxes
    if (!isChecked1) {
      await checkbox1.check();
    }
    await expect(checkbox1).toBeChecked();
    
    // Uncheck if checked
    if (await checkbox2.isChecked()) {
      await checkbox2.uncheck();
    }
    await expect(checkbox2).not.toBeChecked();
  });

  test('should handle dropdown selections', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    
    const dropdown = page.locator('#dropdown');
    
    // Select by value
    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    
    // Select by text
    await dropdown.selectOption({ label: 'Option 2' });
    await expect(dropdown).toHaveValue('2');
    
    // Verify selected option text
    const selectedText = await dropdown.locator('option:checked').textContent();
    expect(selectedText).toBe('Option 2');
  });

  test('should handle file uploads', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
    
    // Create a test file
    const fileContent = 'This is a test file for upload';
    const fileName = 'test-file.txt';
    
    // Upload file
    await page.setInputFiles('#file-upload', {
      name: fileName,
      mimeType: 'text/plain',
      buffer: Buffer.from(fileContent)
    });
    
    // Submit upload
    await page.click('#file-submit');
    
    // Verify upload success
    await expect(page.locator('#uploaded-files')).toContainText(fileName);
  });

  test('should validate form submission', async ({ page }) => {
    await page.goto('https://httpbin.org/forms/post');
    
    // Fill form fields
    await page.fill('input[name="custname"]', 'John Doe');
    await page.fill('input[name="custtel"]', '123-456-7890');
    await page.fill('input[name="custemail"]', 'john@example.com');
    await page.selectOption('select[name="size"]', 'medium');
    await page.check('input[name="topping"][value="bacon"]');
    await page.fill('textarea[name="comments"]', 'Test comment');
    
    // Submit form
    await page.click('input[type="submit"]');
    
    // Verify form data in response
    await expect(page.locator('pre')).toContainText('John Doe');
    await expect(page.locator('pre')).toContainText('john@example.com');
  });
});
