import {test,expect} from '@playwright/test'
test('VisualTesting',async({page})=>{
await page.goto('https://www.saucedemo.com')
await page.waitForLoadState('networkidle')//networkidle state -wait till everything i sloaded and stable
await expect(page).toHaveScreenshot('loginpage.png',{threshold:0.2,maxDiffPixels:7000})
//This line is used for visual testing in Playwright,
//  where it captures the current page screenshot and compares it with a previously saved baseline screenshot named loginpage.png. 
// If the current UI matches the saved image within the allowed difference limits, the test passes. The threshold: 0.2 allows
//  slight visual changes like font rendering or small UI shifts, and maxDiffPixels: 7000 means up to 7000
//  pixels can be different without failing the test. This helps detect unexpected UI changes or layout issues automatically.

//threshold: 0 → Very strict, even the smallest visual change will fail the test.
// threshold: 0.1 → Allows very tiny differences like slight font rendering changes.
// threshold: 0.2 → Moderate tolerance, useful for small UI shifts, shadows, or browser rendering differences.
// threshold: 0.3 → Higher tolerance, allows more visible changes without failing.
// threshold: 1 → Very loose comparison, large differences may still pass.

//`maxDiffPixels` in Playwright defines the maximum number of pixels that are allowed 
// to be different between the current screenshot and the baseline screenshot before the test fails. For example, 
// `maxDiffPixels: 100` means only 100 pixels can differ, which is very strict, while `maxDiffPixels: 7000` allows 
// larger visual changes like small layout shifts or rendering differences. If the number of changed pixels exceeds this limit,
//  the screenshot comparison test will fail.
//for smaller site we can give 3000-7000 pixels and for largey ones 8000-15000 pixels

})