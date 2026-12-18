import {test,expect} from '@playwright/test'

test('GetBy_Locators',async({page})=>{
   
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    
    //38 GetByLabel
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click(); //we can use check method
    await page.getByLabel('Gender').selectOption('Female');
    //npx playwright test --ui to run the test case

    //39 GetByPlaceholder,getByRole,getByText
    await page.getByPlaceholder('Password').fill('abc@11');

    await page.getByRole('button',{name:'Submit'}).click();

    await page.getByText('Success! The Form has been submitted successfully!.').click();

    await page.getByRole('link',{name:'Shop'}).click();

    //another Chaining method
    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();

    //41 assertion timeout
    //defult timeout is 5 sec overide timeout using timeout
    // override globally in config.js change
    //await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({timeout:10000});
});

//42 test level timeout
test('Test level timeout',async({page})=>{
   
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    
    
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click(); //we can use check method
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('abc@11');
    await page.getByRole('button',{name:'Submit'}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').click();
    await page.getByRole('link',{name:'Shop'}).click();
// test level timeout
    const slowExpect = expect.configure({timeout:9000});
    await slowExpect(page.locator('.my-4').first()).toHaveText('Shop Name');

// 43 set the custome test timeout
    test.timeout(60000);

});