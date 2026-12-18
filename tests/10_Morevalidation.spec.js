import{test,expect} from '@playwright/test'

test('PopUpValidation',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    //await page.goto('https://google.com');
    //comback to first page
    //await page.goBack();
    //next page
    //await page.goForward();
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    //java or javascript alert popup
    page.on('dialog',dialog => dialog.accept()); //dismiss to reject // whenever this happen in the script
    await page.locator('#confirmbtn').click();
    //hover
    await page.locator('#mousehover').hover();
    //54 iframe
    const framePage = page.frameLocator('#courses-iframe');
    //visible only select visible element not hidden
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    await framePage.locator('.text h2').waitFor();
    const Numbertext = await framePage.locator('.text h2').textContent();
    console.log(Numbertext.split(' ')[1]);

});
