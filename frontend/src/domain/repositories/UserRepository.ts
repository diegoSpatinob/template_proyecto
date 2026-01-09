// application/ports/UserRepository.ts
import type { CreateUserDTO } from "../../domain/dto/CreateUserDTO";

export interface UserRepository {
    create(user: CreateUserDTO): Promise<void>;
}
