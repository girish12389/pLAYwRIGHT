
/*
We can capture the screenshots in three ways:
1. Whatever is currently visible on the page but not the full page.
2. Capture the full page screenshot.
3. Capture a screenshot of a specific area.

By default, `page.screenshot` only captures the visible viewport,
but if you want to capture the entire scrollable page, you have to add an extra feature: `fullPage: true`. 

config setting
screenshot: 'on'
The screenshot would always be captured for all the tests, as it is a global setting. 
*/

import { test, expect, Locator } from '@playwright/test';

test('screenshots demo', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');

    //It returns the number of milliseconds since January 1, 1970.
    //It is basically a clock that keeps ticking upward every millisecond. 
    const timestamp = Date.now()

    //It captures the screenshot of the whole page, the visible viewport.
    //To see the available options, press Ctrl and Space keys together. 
    await page.screenshot({
        path: `screenshots/homepage${timestamp}.png`,
        fullPage: true
    })

    const logo = page.getByAltText('Tricentis Demo Web Shop')
    await logo.screenshot({
        path: `screenshots/logo${timestamp}.jpg`,
        type: 'jpeg',
    })
})