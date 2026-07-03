
/*
Browser Dialogs(JS dialogs)

alert()
confirm()
prompt()

Application Dialogs

By default, dialogs are auto-dismissed by Playwright, 
*/

import { test, expect, Locator } from '@playwright/test';

test('Simple Alert with OK button', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    //I am overriding the Playwright's default behaviour.

    //Now Playwright will no longer automatically dismiss the dialogue. 
    //It needs one of these methods: dialog.accept() or dialog.dismiss()
    page.on('dialog', async dialog => {
        console.log(dialog.type())          //alert
        await dialog.accept()
    })

    //await page.locator('#alertBtn').click()
    await page.getByRole('button', {name: 'Simple Alert'}).click()
})

test('Confirm Alert with OK and Cancel button', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    page.on('dialog', async dialog => {
        console.log(dialog.type())                      //confirm
        expect(dialog.type()).toBe('confirm')           //Strict match. 
        expect(dialog.type()).toContain('confirm')      //Partial match

        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()       //Click on any positive button. 

    })

    await page.getByRole('button', {name: 'Confirmation Alert'}).click()
})

test('Prompt Alert with OK and Cancel button', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    page.on('dialog', async dialog => {
        console.log(dialog.type())                      //prompt
        expect(dialog.type()).toBe('prompt')           //Strict match. 
        expect(dialog.type()).toContain('prompt')      //Partial match
        expect(dialog.defaultValue()).toContain('Harry Potter')     //Verify the default value

        expect(dialog.message()).toContain('Please enter your name:')
        await dialog.dismiss()       //Click on any positive button. 
    })

    await page.getByRole('button', {name: 'Prompt Alert'}).click()
    await expect(page.locator('#demo')).toHaveText('User cancelled the prompt.')
})

test('Prompt Alert with OK and Cancel button1', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites/automationpy.html');

    page.on('dialog', async dialog => {
        console.log(dialog.type())                      //prompt
        expect(dialog.type()).toBe('prompt')           //Strict match. 
        expect(dialog.type()).toContain('prompt')      //Partial match
        expect(dialog.defaultValue()).toContain('Harry Potter')     //Verify the default value

        expect(dialog.message()).toContain('Please enter your name:')
        await dialog.accept('Piyush Gupta')       //Click on any positive button. 
    })

    await page.getByRole('button', {name: 'Prompt Alert'}).click()
    await expect(page.locator('#demo')).toHaveText('Hello Piyush Gupta! How are you today?')
})

