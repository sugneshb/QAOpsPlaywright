const {LoginPage} = require('../pageobjects/16_LoginPage.js');
const {DashboardPage} = require('../pageobjects/16_DashBoardPage.js');
const {CheckoutCart} = require('../pageobjects/16_CartPage.js');
const {PlaceOrder} = require('../pageobjects/16_CheckoutPage.js');

class POManager
{
    constructor(page,ProductName)
    {   
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.checkoutCart = new CheckoutCart(page,ProductName);
        this.placeOrder = new PlaceOrder(page);
    }
    getLoginPage()
    {
        return this.loginPage;
    }
    getdashboardpage()
    {
        return this.dashboardPage;
    }
    getcheckoutCart()
    {
        return this.checkoutCart;
    }
    getplaceOrder()
    {
        return this.placeOrder;
    }
}
module.exports = {POManager};