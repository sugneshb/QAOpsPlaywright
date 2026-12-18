import{test,expect} from '@playwright/test'
import{customtest} from '../Fixtures/fixture.js'

customtest('FixtureDemo',async({authenticatedPage,CreateOrder, testDataForOrder})=>
{
    await authenticatedPage.goto('https://rahulshettyacademy.com/client/');
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator('table').waitFor();
    console.log(CreateOrder.orderID);
    await expect(authenticatedPage.getByText(CreateOrder.orderID)).toBeVisible();
    console.log(testDataForOrder.ProductName);//getting data

})