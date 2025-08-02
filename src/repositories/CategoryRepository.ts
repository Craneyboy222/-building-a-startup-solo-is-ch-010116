import { Pool } from 'pg';
import { Category } from '../models/Category';

export class CategoryRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createCategory(category: Category): Promise<Category> {
        const query = 'INSERT INTO Categories(name, description) VALUES($1, $2) RETURNING *';
        const values = [category.name, category.description];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating category:', error);
            throw new Error('Category creation failed');
        }
    }

    async getCategoryById(id: number): Promise<Category | null> {
        const query = 'SELECT * FROM Categories WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving category:', error);
            throw new Error('Category retrieval failed');
        }
    }

    // Additional methods for updating and deleting categories
}