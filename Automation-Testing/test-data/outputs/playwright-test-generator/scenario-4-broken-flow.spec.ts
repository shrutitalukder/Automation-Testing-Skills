import { test, expect } from '@playwright/test';

test('Scenario 4: Intentional failure for executor testing', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(/inventory.html/);

  await page.getByText('Non-Existent Premium Member Login', { exact: true }).click();
  await expect(page.getByText('Welcome Premium Member')).toBeVisible();
});