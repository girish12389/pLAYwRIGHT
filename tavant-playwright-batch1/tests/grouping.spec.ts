import { test, expect, Locator } from '@playwright/test';

//For grouping test cases, we have test.describe()

/*
1. Organisation: You can separate log in test cases, check out test cases,
and API test cases into logical buckets.
2. Each group can have its own hook so setup is scoped.
3. Reports: The report reflects your group hierarchy, making it clearer where each test belongs.

To execute the test cases only for a specific group, run this command. 
npx playwright test --grep Group1

By default, Playwright runs test cases in the order they appear in the file from top to bottom. 

This is how we can run the test cases in a specific order. 
test.describe.serial('Group1', () => {
})
*/
test.describe('Group1', () => {
    test('Test1', async () => {
        console.log("This is Test 1")
    })

    test('Test2', async () => {
        console.log("This is Test 2")
    })
})

test.describe('Group2', () => {
    test('Test3', async () => {
        console.log("This is Test 3")
    })

    test('Test4', async () => {
        console.log("This is Test 4")
    })
})

test.describe.serial('User workflow', () => {
    test('Login', async () => {
        console.log("Login")
    })

    test('Create order', async () => {
        console.log("Create order")
    })

    test('Delete order', async () => {
        console.log("Delete order")
    })    
})