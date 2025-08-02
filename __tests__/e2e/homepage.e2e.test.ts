import { test, expect } from '@playwright/test';
test('homepage has expected elements', async ({ page }) => {
  await page.goto('http://localhost:3000');
  const dashboardLink = page.locator('text=Dashboard');
  await expect(dashboardLink).toBeVisible();
  const loginButton = page.locator('text=Login');
  await expect(loginButton).toBeVisible();
});