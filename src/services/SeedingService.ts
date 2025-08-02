import DatabaseService from './DatabaseService';

class SeedingService {
  async seedDatabase() {
    try {
      // Example seed data
      await DatabaseService.insert('Users', { name: 'John Doe', email: 'john@example.com', passwordHash: 'hashed_password', profileSettings: '{}' });
      console.log('Database seeded successfully.');
    } catch (err) {
      console.error('Error seeding database:', err);
      throw err;
    }
  }
}

export default new SeedingService();