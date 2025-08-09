class CartPage {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.cartItems = page.locator('.cart_item');
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async getCartItemsCount() {
        return await this.cartItems.count();
    }
}

module.exports = { CartPage };
