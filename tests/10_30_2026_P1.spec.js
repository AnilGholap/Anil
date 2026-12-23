
import {test, expect} from '@playwright/test';

test ("XPATH", async({page})=>{

    await page.goto("https://demoqa.com/automation-practice-form");
    await page.waitForTimeout(2000);
    await page.locator('//input[@placeholder="First Name"]').fill("Mahendra");
    await page.waitForTimeout(1000);
    await page.locator('//input[@placeholder="Last Name"]').fill("Bahubali");
    await page.waitForTimeout(1000);
    await page.locator('//input[@id="userEmail"]').fill("Davidputtar");
    await page.waitForTimeout(1000);
    const sex = page.locator('//label[text()="Male"]');
    await expect(sex).toHaveText("Male");
    await page.locator('//label[text()="Male"]').click();
    await page.waitForTimeout(1000);
    await page.locator('//input[@placeholder="Mobile Number"]').fill("1234567897");
    await page.locator('//input[@id="dateOfBirthInput"]').fill("30 OCT 1998");
    await page.waitForTimeout(1000)
    await page.locator('//textarea[@id="currentAddress"]').fill("Galli no 420");
    await page.waitForTimeout(2000);
    await page.locator('//button[@id ="submit"]').click();
    await page.waitForTimeout(5000);



})


