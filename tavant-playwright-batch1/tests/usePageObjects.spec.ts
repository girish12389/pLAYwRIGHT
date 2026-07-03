import { test, expect } from '@playwright/test';

import { NavigationPage } from '../page-objects/NavigationPage';
import { FormLayoutsPage } from '../page-objects/FormLayoutsPage';

test.beforeEach(async ({page})=> {
    await page.goto('https://playground.bondaracademy.com')
})

test('navigate to form layouts page', async ({page})=> {
    const navigateTo = new NavigationPage(page)
    await navigateTo.formLayoutsPage()
    await navigateTo.datePickerPage()
    await navigateTo.smartTablePage()
    await navigateTo.toastrPage()
    await navigateTo.tooltipPage()
})

test('parameterized methods', async ({page})=> {
    const navigateTo = new NavigationPage(page)
    const onFormLayoutsPage = new FormLayoutsPage(page)

    await navigateTo.formLayoutsPage()
    await onFormLayoutsPage.submitUsingTheGridForm('john@gmith.com', '123456', 'Option 1')
    await onFormLayoutsPage.submitInlineForm('John Doe', 'john.doe@gmail.com', false)
})