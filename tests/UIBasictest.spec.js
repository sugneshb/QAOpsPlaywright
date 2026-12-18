const {test, expect} = require('@playwright/test');

test('Browser context',async({browser})=>
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/');
    await page.waitForTimeout(2000);

})

test('First Playwright test',async({page})=> //.only use to run that testcase only
{
    //const context = await browser.newContext();
    //const page = await context.newPage();
    await page.goto('https://google.com/');
    console.log(page.title());
    await expect(page).toHaveTitle('Google');
    await page.waitForTimeout(2000);

})


