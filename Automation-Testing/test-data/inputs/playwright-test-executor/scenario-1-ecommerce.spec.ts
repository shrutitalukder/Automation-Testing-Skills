import { test, expect } from '@playwright/test';

test('Scenario 1: E-commerce product purchase', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await expect(page.locator('[data-test="username"]')).toBeVisible();
  await expect(page.locator('[data-test="password"]')).toBeVisible();
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');

  await page.click('.shopping_cart_link');

  await expect(page.locator('.cart_item')).toHaveCount(2);
  await expect(page.locator('.cart_item').nth(0).locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.cart_item').nth(1).locator('.inventory_item_name')).toHaveText('Sauce Labs Bike Light');

  await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  await page.click('[data-test="checkout"]');

  await expect(page).toHaveURL(/checkout-step-one.html/);
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
});