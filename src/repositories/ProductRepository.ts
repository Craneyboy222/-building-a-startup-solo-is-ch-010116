import { Pool } from 'pg';
import { Product } from '../models/Product';

export class ProductRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createProduct(product: Product): Promise<Product> {
        const query = 'INSERT INTO Products(name, description, price, categoryId) VALUES($1, $2, $3, $4) RETURNING *';
        const values = [product.name, product.description, product.price, product.categoryId];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating product:', error);
            throw new Error('Product creation failed');
        }
    }

    async getProductById(id: number): Promise<Product | null> {
        const query = 'SELECT * FROM Products WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving product:', error);
            throw new Error('Product retrieval failed');
        }
    }

    // Additional methods for updating and deleting products
}