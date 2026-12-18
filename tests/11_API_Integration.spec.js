import{test,expect,request} from '@playwright/test'
let Apitoken ;
let OrderID;
const loginPayload = {userEmail:'suganeshbhoir@gmail.com',userPassword:'Sug@9224bhoir'}; //javscript
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
test.beforeAll(async()=>
{
    //log in by api
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login/',{data:loginPayload});
    expect(await loginResponse.ok()).toBeTruthy();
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
});

test.beforeEach(()=>
{

});

test('LoginWithAPi',async({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },Apitoken);
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator('table').waitFor();

    const rows = await page.locator('tbody tr');
        for (let i=0;i< await rows.count();i++)
        {
            const Myorderid = await rows.nth(i).locator('th').textContent();
            if(Myorderid === OrderID)
            {
                console.log(Myorderid)
                await rows.nth(i).locator('button').first().click();
                break;
            }
            
        }
        const viwePageorderId = await page.locator('.col-text').textContent()
        await page.pause();
        expect(OrderID.includes(viwePageorderId)).toBeTruthy();
    
});