import { test, expect } from '@playwright/test';

test('Locating child elements', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');

    await page.locator('nb-card nb-radio :text-is("Option 1")').click()

    //Method chaining
    //In all the nb-card elements, find out all the nb-radio buttons. 
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click()
    await page.locator('nb-card').locator('nb-radio').getByText('Option 2', { exact: true }).click()

    //strict mode violation: Multiple matches
    //await page.locator('nb-card').getByRole('button', {name: 'Sign in'}).click()

    //first() - Go with the first match. Equivalent is nth(0). Avoid hardcoded indexes.
    //last() - Go with the last match. Equivalent is nth(1)
    await page.locator('nb-card').getByRole('button', { name: 'Sign in' })
        .first().click()

    await page.locator('nb-card').getByRole('button', { name: 'Sign in' })
        .last().scrollIntoViewIfNeeded()

    await page.locator('nb-card').getByRole('button', { name: 'Sign in' })
        .nth(1).highlight()

    //Give me an "nb-card" element that contains the text "Using the Grid"
    //Parent -> Child
    await page.locator('nb-card').filter({hasText: 'Using the Grid'}).getByRole('button', { name: 'Sign in'}).click()
    await page.locator('nb-card').filter({hasNotText: 'Using the Grid'}).getByRole('button').click()

    //Avoid using nth()
    await page.locator('nb-card').nth(1).getByRole('button').click()
});

test('Locating parent elements', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');

    await page.locator('nb-card').filter({hasText: 'Using the Grid'}).getByRole('button', { name: 'Sign in'}).click()

    //To filter out using the text, you can go with either hasText or hasNotText.
    //To filter out using the locator, you can go with either has or hasNot.
    await page.locator('nb-card').filter({has: page.locator('#inputEmail1')}).click()

    await page.locator('nb-card').filter({hasText: 'Basic form'}).getByRole('button', {name: 'Submit'}).click()

    //GetByRole will work because of connectivity. Email address is coming from the connected label.
    //name is a partial match, case-insensitive and it supports regular expressions
    await page.locator('nb-card').filter({hasText: 'Basic form'})
        .getByRole('textbox', {name: 'email addre'}).fill('piyush@test.com')

    //^ means starts with
    //$ means ends-with        
    await page.locator('nb-card').filter({hasText: 'Basic form'})
        .getByRole('textbox', {name: /^Password$/}).fill('123456')        

        //.. Only means the immediate parent. 
    await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', {name: 'Email'}).fill('piyush@test.com')

    await page.locator(':text-is("Using the Grid")').locator('..').locator('..')

})

//Act -> Assertions
test('Reusing locators', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');

    const basicForm = page.locator('nb-card').filter({hasText: 'Basic form'})
    const emailField = basicForm.getByRole('textbox', {name: 'Email address'})

    await emailField.fill('piyush@test.com')
    await basicForm.getByRole('textbox', {name: 'Password'}).fill('123456')
    // await basicForm.locator('nb-checkbox').click()      //check()        
    // await basicForm.locator('input[type="checkbox"]').click()      //This wont work
    await basicForm.getByRole('button', {name: 'Submit'}).click()

    //Assertion
    //On the emailField, I want to put XYZ assertion
    await expect(emailField).toHaveValue('piyush@test.com')
})

//innerText(), textContent()

test('Extracting values', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');

    const basicForm = page.locator('nb-card').filter({hasText: 'Basic form'})
    const emailField = basicForm.getByRole('textbox', {name: 'Email address'})
    // const buttonText = await basicForm.getByRole('button', {name: 'Submit'}).textContent()

    // expect(buttonText).toBe('Submit')       //=== Value + Datatype

    console.log(await basicForm.locator('button').textContent())
    console.log(await basicForm.locator('button').innerText())

    //textContent() gives you the raw/black color text. It also includes the hidden text
    //It gives you exactly whats there in the HTML - no matter how it is styled or displayed.
    //<button>SUBMIT</button>

    //innerText() gives you the styled text. It does not include the hidden text.
    //Give me the text a user actually sees.
    //display:none, visibility: hidden

    //allInnerTexts()
    //allTextContents()

    //Both these methods will give a strict mode violation error because of multiple matches. 
    // console.log(await page.locator('button').textContent())      //Wont work
    // console.log(await page.locator('button').innerText())        //Wont work

    //Below are only for multiple matches.
    console.log(await page.locator('button').allTextContents())
    console.log(await page.locator('button').allInnerTexts())

    await emailField.fill('test@test.com')

    //Storing first + then applying assertion
    const emailValue = await emailField.inputValue()        //For fetching the live value from textboxes.
    expect(emailValue).toBe('test@test.com')                //Avoid using this

    //Directly asserting without storing into a constant
    await expect(emailField).toHaveValue('test@test.com')     //Much better way
})