import { test, expect } from '@playwright/test';

test('API endpoints work correctly', async ({ request }) => {
  const response = await request.post('/api/auth/login', {
    data: {
      email: 'john@example.com',
      password: 'password'
    }
  });
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data).toHaveProperty('token');
});