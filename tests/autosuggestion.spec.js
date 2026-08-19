import { test, expect } from '@playwright/test';

test('HandleAutoSuggestion', async ({ page }) => {

    await page.setViewportSize({ width: 1080, height: 2140 });

    await page.goto('https://www.google.com/');

    // await page.locator('#APjFqb').fill('iphone');
    await page.getByRole('combobox', {name:'search'})
    await page.getByTestId("")

    const getAllOpt = page.locator('//ul[@class="G43f7e"]//li');

    console.log(getAllOpt)
    
    const count = await getAllOpt.count();


    for (let i = 0; i < count; i++) {
        const optionText = await getAllOpt.nth(i).innerText();

        console.log(optionText);

        if (optionText.includes('iphone 16')) {
            console.log('Suggestion found!');
            await getAllOpt.nth(i).click();
            break;
        }
    }
});