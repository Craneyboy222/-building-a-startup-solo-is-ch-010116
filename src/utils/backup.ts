import { exec } from 'child_process';
import { Logger } from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} > ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      Logger.error('Backup error:', error);
      return;
    }
    Logger.info('Backup completed:', stdout);
  });
};