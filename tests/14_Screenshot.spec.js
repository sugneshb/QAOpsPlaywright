import {test,expect} from '@playwright/test'

test('Screenshot Demo',async({page})=>{
   
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    
    //38 GetByLabel
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click();
    await page.screenshot({path:'screeshotDemo.png'});
    //only the element screenshot
    await page.getByLabel('Employed').screenshot({path:'element.png'});
    //full page screesnhot
    await page.screenshot({path:'fullpage.png',fullpage:true});
    await page.getByLabel('Gender').selectOption('Female');
})

test('visula testing Demo',async({page})=>{
    await page.goto('https://www.google.com/');
    expect(await page.screenshot()).toMatchSnapshot('google.png');//to visual testing
})
