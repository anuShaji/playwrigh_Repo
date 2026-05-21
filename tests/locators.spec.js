import { test, expect } from '@playwright/test'

test('Page locators test', async ({ page }) => {

    await page.goto('https://selenium.qabible.in/simple-form-demo.php')

    const messageBox = page.locator('#single-input-field'); // id -> #
    // const secondMessageBox = page.locator('.form-control'); // class -> .
    
    // // XPath syntax 
   
//// tagname[@attribute='value']

//// tagname[text()='value']
    // const getTotalButton = page.locator('//button[@id="button-two"]')
    // const getTotal=page.locator("//button[text()='Get Total']")
    const showMessage=page.locator("//button[text()='Show Message']")
await messageBox.fill("Hello Playwright")
await showMessage.click()
}


)
test.only('Special Locators', async ({ page }) => {

    await page.goto('https://groceryapp.uniqassosiates.com/admin/login');

    const userNameField = page.locator("//input[@name='username']");
    const passwordField = page.locator("//input[@name='password']");

    await userNameField.fill("admin");
    await passwordField.fill("admin");

    const signIn = page.locator("//button[normalize-space()='Sign In']");
    await signIn.click();
    //special locators are built in methods in playwright used in aria(accessible Rich internet application)
// applications 
//use->identify element based on it's purpose
//getby role is a playwright locator used to find elements based on their role and visible name
//making test more stable and
    await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
     //await page.getByRole('button', { name: 'Active' }).nth(2).click();  //page.getByRole(role,{name:'text'})  button is the role of element and active is the visible text or name
await page.getByText('Active').nth(4).click()//syntax page.getByText('Text name')
await page.getByText('Active').first().click()
await page.getByText('Active').last().click()
});

