export class LogInPage{

    constructor(page){

        this.page = page;

        this.uID = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('password');
        this.button = page.locator('//button[@type="submit"]');
        this.forgotPassword = page.getByText("Forgot your password? ");


    }

    async goto(){
        await this.page.goto(
            "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
            { waitUntil: "domcontentloaded" }
        );
    }

    async logIn(username, password){
        await this.uID.fill(username);
        await this.password.fill(password);
        await this.button.click();
    }
}