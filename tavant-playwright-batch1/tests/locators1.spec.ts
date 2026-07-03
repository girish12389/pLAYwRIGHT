import { test, expect, Locator } from '@playwright/test';

test('Assertions 1', async ({ page }) => {
    await page.goto('https://demoblaze.com/');

    //Click on the Log in link
    //I am looking for any link on the page that has the name "log in."
    //English like 
    await page.getByRole('link', { name: 'Log in' }).click()
    // await page.locator('#login2').click()            //Selenium style

    await page.locator('#loginusername').fill('piyushgupta84')
    await page.locator('#loginpassword').fill('123456')

    //If the Log out link is not there, Playwright waits
    //and keeps on checking again and again. 5 seconds

    //toBeHidden() returns true in both these conditions - 
    //1. If the element is not present in the DOM only
    //2. The element is present in the DOM but not visible. 
    await expect(page.getByRole('link', { name: 'Log out' })).toBeHidden()
    await expect(page.getByRole('link', { name: 'Log out' })).not.toBeVisible()   //Avoid using this

    // await page.getByRole('button', {name: 'Log in'}).click()
    await page.getByRole('button', { name: /^Log in$/ }).click()

    //Auto-waiting/auto-retrying. It will auto-wait for 5 seconds
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()

    await page.pause()
})

//Click on the Sony vaio i5

//Step 1: Act like a normal user. 
//Step 2: Inspect the target elements. 

test('click sony vao i5 - not recommended', async ({ page }) => {
    await page.goto('https://demoblaze.com/');

    //getByText() This is easy but fragile. 
    await page.getByText('Sony vaio i5').click()

    await page.pause()
})

test('click sony vaio i5 - looping', async ({ page }) => {
    await page.goto('https://demoblaze.com/');

    //Step 1 - Identify the pattern

    //count() gives you the current count. It does not care if the element is present
    //or not. It does not fail if the element if not present. It simply returns 0

    //await page.locator('#tbodyid').waitFor()    //Wait for the grid to be loaded & visible
    await page.locator('h4.card-title').first().waitFor()       //Wait for the 1st product to be loaded & visible

    //await page.waitForTimeout(5000)         //Simple hard-coded wait
    //console.log('Count of all the products', await page.locator('h4.card-title').count())       //9

    //console.log(await page.locator('h4.card-title').allInnerTexts())
    const optionsCount = await page.locator('h4.card-title').count()

    //isVisible()

    for (let i = 0; i < optionsCount; i++) {
        const text = await page.locator('h4.card-title').nth(i).innerText()

        //if(text.includes('Sony vaio i5')){
        if (text === 'Sony vaio i5') {        //Strict equality always preferred
            await page.locator('h4.card-title').nth(i).click()
            break
        }
    }
})

test('Locators Demo blaze - optimized by reusing locators', async ({ page }) => {
    await page.goto('https://demoblaze.com/')
    const products = page.locator('h4.card-title')

    await products.first().waitFor()
    const count = await products.count()

    for (let i = 0; i < count; i++) {
        const text = await products.nth(i).innerText()

        if (text === 'Sony vaio i5') {
            await products.nth(i).click()
            break
        }
    }
})

test('click sony vaio i5 - w/o looping', async ({ page }) => {
    await page.goto('https://demoblaze.com/');
    await page.locator('#tbodyid').waitFor()

    //filter() = built-in Smart loop
    await page.locator('h4.card-title').filter({ hasText: 'Sony vaio i5' }).click()
})

//Priority of using Playwright locators 
//1. Playwright's own in-built locators. getByText() has the last priority
//2. CSS selectors
//3. XPath

//HTML & DOM
//HTML is the code that you write as a developer. 
//DOM is simply the structure the browser creates by using HTML.

test('Playwright in-built locators', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/register');

    //For locators, we don't use the await keyword. Why? Locators are lazy. 
    //Currently, Playwright is not searching for this element. 
    //I am simply defining this element. 

    //page.getByAltText() - We are looking for a unique alt attribute. 
    const logo: Locator = page.getByAltText('nopCommerce demo store')

    //Both are auto-retrying
    //toBe**        -> These are behaviour assertions. 
    //toHave**      -> These are value assertions. 
    //In the below code, now I'm actually searching for the logo element.
    await expect(logo).toBeVisible()

    page.getByText('Register')        //Gives me multiple matches. Dont use it

    //await page.getByRole('link', {name: 'Register'}).click()

    await expect(page.getByRole('heading', { name: 'Register', level: 1 })).toBeVisible()

    //1st priority - getByRole()
    // await page.getByRole('textbox', {name: 'First name:'}).fill('Piyush')
    // await page.getByRole('textbox', {name: 'Last name:'}).fill('Gupta')

    //2nd priority - getByLabel()
    await page.getByLabel('First name:').fill('Piyush')
    await page.getByLabel('Last name:').fill('Piyush')

})

