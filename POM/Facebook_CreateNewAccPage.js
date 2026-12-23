import {expect} from '@playwright/test';
export class newAccount{
    constructor(page){
        this.page = page;
        this.fName = page.locator('#_R_2pd2r4jikacppb6amH1_');
        this.lName = page.locator('#_R_39d2r4jikacppb6amH1_');
        this.datebox = page.getByRole('combobox', { name: 'Select day' });
        this.date = page.getByRole('option', { name: '30' });
        this.monthBox = page.getByRole('combobox', { name: 'Select month' });
        this.month = page.getByRole('option', { name: 'August' });
        this.yearBox = page.getByRole('combobox', { name: 'Select year' });
        this.year = page.getByRole('option', { name: '1992' });
        this.genderBox = page.getByRole('combobox', { name: 'Gender' });
        this.genderMale = page.getByRole('option', { name: 'Male' , exact: true});
        this.mobileNoBox = page.locator('#_R_6ad8r4jikacppb6amH1_');
        this.mobileNoError = page.locator('//span[contains(text(), "try a different number.")]');
        this.passwordBox = page.locator('#_R_clar4jikacppb6amH1_');
        this.submitButton = page.getByRole('button', {name : "Submit"});

    }

    async fillDetail(firstName,lastName,MoNumber,Pass){
        await this.fName.fill(firstName);
        // await this.page.waitForTimeout(3000);
        await this.lName.fill(lastName);
        await this.datebox.click();
        await this.date.click();
        await this.monthBox.click();
        await this.month.click();
        await this.yearBox.click();
        await this.year.click();
        await this.genderBox.click();
        await this.genderMale.click();
        await this.mobileNoBox.fill(MoNumber);
        await this.passwordBox.fill(Pass);
        await this.submitButton.click();
    }

    async validateError(){
        await expect(this.mobileNoError).toBeVisible();
        await expect(this.mobileNoError).toContainText("try a different number.");
    }


}