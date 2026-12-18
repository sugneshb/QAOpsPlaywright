import {test,expect} from '@playwright/test'
//test cheanges
//chnages
test('LogInErrorMsg',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.waitForTimeout(2000);
    //css selector id  -  type is depricated  - use fill
    await page.locator('#username').fill('sug');
    //css selector attribute 
    await page.locator('[type=password]').fill('learning');
    await page.locator('#signInBtn').click();
    //wait until it will shown up
    console.log(await page.locator('[style*=block]').textContent());
    const CheckErrorMsg = await page.locator('[style*=block]').textContent();
    await expect(CheckErrorMsg).toContain('Incorrect username/password.');
    await page.waitForTimeout(2000);
    //17_fill method
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('[type=password]').fill('Learning@830$3mK2');
    await page.locator('#signInBtn').click();
    await page.waitForTimeout(2000);
    // we have first and last where multiple same element are present
    console.log(await page.locator('.card-body a').first().textContent());
    // we have to take in between we will use nth 
    console.log(await page.locator('.card-body a').nth(1).textContent());
    //18  list of element
    const cardTitles = await page.locator('.card-body a');
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

})