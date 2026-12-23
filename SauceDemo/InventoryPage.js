import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";
export class InventortyPage extends BasePage{
    constructor(page){
        super(page);
        this.sauceLabsBackpackAddToCart = page.locator("#add-to-cart-sauce-labs-backpack");
        this.TShirtRedAddToCart = page.locator('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]');
        this.bikeLightAddToCart = page.locator("#add-to-cart-sauce-labs-bike-light"); 
        this.boltTShirtAddToCart = page.locator("#add-to-cart-sauce-labs-bolt-t-shirt");
        this.fleeceJacketAddToCart = page.locator("#add-to-cart-sauce-labs-fleece-jacket");
        this.onesieAddToCart = page.locator("#add-to-cart-sauce-labs-onesie");
        this.shoppingBadge = page.locator(".shopping_cart_badge");
        this.cartIcon =page.getByRole('button', {name : "Cart,"});

    }

    async itemAddToCart(){
        await this.clickMethod(this.sauceLabsBackpackAddToCart);
        await this.clickMethod(this.TShirtRedAddToCart);
    }

    async cartItem(){
       const a =  await this.getText(this.shoppingBadge);
        console.log("Number Of cart item: ", a);

        await expect(this.shoppingBadge).toHaveText(a);
    }

    async clickCart(){
        await this.clickMethod(this.cartIcon);
    }
}