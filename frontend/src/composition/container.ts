// config/container.ts
import { UserApiRepository } from "../infraestructure/api/userApi";
import { CreateUser } from "../application/useCase/CreateUser";

const userRepository = new UserApiRepository();
export const createUserUseCase = new CreateUser(userRepository);
