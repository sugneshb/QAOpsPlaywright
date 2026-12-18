import{test,expect} from '@playwright/test'
import { time } from 'node:console';

test('clientWebsite',async({page})=>{

    const Email = 'sugbhoir1122q5@gmail.com';
    const password = 'Sugbhoir@11251';
    await page.goto('https://rahulshettyacademy.com/client/');
    
    // log in using the cred
    await page.getByPlaceholder('email@example.com').fill(Email);
    await page.getByPlaceholder('enter your passsword').fill(password);
    await page.getByRole('button',{name:'Login'}).click();
    // get the product 
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor() //alternatove to wait using first because multiple element
    await page.locator('.card-body').filter({hasText:'iphone 13 pro'}).getByRole('button',{name:'Add To Cart'}).click();
    await page.locator('li').getByRole('button',{name:'Cart'}).click();

    await page.locator('div li').first().waitFor();
    await expect(page.getByText('iphone 13 pro')).toBeVisible();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder('Select Country').pressSequentially('india',{'time':100});
    await page.getByRole('button',{name:'India'}).nth(1).click();
    await page.getByText('Place Order').click();

    await expect(page.getByText(' Thankyou for the order. ')).toBeVisible();

})