import {test,expect} from '@playwright/test';

// test("Static Table", async({page}) =>{
//     await page.goto ("https://testautomationpractice.blogspot.com/")

//     await page.locator ("//table[@name='BookTable']").scrollIntoViewIfNeeded();
//     await page.waitForTimeout(1000);

//     const header =  page.locator ("//table[@name='BookTable']//tr/th");
//     const headerText = await header.allTextContents();
//     console.log(headerText);
//     const headerCount = await page.locator ("//table[@name='BookTable']//tr/th").count();
//     console.log(headerCount);

//     const td = await page.locator("//table[@name='BookTable']//tr[2]/td[2]").textContent();
//     console.log(td);

//     const bookName = await page.locator('//table[@name="BookTable"]//td[1]').allTextContents();
//     console.log(bookName);

//     const row = await page.locator('//table[@name="BookTable"]//tr').count();
//     console.log(row);

//     for (let i=2; i<row; i++){
//         //  page.locator('//table[@name="BookTable"]//tr').nth(i);
//         const bookname1 = await page.locator(`//table[@name="BookTable"]//tr[${i}]//td[1]`).textContent();
//         // console.log(bookname1);

//         if (bookname1 === "Master In Selenium"){
//             const author = await page.locator(`//table[@name="BookTable"]//tr[${i}]//td[2]`).textContent();
//             console.log("Author of book Master In Selenium :", author);
//             break;

//         }
        
//     }

// })

test("You Tube", async({page}) =>{
    await page.goto('https://www.youtube.com/');
    await page.locator('//input[@name="search_query"]').fill("radhe radhe bol");
    await page.locator('//span[contains (text(), " radhe bol mana")]').click();
    await page.waitForTimeout(10000);

}) 