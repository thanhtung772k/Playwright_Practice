import { test, expect } from '@playwright/test';

test.describe('Login', () => {
    test.beforeAll(async () => {
        console.log("before all is running");
    });
    test.beforeEach(async ({ page }) => {
        console.log("before each is running");
    });

    test.afterEach(async ({ page }) => {
        console.log("after each is running");
    });

    test.afterAll(async () => {
        console.log("after all is running");
    });

    test('Test 1', {
        tag: ['@smoke']
    }, async ({ page }) => {
        console.log("Test 1 is running");
        // expect(1).toEqual(2);
    });
    test('Test 2', {
        tag: ['@ui', '@smoke']
    }, async ({ page }) => {
        console.log("Test 2 is running");
    });
});

test.describe('Register', () => {
    test.beforeAll(async () => {
        console.log("before all is running");
    });
    test.beforeEach(async ({ page }) => {
        console.log("before each is running");
    });

    test.afterEach(async ({ page }) => {
        console.log("after each is running");
    });

    test.afterAll(async () => {
        console.log("after all is running");
    });

    test('Test 1', async ({ page }) => {
        console.log("Test 1 is running");
        // expect(1).toEqual(2);
    });
    test('Test 2', async ({ page }) => {
        console.log("Test 2 is running");
    });
});