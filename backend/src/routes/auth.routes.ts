import { Router } from "express";
import { signUpController } from "../controllers/auth.controllers.js";

const authRouter = Router();

authRouter.post("/sign-up", signUpController);

export default authRouter;
