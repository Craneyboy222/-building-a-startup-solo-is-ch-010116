import { Pool } from 'pg';
import { Order } from '../models/Order';

export class OrderRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createOrder(order: Order): Promise<Order> {
        const query = 'INSERT INTO Orders(userId, productId, quantity, total) VALUES($1, $2, $3, $4) RETURNING *';
        const values = [order.userId, order.productId, order.quantity, order.total];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating order:', error);
            throw new Error('Order creation failed');
        }
    }

    async getOrderById(id: number): Promise<Order | null> {
        const query = 'SELECT * FROM Orders WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving order:', error);
            throw new Error('Order retrieval failed');
        }
    }

    // Additional methods for updating and deleting orders
}