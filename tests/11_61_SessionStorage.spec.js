import{test,expect} from '@playwright/test';
let WebContext
test.beforeAll(async({browser})=>{

    const context  = await browser.newContext();
    const page = await context.newPage();
    const Email = 'suganeshbhoir@gmail.com';
    const password = 'Sug@9224bhoir';
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.waitForTimeout(2000);

    await page.locator('#userEmail').fill(Email);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
    await context.storageState({path:'state.json'});

    WebContext = await browser.newContext({storageState:'state.json'})
})

test('StorageState',async()=>{
    
    const page =await WebContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('[routerlink*=cart]').click();
    await page.waitForTimeout(5000);
})

test('Another',async()=>{
    const page = await WebContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.waitForTimeout(5000);
})