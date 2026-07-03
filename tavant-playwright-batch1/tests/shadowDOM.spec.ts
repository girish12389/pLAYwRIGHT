
/*
Shadow DOM is a special isolated part of the main DOM.
It allows developers to create components whose internal structure is hidden from the rest of the page.
This means the HTML and CSS inside this component do not interfere with the outside world.
It is like a private mini-dom attached to a normal element.

IFrames and shadow DOMs are completely different. 

Shadow DOM is not a separate page. It is still part of the same page.
It just hides its internal HTML and CSS from the outside. 

Login Form
CSS - All input fields should have a green border. 

Main page rule - All input fields should have a red border. 

Shadow DOM creates a small protected area inside the web page.
In simple words, it is like a private room inside a house.

Playwright auto-handles Shadow DOM, but it cannot auto-handle iframes.
For iframes, we must explicitly use frameLocator() method. 
*/

import { test, expect, Locator } from '@playwright/test';

//1. 

//Hierarchy
//page -> Shadow DOM1 -> Shadow DOM2 -> input element
test('shadow DOM 1', async ({ page }) => {
    await page.goto('https://selectorshub.com/iframe-in-shadow-dom/');

    //Auto-piercing
    //This shadow DOM is an example of nested shadow DOM, one shadow DOM inside another. 
    //Also, these shadow domes are not a part of any iframe.
    await page.locator('#pizza').fill('Veggie Delight')
})

//Shadow DOM has two modes:
// 1. Open - You can easily automate using any automation tool. 
// 2. Closed - You cannot automate closed shadow doms. You will need developer help. 

//IFrames
//Automation tools, whether it is Selenium or Playwright, cannot directly
//access elements inside an iframe. We have to first switch into the iframe.

//Hierarchy
//page -> IFrame -> Shadow DOM1 -> input element

//When both the iframe and shadow DOM exist, we must handle them in order.
//First handle the iframe, then access the shadow DOM element.

test('shadow DOM 2', async ({ page }) => {
    await page.goto('https://selectorshub.com/shadow-dom-in-iframe/');

    //Use the frameLocator() method to enter the iframe. 
    // await page.locator('#tea').fill('Masala Tea')        //This code will not work. 
    await page.frameLocator('#pact').first().locator('#tea').fill('Masala Tea')      //This works
    await page.frameLocator('#pact').nth(0).locator('#tea').fill('Masala Tea')          //This also works
})

test('shadow DOM 3', async ({ page }) => {
    await page.goto('https://selectorshub.com/shadow-dom-in-iframe/');

    //Use the frameLocator() method to enter the iframe. 
    // await page.locator('#tea').fill('Masala Tea')        //This code will not work.
    
    //contentFrame() It helps you switch from the iframe element to its internal frame context,
    //so you can interact with elements inside that iframe.
    //It returns a frame object. 
    //This is the older method.
    const frame = page.locator('#pact').first().contentFrame()
    await frame.locator('#tea').fill('Masala Tea')
})