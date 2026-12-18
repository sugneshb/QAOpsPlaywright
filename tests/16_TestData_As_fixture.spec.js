import{test,expect} from '@playwright/test'
const {POManager} = require('../pageobjects/16_PageObject_manager.js');
import {Customtest} from '../test-data-json/test-base.js';

//you can add test data as fixture only for the only one run not like json
Customtest('use of test data Fixture ',async({page,testDataForOrder})=>{

        const poManger = new POManager(page);
        const loginPage = poManger.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);

})

