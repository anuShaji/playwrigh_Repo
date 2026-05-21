import { test, expect } from '@playwright/test'

test('Calendar validation', async ({ page }) => {

    await page.goto('https://selenium.qabible.in/date-picker.php')
     const calendarField = page.locator('#single-input-field')
    await calendarField.click()
    const targetyear=1997
    await expect(page.locator('.dropdown-menu')).toBeVisible()//wait until the calendar popup element is visible on the page 
    // and verify this is visible
    const monthAndYearSwitch = page.locator('.datepicker-switch:visible')
    await monthAndYearSwitch.click()
    await monthAndYearSwitch.click()
    let attempts=10
    while(attempts --){
        const decades=await monthAndYearSwitch.innerText()
        const startYear=parseInt(decades.split('-')[0].trim())
   if(targetyear>=startYear && targetyear<=startYear+9)
    break
await page.locator('.prev:visible').click()//visisble is only used to select the visible element

    }
await page.locator('.year:visible').filter({hasText:'1997'}).click()//is used to filter elements on the visible text
await page.locator('.month:visible').filter({hasText:'Feb'}).click()
//await page.locator('.day:visible').filter({hasText:'20'}).click()
await page.locator('.day:visible').filter({ hasText: '28' }).nth(0).click()
await page.locator('#button-one').click()

})