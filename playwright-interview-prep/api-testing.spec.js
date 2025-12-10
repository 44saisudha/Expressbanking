// API Testing with Playwright
// Common interview topics: API testing, request/response handling, mocking

const { test, expect } = require('@playwright/test');

test.describe('API Testing', () => {
  test('should make GET request and validate response', async ({ request }) => {
    // Make GET request
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    // Validate status code
    expect(response.status()).toBe(200);
    
    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');
    
    // Parse and validate response body
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id', 1);
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('body');
    expect(responseBody).toHaveProperty('userId');
    
    console.log('Response:', responseBody);
  });

  test('should make POST request with data', async ({ request }) => {
    const postData = {
      title: 'Test Post',
      body: 'This is a test post body',
      userId: 1
    };

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: postData
    });

    expect(response.status()).toBe(201);
    
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.title).toBe(postData.title);
    expect(responseBody.body).toBe(postData.body);
    expect(responseBody.userId).toBe(postData.userId);
  });

  test('should handle PUT request', async ({ request }) => {
    const updateData = {
      id: 1,
      title: 'Updated Post Title',
      body: 'Updated post body content',
      userId: 1
    };

    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: updateData
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.title).toBe(updateData.title);
    expect(responseBody.body).toBe(updateData.body);
  });

  test('should handle DELETE request', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    
    expect(response.status()).toBe(200);
  });

  test('should handle request headers and authentication', async ({ request }) => {
    const response = await request.get('https://httpbin.org/headers', {
      headers: {
        'Authorization': 'Bearer test-token',
        'Custom-Header': 'test-value'
      }
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.headers).toHaveProperty('Authorization', 'Bearer test-token');
    expect(responseBody.headers).toHaveProperty('Custom-Header', 'test-value');
  });

  test('should validate response schema', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    
    expect(response.status()).toBe(200);
    
    const user = await response.json();
    
    // Validate user object structure
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('address');
    expect(user).toHaveProperty('company');
    
    // Validate nested objects
    expect(user.address).toHaveProperty('street');
    expect(user.address).toHaveProperty('city');
    expect(user.address).toHaveProperty('zipcode');
    
    expect(user.company).toHaveProperty('name');
    expect(user.company).toHaveProperty('catchPhrase');
  });
});

test.describe('API Mocking and Interception', () => {
  test('should mock API responses', async ({ page }) => {
    // Mock API response
    await page.route('**/api/users', async route => {
      const mockUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
      ];
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockUsers)
      });
    });

    // Navigate to page that would make the API call
    await page.goto('https://example.com');
    
    // The mocked response would be used instead of real API
    console.log('API response mocked successfully');
  });

  test('should intercept and modify requests', async ({ page }) => {
    // Intercept and modify requests
    await page.route('**/api/**', async route => {
      const request = route.request();
      
      // Log request details
      console.log('Intercepted request:', {
        url: request.url(),
        method: request.method(),
        headers: request.headers()
      });
      
      // Continue with original request
      await route.continue();
    });

    await page.goto('https://example.com');
  });

  test('should handle network failures', async ({ page }) => {
    // Mock network failure
    await page.route('**/api/data', async route => {
      await route.abort('failed');
    });

    await page.goto('https://example.com');
    
    // Test how the application handles network failures
    // This would depend on your specific application
  });

  test('should test different response scenarios', async ({ page }) => {
    // Test successful response
    await page.route('**/api/status', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ status: 'success' })
      });
    });

    // Test error response
    await page.route('**/api/error', async route => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Internal Server Error' })
      });
    });

    // Test timeout scenario
    await page.route('**/api/slow', async route => {
      // Simulate slow response
      await new Promise(resolve => setTimeout(resolve, 5000));
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ data: 'slow response' })
      });
    });

    await page.goto('https://example.com');
  });
});
