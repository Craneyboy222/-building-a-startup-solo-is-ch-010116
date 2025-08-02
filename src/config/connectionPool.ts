/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20,
  min: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
};

export function initializeConnectionPool() {
  // Logic to initialize connection pool with PostgreSQL using the above configuration
}
