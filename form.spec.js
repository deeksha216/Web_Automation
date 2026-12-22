const {test, expect} = require('@playwright/test');

test("Login Automation", async({page}) => {
        await page.goto("https://demoqa.com/automation-practice-form");
    
        console.log("login page opened");

        await page.locator("#username").fill('tomsmith');
        console.log("username entered");

        await page.locator("#password").fill("SuperSecretPassword!");  
        console.log("Password entered");

        await page.getByLabel('Male').check();
        console.log('Radio button selected');

        await page.locator("Mobile(10 Digits)").fill("1234567891");  
        console.log("Ph.no entered");

        await page.locator("Date of Birth").fill("11 11 2005");  
        console.log("DOB entered");

        await page.locator("Date of Birth").fill("11 11 2005");  
        console.log("DOB entered");

        
        await expect(page.locator('#flash'))
            .toContainText('You logged into a secure area!');
        console.log("Success Message Verified");

        await expect(page.locator('a[href="/logout"]')).toBeVisible();
        console.log("Logout button verified");

        console.log("Logout Automation completed Succesfully!");

        await page.waitForTimeout(10000);
});