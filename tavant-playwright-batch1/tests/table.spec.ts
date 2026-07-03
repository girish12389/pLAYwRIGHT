
import { test, expect, Locator } from '@playwright/test';

//Use the generic assertions for simple values. 
//Use the locator assertions for UI elements.

test('Verify the table rows and columns count', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    const table = page.locator('#productTable')

    //Total number of rows and columns
    const columns = table.locator('thead th')       //4 columns(th)
    console.log('Columns count', await columns.count())     //4

    expect(await columns.count()).toBe(4)       //generic assertion(to be avoided)
    await expect(columns).toHaveCount(4)        //Locator assertion(preferred)

    const rows = table.locator('tbody tr')       //5 rows(tr)
    console.log('Rows count', await rows.count())     //5

    expect(await rows.count()).toBe(5)       //generic assertion(to be avoided)
    await expect(rows).toHaveCount(5)        //Locator assertion(preferred)
})

test('check the checkbox against a particular product - loop', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    //Exclude the column row. 
    const rows = page.locator('#productTable tbody tr')

    const rowsCount = await rows.count()        //55
    let productFound = false

    for(let i = 0; i <= rowsCount; i++){
        const row = rows.nth(i)
        const cellText = await row.locator('td').nth(1).innerText()

        //includes()
        if(cellText === 'Tablet'){
            // await row.locator('td').nth(3).locator('input').check()
            await row.locator('input[type="checkbox"]').check()
            productFound = true
            console.log('Checkbox checked for product "Tablet"')
            break
        }
    }

    if(!productFound) console.log("Product 'Tablet' not found")

    await page.pause()
})

test('check the checkbox against a particular product - filter', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    //Exclude the column row. 
    const rows = page.locator('#productTable tbody tr')

    //Multiple filters
    const matchedRow = rows.filter({
        //has: page.locator('td'),        //Unnecessary: every rows has a cell(td)
        hasText: 'Tablet'
    })
    //To see how many rows are matched 
    console.log(await matchedRow.count())

    await matchedRow.locator('input[type="checkbox"]').check()      //Action

    await expect(matchedRow.locator('input[type="checkbox"]')).toBeChecked()    //Assertion

    console.log('Checkbox for "Tablet" is checked')

    await page.pause()
})

test('check the checkbox against multiple products - filter', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    const rows = page.locator('#productTable tbody tr')

    //Make sure you are using await before calling any async function
    //because every async function returns a promise. 
    await selectProduct(rows, 'Tablet')
    await selectProduct(rows, 'Laptop')
    await selectProduct(rows, 'Smartwatch')

    await page.pause()
})

async function selectProduct(rows: Locator, name: string){
    const matchedRow = rows.filter({ hasText: name })
    await matchedRow.locator('input[type="checkbox"]').check()      //Action

    await expect(matchedRow.locator('input[type="checkbox"]')).toBeChecked() 
    console.log(`Checkbox for ${name} is checked`)
}

//Activity - Pagination part
//Find out Portal charger in the pagination
