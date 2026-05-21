import { test, expect } from '@playwright/test';

test('radio button in playwright', async ({ page }) => {

  await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');

  const radiogreen = page.locator("//input[@value='green']");

  // await radiogreen.click()

  await radiogreen.check(); // check also can be used to click

  const status = await radiogreen.isChecked(); // isChecked will return true or false

  console.log(status);

});