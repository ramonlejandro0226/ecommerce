import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("Falta JWT_SECRET en .env");

export const hashPassword = (password: string) => bcrypt.hash(password, 12);

export const checkPassword = (password: string, hash: string) =>
  bcrypt.compare(password, hash);

export const createToken = (userId: number, role: string) =>
  jwt.sign({ userId, role }, secret, {
    expiresIn: (process.env.EXPIRE_IN || "1h") as NonNullable<
      jwt.SignOptions["expiresIn"]
    >,
  });


 
export const verifyToken = (token: string) => jwt.verify(token, secret);
