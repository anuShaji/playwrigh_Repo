import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('@smoke valid username and valid password', async ({ page }) => {
    const uname = page.locator("//input[@id='user-name']");
    await uname.fill('standard_user');

    const psw = page.locator("//input[@id='password']");
    await psw.fill('secret_sauce');

    const loginButton = page.locator("//input[@id='login-button']");
    await loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('@smoke valid username and invalid password', async ({ page }) => {
    const uname = page.locator("//input[@id='user-name']");
    await uname.fill('standard_user');

    const psw = page.locator("//input[@id='password']");
    await psw.fill('wrong_password');

    const loginButton = page.locator("//input[@id='login-button']");
    await loginButton.click();

    await expect(page.locator("//h3[@data-test='error']")).toBeVisible();
});

test('invalid username and valid password', async ({ page }) => {
    const uname = page.locator("//input[@id='user-name']");
    await uname.fill('wrong_user');

    const psw = page.locator("//input[@id='password']");
    await psw.fill('secret_sauce');

    const loginButton = page.locator("//input[@id='login-button']");
    await loginButton.click();

    await expect(page.locator("//h3[@data-test='error']")).toBeVisible();
});

test('invalid username and invalid password', async ({ page }) => {
    const uname = page.locator("//input[@id='user-name']");
    await uname.fill('wrong_user');

    const psw = page.locator("//input[@id='password']");
    await psw.fill('wrong_password');

    const loginButton = page.locator("//input[@id='login-button']");
    await loginButton.click();

    await expect(page.locator("//h3[@data-test='error']")).toBeVisible();
});

//tags-->no of testcases 
// tagged under a name is called tags like grouping ins elenium