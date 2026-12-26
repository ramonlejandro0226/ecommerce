import { prisma } from "../../lib/prisma.js";
import type { Credentials, AuthResult } from "../types/auth/auth.type.js";
import { hashPassword, createToken } from "../util/token.js";
import { AppError } from "../util/app-error.js";

export const registerUser = async (
  { email, password }: Credentials,
): Promise<AuthResult> => {
  if (await prisma.user.findUnique({ where: { email } })) {
    throw new AppError("El usuario ya existe", 409);
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({ data: { email, passwordHash } });
  const token = await createToken(user.id, user.role);

  return { email: user.email, token };
};