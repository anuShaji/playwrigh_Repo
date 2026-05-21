
// import{getData} from '../utils/excelread'
// import { LoginPage } from '../pages/LoginPage'
// import{test,expect} from '@playwright/test'
// const credentials=getData()
// test('login.valid credentials',async({page})=>{
// for(data of credentials){

// }
// const objloginpage=new LoginPage(page)
// // await objloginpage.goto()
// // await objloginpage.login('standard_user','secret_sauce')
// //const inventoryPage = await (await loginpage.goto()).login('standard_user', 'secret_sauce');

// })

// //login-->inventory add till cart-->page and test class 
// //login we can import
// //add assertion
import { getData } from '../utils/excelread'
import { LoginPage } from '../pages/LoginPage'
import { test, expect } from '@playwright/test'

const credentials = getData()

test('login.valid credentials', async ({ page }) => {

    for (const data of credentials) {

        const objloginpage = new LoginPage(page)

        await objloginpage.goto()
        await objloginpage.login(data.username, data.password)

        // assertion
        //await expect(page).toHaveTitle('Swag Labs')
    }

})