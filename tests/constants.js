// Test data and constants
const BASE_URL = 'https://www.saucedemo.com';
const ROUTES = {
    INVENTORY: `${BASE_URL}/inventory.html`,
    CART: `${BASE_URL}/cart.html`,
    CHECKOUT_STEP_ONE: `${BASE_URL}/checkout-step-one.html`,
    CHECKOUT_STEP_TWO: `${BASE_URL}/checkout-step-two.html`,
    CHECKOUT_COMPLETE: `${BASE_URL}/checkout-complete.html`
};

const SELECTORS = {
    INVENTORY: {
        CONTAINER: '.inventory_list',
        ITEM: '.inventory_item',
        ITEM_NAME: '.inventory_item_name',
        ITEM_PRICE: '.inventory_item_price',
        SORT_DROPDOWN: '[data-test="product_sort_container"]'
    },
    CART: {
        ITEM: '.cart_item',
        BADGE: '.shopping_cart_badge',
        LINK: '.shopping_cart_link'
    },
    CHECKOUT: {
        COMPLETE_HEADER: '.complete-header',
        COMPLETE_TEXT: '.complete-text'
    }
};

module.exports = { BASE_URL, ROUTES, SELECTORS };
