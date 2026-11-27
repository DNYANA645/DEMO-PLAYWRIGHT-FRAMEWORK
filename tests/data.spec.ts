import { test, expect } from '@playwright/test';

const searchItems: string[] = [
    'laptop',
    'Gift card',
    'smartphone',
    'monitor'
];

test.describe('searching items', () => {
    for (let item of searchItems) {
        test(`search test for ${item}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');

            await page.locator('#small-searchterms').fill(item);
            await page.locator('input.button-1.search-box-button').click();

            await expect(page.locator('.product-title').first()).toBeVisible();
        });
    }
});

