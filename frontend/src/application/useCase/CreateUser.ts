// application/useCases/CreateUser.ts
import type { CreateUserDTO } from "../../domain/dto/CreateUserDTO";
import type { UserRepository } from "../../domain/repositories/UserRepository";

export class CreateUser {
    private userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    async execute(dto: CreateUserDTO): Promise<void> {
        // aquí podrías validar reglas de negocio
        await this.userRepository.create(dto);
    }
}
