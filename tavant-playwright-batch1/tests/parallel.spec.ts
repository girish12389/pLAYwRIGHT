import { test, expect, Locator } from '@playwright/test';

//Now all the test cases in this file will run in serial mode, not in parallel. 
//Now they won't run in parallel, and if one test case fails, the rest inside that describe block are skipped. 
// test.describe.configure({ mode: 'serial' })

test.describe('parallel tests', () => {
    test('Test1', async () => {
        console.log('This is Test1')
    })

    test('Test2', async () => {
        console.log('This is Test2')
        // throw new Error('Intentional error to check the behavior of serial mode')
    })

    test('Test3', async () => {
        console.log('This is Test3')
    })

    test('Test4', async () => {
        console.log('This is Test4')
    })            
})

//Workers
//workers: process.env.CI ? 1 : undefined
//By default, Playwright decides the number of workers based on your machine's CPU,
//which means the default worker is equal to the number of available CPU cores. 
//If your laptop has four cores, it will take four workers. If your laptop has eight cores,
//it will take eight workers. That's why on a powerful machine, Playwright can run many tests truly in parallel. 