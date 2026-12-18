import {test,expect} from '@playwright/test'
//json->string-> jsobject
const dataset = JSON.parse(JSON.stringify(require('../test-data-json/placeorderTestData.json')));

test('Data Driven test',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.waitForTimeout(2000);
    await page.locator('#userEmail').fill(dataset.username);
    await page.locator('#userPassword').fill(dataset.password);
    await page.locator('#login').click();
});