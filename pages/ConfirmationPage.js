const { expect } = require('@playwright/test');

class ConfirmationPage {

    constructor(page) {
        this.page = page;

        this.successMessage = page.locator('h1');
        this.bookingTable = page.locator('table');
    }

   

    async verifyBookingSummary() {
        await expect(this.bookingTable).toBeVisible();
    }

    async getBookingId() {
        return await this.page
            .locator('//td[text()="Id"]/following-sibling::td')
            .textContent();
    }

    async getTotalPrice() {
        return await this.page
            .locator('//td[text()="Amount"]/following-sibling::td')
            .textContent();
    }
}

module.exports = ConfirmationPage;
