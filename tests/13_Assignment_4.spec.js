import {test,expect,request} from '@playwright/test'
let ApiToken;
let EventId;
let OrderId;
test('CrossBrowser_Denied',async({page})=>{

    const ApiContext = await request.newContext();
    const LogInResponse = await ApiContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {data:
            {
                email: "suganesh@gmail.com",
                password: "Sug@1125bhoir"
            }
        }
    )
    expect(LogInResponse.ok()).toBeTruthy();
    const LoginResponseJson = await LogInResponse.json();
    ApiToken = LoginResponseJson.token;
    console.log(ApiToken);

    const GetEventResponse = await ApiContext.get('https://api.eventhub.rahulshettyacademy.com/api/events',
        {
            headers:
            {
                Authorization: 'Bearer ' + ApiToken,
                'Content-Type':'application/json'
            }
        }
    )
    expect(GetEventResponse.ok()).toBeTruthy();
    const GetEventResponseJson = await GetEventResponse.json();
    EventId = GetEventResponseJson.data[1].id 
    console.log(EventId);

    const BookingResponse =  await ApiContext.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
        {
            data:
            {
                "eventId": EventId,
                "customerName": "Sug Sharma",
                "customerEmail": "suganesh@gmail.com",
                "customerPhone": "+91-1234567890",
                "quantity": 1
            },
             headers:
            {
                Authorization: 'Bearer ' + ApiToken,
                'Content-Type':'application/json'
            }
        }
    )
    expect(BookingResponse.ok()).toBeTruthy();
    const BookingResponseJson = await BookingResponse.json();
    OrderId = BookingResponseJson.data.id;
    console.log(OrderId);

    // login using another account
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByPlaceholder('you@email.com').waitFor();
    await page.getByPlaceholder('you@email.com').fill('daksh@gmail.com');
    await page.locator('#password').fill('Sug@9224bhoir');
    await page.getByRole('button',{name:'Sign In'}).click();
    await page.locator('#nav-home').waitFor();
    await page.goto('https://eventhub.rahulshettyacademy.com/bookings/'+OrderId);
    await page.waitForLoadState('networkidle');
    await expect( page.getByText('Access Denied')).toBeVisible();
    await expect( page.getByText('You are not authorized to view this booking')).toBeVisible();

})