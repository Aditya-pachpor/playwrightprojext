class Cart {
    constructor(page) {
        this.page = page;

        this.addToCartButton = page.locator('a[onclick="addToCart(1)"]');
        this.cartLink = page.locator('#cartur');
        this.placeOrderButton = page.getByRole('button', {
            name: 'Place Order'
        });
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    

    }

    async openCart() {
        await this.cartLink.click();
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }
}

module.exports = { Cart };