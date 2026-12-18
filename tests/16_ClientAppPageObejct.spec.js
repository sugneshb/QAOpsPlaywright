import {test,expect} from '@playwright/test';
const {LoginPage} = require('../pageobjects/16_LoginPage.js');
const {DashboardPage} = require('../pageobjects/16_DashBoardPage.js');
const {CheckoutCart} = require('../pageobjects/16_CartPage.js');
const {PlaceOrder} = require('../pageobjects/16_CheckoutPage.js');

test('Page object Login',async({page})=>{
    const Email = 'suganeshbhoir@gmail.com';
    const password = 'Sug@9224bhoir';
    const ProductName = 'ADIDAS ORIGINAL';
    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.validLogin(Email,password);
    const dashboardpage = new DashboardPage(page);
    await dashboardpage.SearchProductAddCart(ProductName);
    await dashboardpage.NavigateToCart();
    const checkoutcart = new CheckoutCart(page,ProductName);
    await checkoutcart.CheckoutProduct();
    const placeorder = new PlaceOrder(page);
    await placeorder.orderProduct(Email);

})