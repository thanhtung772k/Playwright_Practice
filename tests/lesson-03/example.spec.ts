import { test, expect } from '@playwright/test';

test('Test 1: Got to material page', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com");

    await expect(page).toHaveTitle(/Tài liệu/);

    console.log(1222222222222222222);
});