import { BasePage } from "./BasePage";
// import { InventortyPage } from "./InventoryPage";

export class CartPage extends BasePage{
    constructor(page){
        super(page);
        this.headerText = page.getByText('Your Cart');
        this.checkOutButton = page.locator("#checkout");
        this.continueShoppingButton = page.locator('#continue-shopping');
        this.removeBackpackButton = page.locator('#remove-sauce-labs-backpack');
        this.removeTshirtButton = page.locator('#remove-sauce-labs-fleece-jacket');
        this.inventoryNameBackpack = page.locator('//div[contains (text(),"Backpack")]');
        this.inventoryDetailName = page.locator('//div[@class = "inventory_details"]');

    }

    

}