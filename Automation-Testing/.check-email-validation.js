const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demo.automationtesting.in/Register.html');
  const emailField = await page.locator('input[type="email"]');
  await emailField.fill('test@');
  const validity = await emailField.evaluate(el => ({
    valid: el.validity.valid,
    typeMismatch: el.validity.typeMismatch,
    value: el.value,
    validationMessage: el.validationMessage,
  }));
  console.log(JSON.stringify(validity, null, 2));
  await browser.close();
})();
