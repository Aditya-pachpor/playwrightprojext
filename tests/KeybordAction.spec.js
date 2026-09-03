import { test, expect, chromium } from '@playwright/test';

test('Keyboard Action Perform', async () => {

    const browser = await chromium.launch({
        headless: false,
        args: ['--start-maximized'],
s    });

    const page = await browser.newPage();

    await page.goto('https://www.amazon.in/ref=nav_logo');

    const product = page.getByRole('link', { name: 'Sign in' });

    await product.scrollIntoViewIfNeeded();

    await page.evaluate(() => window.scrollBy("0,900"))

    await browser.close();

    await product.screenshot({
        path: 'screenshots/img.png'
        
    })

    page.keyboard.press('Enter');
    page.keyboard.press('ArrowDown');
    page.keyboard.press('ArrowUp');
    page.keyboard.press('Escape')
    page.keyboard.press('Tab')
    page.keyboard.press('ArrowRight')
    page.keyboard.press('control+A')
    page.keyboard.up('shift')

    
});