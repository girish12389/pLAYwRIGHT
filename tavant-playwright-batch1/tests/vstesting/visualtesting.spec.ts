

/*
Visual testing means comparing screenshots.

In Selenium, there is no built-in visual testing. 

Baseline means your reference image.
The folder visualtesting.spec.ts-snapshots contains my baseline image.

The first run fails because
1. there is no baseline to compare with.
2.so Playwright creates one baseline and fails the test intentionally. 

1. No baseline exists.
2. Playwright creates a baseline.
3. Playwright compares them anyway.
4. Playwright forces the failure because it is first run.
5. It shows you the comparison UI

For the first run, a mismatch is shown even though the images look the
same because Playwright is setting up the baseline. 

In the second run, Playwright has something to compare with. It takes a new
screenshot and compares with the baseline. In this case, both are matching,
so the test case is passed. This is because the UI looked exactly the same
at that particular point. 

Visual testing works best only when the UI is stable. 

Whenever a visual test case fails, Playwright gives us three important things:
1. What we expected
2. What we got
3. What changed

Visual testing is very powerful, but only when you are testing a stable UI.
If the UI keeps on changing, your test result will keep on changing. 

If the developer intentionally updates the design, now my previous baseline is outdated.
In this case, we will update the baseline, and for this we will run the following command. 

npx playwright test --update-snapshots

It tells Playwright to accept the new UI as correct, so we are simply
replacing the old reference or snapshot with the new one. 

Never update the snapshots blindly. First verify the UI change is correct or not, then only update.
If a change is wrong, fix the code. If the change is correct, then you update the snapshot. 

npx playwright test visualtesting.spec.ts --update-snapshots

If many test cases are failing suddenly, investigate first. 
If the change is valid, then you want to update snapshots. 
If not, fix the bug. 

Updating snapshots is not a fix; it is a decision. 

*/

import { test, expect, Locator } from '@playwright/test';

test('visual test', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/')
    await page.waitForTimeout(5000)
    await expect(page).toHaveScreenshot('homepage.png')

    //toMatchSnapshot() is the same as toHaveScreenshot() but it gives us more control.
})