import { expect } from "@playwright/test";
export class BasePage {

    constructor(page){
        this.page = page;

    }

    async goToURL(url){
        await this.page.goto(url);
    }

    async fillMethod(locator, text){
        await locator.fill(text);
    }

    async clickMethod(locator){
        await locator.click();
    }

    async getText(locator){
        return await  locator.textContent();
    }

    async checkVisibility(locator){
        await expect(locator).toBeVisible();

    }
}