/*
Understanding the Rejex - /welcome, [A-Za-z]+$/i

/welcome,/

[A-Za-z]
This means match one single character that is a letter. 
A-Z -> Any uppercase letter between A and Z. 
a-z -> Any lowercase letter between a and z

Matches -> A, m, Z, x
Not matches -> 1, @, space

+ Match it one or more times. 
a+ matches -> a, aa, aaaa
1+ matches -> 1, 11 but not a

[A-Za-z]+ Match one or more letters, either uppercase or lowercase. 

Matches -> John, A, hello, XYZ, AliceBob
Not matches -> "", "123", "John123"

i -> flag for case insensitive
*/

//Never use the click method for checkboxes. Always use the check method. 
//The click method simply toggles the state, while the check method only
//checks the checkbox if it is not checked. 

//How to find connected fields
//1. Look for matching for and ID attributes. 
//2. If the input is a child element of label, there is no need for
//"for" and "id" attributes; they are automatically connected. 

test('Input actions', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    //Verify that the text box is visible and enabled.
    const firstNameTextbox: Locator = page.locator('#name')

    //Avoid using the generic assertions. 
    // const isVisible = await firstNameTextbox.isVisible()
    // expect(isVisible).toBe(true)
    //console.log(isVisible)

    await expect(firstNameTextbox).toBeVisible()
    await expect(firstNameTextbox).toBeEnabled()

    //Type inference. 
    // const maxLength = await firstNameTextbox.getAttribute('maxlength')

    // const maxLength: string | null = await firstNameTextbox.getAttribute('maxlength')
    // expect(maxLength).toBe('15')

    //Nullish Coalescing ??
    //This operator is used to provide a default value when a variable is either null or undefined
    //If the value is null or undefined, then it will return the value on the right-hand side. 
    const maxLength = await firstNameTextbox.getAttribute('maxlength') ?? ''
    expect(maxLength).toBe('15')

    await firstNameTextbox.fill('Piyush')
    // const value = await firstNameTextbox.inputValue()

    // expect(value).toBe('Piyush')

    //Checks once if the value matches?
    //If yes, it moves on.
    //If no, Playwright waits and retries again
    //Entire process will keep on happening again and again for five seconds max. 
    await expect(firstNameTextbox).toHaveValue('Piyush')
})

test('Radio button actions', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    // const maleRadio = page.locator('#male')                                  //Last priority
    // const maleRadio = page.getByLabel('Male', {exact: true})                 //2nd priority
    const maleRadio = page.getByRole('radio', { name: 'Male', exact: true })      //1st priority

    await expect(maleRadio).toBeVisible()       //Locator Assertion
    await expect(maleRadio).toBeEnabled()       //Locator Assertion

    expect(await maleRadio.isChecked()).toBe(false)     //Generic Assertion
    expect(await maleRadio.isChecked()).toBeFalsy()     //Generic Assertion(false, 0, "", null, undefined, NaN)

    //Make sure that the radio button is not checked. 
    await expect(maleRadio).not.toBeChecked()           //Locator Assertion

    await maleRadio.check()
    expect(await maleRadio.isChecked()).toBe(true)
    //expect(await maleRadio.isChecked()).toBeTruthy()        //DONT USE IT
    await expect(maleRadio).toBeChecked()
})

test('Checkbox actions', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    // const sundayCheckbox = page.getByLabel('Sunday')

    // await expect(sundayCheckbox).not.toBeChecked()
    // await sundayCheckbox.check()            //click() toggles the state whhile check() only checks if it is not checked
    // await expect(sundayCheckbox).toBeChecked()

    //2. Check all the checkboxes
    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

    //for..of loop which is equivalent of for Each in Java
    for (const day of days) {
        const checkbox = page.getByLabel(day)

        await expect(checkbox).not.toBeChecked()
        await checkbox.check()            //click() toggles the state whhile check() only checks if it is not checked
        await expect(checkbox).toBeChecked()
    }

    await page.pause()

})

//Activity - Check Sunday, Monday and Tuesday checkboxes.
//Uncheck the checkboxes that are checked and check the ones that are unchecked. 

