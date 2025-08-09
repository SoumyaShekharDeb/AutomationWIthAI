class HeaderPage {
    constructor(page) {
        this.page = page;
        this.burgerMenu = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async logout() {
        await this.burgerMenu.click();
        // Wait for menu animation
        await this.page.waitForTimeout(500);
        await this.logoutLink.click();
    }
}

module.exports = { HeaderPage };
