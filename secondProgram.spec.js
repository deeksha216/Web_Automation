const {test , expect} = require('@playwright/test');

test("open Google website", async({page}) => {

    await page.goto("https://www.google.com");

    await expect(page).toHaveTitle(/Google/);
    
    console.log('Google opened Succesfully');
    await page.pause();
});
