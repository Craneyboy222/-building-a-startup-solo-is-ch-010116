import request from 'supertest';
import app from '../app';

describe('Authentication Integration', () => {
  it('should handle user registration and login flow', async () => {
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(registerRes.statusCode).toEqual(201);

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(loginRes.statusCode).toEqual(200);
    expect(loginRes.body.token).toBeDefined();
  });
});