import {expect} from '@playwright/test';
export class newAccount{
    constructor(page){
        this.page = page;
        this.fName = page.getByRole('textbox', { name: 'First name', exact: true });
        this.lName = page.getByRole('textbox', { name: 'Surname', exact: true });
        this.date = page.getByRole('combobox', { name: 'Select day' });
        this.month = page.getByRole('combobox', { name: 'Select month' });
        this.year = page.getByRole('combobox', { name: 'Select year' });
        this.genderMale = page.getByRole('combobox', { name: 'Gender' });
        this.mobileNoBox = page.getByRole('textbox', { name: 'Mobile number or email address', exact: true });
        this.mobileNoError = page.getByText(/Too many users have this phone number listed as pending/i);
        this.passwordBox = page.getByRole('textbox', { name: 'Password', exact: true });
        this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });

    }

    async fillDetail(firstName,lastName,MoNumber,Pass){
        await this.fName.fill(firstName);
        await this.lName.fill(lastName);
        await this.date.click();
        await this.page.getByRole('option', { name: '30', exact: true }).click();
        await this.month.click();
        await this.page.getByRole('option', { name: 'August', exact: true }).click();
        await this.year.click();
        await this.page.getByRole('option', { name: '1992', exact: true }).click();
        await this.genderMale.click();
        await this.page.getByRole('option', { name: 'Male', exact: true }).click();
        await this.mobileNoBox.fill(MoNumber);
        await this.passwordBox.fill(Pass);
        await this.submitButton.click();
    }

    async validateError(){
        await expect(this.mobileNoError).toBeVisible();
        await expect(this.mobileNoError).toContainText("Too many users");
    }


}