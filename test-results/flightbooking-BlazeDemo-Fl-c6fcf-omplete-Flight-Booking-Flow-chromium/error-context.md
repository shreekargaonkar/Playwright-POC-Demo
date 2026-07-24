# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: flightbooking.spec.js >> BlazeDemo Flight Booking >> Complete Flight Booking Flow
- Location: tests\flightbooking.spec.js:10:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "472.56"
Received string:    "555 USD"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - link "Travel The World" [ref=e5] [cursor=pointer]:
      - /url: index.php
    - link "home" [ref=e6] [cursor=pointer]:
      - /url: home
  - generic [ref=e8]:
    - heading "Thank you for your purchase today!" [level=1] [ref=e9]
    - table [ref=e10]:
      - rowgroup [ref=e11]:
        - row [ref=e12]:
          - columnheader [ref=e13]
          - columnheader [ref=e14]
      - rowgroup [ref=e15]:
        - row "Id 1784191508798" [ref=e16]:
          - cell "Id" [ref=e17]
          - cell "1784191508798" [ref=e18]
        - row "Status PendingCapture" [ref=e19]:
          - cell "Status" [ref=e20]
          - cell "PendingCapture" [ref=e21]
        - row "Amount 555 USD" [ref=e22]:
          - cell "Amount" [ref=e23]
          - cell "555 USD" [ref=e24]
        - row "Card Number xxxxxxxxxxxx1111" [ref=e25]:
          - cell "Card Number" [ref=e26]
          - cell "xxxxxxxxxxxx1111" [ref=e27]
        - row "Expiration 11 /2018" [ref=e28]:
          - cell "Expiration" [ref=e29]
          - cell "11 /2018" [ref=e30]
        - row "Auth Code 888888" [ref=e31]:
          - cell "Auth Code" [ref=e32]
          - cell "888888" [ref=e33]
        - row "Date Thu, 16 Jul 2026 08:45:08 +0000" [ref=e34]:
          - cell "Date" [ref=e35]
          - cell "Thu, 16 Jul 2026 08:45:08 +0000" [ref=e36]
    - generic [ref=e37]: "{ \"id\": \"1784191508798\", \"status\": \"PendingCapture\", \"amount\": \"555\", \"currency\": \"USD\", \"authCode\": \"888888\", \"payment\": { \"cardNumber\": \"xxxxxxxxxxxx1111\", \"cardExpirationMonth\": \"11\", \"cardExpirationYear\": \"2018\" }, \"_links\": { \"self\": { \"href\": \"https=>\\/\\/sandbox.api.visa.com\\/cybersource\\/payments\\/v1\\/authorizations\\/1784191508798\", \"method\": \"GET\" }, \"capture\": [ { \"href\": \"https=>\\/\\/sandbox.api.visa.com\\/cybersource\\/payments\\/v1\\/authorizations\\/1784191508798\\/captures\", \"method\": \"POST\" } ], \"reversal\": [ { \"href\": \"https=>\\/\\/sandbox.api.visa.com\\/cybersource\\/payments\\/v1\\/authorizations\\/1784191508798\\/reversals\", \"method\": \"POST\" } ] } }"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | const HomePage = require('../pages/HomePage');
  4  | const FlightsPage = require('../pages/FlightsPage');
  5  | const PurchasePage = require('../pages/PurchasePage');
  6  | const ConfirmationPage = require('../pages/ConfirmationPage');
  7  | 
  8  | test.describe('BlazeDemo Flight Booking', () => {
  9  | 
  10 |     test('Complete Flight Booking Flow', async ({ page }) => {
  11 | 
  12 |         const homePage = new HomePage(page);
  13 |         const flightsPage = new FlightsPage(page);
  14 |         const purchasePage = new PurchasePage(page);
  15 |         const confirmationPage = new ConfirmationPage(page);
  16 | 
  17 |         const passengerData = {
  18 |             name: 'John Doe',
  19 |             address: '123 Main Street',
  20 |             city: 'New York',
  21 |             state: 'NY',
  22 |             zipCode: '10001',
  23 |             cardType: 'visa',
  24 |             cardNumber: '4111111111111111',
  25 |             expiryMonth: '11',
  26 |             expiryYear: '2027',
  27 |             nameOnCard: 'John Doe',
  28 |             rememberMe: true
  29 |         };
  30 |         await homePage.navigate();
  31 | 
  32 |         await homePage.selectDeparture('Paris');
  33 | 
  34 | 
  35 |         await homePage.selectDestination('Buenos Aires');
  36 | 
  37 | 
  38 |         await homePage.clickFindFlights();
  39 | 
  40 |      
  41 |         await flightsPage.verifyFlightsAvailable();
  42 | 
  43 |        
  44 |         const selectedFlightPrice =
  45 |             (await flightsPage.getFirstFlightPrice()).trim();
  46 | 
  47 |         console.log(`Selected Flight Price: ${selectedFlightPrice}`);
  48 | 
  49 |    
  50 |         await flightsPage.chooseFirstFlight();
  51 | 
  52 |      
  53 |         await purchasePage.enterPassengerDetails(passengerData);
  54 |         await page.waitForTimeout(3000)
  55 |        
  56 |         await purchasePage.purchaseFlight();
  57 | 
  58 |       
  59 |         await expect(confirmationPage.successMessage).toHaveText('Thank you for your purchase today!')
  60 | 
  61 |       
  62 |         await confirmationPage.verifyBookingSummary();
  63 | 
  64 |         const bookingId =
  65 |             (await confirmationPage.getBookingId()).trim();
  66 | 
  67 |         const finalPrice =
  68 |             (await confirmationPage.getTotalPrice()).trim();
  69 | 
  70 |         console.log(`Booking ID: ${bookingId}`);
  71 |         console.log(`Final Amount: ${finalPrice}`);
  72 | 
  73 |       
  74 |         expect(bookingId).not.toBe('');
  75 | 
> 76 |         expect.soft(finalPrice).toContain(
     |                                 ^ Error: expect(received).toContain(expected) // indexOf
  77 |             selectedFlightPrice.replace('$', '').trim()
  78 |         );
  79 |     });
  80 | 
  81 | });
```