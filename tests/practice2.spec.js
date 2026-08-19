const test = require("playwright/test");

test('Landing page should have correct title', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  const title = await page.title();
  test.expect(title).toBe('STORE');
});

test('Send  contact Details to user', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');

  await page.locator(":text-is('Contact')").click();
  await page.locator('#recipient-email').fill('abc@example.com');
  await page.locator('#recipient-name').fill('John Doe');
  await page.locator('#message-text').fill('Hello, this is a test message.');
  await page.locator(":text-is('Send message')").click();
 
});

test('Login with Valid credentials', async ({ page })  => {
  await page.goto('https://www.demoblaze.com/');
  await page.locator(":text-is('Log in')").click();
  await page.locator('#loginusername').fill('testuser');
  await page.locator('#loginpassword').fill('testpassword');
  await page.locator(":text-is('Log in')").click();
  // Add assertions to verify successful login if needed  
  if (await page.locator('#nameofuser').isVisible()) {
    const loggedInUser = await page.locator('#nameofuser').textContent();
    test.expect(loggedInUser).toContain('Welcome testuser');
  } 



});

test('add item to card ', async({page})=> {
  await page.locator(":text-is('Laptops')").click();
  await page.locator(":text-is('Sony vaio i5')").click();
  await page.locator(":text-is('Add to cart')").click();  

})

test('verify item in cart', async({page})=> {
  await page.locator(":text-is('Cart')").click();
  const itemName = await page.locator('.success td:nth-child(2)').textContent();
  test.expect(itemName).toBe('Sony vaio i5');
   for(let i = 0; i < 5; i++) { 
     if (await page.locator('.success td:nth-child(2)').isVisible()) {
      break;
    }   

});