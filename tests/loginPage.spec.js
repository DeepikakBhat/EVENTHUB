const { test, expect } = require('@playwright/test');

test.describe('Login Page Tests', () => {
  test('should login, add iPhone X to cart, and verify checkout', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/loginpagepractice/');

    // Wait for page to load and verify title
    await expect(page).toHaveTitle(/Login Page Practice/);

    // Fill in login credentials
    const emailInput = page.locator('input[name="email"]');
    const passwordInput = page.locator('input[type="password"]');
    
    await emailInput.fill('rahulshettyacademy');
    await passwordInput.fill('learning');

    // Click sign in button
    const signInButton = page.locator('input[value="Sign in"]');
    await signInButton.click();

    // Wait for page to navigate after login
    await page.waitForURL('**/dashboard/**', { timeout: 5000 });

    // Wait for products to load
    await page.waitForSelector('.card');

    // Find and click on iPhone X product
    const iPhoneXCard = page.locator('text=iPhone X').first();
    await expect(iPhoneXCard).toBeVisible();

    // Add to cart
    const addToCartButton = iPhoneXCard.locator('..').locator('button:has-text("Add to cart")').first();
    await addToCartButton.click();

    // Wait for cart notification or confirmation
    await page.waitForTimeout(1000);

    // Navigate to cart
    const cartLink = page.locator('text=Cart');
    await cartLink.click();

    // Wait for cart page to load
    await page.waitForURL('**/cart');

    // Verify iPhone X is in the cart
    const cartItems = page.locator('.cartSection');
    await expect(cartItems).toContainText('iPhone X');

    // Click on Checkout button
    const checkoutButton = page.locator('button:has-text("Checkout")');
    await checkoutButton.click();

    // Wait for checkout page
    await page.waitForURL('**/checkout', { timeout: 5000 });

    // Verify product is still present in checkout
    const checkoutItems = page.locator('.itemDetails');
    await expect(checkoutItems).toContainText('iPhone X');

    console.log('✓ Successfully logged in, added iPhone X to cart, and verified checkout');
  });
});
