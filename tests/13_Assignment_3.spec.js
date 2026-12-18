import { expect } from '@playwright/test'
import{newTest} from '../Fixtures/13_Assignment_3.js'

newTest('SixEvent',async({LoginAndGoToSixEvent})=>{

    await expect(LoginAndGoToSixEvent.locator('#event-card').first()).toBeVisible();
    const TotalCard = await LoginAndGoToSixEvent.locator('#event-card').count()
    console.log('Total Card - '+TotalCard);
    await expect(TotalCard).toBe(6);
    const bannerText = await LoginAndGoToSixEvent.getByText(/sandbox holds up to/i).textContent();
    console.log(bannerText);
    expect(await LoginAndGoToSixEvent.getByText(/sandbox holds up to/i).isVisible()).toBeTruthy();
    expect(bannerText).toContain('9 bookings');
})

newTest('FourEvent',async({LogInAnGoToFourEvent})=>{
    await expect(LogInAnGoToFourEvent.locator('#event-card').first()).toBeVisible();
    const TotalCard = await LogInAnGoToFourEvent.locator('#event-card').count()
    console.log('Total Card - '+TotalCard);
    expect(TotalCard).toBe(4);
    await expect(LogInAnGoToFourEvent.getByText(/sandbox holds up to/i)).not.toBeVisible();
})
