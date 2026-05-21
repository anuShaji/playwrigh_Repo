import { test, expect } from '@playwright/test';

test.only("Simple Alert handling", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/javascript-alert.php");

  page.on('dialog', async dialog => {
    //expect(dialog.accept()).toBe
    await dialog.accept();
  });

  const clickme = page.locator("//button[@onclick='jsAlert()']");
  await clickme.click();
});
test.only("Prompt Alert handling", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/javascript-alert.php");

  page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('Please enter your name!');
    await dialog.dismiss();
  });

  const clickme = page.locator("//button[@onclick='jsPrompt()']");
  await clickme.click();
});