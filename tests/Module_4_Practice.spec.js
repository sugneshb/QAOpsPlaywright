import {test,expect} from '@playwright/test'
import console from 'node:console';

test('clientWebsite',async({page})=>{

    const Email = 'sugbhoir1122q5@gmail.com';
    const password = 'Sugbhoir@11251';
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.waitForTimeout(2000);

    await page.locator('.text-reset').click();
    await page.waitForTimeout(1000);
    //register
    await page.locator('#firstName').fill('suganesh');
    await page.locator('#lastName').fill('bhoir');
    await page.locator('#userEmail').fill(Email);
    await page.locator('#userMobile').fill('8102220299');
    
    await page.locator('input[value=Male]').click();
    await page.locator('#userPassword').fill(password);
    await page.locator('#confirmPassword').fill(password);
    await page.locator('[type=checkbox]').click();
    await page.locator('#login').click();
    await page.waitForTimeout(1000);
    await page.locator('.btn.btn-primary').click();
    await page.waitForTimeout(1000);
    // log in using the cred
    await page.locator('#userEmail').fill(Email);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    // get the product 
    await page.locator('.card-body b').first().waitFor() //alternatove to wait using first because multiple element
    const Product = await page.locator('.card-body b');
    console.log(await Product.first().textContent());
    console.log(await Product.last().textContent());
    await page.waitForTimeout(2000);
    //20 waitforloadstate
    await page.waitForLoadState('networkidle');// sometime issue
    const AllProduct = await Product.allTextContents();
    console.log(AllProduct);

})