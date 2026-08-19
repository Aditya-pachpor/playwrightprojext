import { test, expect } from '@playwright/test';

const testData = [
  {
    username: 'abc@123',
    password: 'abc@123',
    expected: 'Welcome, Test User!'
  },
  {
    username: 'abc@123',
    password: 'abc@123',
    expected: 'Welcome, Test User!'
  },
  {
    username: 'abc@123',
    password: 'abc@123',
    expected: 'Welcome, Test User!'
  }
];
for (const [index, data] of testData.entries()) {
  test(`Login with ${data.username} - case ${index + 1}`, async ({ page }) => {
    // Test implementation here

    await page.goto('https://www.demoblaze.com/');
    await page.locator('#loginusername').fill(data.username);
    await page.locator('#loginpassword').fill(data.password);
    await page.locator('button[onclick="logIn()"]').click();
    await page.locator('#logInModal .close').click();
    await page.l
    
  });
}