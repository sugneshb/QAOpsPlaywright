const { expect } = require('@playwright/test');
class PlaceOrder
{
    constructor(page)
    {
        this.page =page;
        this.cvv = page.locator(".field.small:has-text('CVV Code') input");
        this.cardName = page.locator(".field:has-text('Name on Card ') input");
        this.selectCountry = page.getByPlaceholder('Select Country');
        this.usermail = page.locator('.user__name label');
        this.placeOrderBtn = page.locator('.action__submit');
    }
    async orderProduct(Email)
    {   
        await this.page.waitForLoadState('networkidle');
        await this.cvv.fill('346');
        await this.cardName.fill('suganesh bhoir');
    
        await this.selectCountry.pressSequentially('India',{'delay':200});
        const dropdown = this.page.locator('.ta-results');
        await dropdown.waitFor();
        const options = await dropdown.locator('button').count();
        for(let i = 0; i < options;i++)
        {
            if(await dropdown.locator('button').nth(i).textContent() === ' India')
                {
                    await dropdown.locator('button').nth(i).click();
                    break;
                }
        }
        expect(await this.usermail.first()).toHaveText(Email);
        await this.placeOrderBtn.click();

    }
}

module.exports = {PlaceOrder};