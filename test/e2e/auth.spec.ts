import { test, expect } from '@playwright/test';

test('user can register and login', async ({ page }) => {
  await page.goto('http://localhost:3000/register');
  await page.fill('input[name=name]', 'Test User');
  await page.fill('input[name=email]', 'testuser@example.com');
  await page.fill('input[name=password]', 'password');
  await page.click('button[type=submit]');
  await page.waitForURL('http://localhost:3000/dashboard');
  await expect(page).toHaveURL('http://localhost:3000/dashboard');
});