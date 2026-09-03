        
        
        import { test, expect } from '@playwright/test';

test('demo blaze test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.locator(":test-is('Laptops')").click();
});
        