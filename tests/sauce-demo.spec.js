const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login-page');
const { ProductsPage } = require('../pages/products-page');
const { CheckoutPage } = require('../pages/checkout-page');
const { NavBar } = require('../pages/nav-bar');
const { BASE_URL, ROUTES, SELECTORS } = require('./constants');
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login-page');
const { ProductsPage } = require('../pages/products-page');
const { CheckoutPage } = require('../pages/checkout-page');
const testData = require('../test-data/users.json');
import { NavBar } from '../pages/nav-bar';
const { BASE_URL, ROUTES, SELECTORS } = require('./constants');
import testData from '../test-data/users.json';

test.describe('Sauce Demo E2E Tests', () => {
    let loginPage;
    let productsPage;
    let checkoutPage;
    let navBar;

    // Before each test, create new instances of page objects
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        checkoutPage = new CheckoutPage(page);
        navBar = new NavBar(page);
    });

    test.describe('Sauce Demo E2E Purchase Flow', () => {
    test('Complete purchase flow with multiple items and logout', async ({ page }) => {
        // Step 1: Navigate to the website and login
        await test.step('Login with valid credentials', async () => {
            await loginPage.goto();
            await loginPage.login(testData.validUser.username, testData.validUser.password);
            
            // Verify successful login
            await expect(page).toHaveURL(ROUTES.INVENTORY);
            await expect(page.locator(SELECTORS.INVENTORY.CONTAINER)).toBeVisible();
        });

        // Step 2: Add multiple products to cart and verify prices
        await test.step('Add products to cart and verify prices', async () => {
            // Add backpack and verify
            await productsPage.addProductToCart('add-to-cart-sauce-labs-backpack');
            await expect(page.locator(SELECTORS.CART.BADGE)).toHaveText('1');
            
            const backpackPrice = await productsPage.getProductPrice(testData.products.backpack.name);
            expect(backpackPrice).toBe(testData.products.backpack.price);
            
            // Add bike light and verify
            await productsPage.addProductToCart('add-to-cart-sauce-labs-bike-light');
            await expect(page.locator(SELECTORS.CART.BADGE)).toHaveText('2');
            
            const bikeLightPrice = await productsPage.getProductPrice(testData.products.bikeLight.name);
            expect(bikeLightPrice).toBe(testData.products.bikeLight.price);
        });

        // Step 3: Verify cart contents and proceed to checkout
        await test.step('Verify cart contents and start checkout', async () => {
            await productsPage.goToCart();
            await expect(page).toHaveURL(ROUTES.CART);
            
            // Verify cart items
            await expect(page.locator(SELECTORS.CART.ITEM)).toHaveCount(2);
            await expect(page.getByText(testData.products.backpack.name)).toBeVisible();
            await expect(page.getByText(testData.products.bikeLight.name)).toBeVisible();
            
            await checkoutPage.startCheckout();
            await expect(page).toHaveURL(ROUTES.CHECKOUT_STEP_ONE);
        });

        // Step 4: Complete checkout process with verification
        await test.step('Complete checkout process', async () => {
            // Fill user information and verify navigation
            await checkoutPage.fillUserInformation(testData.userInfo);
            await expect(page).toHaveURL(ROUTES.CHECKOUT_STEP_TWO);
            
            // Complete purchase and verify success
            await checkoutPage.finishCheckout();
            await expect(page).toHaveURL(ROUTES.CHECKOUT_COMPLETE);
            await expect(page.locator(SELECTORS.CHECKOUT.COMPLETE_HEADER))
                .toHaveText('Thank you for your order!');
            await expect(page.locator(SELECTORS.CHECKOUT.COMPLETE_TEXT)).toBeVisible();
        });

        // Step 5: Logout and verify
        await test.step('Verify logout functionality', async () => {
            await navBar.logout();
            await expect(page.locator('[data-test="login-button"]')).toBeVisible();
            await expect(page).toHaveURL(BASE_URL);
        });
    });
});
});
