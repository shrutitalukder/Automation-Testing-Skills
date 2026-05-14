import { test } from '@playwright/test';

test('inspect registration', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  console.log('MALE_BY_LABEL_COUNT:', await page.getByLabel('Male', { exact: true }).count());
  console.log('CRICKET_BY_LABEL_COUNT:', await page.getByLabel('Cricket').count());
  
  // Alternative selectors
  console.log('MALE_BY_TEXT_COUNT:', await page.locator('text=Male').count());
  console.log('MALE_BY_CSS_COUNT:', await page.locator('input[value="Male"]').count());
});
