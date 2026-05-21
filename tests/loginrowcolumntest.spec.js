import { getCellData } from "../utils/excelread2";
import { test, expect } from '@playwright/test';

test('login using column and row data', async ({ page }) => {
const uname=getCellData(2,1)
const psw=getCellData(2,2)

  await page.goto('https://www.saucedemo.com/');
  const username = page.locator("//input[@placeholder='Username']");
  const password = page.locator("//input[@placeholder='Password']");
  const loginButton = page.locator("//input[@name='login-button']");
  await username.fill(uname);
  await password.fill(psw);
  await loginButton.click();
  //await expect(page).toHaveURL(/inventory/);
});