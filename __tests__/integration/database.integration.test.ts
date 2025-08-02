import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('POST /api/auth/register - should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Jane Doe', email: 'jane@example.com', password: 'password123' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/user/profile - should get user profile', async () => {
    const response = await request(app)
      .get('/api/user/profile')
      .set('Authorization', 'Bearer valid-token');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('email', 'jane@example.com');
  });

  test('POST /api/videos - should create a new video record', async () => {
    const response = await request(app)
      .post('/api/videos')
      .send({ title: 'Demo Video', url: 'https://loom.com/demo' })
      .set('Authorization', 'Bearer valid-token');
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});