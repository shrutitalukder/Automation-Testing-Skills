import { test, expect } from '@playwright/test';

test('Scenario 3: Successful checkout flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(/inventory.html/);

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await page.click('[data-test="checkout"]');

  await expect(page).toHaveURL(/checkout-step-one.html/);
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
});