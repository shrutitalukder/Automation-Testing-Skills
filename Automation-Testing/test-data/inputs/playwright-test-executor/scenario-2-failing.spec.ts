import { test, expect } from '@playwright/test';

test('Failing Scenario - Invalid Locator', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  
  // Attempt to click a login button that does not exist to trigger a Wait Issue / Locator Issue
  await page.locator('#non-existent-login-button').click({ timeout: 5000 });
  
  // This assertion will not be reached
  await expect(page.locator('#nameofuser')).toBeVisible();
});
