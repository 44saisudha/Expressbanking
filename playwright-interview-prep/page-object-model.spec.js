// Page Object Model Implementation
// Common interview topic: design patterns, code organization

const { test, expect } = require('@playwright/test');

// Page Object Model class
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('#flash');
    this.successMessage = page.locator('.flash.success');
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isLoginSuccessful() {
    return await this.successMessage.isVisible();
  }
}

class SecurePage {
  constructor(page) {
    this.page = page;
    this.logoutButton = page.locator('a[href="/logout"]');
    this.successMessage = page.locator('.flash.success');
    this.pageHeader = page.locator('h2');
  }

  async logout() {
    await this.logoutButton.click();
  }

  async getPageHeader() {
    return await this.pageHeader.textContent();
  }

  async isOnSecurePage() {
    return this.page.url().includes('/secure');
  }
}

test.describe('Page Object Model Tests', () => {
  test('should login successfully using POM', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const securePage = new SecurePage(page);

    // Navigate to login page
    await loginPage.navigate();

    // Perform login
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    // Verify successful login
    expect(await loginPage.isLoginSuccessful()).toBe(true);
    expect(await securePage.isOnSecurePage()).toBe(true);
    
    // Verify page content
    const header = await securePage.getPageHeader();
    expect(header.trim()).toBe('Secure Area');
  });

  test('should handle login failure using POM', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('invaliduser', 'invalidpass');

    // Verify login failed
    expect(await loginPage.isLoginSuccessful()).toBe(false);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Your username is invalid!');
  });

  test('should logout successfully using POM', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const securePage = new SecurePage(page);

    // Login first
    await loginPage.navigate();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
    
    // Verify we're on secure page
    expect(await securePage.isOnSecurePage()).toBe(true);

    // Logout
    await securePage.logout();

    // Verify we're back on login page
    expect(page.url()).toContain('/login');
    await expect(loginPage.successMessage).toContainText('You logged out of the secure area!');
  });
});

// Advanced POM with Base Page
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async getTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }
}

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('h1');
    this.links = page.locator('ul li a');
  }

  async navigate() {
    await super.navigate('https://the-internet.herokuapp.com/');
  }

  async clickLink(linkText) {
    await this.page.click(`text=${linkText}`);
  }

  async getAllLinks() {
    return await this.links.allTextContents();
  }
}

test.describe('Advanced POM with Inheritance', () => {
  test('should use base page functionality', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.waitForPageLoad();

    const title = await homePage.getTitle();
    expect(title).toBe('The Internet');

    const url = await homePage.getCurrentUrl();
    expect(url).toBe('https://the-internet.herokuapp.com/');
  });

  test('should interact with home page elements', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigate();
    
    // Get all available links
    const links = await homePage.getAllLinks();
    expect(links.length).toBeGreaterThan(0);
    expect(links).toContain('A/B Testing');

    // Click on a specific link
    await homePage.clickLink('A/B Testing');
    expect(page.url()).toContain('/abtest');
  });
});
