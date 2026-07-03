import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/'); 

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

  //await page.pause()
});

//npm init playwright@latest    / npm install
//npmjs.com

//npx playwright test
//npx playwright test --workers=3
//npx playwright test one.spec.ts
//npx playwright test one.spec.ts two.spec.ts
//npx playwright test one two
//npx playwright test -g "check title"
//npx playwright test --project=chromium
//npx playwright test --headed
//npx playwright test example.spec.ts --debug

//Debug mode(TEST EXPLORER) = 1 worker
//Terminal mode = Execution Mode = multiple workers

//Debugging
//1. await page.pause()      specific location
//2. --debug

//Open the UI mode
//npx playwright test --ui

//Location of Playwright browsers
//Windows -> C:\Users\piyush\AppData\Local\ms-playwright
//MAC -> Users/piyushgupta/Library/Caches/ms-playwright