const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demo.automationtesting.in/Register.html');
  const info = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('input, button, select, textarea')).map(el => ({
      tag: el.tagName,
      type: el.type || null,
      id: el.id || null,
      name: el.getAttribute('name') || null,
      placeholder: el.getAttribute('placeholder') || null,
      ariaLabel: el.getAttribute('aria-label') || null,
      label: (() => {
        const id = el.id;
        if (!id) return null;
        const label = document.querySelector(`label[for="${id}"]`);
        return label ? label.innerText.trim() : null;
      })(),
      outerHTML: el.outerHTML.slice(0, 200)
    }));
  });
  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})();
