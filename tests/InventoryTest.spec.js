import { getData } from '../utils/excelread'
import { LoginPage } from '../pages/LoginPage'
import { AddInventory } from '../pages/InventoryPage'
import { test, expect } from '@playwright/test'

const credentials = getData()

test('SauceLabs - add inventory', async ({ page }) => {

    for (const data of credentials) {

        const objloginpage = new LoginPage(page)
        await objloginpage.goto()
        await objloginpage.login(data.username, data.password)

        // assertion after login
        await expect(page).toHaveTitle('Swag Labs')

        // 👉 move to inventory
        const inventory = new AddInventory(page)
        await inventory.addBackPackToCart()
    }
})