import { test, expect } from '@playwright/test';

test('verify we are landing on correct page', async ({ page }) => {
  await page.goto('https://www.redbus.in/');
  await expect(page).toHaveURL('https://www.redbus.in/');
  console.log('Page title:', await page.title());
});

test('handle suggestion dropdown', async ({ page }) => {
  await page.goto('https://www.redbus.in/');

  await page.locator('#srcinput').fill('delhi');

await page.getByRole('button', { type: 'submit' }).click({button: 'right'});

  await page.waitForSelector('//li[@class="sc-iqtQUw hXQqjH"]');

});

