import {test,expect} from '@playwright/test'
const validcredentials = require('../utils/testcredential.json')
//if 2 teste cases need to go to the same page there
//  is a hook called ---->beforeEach .., we'll give the url to this so before our test 
// case  this'll run similar 
// to the @before and all in selenium
test.beforeEach(async({page})=>{
    await page.goto('https://www.saucedemo.com/')
})
test.only('login using valid credentials',async({page})=>{
    const usernameField=validcredentials.username
    const passwordValue=validcredentials.password
    const uname=page.locator("//input[@id='user-name']")
    await uname.fill(usernameField)
    const psw=page.locator("//input[@id='password']")
    await psw.fill(passwordValue)
    const loginButton=page.locator("//input[@id='login-button']")
    await loginButton.click();
    const title= page.title()
    console.log(title)
    // await expect(page).toHaveTitle('Swag Labs')
     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})
test('login using invalid credentials', async ({ page }) => {
    const loginpage = await page.title();
    console.log(loginpage);

    const uname = page.locator("//input[@id='user-name']");
    await uname.fill('standard_user7');

    const psw = page.locator("//input[@id='password']");
    await psw.fill('secret_sauce7');

    const loginButton = page.locator("//input[@id='login-button']");
    await loginButton.click();

    
    await expect(page).toHaveTitle('Swag Labs');
});