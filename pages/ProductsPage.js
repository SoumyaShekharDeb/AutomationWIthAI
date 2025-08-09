class ProductsPage {
    constructor(page) {
        this.page = page;
        this.inventoryList = page.locator('.inventory_list');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    async addToCart(productId) {
        await this.page.locator(`[data-test="${productId}"]`).click();
    }

    async getCartCount() {
        return await this.cartBadge.textContent();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}

module.exports = { ProductsPage };
