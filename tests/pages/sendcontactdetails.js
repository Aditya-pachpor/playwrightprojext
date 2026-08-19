const { expect } = require("@playwright/test");

class sendcontactdetails {

    constructor(page) {

        this.page = page;

        this.contactButton = page.getByRole('link', {
            name: 'Contact'
        });

        this.contactMail = page.locator('#recipient-email');

        this.contactName = page.locator('#recipient-name');

        this.message = page.locator('#message-text');

        this.sendMessageButton = page.getByRole('button', {
            name: 'Send message'
        });
    }

    async clickOnContact() {
        await this.contactButton.click();

        await expect(this.contactMail).toBeVisible();
    }

    async enterDetails(contactMail, contactName, message) {

        await this.contactMail.fill(contactMail);

        await this.contactName.fill(contactName);

        await this.message.fill(message);
    }

    async sendMessage(expectedMessage = "Thanks for the message!!") {

        const dialogPromise = this.page.waitForEvent('dialog');

        await this.sendMessageButton.click();

        const dialog = await dialogPromise;

        expect(dialog.message()).toBe(expectedMessage);

        await dialog.accept();
    }
}

module.exports = {sendcontactdetails };