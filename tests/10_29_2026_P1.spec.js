import {test, expect} from '@playwright/test';

test ("My Third TC", async({page})=>{

    await page.goto("https://www.facebook.com/");
    await page.waitForTimeout(2000);
    console.log("Landed on Facebook Page");

    await expect(page).toHaveTitle(/Facebook/);
    let title = await page.title();
    console.log("Page Title is :", title);

    await page.locator ('//input[@name="email"]').fill("Admin123");
    await page.waitForTimeout(2000);

    await page.locator('//input[@name="pass"]').fill("Admin@123");
    await page.waitForTimeout(2000);

    await page.locator('//span[text() = "Log in"]').click();
    await page.waitForTimeout(2000);

    let loc =await page.locator('//span[text() = "Log in to Facebook"]')
    await expect(loc).toBeVisible;
    console.log("Completed");
    

})