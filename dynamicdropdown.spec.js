
const { test, expect } = require('@playwright/test');

test('Dynamic Dropdown Automation', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');

    console.log('Dropdown page opened');

    const dropdown = page.locator('#oldSelectMenu');

    await dropdown.selectOption({ label: 'Green' });

    console.log('Green option selected');

    await expect(dropdown).toHaveValue('2');

    console.log('Green option value verified');

    await page.waitForTimeout(5000);

});
