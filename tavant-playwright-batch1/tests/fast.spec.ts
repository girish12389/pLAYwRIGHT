import { test, expect, Locator } from '@playwright/test';

//1. Wait for the element to have the succeeded class.
//2. Only when the element is stable, then only I want to read its text. 
test('capture internet speed - not correct', async ({ page }) => {
    await page.goto('https://fast.com/');

    //Lazy locator
    const speedValueLocator = page.locator('#speed-value')
    const speedUnitLocator = page.locator('#speed-units')

    await speedValueLocator.waitFor()
    await speedUnitLocator.waitFor()

    console.log(await speedValueLocator.innerText() + " " + await speedUnitLocator.innerText())
})

//Maximum timeout for this test is 30 seconds
test('capture internet speed from fast.com', async ({ page }) => {
    //test.setTimeout(4000)
    await page.goto('https://fast.com/');

    //Lazy locator
    const speedValueLocator = page.locator('#speed-value')
    const speedUnitLocator = page.locator('#speed-units')

    //New locator for the "succeeeded" class
    const speedValueSucceeded = page.locator('#speed-value.succeeded')

    // await speedValueLocator.waitFor()
    // await speedUnitLocator.waitFor()

    console.log(await speedValueLocator.innerText() + " " + await speedUnitLocator.innerText())

    //Wait for the speed test to finish so that the element has the class of "succeeded".
    //Pause here until this element appears in the DOM and becomes visible.
    //Wait for up to 60 seconds, then throw an error if the condition is not met.  

    //visible is the default state
    await speedValueSucceeded.waitFor({state: 'visible', timeout: 60000})

    //Now, get the final speed value. 
    const finalSpeed = await speedValueLocator.textContent()

    console.log(`Final Internet speed is : ${finalSpeed} Mbps`)
})

test('capture internet speed from fast.com 1', async ({ page }) => {
    await page.goto('https://fast.com/');

    const speedValueLocator = page.locator('#speed-value')
    const speedUnitLocator = page.locator('#speed-units')

    //New locator for the "succeeeded" class
    const speedValueSucceeded = page.locator('#speed-value.succeeded')

    //Infinite loop
    while(true){
        console.log(await speedValueLocator.innerText() + " " + await speedUnitLocator.innerText())

        let className = await speedValueLocator.getAttribute('class')
        if(className !== null && className.includes('succeeded')){
            break
        }      
    }
})

test('capture internet speed from fast.com 2', async ({ page }) => {
    await page.goto('https://fast.com/');

    const speedValueLocator = page.locator('#speed-value')
    const speedUnitLocator = page.locator('#speed-units')

    //Locator assertions have a default timeout of 5 seconds. 
    //{timeout: 10000} Means I am giving this assertion a time of 10 seconds to fail. 
    await expect(speedValueLocator).toHaveClass(/succeeded/, {timeout: 10000})        //Regex

    //Once the class is executed, get the final value. 
    const finalSpeed = await speedValueLocator.innerText()
    console.log(`Final Internet speed is : ${finalSpeed} Mbps`)
})