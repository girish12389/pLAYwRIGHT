
/*

Playwright communicates with browsers using CDP, which is a
Chrome DevTools protocol, WebKit protocol, Firefox protocol.
These protocols only allow:
- DOM manipulation
- network interception
- JavaScript execution
- browser-level control

For file input, we are looking for the "input" tag and this attribute type="file"

To upload a single file, provide a string argument.
To upload multiple files, provide an array of strings. 

*/

import { test, expect, Locator } from '@playwright/test';

//Use the generic assertions for simple values. 
//Use the locator assertions for UI elements.

test('upload single file', async ({ page }) => {
    await page.goto('https://recruiter.foundit.in/create-profile-page/');

    await page.locator('[data-bs-target="#upload-img"]').click()

    await page.locator('#imgInp').setInputFiles('uploadFiles/JPG_100kB.jpg')
    await page.pause()
})

//https://davidwalsh.name/demo/multiple-file-upload.php
//['', '']