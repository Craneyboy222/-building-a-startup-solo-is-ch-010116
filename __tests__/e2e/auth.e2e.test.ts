import { test, expect } from '@playwright/test';

// Authentication end-to-end tests

test.describe('Authentication Tests', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('/register');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'P@ssw0rd!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should login existing user', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'P@ssw0rd!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should logout user', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('text=Logout');
    await expect(page).toHaveURL('/login');
  });
});