import {test,expect} from '@playwright/test'

test('DashBoard_Practice',async({page})=>{

    const Email = 'suganeshbhoir@gmail.com';
    const password = 'Sug@9224bhoir';
    
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.waitForTimeout(2000);

    await page.locator('#userEmail').fill(Email);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
    //30 dynamically find the prodcut
    // add to cart zara coat 3
    const products = await page.locator('.card-body');
    const ProductName = 'ZARA COAT 3';
    const ProductCount = await products.count();

    for(let i=0; i<ProductCount; i++)
    {
        //locator chaining locator.locator 
        if(await products.nth(i).locator('b').textContent() === ProductName)
            {
                await products.nth(i).getByText(' Add To Cart').click();
                break;
            }

    }
    //31 Add Assertion
    await page.locator('[routerlink*=cart]').click();
    await page.locator('div li').first().waitFor();
    const CheckCart = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(CheckCart).toBeTruthy();

    //32 Handle Auto suggestion dropdown
    await page.getByRole('button',{name:'Checkout'}).click();
    //details
    await page.locator(".field.small:has-text('CVV Code') input").fill('346');
    await page.locator(".field:has-text('Name on Card ') input").fill('suganesh bhoir');
    // another way await page.getByRole('text = Checkout').click();
    await page.getByPlaceholder('Select Country').pressSequentially('India',{'delay':200});
    const dropdown = page.locator('.ta-results');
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

    //34 assertion, placing order & grab order id
    expect(await page.locator('.user__name label').first()).toHaveText(Email);
    await page.locator('.action__submit').click();
    expect(await page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const OrderID = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(OrderID);

    // practice
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator('table').waitFor();
    const MyOrderID = OrderID?.replaceAll('|', '').trim();
    console.log(MyOrderID);
    const rows = await page.locator('tbody tr');
    for (let i=0;i< await rows.count();i++)
    {
        const orderid = await rows.nth(i).locator('th').textContent();
        if(orderid === MyOrderID)
        {
            console.log(orderid)
            await rows.nth(i).locator('button').first().click();
            break;
        }
        
    }
    const viwePageorderId = await page.locator('.col-text').textContent()
    expect(MyOrderID?.includes(viwePageorderId)).toBeTruthy();

})