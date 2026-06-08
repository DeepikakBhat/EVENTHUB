const { test, expect } = require('@playwright/test');

test.describe('Example Tests', () => {
  test('should have title', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should find element', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    const gettingStarted = page.locator('text=Get Started');
    await expect(gettingStarted).toBeVisible();
  });
});
