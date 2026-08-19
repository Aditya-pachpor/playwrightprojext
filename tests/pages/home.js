class Home {
    constructor(page) {
        this.page = page;

        this.loginLink = page.locator('#login2');
        this.signupLink = page.locator('#signin2');
        this.products = page.locator('.card-title');
        this.cartLink = page.locator('#cartur');
    }

    async open() {
        await this.page.goto('https://www.demoblaze.com/');
    }

    async clickLogin() {
        await this.loginLink.click();
    }

    async clickCart() {
        await this.cartLink.click();
    }

    async selectProduct(productName) {
        await this.page.getByText(productName, { exact: true }).click();
    }
}

module.exports = { Home };