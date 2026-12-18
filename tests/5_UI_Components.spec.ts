import{test,expect} from '@playwright/test'
import { text } from 'node:stream/consumers';

test('StaticDropDown',async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('[type=password]').fill('Learning@830$3mK2');
    //if <select> tag is present then we can use this
    await page.locator('select.form-control').selectOption('Consultant');
    await page.pause(); // pause and open playwright inspector
    //select the radio button
    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
    //23
    await expect(page.locator('.radiotextsty').last()).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
    //check it should be unchcek
    expect(await page.locator('#terms').isChecked()).toBeFalsy();

    //24 
    const documentLink = page.locator('.blinkingText').first()
    await expect(documentLink).toHaveAttribute('class','blinkingText');

})

//26 swithing the window,tabs by browser context

test('SwitchTab',async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = page.locator('.blinkingText').first();

    const [LinkPage] = await Promise.all([   
        context.waitForEvent('page'),
        documentLink.click()
    ]);
    
    const textName = await LinkPage.locator('.red').textContent();
    const SplitedText = textName.split('@');
    const domain = SplitedText[1].split(' ')[0]
    console.log(domain);
    await page.pause();
    await page.bringToFront() // to bring in front
    await page.locator('#username').fill(domain);
    
})

//27 diff between textcontent & Inputvalue
//textcontent - when attached to DOM
//Inputvalue - when we entered from our side
