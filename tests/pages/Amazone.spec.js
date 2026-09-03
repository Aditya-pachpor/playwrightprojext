import { test, expect } from '@playwright/test';

test('get Samsung product names' , async  ({ page }) => {
  await page.goto(
    'https://www.amazon.in/s?rh=n%3A1389401031%2Cp_123%3A46655&dc&qid=1787230740&rnid=91049095031&ref=sr_nr_p_123_0'
  );

  const samsungCheck = page.locator(
    "//div[@class='a-section a-spacing-none a-spacing-top-small s-title-instructions-style']//span"
  );

  const numberOfList = await samsungCheck.count();

  console.log('Number of products:', numberOfList);

  for (let i = 0; i < numberOfList; i++) {
    const productName = await samsungCheck.nth(i).innerText();

    if (productName.includes('Samsung Galaxy F70e 5G')) {
      console.log('Product found:', productName);
    }
  }

  await page.goBack('https://www.amazon.in/s?rh=n%3A1389401031%2Cp_123%3A253649&dc&qid=1787233382&rnid=91049095031&ref=sr_nr_p_123_1');
});


test('Find oneplus Mobile model', async ({ page }) => {

  

  const onePlusMob = page.locator(
    "//div[@class='a-section a-spacing-none a-spacing-top-small s-title-instructions-style']//span"
  );

  const mobCount = await onePlusMob.count();

  console.log('Total Number Of Mobiles:', mobCount);

  for (let i = 0; i < mobCount; i++) {
    const totalList = await onePlusMob.nth(i).innerText();

    if (totalList.includes('OnePlus N6x')) {
      console.log('OnePlus product found:', totalList);
    }
  }
});