import { test, expect } from '@playwright/test';
import testDataJson from '@data/00-data.json';

test.describe("Read JSON file", async () => {
    testDataJson.forEach(item => {
        test(`Test heading of ${item.name}`, async ({ page }) => {
            await page.goto(item.url);
            await expect(page.getByRole("heading")).toHaveText(item.expected);
        });
    });
});