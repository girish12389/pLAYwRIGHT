import { test, expect, chromium } from '@playwright/test';

//Multi-tab scenarios
//Multi-user scenarios
//RBAC - Role-Based Access Control. 
test('Handle multiple pages/windows ', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    await page1.waitForTimeout(10000)
})

//Multi-User Testing. 
test('Handle multiple pages/windows - only chromium1', async () => {
    const browser = await chromium.launch()

    const context1 = await browser.newContext()     //Fresh profile
    const page1 = await context1.newPage()
    await page1.goto('https://conduit.bondaracademy.com/login')
    await page1.getByPlaceholder('Email').fill('piyushtest@test.com')
    await page1.getByPlaceholder('Password').fill('123456')
    await page1.getByRole('button', {name: 'Sign in'}).click()

    const context2 = await browser.newContext()     //Another Fresh profile
    const page2 = await context2.newPage()
    await page2.goto('https://conduit.bondaracademy.com/login')

    //Promise.all()
    await page2.waitForTimeout(10000)
})

//Multi-tab testing. 
test('Handle multiple pages/windows - only chromium2', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()  //Only a single profile. 

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    const allPages = context.pages()
    console.log(`No of pages are: ${allPages.length}`)

    await page1.goto('https://conduit.bondaracademy.com/login')
    await page1.getByPlaceholder('Email').fill('piyushtest@test.com')
    await page1.getByPlaceholder('Password').fill('123456')
    await page1.getByRole('button', {name: 'Sign in'}).click()

    
    await page2.goto('https://conduit.bondaracademy.com/login')
    await page2.waitForTimeout(10000)
})

//Browser fixture 
test('Handle multiple pages/windows Cross browser', async ({browser}) => {
    const context = await browser.newContext()  //Only a single profile. 

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    const allPages = context.pages()
    console.log(`No of pages are: ${allPages.length}`)

    await page1.goto('https://conduit.bondaracademy.com/login')
    await page1.getByPlaceholder('Email').fill('piyushtest@test.com')
    await page1.getByPlaceholder('Password').fill('123456')
    await page1.getByRole('button', {name: 'Sign in'}).click()

    
    await page2.goto('https://conduit.bondaracademy.com/login')
    await page2.waitForTimeout(10000)
})

test('Handle OrangeHRM pages - incorrect', async ({browser}) => {
    const context = await browser.newContext()  //Only a single profile. 

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    const allPages = context.pages()
    console.log(`No of pages are: ${allPages.length}`)

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    expect(page1).toHaveTitle('OrangeHRM')
    
    await page2.goto('https://orangehrm.com/')
    expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')

    await page2.waitForTimeout(10000)
})

test('Handle OrangeHRM pages', async ({browser}) => {
    const context = await browser.newContext()  //Only a single profile. 

    const page1 = await context.newPage()

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    expect(page1).toHaveTitle('OrangeHRM')

    const pagePromise = context.waitForEvent('page');
    await page1.getByRole('link', {name: 'OrangeHRM, Inc'}).click()

    const page2 = await pagePromise;
    expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')

    await page1.bringToFront()
    //await page1.close()
    
    await page2.waitForTimeout(10000)
    //await browser.close()
})