export class LogInPag{

    constructor(page){

        this.page = page;

        this.uID = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('password');
        this.button = page.locator('//button[@type="submit"]');
        this.forgotPassword = page.getByText("Forgot your password? ");


    }

    async gottopage(){
        
    }
}