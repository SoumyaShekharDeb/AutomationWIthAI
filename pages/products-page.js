class ProductsPage {
    constructor(page) {
        this.page = page;
        this.addToCartButtons = page.locator('[data-test^="add-to-cart"]');
        this.cartButton = page.locator('.shopping_cart_link');
        this.productSort = page.locator('[data-test="product_sort_container"]');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    /**
     * Add a product to cart by its button ID
     * @param {string} productId - The ID of the add to cart button
     */
    async addProductToCart(productId) {
        await this.page.locator(`[data-test="${productId}"]`).click();
        // Wait for the cart badge to update
        await this.page.waitForTimeout(500);
    }

    /**
     * Get the text of the cart badge (number of items)
     * @returns {Promise<string>} The text content of the cart badge
     */
    async getCartItemCount() {
        return await this.cartBadge.textContent();
    }

    /**
     * Sort products by the given option
     * @param {string} option - The sort option (e.g., 'az', 'za', 'lohi', 'hilo')
     */
    async sortProducts(option) {
        await this.productSort.selectOption(option);
    }

    /**
     * Get the price of a specific product
     * @param {string} productName - The name of the product
     * @returns {Promise<string>} The price of the product
     */
    async getProductPrice(productName) {
        const product = this.page.locator('.inventory_item', {
            has: this.page.locator('.inventory_item_name', {
                hasText: productName
            })
        });
        return await product.locator('.inventory_item_price').textContent();
    }

    /**
     * Navigate to the cart page
     */
    async goToCart() {
        await this.cartButton.click();
    }
}

module.exports = { ProductsPage };
