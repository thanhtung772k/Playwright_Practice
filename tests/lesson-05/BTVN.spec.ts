import { test } from './fixture';

test.describe("Login success test suite", {
    tag: ["@AUTH"]
}, async () => {
    test("Test 1: Login success with normal user using email", {
        tag: ["@CASE_001", "@AUTH", "@UI", "@SMOKE"]
    }, async ({ page, conf }) => {
        console.log(conf)
        //Data:
        //- email
        //- password
    });

    test("Test 2: Login success with normal user using username", {
        tag: ["@CASE_002", "@AUTH", "@UI"]
    }, async ({ page, conf  }) => {
        console.log(conf)
        //Data:
        //- username
        //- password
    });

    test("Test 3: Login success with admin user using email", {
        tag: ["@CASE_003", "@AUTH", "@UI"]
    }, async ({ page, conf }) => {
        console.log(conf)
        //Data:
        //- email
        //- password
    });

    test("Test 4: Login success with admin user using username", {
        tag: ["@CASE_004", "@AUTH", "@UI"]
    }, async ({ page }) => {
        //Data:
        //- username
        //- password
    });
});