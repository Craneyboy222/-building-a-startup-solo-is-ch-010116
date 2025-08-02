import { test, expect } from '@playwright/test';

test.describe('End-to-End Database Tests', () => {
  test('User registration and profile update flow', async ({ page }) => {
    await page.goto('http://localhost:3000/register');
    await page.fill('input[name="name"]', 'E2E User');
    await page.fill('input[name="email"]', 'e2euser@example.com');
    await page.fill('input[name="password"]', 'securepassword');
    await page.click('button[type="submit"]');

    // Verify registration success
    await expect(page).toHaveURL('http://localhost:3000/dashboard');
    await page.click('button#profile');
    await page.fill('input[name="profileSettings"]', 'Updated Settings');
    await page.click('button[type="submit"]');

    // Verify profile update
    const settings = await page.innerText('div#profile-settings');
    expect(settings).toContain('Updated Settings');
  });
});