import {test, expect} from '@playwright/test';
// import { BasePage } from '../SauceDemo/BasePage';
import { LoginPage } from '../SauceDemo/LoginPage';
import { InventortyPage } from '../SauceDemo/InventoryPage';

test("SauceDemo POM", async({page})=>{
    const login = new LoginPage(page);

    await login.goto();
    await expect(login.header).toBeVisible();
    await expect(login.header).toHaveText("Swag Labs");
    await expect(login.userNameInput).toBeVisible();
    await expect(login.passwordInput).toBeVisible();
    await expect(login.loginButton).toBeVisible();
    await expect(login.loginButton).toBeEnabled();

    await login.login("standard_user", "secret_sauce");
    await expect(login.menu).toBeVisible();

    const invent = new InventortyPage(page);
    await invent.itemAddToCart();
    await invent.cartItem();
    await invent.clickCart();

    await login.logOut();
    await expect(login.header).toBeVisible();
    await expect(login.userNameInput).toBeVisible();
    await expect(login.passwordInput).toBeVisible();
    await expect(login.loginButton).toBeVisible();

})