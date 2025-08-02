import { login, register } from '../services/auth';
import { User } from '../models/User';

describe('Authentication Service', () => {
  it('should successfully login with valid credentials', async () => {
    const mockUser = { email: 'test@example.com', password: 'password123' };
    const response = await login(mockUser);
    expect(response.token).toBeDefined();
  });

  it('should fail login with invalid credentials', async () => {
    const mockUser = { email: 'test@example.com', password: 'wrongpassword' };
    await expect(login(mockUser)).rejects.toThrow('Invalid credentials');
  });

  it('should register a new user', async () => {
    const mockUser = new User({ email: 'newuser@example.com', password: 'password123' });
    const response = await register(mockUser);
    expect(response.id).toBeDefined();
  });
});