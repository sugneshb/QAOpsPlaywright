import{test,expect} from '@playwright/test'
import{EventTest} from '../Fixtures/13_Assignmnet_5.js'

EventTest('EventCheck',async({authenticatePage,CreateEvent})=>{
    await authenticatePage.goto('https://eventhub.rahulshettyacademy.com');
    await authenticatePage.locator('#nav-events').click();
    await authenticatePage.locator('#event-card').first().waitFor();
    console.log('Event Created is: - '+CreateEvent.Eventname);
    await expect(authenticatePage.getByText(CreateEvent.Eventname)).toBeVisible();
   
})