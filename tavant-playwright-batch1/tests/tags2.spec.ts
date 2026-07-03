
import { test, expect, Locator } from '@playwright/test';

test('@smoke Test3', async ({page}) => {
    await page.goto('https://www.google.com')
})

test('@regression Test4', async ({page}) => {
    await page.goto('https://www.facebook.com')
})