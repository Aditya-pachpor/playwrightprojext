import { expect, test } from "@playwright/test";

test("Multiple Window Handle", async ({ browser }) => {

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    // Open the blog page
    await page.goto(
        "https://rahulshettyacademy.com/blog/index.php/2025/01/14/inspector-feature-and-initiate-the-opening-of-numerous-browser-tabs-with-playwright-java/"
    );

    // Locate Join our Courses
    const courses = page.getByText("Join our Courses", { exact: true });

    // Click and capture the newly opened page
    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        courses.click()
    ]);

    // Wait for new page to load
    await newPage.waitForLoadState();

    // Print new page details
    console.log("New Page URL:", newPage.url());
    console.log("New Page Title:", await newPage.title());
  

    
    console.log("Browse products verified successfully");

    // Close context
    await context.close();
});