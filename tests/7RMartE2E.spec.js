import { test, expect } from '@playwright/test';
// test.beforeEach(async ({ page }) => {
//     await page.goto('https://groceryapp.uniqassosiates.com/admin')
// })

test.only('Login for 7RMartSuperMarket', async ({ page }) => {
    await page.goto('https://groceryapp.uniqassosiates.com/admin')
    const usernameField = page.locator("//input[@placeholder='Username']");
    await usernameField.fill("admin");

    const passwordValue = page.locator("//input[@placeholder='Password']");
    await passwordValue.fill("admin");

    const loginButton = page.locator("//button[text()='Sign In']");
    await loginButton.click();

    const manageContact = page.locator("//p[text()='Manage Contact']").first();
    await manageContact.click();
    const EditButton=page.locator("//a[@class='btn btn-sm btn btn-primary btncss']")
    await EditButton.click()
    const phoneNumber=page.locator('#phone')
    await phoneNumber.fill('9885972159')
    const emailField=page.locator('#email')
    await emailField.fill("anupamashaji998@gmail.com")
    const address=page.locator("//textarea[@placeholder='Enter the Address']")
    await address.fill("Narayayeenam09")
    const deliveryTime = page.locator("//textarea[@placeholder='Enter Delivery Time']");
    await deliveryTime.clear();
    await deliveryTime.fill('6:00 AM - 9:00 PM')
    const deliveryChargeLimit=page.locator('#del_limit')
    await deliveryChargeLimit.fill('100')
    const updateButton=page.locator('//button[@class="btn btn-block-sm btn-info"]')
    await updateButton.click()
    const successAlert = page.locator("//div[contains(@class,'alert-success')]");

    await expect(successAlert).toBeVisible();

    const alertText = await successAlert.textContent();
    console.log(alertText);

    await expect(successAlert).toContainText("Contact Updated Successfully");
   
})