import { Router } from "express";
import { userController } from "../../../composition/container";

const router = Router();

router.post("/", userController.create);

export default router;
