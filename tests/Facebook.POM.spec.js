import {test, expect} from '@playwright/test';
import { logInPage } from '../POM/Facebook_logInPage';
import { newAccount } from '../POM/Facebook_CreateNewAccPage';

test ("Facebook POM excecution", async({page})=>{
    const login = new logInPage(page);
    await login.getURL();
    await login.createAccount();

    const createAcc = new newAccount(page);
    await createAcc.fillDetail("John","Sharma","1234567890","Admin1234");

    await createAcc.validateError();
    


})