import { execSync } from 'child_process';

class MigrationService {
  applyMigrations() {
    try {
      execSync('npm run migrate');
      console.log('Migrations applied successfully.');
    } catch (err) {
      console.error('Error applying migrations:', err);
      throw err;
    }
  }

  rollbackLast() {
    try {
      execSync('npm run migrate:undo');
      console.log('Last migration rolled back successfully.');
    } catch (err) {
      console.error('Error rolling back last migration:', err);
      throw err;
    }
  }
}

export default new MigrationService();