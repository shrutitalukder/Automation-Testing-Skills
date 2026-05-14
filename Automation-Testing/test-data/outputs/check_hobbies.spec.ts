import { test } from '@playwright/test';

test('check hobbies', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  const cricketInput = page.locator('input[value="Cricket"]');
  console.log('CRICKET_BY_VALUE_COUNT:', await cricketInput.count());
  
  const cricketLabel = page.locator('label:has-text("Cricket")');
  console.log('CRICKET_BY_TEXT_COUNT:', await cricketLabel.count());
});
