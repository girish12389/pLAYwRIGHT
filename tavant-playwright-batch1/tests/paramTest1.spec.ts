
/*
Parameterization simply means reusing the same logic with different inputs.

1. Store the data directly inside the test. 
This is best for small and simple tests.
For example, you might need just two to three usernames and passwords to check login.

2. JSON file.
Open file. This is best for structured data, key-value pairs.
The advantage is this is very easy to organise and it integrates
naturally with JavaScript or TypeScript without installing any third-party library.

3. CSV file
This is best for tabular or simple row-column data. For example,
I have a hundred users, each with a username and password.

4. Excel file
This is best for large data sets or when business teams want to provide test data.
For example, hundreds of product combinations, pricing, discount rules. 
*/

import { test, expect, Locator } from '@playwright/test';

const searchItems: string[] = ['laptop', 'Gift card', 'smartphone', 'monitor']

test.describe('Search functionality test', () => {
    test.beforeEach(async ({page})=> {
        await page.goto('https://demowebshop.tricentis.com');
    })
    //These are four test cases. 
    for (const item of searchItems) {
        test(`Search test for ${item}`, async ({ page }) => {
            await page.locator('#small-searchterms').fill(item)
            await page.locator('input[value="Search"]').click()
            await expect(page.locator('h2 a').first()).toContainText(item, { ignoreCase: true })
        })
    }
})



//You can easily use forEach() for synchronous code, but avoid forEach() for asynchronous code. 

