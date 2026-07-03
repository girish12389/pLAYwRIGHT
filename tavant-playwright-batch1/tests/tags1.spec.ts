
/*
To run a specific tag, we run this command. 
npx playwright test -g @smoke

OR
npx playwright test --grep @smoke
npx playwright test --grep smoke

*/

import { test, expect, Locator } from '@playwright/test';

test('@smoke Test1', async ({page}) => {
    await page.goto('https://www.google.com')
})

test('@smoke @regression Test2', async ({page}) => {
    await page.goto('https://www.facebook.com')
})