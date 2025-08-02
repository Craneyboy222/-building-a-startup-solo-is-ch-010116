import { test, expect } from '@playwright/test';

// User end-to-end tests

test.describe('User Profile Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'P@ssw0rd!');
    await page.click('button[type="submit"]');
  });

  test('should update user profile', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('input[name="name"]', 'Updated User');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="name"]')).toHaveValue('Updated User');
  });

  test('should display correct profile information', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.locator('input[name="name"]')).toHaveValue('Updated User');
    await expect(page.locator('input[name="email"]')).toHaveValue('testuser@example.com');
  });
});