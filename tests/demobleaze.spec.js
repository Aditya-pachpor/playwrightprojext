const { test, expect } = require('@playwright/test');
const { Home } = require('./pages/Home');
const { Login } = require('./pages/login');
const { Cart } = require('./pages/Cart');

test.beforeEach('Login and add to cart', async ({ browser }) => {

    const page = browser.page();

    const home = new Home(page);
    const login = new Login(page);
    const cart = new Cart(page);

    await home.open();

    await home.clickLogin();

    await login.login('abc@123', 'abc@123');

    await home.selectProduct('Samsung galaxy s6');

    await cart.addProductToCart();
await page.screenshot({


    
    // path: 'screenshots/samsung-galaxy-s6.png'
    
});

    await page.waitForTimeout(1000);


    await cart.openCart();

    await expect(page.getByText('Samsung galaxy s6')).toBeVisible();

});