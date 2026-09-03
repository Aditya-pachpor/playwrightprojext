import { test, expect } from '@playwright/test';

test('HandleAutoSuggestion', async ({ page }) => {

    await page.setViewportSize({ width: 1080, height: 2140 });

    await page.goto('https://www.google.com/');

    // const searchBox = page.getByRole('combobox', { name: 'search' });
    const searchBox = page.locator("#ti6dpd")

    await searchBox.fill('iphone');

    const getAllOpt = page.locator('//ul[@class="G43f7e"]//li');

    console.log(getAllOpt)

    const count = await getAllOpt.count();

    console.log('Total suggestions:', count);

    for (let i = 0; i < count; i++) {

        const opt = await getAllOpt.nth(i).innerText();

        console.log(opt);

        if (opt.includes('iphone 16')) {
            await getAllOpt.nth(i).click();
            break;
        }
    }
});