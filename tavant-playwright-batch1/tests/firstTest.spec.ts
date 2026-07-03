import { test } from '@playwright/test';

//page, browser, request

//Playwright
//Open the browser. 
//Creates a new tab
//gives that tab to your test as a page. 

//{page, context, browser}

//beforeEach, afterEach
//beforeAll, afterAll

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com')
    await page.getByText('Forms').click()
})

//anonymous callback arrow function
//Whenever I'll run this test, the callback function is executed. 
test('the first test', async ({ page }) => {
    await page.getByText('Form Layouts').click()
})

test('navigate to Datepicker page', async ({ page }) => {
    await page.getByText('Datepicker').click()
})

test('different locators', async ({ page }) => {
    await page.getByText('Form Layouts').click()

    //Locators are lazy

    //1. Locate by tag name
    page.locator('input')

    //2. Locate by id
    //Use the #sign
    page.locator('#inputEmail1')
    page.locator('input#inputEmail1')       //Dont use this

    //3. Locate by classes
    //We can locate by one or more classes. 
    //Use the dot sign
    //.class1 or .class1.class2.....
    //tagName.class
    page.locator('.input-full-width.size-medium.status-basic.shape-rectangle')
    page.locator('.input-full-width.size-medium')
    page.locator('.input-full-width')           //.className
    page.locator('input.input-full-width')      //tag.className

    //4. By attribute name
    //By attribute name and value
    //[attributeName]   or [attributeName="value"]
    //tagName[attributeName="value"]

    //For text box, we are looking for an HTML tag as input and type equal to text attribute. 
    page.locator('[placeholder="Jane Doe"]')
    page.locator('input[placeholder="Jane Doe3434"]')    //Exact match(Ideal)
    page.locator('input[placeholder*="Jane Doe"]')       //Partial match with regex
    page.locator('input[placeholder^="Jane D"]')        //Partial match     ^ means starts with
    page.locator('input[placeholder$="Jane D"]')        //Partial match     $ means ends with
    page.locator('input#id.class[placeholder^="Jane D"][nbinput][fullwidth]')

    //5. By XPath(Not Recommended)
    page.locator('//input[@placeholder="Jane Doe"]')
    page.locator('//*[@placeholder="Jane Doe"]')
    page.locator('//*[@placeholder="Jane Doe" and @type="text"]')
    page.locator("//*[text()='Using the Grid']")                //By using the text() function
    page.locator("//nb-card-header[text() = 'Using the Grid']")

    //6. By Text
    page.getByText('Form Layouts')                      //Partial Match(Not recommended)
    page.getByText('Form Layouts', {exact: true})          //Exact match(Recommended)

    page.locator(':text("Form Layouts")')               //Partial match
    page.locator(':text-is("Form Layouts")')               //Exact/complete match
    page.locator('nb-card-header', {hasText: 'Using the Grid'})

    //Traversal(look for a nearby element)
    //1. Parent -> Child    (Going one or more levels down)
    //2. Child  -> Parent   (Going one or more levels up)
    //3. Sibling -> Sibling (Going sideways)

    //Deeply nested child(immediate + nested)
    //Parent CSS Child CSS          vs          Parent XPath//Child XPath

    //Immediate child(no nested child)
    //Parent CSS > Child CSS        vs          Parent XPath/Child XPath
    
    page.locator('[placeholder="Jane Doe"] + input[placeholder="Email"]')       //Siblings
})

