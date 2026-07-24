class HomePage {

    constructor(page) {
        this.page = page;

        this.departureCity = page.locator('select[name="fromPort"]');
        this.destinationCity = page.locator('select[name="toPort"]');
        this.findFlightsButton = page.locator('input[type="submit"]');
    }

    async navigate() {
        await this.page.goto('https://blazedemo.com');
    }

    async selectDeparture(city) {
        await this.departureCity.selectOption(city);
    }

    async selectDestination(city) {
        await this.destinationCity.selectOption(city);
    }

    async clickFindFlights() {
        await this.findFlightsButton.click();
    }
}

module.exports = HomePage;