// infrastructure/api/UserApiRepository.ts
import type { UserRepository } from "../../domain/repositories/UserRepository";
import type { CreateUserDTO } from "../../domain/dto/CreateUserDTO";
import { API_CONFIG } from "../config/apiConfig";


const API_URL = `${API_CONFIG.BASE_URL}/api/user`;

export class UserApiRepository implements UserRepository {
    async create(user: CreateUserDTO): Promise<void> {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user),
        });

        if (!response.ok) {
            throw new Error("Error al registrar usuario");
        }
    }
}
