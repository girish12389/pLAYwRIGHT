import { Locator, Page } from "@playwright/test";

export class FormLayoutsPage {

    readonly page: Page
    constructor(page: Page){
        this.page = page
    }

    async submitUsingTheGridForm(email: string, password: string, optionText: string){
        const usingTheGridForm = this.page.locator('nb-card', {hasText: 'Using the Grid'})
        await usingTheGridForm.getByRole('textbox', {name: "Email"}).fill(email)
        await usingTheGridForm.getByRole('textbox', {name: "Password"}).fill(password)
        await usingTheGridForm.getByRole('radio', {name: optionText}).check({force: true})
        await usingTheGridForm.getByRole('button', {name: "Sign in"}).click()
    }

    /**
     * This method will Fill out the inline form with user details. 
     * @param name - Should be first and last name. 
     * @param email - Valid email for the test user. 
     * @param rememberMe - True or false: if user session is to be saved? 
     */
    async submitInlineForm(name: string, email: string, rememberMe: boolean){
        const inlineForm = this.page.locator('nb-card', {hasText: 'Inline form'})
        await inlineForm.getByRole('textbox', {name: "Jane Doe"}).fill(name)
        await inlineForm.getByRole('textbox', {name: "Email"}).fill(email)
        if(rememberMe){
          await inlineForm.getByRole('checkbox').check({force: true})
        }
        await inlineForm.getByRole('button', {name: "Submit"}).click()
    }

}