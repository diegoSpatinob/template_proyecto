import { UserRepositoryPostgres } from "../infrastructure/repositories/UserRepositoryPostgres";
import { CreateUser } from "../application/CreateUser";
import { UserController } from "../presentation/controllers/UserController";

const userRepository = new UserRepositoryPostgres();
const createUserUseCase = new CreateUser(userRepository);
const userController = new UserController(createUserUseCase);

export {
    userController
};
