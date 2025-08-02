import { Pool } from 'pg';
import { Review } from '../models/Review';

export class ReviewRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createReview(review: Review): Promise<Review> {
        const query = 'INSERT INTO Reviews(productId, userId, rating, comment) VALUES($1, $2, $3, $4) RETURNING *';
        const values = [review.productId, review.userId, review.rating, review.comment];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating review:', error);
            throw new Error('Review creation failed');
        }
    }

    async getReviewById(id: number): Promise<Review | null> {
        const query = 'SELECT * FROM Reviews WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving review:', error);
            throw new Error('Review retrieval failed');
        }
    }

    // Additional methods for updating and deleting reviews
}