import { getUserProfile, updateUserProfile } from '../services/user';
import { User } from '../models/User';

describe('User Service', () => {
  it('should retrieve user profile', async () => {
    const userId = 1;
    const profile = await getUserProfile(userId);
    expect(profile.email).toBe('user@example.com');
  });

  it('should update user profile', async () => {
    const userId = 1;
    const updates = { name: 'Updated Name' };
    const updatedProfile = await updateUserProfile(userId, updates);
    expect(updatedProfile.name).toBe('Updated Name');
  });
});