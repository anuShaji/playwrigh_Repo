import { test, expect } from '@playwright/test';
const validcredentials = require('../utils/testcredential.json');

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test.only('End To End Testing Till Checkout', async ({ page }) => {
    const usernameField = validcredentials.username;
    const passwordValue = validcredentials.password;

    const uname = page.locator("//input[@id='user-name']");
    await uname.fill(usernameField);

    const psw = page.locator("//input[@id='password']");
    await psw.fill(passwordValue);

    const loginButton = page.locator("//input[@id='login-button']");
    await loginButton.click();

    const sauceLabBagPack = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
    await sauceLabBagPack.click();

    const cart = page.locator("//a[@class='shopping_cart_link']");
    await cart.click();

    const checkoutButton = page.locator("//button[@id='checkout']");
    await checkoutButton.click();

    const firstName = page.locator("//input[@placeholder='First Name']");
    await firstName.fill("Anupama");

    const lastName = page.locator("//input[@placeholder='Last Name']");
    await lastName.fill("Shaji");

    const zipCode = page.locator("//input[@placeholder='Zip/Postal Code']");
    await zipCode.fill("686561");

    const continueButton = page.locator("//input[@name='continue']");
    await continueButton.click();

    const finishButton = page.locator('#finish');
    //await expect(finishButton).toBeVisible();
    await finishButton.click();

    await expect(page.locator("//h2[text()='Thank you for your order!']")).toHaveText("Thank you for your order!");
    await page.pause()
});