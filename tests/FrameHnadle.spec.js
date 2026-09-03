import { test, expect } from '@playwright/test';

test('FramesHandle', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Frames.html');

    // Verify page text
    const verifyText = page.getByText('Automation Demo Site', { exact: true });

    await expect(verifyText).toContainText('Automation Demo Site');

   await page.locator("//a[@href='#Multiple']").click();

    // Parent frame
    const parentFrame = page.frameLocator('[src*="MultipleFrames.html"]');

    // Nested/child frame
    const nestedFrame = parentFrame.frameLocator('[src*="SingleFrame.html"]');

    // Enter text inside nested frame
    await nestedFrame.getByRole('textbox').fill('AdityaPachpor');

});