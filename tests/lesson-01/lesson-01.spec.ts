import { test, expect } from '@playwright/test';

test('Test 1: Got to material page', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com");

    await expect(page).toHaveTitle(/Tài liệu/);
});

test.describe('Trang Login', () => {
    test('dang nhap thanh cong', async ({ page }) => {
        console.log("Đang thực hiện test case: Đăng nhập thành công");
    });
    test('dang nhap sai mat khau', async ({ page }) => {
        console.log("running test");
    });
    test('bo trong email', async ({ page }) => {
        console.log("bo trong email");
    });
});

test('Thanh toan don hang', async ({ page }) => {
    await test.step('Tham san pham vafo gio hang', async () => {
        await page.click('#add-to-cart');
    });
    await test.step('Di den thanh toan', async () => {
        await page.click('#checkout');
    });
    await test.step('Xac nhan don hang', async () => {
        await expect(page.getByText('Đặt hàng thành công')).toBeVisible();
    });
}); 
