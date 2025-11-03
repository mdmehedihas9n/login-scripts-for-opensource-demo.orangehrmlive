// orangehrm-login.spec.js
import { test, expect } from '@playwright/test';

const url = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const validUser = 'Admin';
const validPass = 'admin123';

test.describe('OrangeHRM Login Page Tests', () => {

  test('✅ Valid Login Test', async ({ page }) => {
    await page.goto(url);
    console.log("1 check url");
    await page.fill('input[name="username"]', validUser);
    await page.fill('input[name="password"]', validPass);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/);
    console.log("2 successfully login");
  });

  test('❌ Invalid Login Test', async ({ page }) => {
    await page.goto(url);
    await page.fill('input[name="username"]', 'WrongUser');
    await page.fill('input[name="password"]', 'wrongpass');
    await page.click('button[type="submit"]');
    const errorMsg = page.locator('p.oxd-alert-content-text');
    await expect(errorMsg).toHaveText('Invalid credentials');
    console.log("3 Invalid Login Test");
  });

  test('⚠️ Empty Fields Validation', async ({ page }) => {
    await page.goto(url);
    await page.click('button[type="submit"]');
    const usernameError = page.locator('span:has-text("Required")').first();
    const passwordError = page.locator('span:has-text("Required")').last();
    await expect(usernameError).toBeVisible();
    await expect(passwordError).toBeVisible();
    console.log("4 Empty Fields Validation");
  });

  test('🔗 Forgot Password Link', async ({ page }) => {
    await page.goto(url);
    await page.click('text=Forgot your password?');
    await expect(page).toHaveURL(/requestPasswordResetCode/);
    console.log("5 Forgot Password Link");
  });

  test('🔒 Password Masking Check', async ({ page }) => {
    await page.goto(url);
    const passwordField = page.locator('input[name="password"]');
    await passwordField.fill(validPass);
    const type = await passwordField.getAttribute('type');
    expect(type).toBe('password');
    console.log("6 Password Masking Check");
  });

});
