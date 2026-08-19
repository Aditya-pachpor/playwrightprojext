import { test, expect } from '@playwright/test';

test('landing on web page', async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle(/Google/);

    if (!(await page.getByPlaceholder('Username').isVisible())) {
        console.log('Username is not showing here');
    }

    // await page.locator('#username').click({click:"left"})
    // page.hover("#login");

    

});