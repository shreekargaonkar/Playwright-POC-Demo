const { test, expect } = require('@playwright/test');

const HomePage = require('../pages/HomePage');
const FlightsPage = require('../pages/FlightsPage');
const PurchasePage = require('../pages/PurchasePage');
const ConfirmationPage = require('../pages/ConfirmationPage');

test.describe('BlazeDemo Flight Booking', () => {

    test('Complete Flight Booking Flow', async ({ page }) => {

        const homePage = new HomePage(page);
        const flightsPage = new FlightsPage(page);
        const purchasePage = new PurchasePage(page);
        const confirmationPage = new ConfirmationPage(page);

        const passengerData = {
            name: 'John Doe',
            address: '123 Main Street',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            cardType: 'visa',
            cardNumber: '4111111111111111',
            expiryMonth: '11',
            expiryYear: '2027',
            nameOnCard: 'John Doe',
            rememberMe: true
        };
        await homePage.navigate();

        await homePage.selectDeparture('Paris');


        await homePage.selectDestination('Buenos Aires');


        await homePage.clickFindFlights();

     
        await flightsPage.verifyFlightsAvailable();

       
        const selectedFlightPrice =
            (await flightsPage.getFirstFlightPrice()).trim();

        console.log(`Selected Flight Price: ${selectedFlightPrice}`);

   
        await flightsPage.chooseFirstFlight();

     
        await purchasePage.enterPassengerDetails(passengerData);
        
       
        await purchasePage.purchaseFlight();

      
        await expect(confirmationPage.successMessage).toHaveText('Thank you for your purchase today!')

      
        await confirmationPage.verifyBookingSummary();

        const bookingId =
            (await confirmationPage.getBookingId()).trim();

        const finalPrice =
            (await confirmationPage.getTotalPrice()).trim();

        console.log(`Booking ID: ${bookingId}`);
        console.log(`Final Amount: ${finalPrice}`);

      
        expect(bookingId).not.toBe('');

        expect.soft(finalPrice).toContain(
            selectedFlightPrice.replace('$', '').trim()
        );
    });

});