import {test,expect} from '@playwright/test';
import { logInPage } from '../POM/Facebook_logInPage';

test("Page Object Module", async({page})=>{

    const login = new logInPage(page);

    login.getURL();
    await page.waitForTimeout(3000);

    login.logIn("Admin", "admin123");
    await page.waitForTimeout(13000);

    // loginPage.



})