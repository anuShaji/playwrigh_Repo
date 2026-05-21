import { test, expect } from '@playwright/test'

test('CheckBox Playwright', async ({ page }) => {

    await page.goto('https://selenium.qabible.in/')

    // const mousehoverOthers = page.locator('//a[text()=" Others"]')
    // await mousehoverOthers.hover()

    await page.goto('https://selenium.qabible.in/drag-drop.php')

    // const rightclick = page.locator("//span[text()='Draggable n°1']")
    // await rightclick.click({ button: 'right' })

    // const dblClick = page.locator("//span[text()='Draggable n°2']")
    // await dblClick.dblclick()

    const source = page.locator("//span[text()='Draggable n°2']")
    const target = page.locator("//div[@id='mydropzone']")

    await source.dragTo(target)

})