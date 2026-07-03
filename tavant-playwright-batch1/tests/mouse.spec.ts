
import { test, expect, Locator } from '@playwright/test';

test('mouse hover action', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.getByRole('button', {name: 'Electronics'}).hover()
    await page.getByRole('button', {name: 'Apparel'}).hover()

    await page.getByRole('button', {name: 'Apparel'}).dblclick()

    //Right click -> click({button: 'right'})
    //Double click -> dblclick()

    await page.pause()
})

//Activity - 
//automationpy.html
//Double click on Copy text button and verify that the text has copied into field 2

test('mouse drag and drop', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    //Source element
    const drag = page.locator('#draggable')

    //Target element
    const drop = page.locator('#droppable')

    //sourceElement.dragTo(targetElement)
    await drag.dragTo(drop)

    await page.pause()
})