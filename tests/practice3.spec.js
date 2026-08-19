import { expect, test } from '@playwright/test';

test.beforeEach('Login with Valid Credentials', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');


    await page.getByPlaceholder('Username').fill('Admin');

    await page.getByPlaceholder('password').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();
    



});



test('Verify Dashboard Page', async ({ page }) => {

    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');    
})


test('goto Admin page', async({page}) => {

    await page.getByText('Admin').click();

    await page.screenshot({path: 'screenshot.png'});

    await page.locator('div.orangehrm-header-container').screenshot({path: 'header.png'});
})


