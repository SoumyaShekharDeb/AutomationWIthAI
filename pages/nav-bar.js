export class NavBar {
    constructor(page) {
        this.page = page;
        this.burgerMenu = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    /**
     * Perform logout action
     */
    async logout() {
        await this.burgerMenu.click();
        await this.page.waitForTimeout(500); // Wait for menu animation
        await this.logoutLink.click();
    }
}
