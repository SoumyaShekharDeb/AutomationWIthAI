const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { HeaderPage } = require('../pages/HeaderPage');
const testData = require('../test-data/testData.json');

test.describe('Swag Labs Order Flow', () => {
    let loginPage;
    let productsPage;
    let cartPage;
    let checkoutPage;
    let headerPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
        headerPage = new HeaderPage(page);
    });

    test('Complete order flow - login to logout', async ({ page }) => {
        // Step 1: Login
        await test.step('Login with valid credentials', async () => {
            await loginPage.navigate(testData.baseUrl);
            await loginPage.login(testData.users.standard.username, testData.users.standard.password);
            await expect(productsPage.inventoryList).toBeVisible();
        });

        // Step 2: Add product to cart
        await test.step('Add product to cart', async () => {
            await productsPage.addToCart(testData.products.backpack.id);
            await expect(productsPage.cartBadge).toHaveText('1');
        });

        // Step 3: Go to cart and checkout
        await test.step('Proceed to checkout', async () => {
            await productsPage.goToCart();
            await expect(cartPage.cartItems).toHaveCount(1);
            await cartPage.proceedToCheckout();
        });

        // Step 4: Complete checkout process
        await test.step('Complete checkout', async () => {
            await checkoutPage.fillShippingInfo(
                testData.customer.firstName,
                testData.customer.lastName,
                testData.customer.zipCode
            );
            await checkoutPage.completeOrder();
            const confirmationText = await checkoutPage.getOrderConfirmation();
            expect(confirmationText).toBe('Thank you for your order!');
        });

        // Step 5: Logout
        await test.step('Logout from application', async () => {
            await headerPage.logout();
            await expect(loginPage.loginButton).toBeVisible();
        });
    });
});
