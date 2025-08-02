import { test as base } from '@playwright/test';

// Extend base test with fixtures

export const test = base.extend({
  // Example fixture
  loggedInPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'P@ssw0rd!');
    await page.click('button[type="submit"]');
    await use(page);
  },
});