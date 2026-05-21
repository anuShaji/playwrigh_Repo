import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber' // importing Given, then when and setDefaultTimeout
// setDefaultTimeout - increase cucumber waiting time
import { chromium } from 'playwright' // import chromium browser functionality from PW
import assert from 'assert' // import assertion functionalities

let browser // stores browser
let page // stores webpage. Page and browser is declared outside functions to make them accessible throughout the

Given('user is on login page', async function () { // SD syntax
    browser = await chromium.launch({ headless: false })
    const context = await browser.newContext()
    page = await context.newPage()
    await page.goto('https://www.saucedemo.com/')
})