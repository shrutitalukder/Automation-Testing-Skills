import { test, expect } from '@playwright/test';

test('Scenario 3: Inventory management dashboard', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(/inventory.html/);

  const sortDropdown = page.locator('[data-test="product-sort-container"]');
  await expect(sortDropdown).toBeVisible();
  await sortDropdown.selectOption('lohi');

  const itemNames = page.locator('.inventory_item_name');
  const itemPrices = page.locator('.inventory_item_price');

  await expect(itemNames.first()).toHaveText('Sauce Labs Onesie');
  await expect(itemPrices.first()).toHaveText('$7.99');
  await expect(itemNames.last()).toHaveText('Sauce Labs Fleece Jacket');
  await expect(itemPrices.last()).toHaveText('$49.99');

  await page.getByText('Sauce Labs Bolt T-Shirt', { exact: true }).click();
  await expect(page).toHaveURL(/inventory-item.html/);
  await expect(page.locator('.inventory_details_desc')).toContainText('get your testing superhero on', { ignoreCase: true });
});