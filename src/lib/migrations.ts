import { execSync } from 'child_process';

function runMigration(command: string) {
  try {
    execSync(command);
    console.log('Migration command executed:', command);
  } catch (err) {
    console.error('Error executing migration command:', err);
    throw err;
  }
}

export function applyMigrations() {
  runMigration('npm run migrate');
}

export function rollbackLastMigration() {
  runMigration('npm run migrate:undo');
}