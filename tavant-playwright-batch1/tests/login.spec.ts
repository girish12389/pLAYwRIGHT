import { test, expect } from '@playwright/test';

test('Login to OrangeHRM', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  // Wait for dashboard or any element that confirms login
  // Use a more robust locator for Dashboard heading
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
