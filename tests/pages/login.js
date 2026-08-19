class Login {
    constructor(page) {
        this.page = page;

        this.username = page.locator('#loginusername');
        this.password = page.locator('#loginpassword');
        this.loginButton = page.locator('button[onclick="logIn()"]');
        this.closeButton = page.locator('#logInModal .close');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async close() {
        await this.closeButton.click();
    }
}

module.exports = { Login };