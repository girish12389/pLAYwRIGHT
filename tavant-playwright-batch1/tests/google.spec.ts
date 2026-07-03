import { test, expect, Locator } from '@playwright/test';

test('Check page title', async ({ page }) => {
    await page.goto('https://google.com');

    const title: string = await page.title();
    console.log('Page title is: ' + title);

    expect(title).toBe('Google1');
})

test.skip('Check page url', async ({ page }) => {
    await page.goto('https://google.com');

    const url: string = page.url();
    console.log('Page url is: ' + url);
})

//npx playwright test google --reporter=list
//npx playwright test google --reporter=json

//JSON reporter is not designed for humans. It is designed for tools, your dashboards,
//CI/CD pipelines that need structured data. 

//npx playwright test google --reporter=list,json

//We can also send JSON to a file. 
//npx playwright test google --reporter=json > report.json

//npx playwright test google --reporter=junit > report.xml

//JUnit reporter is not for humans; it is for CI/CD. 

//Allure report installation 
//npm install -D allure-playwright

//Then add this line in the configuration. 
//reporter: "allure-playwright",

