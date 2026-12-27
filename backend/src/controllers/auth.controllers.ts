import { loginUser, registerUser } from "../services/auth.services.js";
import type { Request, Response } from "express";

export const signUpHandler = async (req: Request, res: Response) => {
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

  const { token, ...userData } = await registerUser({ email, password });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "developer",
    sameSite: "lax",
    maxAge: 60 * 60 * 1000,
  });
  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: { token, data: userData },
  });
};

export const signInHandler = async (req: Request, res: Response) => {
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

  const { token, ...userData } = await loginUser({ email, password });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "developer",
    sameSite: "lax",
    maxAge: 60 * 60 * 1000,
  });
  res
    .status(201)
    .json({
      success: true,
      message: "sign in  successfully",
      data: { token, data: userData },
    });
};
