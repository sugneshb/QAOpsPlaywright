import{customtest} from '../Fixtures/fixture.js'

const FakePayLoad = {data:[],message:"No Orders"};
const ApiUrl = 'https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*'
customtest('Network Response Intercept',async({authenticatedPage})=>{

    await authenticatedPage.route(ApiUrl,
        async(route)=>{
            const response = await route.fetch();
            await route.fulfill({response,json:FakePayLoad})

        }
    )
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*');
    console.log(await authenticatedPage.locator('.mt-4').textContent());

})