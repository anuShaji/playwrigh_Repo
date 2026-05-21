import { test, expect } from '@playwright/test'

test('CheckBox Playwright', async ({ page }) => {
await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
const checkBox1=page.locator("//input[@value='option-1']")
const checkBox2=page.locator("//input[@value='option-2']")
const checkBox3=page.locator("//input[@value='option-3']")
await checkBox3.check()//option 3 already checked and if we use check again it will fectch
//the status boolean value but if using click for already chechked one it'll uncheck
//await checkBox1.click()
//await checkBox3.click()
//await checkBox1.check()
await checkBox3.uncheck()
const status=await checkBox3.isChecked()

console.log(status)
})