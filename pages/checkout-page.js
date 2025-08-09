export class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.zipCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
    }

    /**
     * Start the checkout process
     */
    async startCheckout() {
        await this.checkoutButton.click();
    }

    /**
     * Fill in the user information form
     * @param {Object} userInfo - Object containing firstName, lastName, and zipCode
     */
    async fillUserInformation(userInfo) {
        await this.firstName.fill(userInfo.firstName);
        await this.lastName.fill(userInfo.lastName);
        await this.zipCode.fill(userInfo.zipCode);
        await this.continueButton.click();
    }

    /**
     * Complete the checkout process
     */
    async finishCheckout() {
        await this.finishButton.click();
    }
}
