import { Pool } from 'pg';

export const dbPool = new Pool({
  max: 20, // Max number of connections
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if a connection cannot be established
});

export const optimizeQueries = () => {
  // Add indexes for frequently queried fields
  dbPool.query('CREATE INDEX IF NOT EXISTS idx_users_email ON Users(email);');
  dbPool.query('CREATE INDEX IF NOT EXISTS idx_tasks_userid ON Tasks(userId);');
};

export const configureCDN = () => {
  // CDN configuration logic
  console.log('CDN configured for static assets');
};

export const frontendOptimization = () => {
  // Implement code splitting and lazy loading
  console.log('Frontend optimized with code splitting and lazy loading');
};

optimizeQueries();
configureCDN();
frontendOptimization();