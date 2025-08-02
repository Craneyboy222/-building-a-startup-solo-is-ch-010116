import { test, expect } from '@playwright/test';

test('homepage has title and links', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page).toHaveTitle(/Productivity App/);
  await page.waitForSelector('text=Dashboard');
  await page.waitForSelector('text=Tasks');
  await page.waitForSelector('text=Calendar');
});