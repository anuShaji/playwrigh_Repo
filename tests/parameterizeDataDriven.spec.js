import { test, expect } from '@playwright/test';

const parameterizedTD = require('../utils/parameterizedTestData.json');

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

for (const data of parameterizedTD) {

    test.only(`Login Using Invalid Credentials ${data.username} ${data.password}`, async ({ page }) => {

        const loginpage = await page.title();
        console.log(loginpage);

        const uname = page.locator("//input[@id='user-name']");
        await uname.fill(data.username);

        const psw = page.locator("//input[@id='password']");
        await psw.fill(data.password);

        const loginButton = page.locator("//input[@id='login-button']");
        await loginButton.click();

    });

}