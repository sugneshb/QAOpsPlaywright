import{test,expect} from '@playwright/test'
import { TIMEOUT } from 'node:dns';

test('Single Ticket',async({page})=>{

    const email = 'suganesh@gmail.com';
    const password = 'Sug@1125bhoir';
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByPlaceholder('you@email.com').waitFor();
    await page.getByPlaceholder('you@email.com').fill(email);
    await page.locator('#password').fill(password);
    await page.getByRole('button',{name:'Sign In'}).click();
    await page.locator('#nav-home').waitFor();
    //first event
    await page.locator('#event-card').first().locator('#book-now-btn').click();
    await page.locator('h1').waitFor();
    await page.locator('#customerName').fill('Suganesh Bhoir');
    await page.locator('#customer-email').fill(email);
    await page.locator('#phone').fill('1234567890');
    await page.locator('#confirm-booking').click();
    await page.getByRole('button',{name:'View My Bookings'}).click();
    await page.locator('h1').waitFor();
    //assert booking link
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');
    //view deatils first
    await page.locator('#booking-card').first().waitFor();
    await page.locator('#booking-card').first().getByRole('button',{name:'View Details'}).click();
    //assert booking deatails
    await expect(page.getByText('Event Details')).toBeVisible();
    const BookingRef = await page.locator('span.text-sm').first().textContent();
    console.log('Booking Ref - '+BookingRef);
    const firstCharRef = BookingRef.charAt(0);
    console.log(firstCharRef);
    const BookingTitle = await page.locator('h1').textContent();
    console.log('Booking Title - '+BookingTitle);
    const firstCharTitle = BookingTitle.charAt(0);
    console.log(firstCharTitle);
    // assert first char same
    expect(firstCharRef).toBe(firstCharTitle);
    //Check Refund
    await page.locator('#check-refund-btn').click();
    await expect(page.getByText('Checking your refund eligibility…')).toBeVisible();
    const Result = await page.locator('#refund-result');
    await expect(Result).toBeVisible();
    const textMsg = (await page.locator('#refund-result').textContent());
    await expect(textMsg).toContain('Eligible for refund.');
    await expect(textMsg).toContain(' Single-ticket bookings qualify for a full refund.')

    

})

test('Three Ticket',async({page})=>{

    const email = 'suganesh@gmail.com';
    const password = 'Sug@1125bhoir';
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByPlaceholder('you@email.com').waitFor();
    await page.getByPlaceholder('you@email.com').fill(email);
    await page.locator('#password').fill(password);
    await page.getByRole('button',{name:'Sign In'}).click();
    await page.locator('#nav-home').waitFor();
    //first event
    await page.locator('#event-card').first().locator('#book-now-btn').click();
    await page.locator('h1').waitFor();
    //two time click
    await page.getByRole('button',{name:'+'}).click();
    await page.getByRole('button',{name:'+'}).click();
    await page.locator('#customerName').fill('Suganesh Bhoir');
    await page.locator('#customer-email').fill(email);
    await page.locator('#phone').fill('1234567890');
    await page.locator('#confirm-booking').click();
    await page.getByRole('button',{name:'View My Bookings'}).click();
    await page.locator('h1').waitFor();
    //assert booking link
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');
    //view deatils first
    await page.locator('#booking-card').first().waitFor();
    await page.locator('#booking-card').first().getByRole('button',{name:'View Details'}).click();
    //assert booking deatails
    await expect(page.getByText('Event Details')).toBeVisible();
    const BookingRef = await page.locator('span.text-sm').first().textContent();
    console.log('Booking Ref - '+BookingRef);
    const firstCharRef = BookingRef.charAt(0);
    console.log(firstCharRef);
    const BookingTitle = await page.locator('h1').textContent();
    console.log('Booking Title - '+BookingTitle);
    const firstCharTitle = BookingTitle.charAt(0);
    console.log(firstCharTitle);
    // assert first char same
    expect(firstCharRef).toBe(firstCharTitle);
    //Check Refund
    await page.locator('#check-refund-btn').click();
    await expect(page.getByText('Checking your refund eligibility…')).toBeVisible();
    const Result = await page.locator('#refund-result');
    await expect(Result).toBeVisible();
    const textMsg = (await page.locator('#refund-result').textContent());
    await expect(textMsg).toContain('Not eligible for refund.');
    await expect(textMsg).toContain(' Group bookings (3 tickets) are non-refundable.');


})