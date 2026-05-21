import { test, expect } from '@playwright/test'

test('RadioButton Playwright', async ({ page }) => {
await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
const radiobutGreen=page.locator("//input[@value='green']")
//await radiobutGreen.click()
await radiobutGreen.check()//metod to check radio buttton click an also be used
const status=await radiobutGreen.isChecked()//check wether radio button is checked returns booleadn value
console.log(status)
})
//workers are the concepts used to run parallel execution
//multiple executions done simultaneously at a time is called parallel execution
//fast