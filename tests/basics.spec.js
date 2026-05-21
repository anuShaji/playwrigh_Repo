import { test, expect } from '@playwright/test'//-->official test runner/package of playwright @playwright/test 
// only test will execute if we give this

test('Browser Context Playwright Test', async ({ browser }) => {//test denotes test case,and 
// value in single quotes is testcase name browser is fixture given in {}
    const context = await browser.newContext()// creates a new browser session
    
    const page = await context.newPage()//create a new tab 
    // inside that session
    await page.goto('https://selenium.qabible.in/')//go to
    //  used to launch url
})
//step 1- browser start
//step-2create session
//step-3 page create
//step -4 launch browser
test.only('page playwright test', async ({ page }) => {
  await page.goto('https://selenium.qabible.in/')
const title=await page.title()
console.log(title)
await expect(page).toHaveTitle("Obsqura Testing")
})

//Assertion