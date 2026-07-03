import { test, expect, Locator } from '@playwright/test';

test('OrangeHRM store login session', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const usernameInput: Locator = page.locator('input[name="username"]');
    const passwordInput: Locator = page.locator('input[name="password"]');
    const loginButton: Locator = page.locator('button[type="submit"]');

    await usernameInput.fill('Admin');
    await passwordInput.fill('admin123');
    await loginButton.click();

    await page.waitForURL(/dashboard\/index/);

    //Take all the login-related data from the browser, including cookies, tokens, session info.
    //Save this data into a file. This file can be used in other tests to bypass the login step.
    await page.context().storageState({ path: 'auth/session.json' });

    await page.pause()
})