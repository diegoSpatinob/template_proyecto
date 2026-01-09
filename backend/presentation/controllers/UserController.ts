import { Request, Response } from "express";
import { CreateUser } from "../../application/CreateUser";

export class UserController {
    constructor(
        private readonly createUserUseCase: CreateUser
    ) { }

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            const user = await this.createUserUseCase.execute(req.body);
            res.status(201).json(user);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Error al crear usuario" });
        }
    };
}
