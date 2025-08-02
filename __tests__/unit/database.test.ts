import { pool } from '../src/db';
import { getUserById, createUser, updateUser, deleteUser } from '../src/services/userService';
describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await pool.query('BEGIN');
  });

  afterAll(async () => {
    await pool.query('ROLLBACK');
    await pool.end();
  });

  test('should create a new user', async () => {
    const user = { name: 'John Doe', email: 'john@example.com', passwordHash: 'hashedpassword' };
    const createdUser = await createUser(user);
    expect(createdUser).toHaveProperty('id');
    expect(createdUser.name).toBe(user.name);
  });

  test('should retrieve a user by ID', async () => {
    const user = await getUserById(1);
    expect(user).not.toBeNull();
    expect(user).toHaveProperty('id', 1);
  });

  test('should update user details', async () => {
    const updatedSettings = { profileSettings: { theme: 'dark' } };
    const updatedUser = await updateUser(1, updatedSettings);
    expect(updatedUser.profileSettings.theme).toBe('dark');
  });

  test('should delete a user', async () => {
    const result = await deleteUser(1);
    expect(result).toBe(true);
  });
});