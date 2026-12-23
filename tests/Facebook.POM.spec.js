import {test, expect} from '@playwright/test';
import { logInPage } from '../POM/Facebook_logInPage';
import { newAccount } from '../POM/Facebook_CreateNewAccPage';

test ("Facebook POM excecution", async({page})=>{
    const login = new logInPage(page);
    await login.getURL();
    await login.createAccount();
    await page.waitForTimeout(5000);

    const createAcc = new newAccount(page);
    // await page.pause();
    await createAcc.fillDetail("John","Sharma","1234567890","Admin1234");
    await page.waitForTimeout(5000);

    await createAcc.validateError();
    


})