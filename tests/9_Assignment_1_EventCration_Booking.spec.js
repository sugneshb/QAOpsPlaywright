import{test,expect} from '@playwright/test'

test('Event_Booking',async({page})=>{

    const email = 'suganesh@gmail.com';
    const password = 'Sug@1125bhoir';
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByPlaceholder('you@email.com').waitFor();
    await page.getByPlaceholder('you@email.com').fill(email);
    await page.locator('#password').fill(password);
    await page.getByRole('button',{name:'Sign In'}).click();
    await page.locator('#nav-home').waitFor();
//Create Event
    await page.getByRole('button',{name:'Admin'}).click();
    await page.getByText('Manage Events').first().click();
    await page.locator('#event-title-input').waitFor();
    await page.locator('#event-title-input').fill('Haldi');
    await page.getByPlaceholder('Describe the event…').fill('All Haldi');
    await page.locator('#category').selectOption('Festival');
    await page.locator('#city').fill('Pali');
    await page.locator('#venue').fill('ganesh nagar');
    await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('2');
    await page.locator("[id= 'event-date-\&-time']").fill('2027-11-12T13:00');
    await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('500');
    await page.getByRole('button', { name: '+ Add Event' }).click();
    await page.locator('#nav-events').click();
//book that event
    await page.locator('#event-card').first().waitFor();
    const OurEvent= await page.locator('#event-card').filter({ hasText: 'Haldi' });
    const SeatCount = await OurEvent.locator('.text-xs').last().textContent();
    const TotalSeatCount = SeatCount.split(' ')[0];
    console.log(TotalSeatCount);
    await OurEvent.locator('#book-now-btn').click();
    await page.locator('h1').waitFor();
    await page.locator('#customerName').fill('Suganesh Bhoir');
    await page.locator('#customer-email').fill(email);
    await page.locator('#phone').fill('1234567890');
    await page.locator('#confirm-booking').click();
    const AvailableSeats = TotalSeatCount -1;
    await page.locator('#nav-events').click();
    await page.locator('#event-card').first().waitFor()
    const ExpectedSeats = await OurEvent.locator('.text-xs').last().textContent();
    console.log(ExpectedSeats.split(' ')[0]);
    expect(AvailableSeats===ExpectedSeats.split(' ')[0]);

});