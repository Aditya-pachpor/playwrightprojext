const {test , expect} = require('@playwright/test')

test('HandleFile' , async({page}) =>{

  await  page.goto('https://the-internet.herokuapp.com/upload');
    const File = await page.locator("#file-upload");

    File.setInputFiles('C:/Users/ACER/Downloads/Playwright_Interview_Prep_Notes (1).docx')
    await page.locator("#file-submit").click();
    await expect(page.getByText("File Uploaded!")).toHaveText("File Uploaded!");
   console.log("File Upload Succesfully");

   

   



})