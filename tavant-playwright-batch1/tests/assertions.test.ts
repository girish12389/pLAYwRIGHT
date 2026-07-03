import { test, expect } from '@playwright/test';

//Playwright has two different types of assertions:
// 1. General/Generic assertions
// 2. Locator assertions

//General assertions simply check for a value against the expected value.
//It has no timeout, as there is no locator here, and we don't even need the await keyword. 

test('Assertions 1', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');

    //General Assertions
    const value = 5
    expect(value).toBe(5)

    const basicFormButton = page.locator('nb-card').filter({hasText: 'Basic form'}).locator('button')
    const text = await basicFormButton.textContent()
    expect.soft(text).toBe('Submit1')

    //textContent(), innerText() are for fetching and storing. So that we can use this value later on
    //Locator Assertions
    await expect(basicFormButton).toHaveText('Submit')

    //inputValue()                     ->      ToHaveValue()
    //textContent(), innerText()        ->      ToHaveText()
})

//Locator assertions have their own timeouts. It will wait up to
//5 seconds for the element to be available. Generic assertions do not have a timeout.

//Hard & Soft Assertions
//By default, all the assertions, whether it is generic or locator, are hard assertions. 


/*
1. expect(page).toHaveURL()             Page has a particular URL

2. expect(page).toHaveTitle()           Page has a particular title

3. expect(locator).toBeVisible()        Verify that the element is visible. 

4. expect(locator).toBeEnabled()        Verify that the element is enabled. 
5. expect(locator).toBeDisabled()        Verify that the element is disabled. 

6. expect(locator).toBeChecked()        Verify that the checkbox/radio button is checked

getAttribute()
7. expect(locator).toHaveAttribute()     Verify that an element has a specific attribute 

textContent()/innerText()
8. expect(locator).toHaveText()         Verify that an element has a specific HTML text. Exact match. 
expect(locator).toContainText()         Verify that an element has a specific HTML text. Partial match. 

inputValue()
9. expect(locator).toHaveValue()         Verify that an input element has a specific value(hidden inside Properties)

count()
10. expect(locator).toHaveCount()         Verify that list of elements have a given length

For all these assertions, we can use the `not` method to invert the value.

All these assertions(Generic & Locator) are automatically hard assertions, and they automatically re-try.
To use soft assertions, just use expect.soft. 
*/