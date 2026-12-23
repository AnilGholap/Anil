import {test, expect} from '@playwright/test';
import userData from '../Test Data/userData.json';


for (const uData of userData){
test (`Data Driven TC ${uData.username}`, async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByRole('textbox', { name : "username"}).fill(uData.username);
    await page.getByRole('textbox', { name : "password"}).fill(uData.password);
    await page.getByRole('button', {type : "submit"}).click();

    


    if (uData.expected == "Dashboard"){
         expect(page.getByText("Dashboard")).toBeVisible;
         const heading = await page.locator('//h6["Dashboard"]').textContent();
         console.log(heading);
        console.log(`Login Successful using UID : ${uData.username} and Password : ${uData.password}`);
    }
    else {
         expect(page.getByText("Invalid credentials")).toBeVisible;
         const inValidMsg = await page.getByText("Invalid credentials").textContent();
         console.log(inValidMsg);
         console.log(`User Entered Invalid Username : ${uData.username} and Password : ${uData.password}`);

    }



})
}
