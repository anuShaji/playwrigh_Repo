import { test, expect } from '@playwright/test';

test.only('frames',async ({ page }) => {
    await page.goto('https://demoqa.com/frames');

    // webpage inside another page (iframe)
    const sampleFrame = page.frameLocator("//iframe[@id='frame1']");

    const text = await sampleFrame.locator("#sampleHeading").textContent();

    console.log(text);
});