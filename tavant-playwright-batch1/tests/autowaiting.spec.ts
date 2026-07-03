
/*
Before performing a click, Playwright does these checks:
1. Is it visible?
2. Is it stable?
3. Can it receive events?
4. Is it enabled?
Then only it performs the click

If any of the actionability checks fail, Playwright does not immediately fail the test.
Instead, it waits and keeps retrying until either
1. the condition becomes true or
2. the timeout is reached

If the condition never becomes true within the timeout, Playwright throws a Timeout error. 

Default timeout is usually 30 seconds.

For assertions, the auto-waiting timeout is 5 seconds, 
while for actions it is 30 seconds, but we can even customise this time. 

Forcing actions mean we can forcefully perform an action without performing the actionability checks. 
Through the force option, I am telling Playwright to skip the
actionability checks and perform the action immediately.

In most cases, forceful actions should be avoided because Playwright's waiting mechanism makes this stable. 
*/

import { test, expect, Locator } from '@playwright/test';

test('auto-waiting & force', async ({ page }) => {
    //This timeout will override the global timeout only for this test. 
    // test.setTimeout(10_000)

    //This tells Playwright that this test case is expected to take longer than usual.
    //When you are marking a test as slow, Playwright automatically triples the default
    //timeout for this specific test. For example, if the default timeout is 30 seconds
    //in the config file, then a slow test will automatically get 90 seconds, which is three times the default. 
    // test.slow()
    await page.goto('https://demowebshop.tricentis.com/');

    //assertions - auto-waiting is applicable
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/', {timeout: 8000})
    await expect(page.getByText('Welcome to our store')).toBeVisible({timeout: 8000})

    //actions - auto-waiting is applicable
    await page.locator('#small-searchterms').fill('Laptop', {force: true})
    await page.getByRole('button', {name: 'Search'}).click({force: true})
})

/*
Timeouts
We can apply timeouts at both these places:
1. Timeout at the test level(Inside the test case)
2. Timeout at the configuration level (which is the global timeout)

Timeouts are applicable for actions as well as assertions. 

Test level timeout defines how long a single test is allowed to run
before Playwright stops it and marks it as failed. By default, it
is 30 seconds. It means every test gets a maximum of 30 seconds to execute.

We can change this setting either for a particular test,
or we can apply it globally inside the configuration file.

The purpose of this smaller timeout is to make sure that tests do not run forever.
Sometimes a test might get stuck because a page never loads or an element
never appears. The timeout protects the test suite from hanging. 

Playwright encourages us to write small and focused tests. Instead of creating
one very long test that performs too many actions, we usually split the workflow
into multiple smaller tests. Because the tests are smaller, most of them finish
very quickly, usually within a few seconds, so a 30-second limit is usually more than enough.

*/

test('timeouts', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');

    await page.waitForTimeout(3000)
    await page.waitForTimeout(3000)
    await page.waitForTimeout(3000)
    await page.waitForTimeout(3000)
    await page.waitForTimeout(3000)
})

/*
1. Global timeout
2. Test timeout         - Most important
3. Action timeout
4. Navigation timeout
5. Expect timeout       - Most important
*/

/*
Videos
If you don't set viewport size manually, Playwright uses its default viewport. 
Default video resolution is 1280 X 720, which is HD resolution. 

size: {width: 1920, height: 1080} is full HD
*/

/*
Trace feature
This is very helpful for debugging.
Trace Viewer is a GUI-based tool where we can see all the information like time travel, network calls, etc.

To enable the trace only for a specific execution, run the following command. 
npx playwright test autowaiting --trace on

Alternatively, to watch the trace or share it with developers, we can use this website. 
https://trace.playwright.dev/
*/