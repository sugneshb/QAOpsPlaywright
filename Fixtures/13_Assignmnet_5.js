import{ test as base,request} from '@playwright/test';

let APItoken;
let Eventname = 'My Summit';
const EventCreationPayload = {
  title: Eventname,
  description: "A premier technology conference.",
  category: "Conference",
  venue: "Bangalore International Centre",
  city: "Bangalore",
  eventDate: "2027-06-15T09:00:00.000Z",
  price: 1500,
  totalSeats: 500
};

export const EventTest = base.extend(
    {
        authenticatePage : async({browser},use)=>{

            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto('https://eventhub.rahulshettyacademy.com/login');
            await page.getByPlaceholder('you@email.com').waitFor();
            await page.getByPlaceholder('you@email.com').fill('suganesh@gmail.com');
            await page.locator('#password').fill('Sug@1125bhoir');
            await page.getByRole('button',{name:'Sign In'}).click();
            await page.locator('#nav-home').waitFor();
            await use(page);

        },
        CreateEvent : async({},use)=>{
            const Apicontext = await request.newContext();
            const LogInResponse = await Apicontext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',
                {
                    data:
                    {
                        email: "suganesh@gmail.com",
                        password: "Sug@1125bhoir"
                    }
                }
            )
            const LogInResponseJson = await LogInResponse.json();
            APItoken = await LogInResponseJson.token;

            const EventCreation = await Apicontext.post('https://api.eventhub.rahulshettyacademy.com/api/events',
                {
                    data:EventCreationPayload,
                    headers:
                    {
                        Authorization: 'Bearer ' + APItoken,
                        'Content-Type':'application/json'
                    }
                }
            )
            await use({Eventname});
        }

    }
)