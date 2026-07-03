import { test, expect } from '@playwright/test';
import tags from '../data/tags.json' assert {type: 'json'}
// const tags = require('../data/tags.json')

const BASE_URL = 'https://conduit.bondaracademy.com'

test.describe('Conduit app', () => {
    test.beforeEach(async ({ page }) => {

        //Intercept the tags API and return the mock data.
        //This prevents dependency on the real backend. 
        await page.route('**/api/tags', async route =>
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(tags)
            })
        )

        // Mock articles API
        await page.route('**/api/articles*', async route =>
            await route.fulfill({
                body: JSON.stringify({
                    articles: []
                })
            })
        )

        //Visit the login page. 
        await page.goto(`${BASE_URL}/login`)

        await page.getByPlaceholder('Email').fill('piyushtest@test.com')
        await page.getByPlaceholder('Password').fill('123456')
        await page.locator('form').press('Enter')

        //Wait for home page to load after logging.
        await page.waitForURL(`${BASE_URL}`)
    });

    test('Verify popular tags', async ({ page }) => {
        const tagList = page.locator('.tag-list')

        // await expect(tagList).toContainText('playwright')
        // await expect(tagList).toContainText('automation')
        // await expect(tagList).toContainText('testing')
        const expectedTags = ['playwright', 'automation', 'testing'];

        for (const tag of expectedTags) {
            await expect(tagList).toContainText(tag);
        }
        await page.pause()
    })
})