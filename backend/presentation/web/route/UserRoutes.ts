import { Router } from "express";
import { userController } from "../../../composition/container";

const router = Router();

router.post("/", userController.create);

router.get("/test", (req, res) => {
    res.send("TEST DE HOT RELOAD");
});

export default router;
