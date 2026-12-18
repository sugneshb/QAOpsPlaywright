import{test,expect} from '@playwright/test'
const {POManager} = require('../pageobjects/16_PageObject_manager.js');

test('Using Page object Manager',async({page})=>{

    const Email = 'suganeshbhoir@gmail.com';
    const password = 'Sug@9224bhoir';
    const ProductName = 'ADIDAS ORIGINAL';
    const poManger = new POManager(page,ProductName);
    const loginPage = poManger.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(Email,password);
    const dashboardpage = poManger.getdashboardpage(); 
    await dashboardpage.SearchProductAddCart(ProductName);
    await dashboardpage.NavigateToCart();
    const checkoutcart = poManger.getcheckoutCart();
    await checkoutcart.CheckoutProduct();
    const placeorder = poManger.getplaceOrder();
    await placeorder.orderProduct(Email);

})