import request from 'supertest';
import app from '../app';
describe('API Integration', () => {
  test('fetches task list', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('tasks');
  });
  test('creates a new task', async () => {
    const res = await request(app).post('/api/tasks').send({ title: 'Test Task', description: 'Task description' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });
});