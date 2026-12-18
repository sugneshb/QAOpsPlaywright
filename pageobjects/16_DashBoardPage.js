class DashboardPage
{
    constructor(page)
    {
        this.page = this.page;
        this.products = page.locator('.card-body');
        this.productText = page.locator('.card-body b');
        this.cartButton = page.locator('[routerlink*=cart]');
    }
    async SearchProductAddCart(ProductName)
    {
        const titles = await this.productText.allTextContents();
        console.log(titles);
        const ProductCount = await this.products.count();

        for(let i=0; i<ProductCount; i++)
        {

            if(await this.products.nth(i).locator('b').textContent() === ProductName)
                {
                    await this.products.nth(i).getByText(' Add To Cart').click();
                    break;
                }

        }
    }
    async NavigateToCart(){
        await this.cartButton.click();
    }
}
module.exports = {DashboardPage};