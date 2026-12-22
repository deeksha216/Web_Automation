
const { test, expect } = require('@playwright/test');

// Test 1: Invalid Username
test('Negative Test - Invalid Username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('wrong_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('Test 1 Passed: Invalid username rejected');
});


// Test 2: Invalid Password
test('Negative Test - Invalid Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('Test 2 Passed: Invalid password rejected');
});


// Test 3: Empty Login
test('Negative Test - Empty Login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username is required');

    console.log('Test 3 Passed: Empty login rejected');
});


// Test 4: Empty Username
test('Negative Test - Empty Username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username is required');

    console.log('Test 4 Passed: Empty username rejected');
});


// Test 5: Empty Password
test('Negative Test - Empty Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Password is required');

    console.log('Test 5 Passed: Empty password rejected');
});


// Test 6: Locked Out User
test('Negative Test - Locked Out User', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('locked out');

    console.log('Test 6 Passed: Locked user rejected');
});
