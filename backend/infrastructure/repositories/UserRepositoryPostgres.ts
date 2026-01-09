import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import pool from "../db/postgres";

export class UserRepositoryPostgres extends UserRepository {
    async create(user: User): Promise<User> {
        const result = await pool.query(
            `INSERT INTO "User"(role_id, full_name, email)
       VALUES ($1, $2, $3)
       RETURNING role_id, full_name, email`,
            [user.role_id, user.full_name, user.email]
        );

        return new User(result.rows[0]);
    }
}
