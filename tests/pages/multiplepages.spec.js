const{ test, expect, chromium } = require ('@playwright/test');

test('multiplepages', async () => {
   const broweser  = chromium.launch();

   const context = broweser.context();
   

    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page2.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    
    
    await browser.close();
});