import{test,expect} from '@playwright/test'
const {POManager} = require('../pageobjects/16_PageObject_manager.js');
const dataset = JSON.parse(JSON.stringify(require('../test-data-json/placeorderTestData.json')));

for(const data of dataset)
{
    test(`use of two data ${data.username}`,async({page})=>{

        const poManger = new POManager(page);
        const loginPage = poManger.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.username,data.password);

    })
}
