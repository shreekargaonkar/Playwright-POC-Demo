const { expect } = require('@playwright/test');

class FlightsPage {

    constructor(page) {
        this.page = page;

        this.flightRows = page.locator('table tbody tr');
        this.firstFlightPrice = page.locator('table tbody tr').first().locator('td').nth(5);
        this.chooseFlightButton = page.locator('input[value="Choose This Flight"]').first();
    }

    async verifyFlightsAvailable() {
        await expect(this.flightRows.first()).toBeVisible();
    }

    async getFirstFlightPrice() {
        return await this.firstFlightPrice.textContent();
    }

    async chooseFirstFlight() {
        await this.chooseFlightButton.click();
    }
}

module.exports = FlightsPage;