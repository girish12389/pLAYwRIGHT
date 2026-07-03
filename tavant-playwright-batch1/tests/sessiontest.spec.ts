import { test, expect, Locator } from '@playwright/test';

// test.use({ storageState: 'auth/session.json' });

test('navigate to dashboard page in OrangeHRM without login', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    await expect(page).toHaveURL(/dashboard\/index/);
    await page.pause()
})