import { test, expect, chromium } from '@playwright/test';

test('display vs visibility', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/display-vs-visibility.html')

    const displayNoneBox = page.getByText('Box 2 (display:none)')
    const visibilityHiddenBox = page.getByText('Box B (visibility:hidden)')
    const normalBox1 = page.getByText('Box 1')
    const normalBoxA = page.getByText('Box A')

    // Check visibility
    console.log('Box 1 visible:', await normalBox1.isVisible())
    console.log('Box A visible:', await normalBoxA.isVisible())

    console.log('Box 2 (display:none) visible:', await displayNoneBox.isVisible())
    console.log('Box B (visibility:hidden) visible:', await visibilityHiddenBox.isVisible())
})