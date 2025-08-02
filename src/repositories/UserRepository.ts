import { Pool } from 'pg';
import { User } from '../models/User';

export class UserRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createUser(user: User): Promise<User> {
        const query = 'INSERT INTO Users(name, email, passwordHash, profileSettings) VALUES($1, $2, $3, $4) RETURNING *';
        const values = [user.name, user.email, user.passwordHash, JSON.stringify(user.profileSettings)];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating user:', error);
            throw new Error('User creation failed');
        }
    }

    async getUserById(id: number): Promise<User | null> {
        const query = 'SELECT * FROM Users WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving user:', error);
            throw new Error('User retrieval failed');
        }
    }

    // Additional methods for updating and deleting users
}