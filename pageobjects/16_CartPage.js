import { expect } from "playwright/test";

class CheckoutCart
{
    constructor(page,ProductName)
    {
        this.page = page;
        this.SearchProduct = this.page.locator(`h3:has-text("${ProductName}")`);;
        this.checkoutButton = this.page.getByRole('button',{name:'Checkout'});
      
    }
    async CheckoutProduct()
    {
        await this.page.waitForLoadState('networkidle');
        await this.checkoutButton.waitFor();
        expect(await this.SearchProduct.isVisible()).toBeTruthy();
        await this.checkoutButton.click();

    }
}
module.exports = {CheckoutCart};