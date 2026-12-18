import{customtest} from '../Fixtures/fixture.js'

customtest('security test',async({authenticatedPage})=>{

    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    
    await authenticatedPage.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        async(route) =>
            {
                route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b0dbba8f1e24e33a3d6a111'});
            }    
            
    )

    await authenticatedPage.locator("button:has-text('View')").click();
    await authenticatedPage.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b0dbba8f1e24e33a3d6a111');
    await authenticatedPage.waitForTimeout(10*1000);
    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();


})