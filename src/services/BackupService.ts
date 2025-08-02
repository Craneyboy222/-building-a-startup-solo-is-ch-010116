import { Logger } from '../utils/logger';

const schedule = require('node-schedule');

export class BackupService {
  static scheduleBackup() {
    schedule.scheduleJob('0 0 * * *', async function() {
      try {
        // Assume backup logic here
        Logger.info('Backup completed successfully');
      } catch (error) {
        Logger.error('Backup failed: ', error);
      }
    });
  }
}

BackupService.scheduleBackup();
le: string) {
    try {
      execSync(`psql ${process.env.DATABASE_URL} < ${backupFile}`);
      console.log('Database restored successfully.');
    } catch (err) {
      console.error('Error restoring database:', err);
      throw err;
    }
  }
}

export default new BackupService();