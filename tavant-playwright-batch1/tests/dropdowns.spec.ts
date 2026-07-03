import { test, expect, Locator } from '@playwright/test';

//toBe**
//toHave**
test('Single select Dropdowns', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');
    
    //To automate the static or fixed drop-downs, we can use the selectOption() method. 

    //1. Select an option from the drop-down. 
    //There are four ways of selecting an option from the drop-down using Playwright. 
    await page.locator('#country').selectOption('Canada')       //HTML text
    await page.locator('#country').selectOption('uk')           //Value attribute

    //Instead of providing a string argument, we can even provide an object.
    await page.locator('#country').selectOption({label: 'Japan'})     //Label is the same as HTML text. 
    await page.locator('#country').selectOption({value: 'brazil'})     //value is the same as value attribute. 

    //2. Check the number of options in the drop-down. 
    const dropdownOptions: Locator = page.locator('#country option')
    await expect(dropdownOptions).toHaveCount(10)           //count()

    //3. Check an option present inside the dropdown.
    //console.log(await dropdownOptions.innerText())        //Strict mode violation error as it found 10 matches

    // const optionsText: string[] = await dropdownOptions.allInnerTexts()
    // console.log(optionsText)

    //Anonymous arrow function + implicit return
    const optionsText: string[] = (await dropdownOptions.allInnerTexts()).map(text => text.trim())
    console.log(optionsText)

    await page.pause()
})

//forEach(), map(), filter()

//For multi-select drop-downs, we have a "multiple" attribute in the DOM.

test('Multi - select Dropdowns', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    //To scroll down using Playwright, we can use these two methods. 
    // await page.locator('#colors').scrollIntoViewIfNeeded()
    //await page.locator('#colors').focus()

    //Selecting multiple values from the multi-select drop-down 
    await page.locator('#colors').selectOption(['Red', 'Blue', 'Green'])        //Array of strings/labels
    await page.locator('#colors').selectOption(['red', 'blue', 'green'])        //Array of strings/values
    await page.locator('#colors').selectOption([{label: 'Red'}, {label: 'Blue'}, {label: 'Green'}])

    //To hit the escape key, we can use this code. 
    // await page.keyboard.press('Escape')

    //Deselect all the options. 
    await page.locator('#colors').selectOption([]) 

})

//Sorted List Algorithm
//1. Fetch all the inner texts using the allIinnerTexts() method. 
//2. Use the map and follow it by the trim function to remove the unwanted characters.
//3. Create a copy of this list(slice() method, spread operator)
//4. Apply the sort() function.
//5. Apply the generic assertion to find out if the original array and the sorted array are same.

//To uncheck a checkbox, we have the uncheck() method.
//You cannot uncheck or deselect a radio button because that is how radio buttons are designed.

//There is no concept of deselect for single select dropdowns.
//So if I have a multi-select drop-down, I can deselect by providing an empty array. 