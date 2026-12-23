import {test, expect} from '@playwright/test';

test ("Table Handling", async({page})=>{
    await page.goto("https://assertqa.com/practice/webtables");

    const table=  page.locator('#employees-table');
    const header=  table.locator(' thead tr th');

    const count= await header.count();
    console.log("Header Count=", count);

    await expect (header.nth(0)).toBeVisible();
    const headerTxt = await table.locator("thead tr th").allTextContents();
    console.log("All Text",headerTxt);
   
    const a = await header.nth(0).textContent();
    console.log(a);
    // await expect (header).nth(1).tohavetext


    await expect(header.nth(0)).toHaveText('ID');
    await expect(header.nth(1)).toHaveText('First Name');

    const tableRow =  table.locator('tbody tr').nth(2);
    // const p=await tableRow.locator("td").nth(6).textContent();
    // console.log(p);
    const d = await tableRow.allTextContents();
    console.log(d)

    const tableDataText = await tableRow.locator("td").nth(6).textContent();
    console.log(tableDataText);
    await expect (tableRow.locator("td").first()).toHaveText('3');
    await expect (tableRow.locator("td").nth(1)).toHaveText('Michael');
    await expect (tableRow.locator("td").nth(2)).toHaveText('Williams');
    await expect (tableRow.locator("td").nth(3)).toHaveText('m.williams@company.com');
    await expect (tableRow.locator("td").nth(4)).toHaveText('42');
    await expect (tableRow.locator("td").nth(5)).toHaveText('$95,000');
    await expect (tableRow.locator("td").nth(6)).toHaveText('Engineering');
    await expect (tableRow.locator("td").last()).toHaveText('Active');


})