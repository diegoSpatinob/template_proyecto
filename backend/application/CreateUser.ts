import { User, UserProps } from "../domain/User";
import { UserRepository } from "../domain/UserRepository";

export class CreateUser {
    constructor(
        private readonly userRepository: UserRepository
    ) { }

    async execute(data: UserProps): Promise<User> {
        const user = new User(data);
        return await this.userRepository.create(user);
    }
}
