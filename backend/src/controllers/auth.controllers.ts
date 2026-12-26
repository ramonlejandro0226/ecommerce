import { registerUser } from "../services/auth.services.js";
import type { Request, Response } from "express";

export const signUpController = async (req: Request, res: Response) => {
  const { email, password }: Record<string, unknown> = req.body ?? {};


  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    res.status(400).json({ message: "Todos los campos son necesarios" });
    return;
  }

  const result = await registerUser({ email, password });
  res.status(201).json(result);
};
