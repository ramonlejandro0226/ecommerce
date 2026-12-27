import { prisma } from "../../lib/prisma.js";
import type { Credentials, AuthResult } from "../types/auth/auth.type.js";
import { hashPassword, generateAccessToken, comparePassword } from "../util/token.js";
import { AppError } from "../util/app-error.js";

export const registerUser = async ({
  email,
  password,
}: Credentials): Promise<AuthResult> => {
  if (await prisma.user.findUnique({ where: { email } })) {
    throw new AppError("El usuario ya existe", 409);
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({ data: { email, passwordHash } });
  const token = await generateAccessToken(user.id, user.role);

  return { email: user.email, token };
};

export const loginUser = async ({
  email,
  password,
}: Credentials): Promise<AuthResult> => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await comparePassword(password, user.passwordHash))) {
    throw new AppError("Credenciales inválidas", 401);
  }

  const token = await generateAccessToken(user.id, user.role);

  return { email: user.email, token };
};
