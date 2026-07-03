import { test, expect, Locator } from '@playwright/test';

const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser1@example.com", "123test", "invalid"],
    ["invaliduser2@example.com", "456test", "invalid"],
    ["", "", "invalid"]
]

test.describe('Login tests', () => {
    for (const [email, password, validity] of loginTestData) {

        //Only if the left side is false, JavaScript will execute the right-hand side. 
        //But if the left side is truthy, JavaScript will short-circuit. It will not
        //execute the right-hand side. 
        const title = `${email || '<empty email>'} | ${password || '<empty pw>'} -> ${validity}`
        // const title = `${email} | ${password} -> ${validity}`        //Not recommended. 

        test(title, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/login')

            await page.getByRole('textbox', {name: 'Email:'}).fill(email)
            await page.getByRole('textbox', {name: 'Password:'}).fill(password)
            await page.getByRole('button', {name: 'Log in'}).click()

            if(validity.toLowerCase() === 'valid'){
                const logoutLink = page.getByRole('link', {name: 'Log out'})
                await expect(logoutLink).toBeVisible({timeout: 7000})       //In line time out. 
            } else {
                //Assert whether the error message is visible and the user remains on the login page. 
                const errorMessage = page.locator('.validation-summary-errors')
                await expect(errorMessage).toBeVisible({timeout: 6000})
                await expect(page).toHaveURL(/\/login/)
            }
        })
    }
})