
// import {test, expect} from  '@playwright/test';


// test ("My First Test Case" , async ({page})=>{

//     await page.goto ("https://www.facebook.com");
//     await expect(page).toHaveTitle("Facebook");

// })

import { test } from "@playwright/test"; 
test("Multiple Users Using BrowserContext", async ({ browser }) => { 
    // Create Admin Session 
    const adminContext = await browser.newContext(); 
    // Create Customer Session 
    const customerContext = await browser.newContext(); 
    // Create Admin Page 
    const adminPage = await adminContext.newPage(); 
    // Create Customer Page 
    const customerPage = await customerContext.newPage(); 
    await adminPage.goto("https://www.facebook.com");     
    await customerPage.goto("https://demo.automationtesting.in/Frames.html"); 
    console.log("Admin URL :", adminPage.url());     
    console.log("Customer URL :", customerPage.url());     
    await adminContext.close();     
    await customerContext.close(); }); 
