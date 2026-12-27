import { Router } from "express";
import {
  signInHandler,
  signUpHandler,
} from "../controllers/auth.controllers.js";

const authRouter = Router();

authRouter.post("/sign-up", signUpHandler);
authRouter.post("/sign-in", signInHandler);

export default authRouter;
