import{test,expect,request} from '@playwright/test'
import{customtest} from '../Fixtures/fixture.js'

const loginPayload = {userEmail:'suganeshbhoir@gmail.com',userPassword:'Sug@9224bhoir'}; //javscript
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};



customtest('LoginWithAPi',async({page,CreateOrder})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },CreateOrder.Apitoken);
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator('table').waitFor();

    /*const rows = await page.locator('tbody tr');
        for (let i=0;i< await rows.count();i++)
        {
            const Myorderid = await rows.nth(i).locator('th').textContent();
            if(Myorderid === CreateOrder.OrderID)
            {
                console.log(Myorderid)
                await rows.nth(i).locator('button').first().click();
                break;
            }
            
        }*/
        await page.locator('tbody tr').filter({hasText:CreateOrder.OrderID}).getByRole('button',{name:'View'}).click();
        const viwePageorderId = await page.locator('.col-text').textContent()
        expect(CreateOrder.OrderID.includes(viwePageorderId)).toBeTruthy();
   
});