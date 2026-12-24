export class logInPage {

    constructor(page){
        this.page = page;
        this.uID = page.locator('//input[@name="email"]');
        this.pass = page.locator('//input[@name="pass"]');
        this.createNewAcc = page.locator('//span[contains (text(), "Create new account")]');
        this.button = page.getByRole('button' , {name : "Log in"});

    }

    async getURL (){
        await this.page.goto("https://www.facebook.com/", { waitUntil: "domcontentloaded" });
        
    }

    async logIn (uName, pswd){
        await this.uID.fill(uName);
        await this.pass.fill(pswd);
        await this.button.click();
    }

    async createAccount(){
        await this.createNewAcc.click();
        
    }

}