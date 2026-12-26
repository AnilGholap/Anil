
import {test, expect} from '@playwright/test';

test ("Second TC", async({page})=>{

    await page.goto("https://orangehrm.com/");
    console.log("Navigated to OrangeHRM");
    await page.waitForTimeout(2000);
    await expect(page).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM");

    await page.goto("https://www.facebook.com/");
    await page.waitForTimeout(2000);
    console.log("Navigated to Facebook Page");
    
    await page.goBack();
    console.log("Navigated to OrangeHRM PageCOMMIT007");

    await page.reload();
    console.log("Page reloaded-OrangeHRMCOMMIT007git");

    await page.goForward();
    console.log("Facebook Page Displayed");
    await page.waitForTimeout(2000);
    let title = await page.title();
    console.log(title);
    await expect(page).toHaveTitle(/Facebook/);

    // await page.fill(Asmin123);

})