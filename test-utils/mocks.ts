import { rest } from 'msw';

// Mock server handlers

export const handlers = [
  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ token: 'fake-jwt-token' }));
  }),
  rest.get('/api/user/profile', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ id: 1, name: 'Test User', email: 'testuser@example.com' }));
  }),
];