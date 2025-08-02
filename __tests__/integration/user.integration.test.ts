import request from 'supertest';
import app from '../app';
import { getToken } from './helpers';

describe('User Integration', () => {
  it('should update user profile', async () => {
    const token = await getToken();
    const res = await request(app)
      .put('/api/user/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Name' });
    expect(res.statusCode).toEqual(200);
    expect(res.body.name).toBe('Updated Name');
  });
});