import { test, expect } from '@playwright/test';

test('Scenario 2: User registration and validation', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');

  await expect(page.getByLabel('First Name')).toBeVisible();
  await expect(page.getByLabel('Last Name')).toBeVisible();
  await expect(page.getByLabel('Email address')).toBeVisible();

  await page.getByLabel('Email address').fill('test@com');
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByText('First Name')).toBeVisible();
  await expect(page.getByText('Last Name')).toBeVisible();
  await expect(page.getByText('Invalid email address')).toBeVisible();

  await page.getByLabel('First Name').fill('John');
  await page.getByLabel('Last Name').fill('Doe');
  await page.getByLabel('Email address').fill('john.doe@example.com');

  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Cricket', exact: true }).check();

  await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();
});