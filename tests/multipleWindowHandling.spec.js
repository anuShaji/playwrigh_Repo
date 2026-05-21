import { test, expect } from '@playwright/test';

test('Multiple Window Handling', async ({ page, context }) => {

  await page.goto('https://demo.guru99.com/popup.php');

  const [popup] = await Promise.all([
    context.waitForEvent('page'),   // wait for new tab
    page.locator("//a[text()='Click Here']").click() // trigger it
  ]);

  await popup.waitForLoadState();

  const email = popup.locator("//input[@name='emailid']");
  const submit = popup.locator("//input[@value='Submit']");

  await email.fill('anupamashaji998@gmail.com');
  await submit.click();

});