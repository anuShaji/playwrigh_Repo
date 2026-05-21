export class LoginPage{
    constructor(page){
this.page=page
this.username=page.locator("//input[@placeholder='Username']")
//('#user-name')
this.password=page.locator('#password')
this.loginButton=page.locator('#login-button')
    }
    async goto(){
        await this.page.goto('https://www.saucedemo.com/')
    return this
    }
    async login(user,pass){//getting fron test class
await this.username.fill(user)
await this.password.fill(pass)
await this.loginButton.click()
//return new Inventorypage

    }
}