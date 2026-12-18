import {test,expect} from '@playwright/test'

test('GetBy_Locators',async({page})=>{
   
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click(); //we can use check method
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('abc@11');

    await page.getByRole('button',{name:'Submit'}).click();

    await page.getByText('Success! The Form has been submitted successfully!.').click();

    await page.getByRole('link',{name:'Shop'}).click();

    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();
   
});
