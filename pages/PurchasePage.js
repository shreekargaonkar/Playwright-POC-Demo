class PurchasePage {

    constructor(page) {
        this.page = page;

        this.name = page.getByPlaceholder('First Last')
        this.address = page.getByPlaceholder('123 Main St.')
        this.city = page.getByPlaceholder('Anytown')
        this.state = page.getByPlaceholder('State')
        this.zipCode = page.getByPlaceholder('12345')
        this.cardType = page.locator('#cardType');
        this.creditCardNumber = page.getByPlaceholder('Credit Card Number')
        this.creditCardMonth = page.getByPlaceholder('Month')
        this.creditCardYear = page.getByPlaceholder('Year')
        this.nameOnCard = page.getByPlaceholder('John Smith')
        this.rememberMe = page.getByRole('checkbox')
        this.purchaseFlightButton = page.locator('input[value="Purchase Flight"]');
    }

    async enterPassengerDetails(passengerData) {

        await this.name.fill(passengerData.name);
        await this.address.fill(passengerData.address);
        await this.city.fill(passengerData.city);
        await this.state.fill(passengerData.state);
        await this.zipCode.fill(passengerData.zipCode);

        await this.cardType.selectOption(passengerData.cardType);

        await this.creditCardNumber.fill(passengerData.cardNumber);
        await this.creditCardMonth.fill(passengerData.expiryMonth);
        await this.creditCardYear.fill(passengerData.expiryYear);
        await this.nameOnCard.fill(passengerData.nameOnCard);

        if (passengerData.rememberMe) {
            await this.rememberMe.uncheck();
        } else if (await this.rememberMe.isChecked()) {
            await this.rememberMe.uncheck();
        }
    }

    async purchaseFlight() {
        await this.purchaseFlightButton.click();
    }
}

module.exports = PurchasePage;