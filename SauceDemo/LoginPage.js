import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";
export class LoginPage extends BasePage{ 

    constructor (page){
        super(page);
        this.userNameInput = page.locator("#user-name");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("#login-button");
        this.header = page.locator('//div[contains (text(),"Swag Labs")]');
        this.menu = page.locator("#react-burger-menu-btn");
        this.logOutMenu = page.locator("#logout_sidebar_link");

    }

   async goto(){
    await this.goToURL("https://www.saucedemo.com/");
   }

    async validateHeader(){
    await expect(this.header).toBeVisible();
    const text = await this.getText(this.header);
    await expect(this.header).toHaveText(text);
   }

   async login (userName,password){
    await this.fillMethod(this.userNameInput, userName);
    await this.fillMethod(this.passwordInput, password);
    await this.clickMethod(this.loginButton);
   }

   async logOut(){
    await this.clickMethod(this.menu);
    await this.clickMethod(this.logOutMenu);
   }

}
