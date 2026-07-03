import { test, expect, Locator } from '@playwright/test';

test('datepicker - not optimized', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com');

    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calendarInputField = page.getByPlaceholder('Form Picker')
    await calendarInputField.click()

    let date = new Date()
    date.setDate(date.getDate() + 13)        //I am changing the date object and setting it to tomorrow's date. 
    console.log(date)       //2026-03-20T06:35:04.229Z
    const expectedDate = date.getDate().toString()     //I am converting the number 21 to a string '21'.
    const expectedMonth = date.toLocaleDateString('en-us', {month: 'short'})
    const expectedYear = date.getFullYear()
    const dateToAssert = `${expectedMonth} ${expectedDate}, ${expectedYear}`

    //There is a problem in this CSS. It is excluding today's date. 
    // await page.locator('[class="day-cell ng-star-inserted"]').getByText('1', {exact: true}).click()

    //Include all the dates first, then filter out past and future month dates by using the not() method. 
    await page.locator('nb-calendar-day-cell.day-cell:not(.bounding-month)')
              .getByText(expectedDate, {exact: true}).click()
    await expect(calendarInputField).toHaveValue(dateToAssert)

    //Currently, this code is an issue. It is not selecting the next month.
    //It will only work for current month dates, not for future month dates. 
})

/*
.day-cell:not(.bounding-month)  //Excluding the class. 
button:not(.diabled)            //Exclude the buttons which have a disabled class. 
input:not([readonly])           //Exclude the inputs with read-only attributes. 
li:not(:first-child)            //Exclude the first type.

Technically, we can exclude multiple things also. 
.day-cell:not(.bounding-month):not(.today)
.day-cell:not(.bounding-month, .today)      //Newer style
*/

test('datepicker - optimized', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com');

    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calendarInputField = page.getByPlaceholder('Form Picker')
    await calendarInputField.click()

    let date = new Date()
    date.setDate(date.getDate() + 1000)        //I am changing the date object and setting it to tomorrow's date. 
    console.log(date)       //2026-03-20T06:35:04.229Z
    const expectedDate = date.getDate().toString()     //I am converting the number 21 to a string '21'.
    const expectedMonthShort = date.toLocaleDateString('en-us', {month: 'short'})
    const expectedMonthLong = date.toLocaleDateString('en-us', {month: 'long'})
    const expectedYear = date.getFullYear()
    const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`

    let calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent() ?? ''   // March 2026 
    const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`     //April 2026

    while(!calendarMonthAndYear.includes(expectedMonthAndYear)){
        await page.locator('[data-name="chevron-right"]').click()

        //If the left side of the nullish coalescing operator is null or undefined,
        // it simply returns the right-hand side value. 
        calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent() ?? ''
    }

    //There is a problem in this CSS. It is excluding today's date. 
    // await page.locator('[class="day-cell ng-star-inserted"]').getByText('1', {exact: true}).click()

    //Include all the dates first, then filter out past and future month dates by using the not() method. 
    await page.locator('nb-calendar-day-cell.day-cell:not(.bounding-month)')
              .getByText(expectedDate, {exact: true}).click()
    await expect(calendarInputField).toHaveValue(dateToAssert)
})