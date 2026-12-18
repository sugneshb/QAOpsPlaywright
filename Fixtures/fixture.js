import {test as base,request} from '@playwright/test'
const loginPayload = {userEmail:'suganeshbhoir@gmail.com',userPassword:'Sug@9224bhoir'}; //javscript
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let Apitoken;
let OrderID;
export const customtest = base.extend(
{
    authenticatedPage : async ({browser}, use)=>
    {   //setup
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://rahulshettyacademy.com/client/');
        await page.waitForTimeout(2000);

        await page.locator('#userEmail').fill('suganesh@gmail.com');
        await page.locator('#userPassword').fill('suganesh@gmail.com');
        await page.locator('#login').click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(5000);
        await page.locator('.card-body b').first().waitFor();

        await use(page);
        //after this what ever written it will use as teardown
        await context.close();
    },

    CreateOrder : async({},use)=>
    {
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login/',{data:loginPayload});
        const loginResponseJson = await loginResponse.json();
        Apitoken = await loginResponseJson.token;
        console.log(Apitoken);
        //create order by api
        const OrderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data:OrderPayload,
                headers: 
                {
                    'Authorization':Apitoken,
                    'Content-Type':'application/json'
                },
            }
        )
        const OrderResponseJson = await OrderResponse.json();
        console.log(OrderResponseJson);
        OrderID = OrderResponseJson.orders[0];
        await use({Apitoken,OrderID});

    },
    // for data drivern
    testDataForOrder :
    {
        ProductName:'ADIDAS ORIGINAL',
        userEmail : 'suganeshbhoir@gmail.com',
        userPassword:'Sug@9224bhoir'
    }

}
);