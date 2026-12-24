import {test,expect} from '@playwright/test';
import { LogInPage } from '../POM/OrangeHRMLogInPage';

test("Page Object Module", async({page})=>{

    const login = new LogInPage(page);

    await login.goto();
    await login.logIn("Admin", "admin123");
    await expect(page).toHaveURL(/dashboard\/index/);



})