import { test , expect } from '@playwright/test';


test.beforeEach('verify we landing on  the correect page', async ({page}) =>{

    page.viewportSize = { width: 1280, height: 720 };

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page).toHaveURL('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page).toHaveTitle('Practice Page');
    
})


test('Handle dropdown', async ({page}) =>{

    await page.locator('id=dropdown-class-example').selectOption('option2');

    await expect(page.locator('id=dropdown-class-example')).toHaveValue('option2');
    aw

    

    


      
})

test('Handle checkboxes', async ({page}) =>{
    const checkboxes = page.locator('input[type="checkbox"]');
    const count = await checkboxes.count();

    for(let i = 0; i < count; i++){
        await checkboxes.nth(i).click();
        await expect(checkboxes.nth(i)).toBeChecked();
    }
});


test('Handle alerts', async ({page}) =>{


    await page.getByPlaceholder('Enter Your Name').fill('John Doe');

   page.on('dialog',  async ({dialog}) =>{
     console.log('dialog message', dialog.message());

     await dialog.accept();

   })
    
})