import { test, expect } from '@playwright/test';
import { getConfig } from '@utils/config';

test.describe("Register and Verify", async () => {
    test("Test 1: Valid - Male,single hobby", async ({ page }) => {
        const testDataJson = getConfig('01-test-data', 'case_1');
        const username = testDataJson.username;
        const email = testDataJson.email;
        const gender = testDataJson.gender;
        const hobbies = testDataJson.hobbies;
        await page.goto("https://material.playwrightvn.com");
        await page.getByRole('link', { name: 'Bài học 1: Register Page' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).fill(username);
        await page.getByRole('textbox', { name: 'Email:' }).click();
        await page.getByRole('textbox', { name: 'Email:' }).fill(email);
        await page.getByRole('radio', { name: gender, exact: true }).check();
        for (const hobby of hobbies) {
            await page.getByRole('checkbox', { name: hobby }).check();
        }
        await page.getByRole('button', { name: 'Register' }).click();

    });

    test("Test 2: Valid - Female, multiple hobbies", async ({ page }) => {
        const testDataJson = getConfig('01-test-data', 'case_2');
        const username = testDataJson.username;
        const email = testDataJson.email;
        const gender = testDataJson.gender;
        const hobbies = testDataJson.hobbies;
        await page.goto("https://material.playwrightvn.com");
        await page.getByRole('link', { name: 'Bài học 1: Register Page' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).fill(username);
        await page.getByRole('textbox', { name: 'Email:' }).click();
        await page.getByRole('textbox', { name: 'Email:' }).fill(email);
        await page.getByRole('radio', { name: gender, exact: true }).check();
        for (const hobby of hobbies) {
            await page.getByRole('checkbox', { name: hobby }).check();
        }
        await page.getByRole('button', { name: 'Register' }).click();

    });

    test("Test 3: Valid - Male, all hobbies", async ({ page }) => {
        const testDataJson = getConfig('01-test-data', 'case_3');
        const username = testDataJson.username;
        const email = testDataJson.email;
        const gender = testDataJson.gender;
        const hobbies = testDataJson.hobbies;
        await page.goto("https://material.playwrightvn.com");
        await page.getByRole('link', { name: 'Bài học 1: Register Page' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).fill(username);
        await page.getByRole('textbox', { name: 'Email:' }).click();
        await page.getByRole('textbox', { name: 'Email:' }).fill(email);
        await page.getByRole('radio', { name: gender, exact: true }).check();
        for (const hobby of hobbies) {
            await page.getByRole('checkbox', { name: hobby }).check();
        }
        await page.getByRole('button', { name: 'Register' }).click();
    });

    test("Test 4: Valid - Female, single hobby", async ({ page }) => {
        const testDataJson = getConfig('01-test-data', 'case_4');
        const username = testDataJson.username;
        const email = testDataJson.email;
        const gender = testDataJson.gender;
        const hobbies = testDataJson.hobbies;
        await page.goto("https://material.playwrightvn.com");
        await page.getByRole('link', { name: 'Bài học 1: Register Page' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).click();
        await page.getByRole('textbox', { name: 'Username:' }).fill(username);
        await page.getByRole('textbox', { name: 'Email:' }).click();
        await page.getByRole('textbox', { name: 'Email:' }).fill(email);
        await page.getByRole('radio', { name: gender, exact: true }).check();
        for (const hobby of hobbies) {
            await page.getByRole('checkbox', { name: hobby }).check();
        }
        await page.getByRole('button', { name: 'Register' }).click();
    });
});