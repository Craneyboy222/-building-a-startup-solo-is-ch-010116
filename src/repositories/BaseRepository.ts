import { Pool, QueryResult } from 'pg';

export abstract class BaseRepository<T> {
    protected pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    protected async query(queryText: string, values: any[]): Promise<QueryResult<T>> {
        try {
            return await this.pool.query(queryText, values);
        } catch (error) {
            console.error('Database query error:', error);
            throw new Error('Database operation failed');
        }
    }

    // Additional utility methods for CRUD operations
}