import { test } from '@playwright/test';

import { Login } from './login';
import { Sendcontactdetails } from './sendcontactdetails';

test('sending details', async ({ page }) => {

    const loginApp = new Login(page);
    const sendDetails = new Sendcontactdetails(page);

    // Open application
    await page.goto('https://www.demoblaze.com/');

    // Open Login popup
    await page.getByRole('link', { name: 'Log in' }).click();

    // Login
    await loginApp.login('abc@123', 'abc@123');

    // Open Contact
    await sendDetails.clickoncontact();

    // Enter contact details
    await sendDetails.EnterDetails(
        'test@gmail.com',
        'John',
        'Hello, this is a test message'
    );

    // Send message
    await sendDetails.sendmessage();
});