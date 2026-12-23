import {test, expect} from '@playwright/test';

test("Facebook",async ({page}) =>{
    await page.goto("https://www.facebook.com/");
    const text = page.getByText('Log in to Facebook');
    await expect (text).toBeVisible();
    await expect (text).toContainText("Log in to Facebook");
    console.log("Text displayed:", text);
    
    

})

try {
    text.toBe();
    
}
catch(error){

    console.log("Error Message:", error.message);
    console.log("Error Name:",error.name);

}
