import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new Error("Falta JWT_SECRET en .env");

export const hashPassword = (password: string) => bcrypt.hash(password, 12);

export const comparePassword = (password: string, hash: string) =>
  bcrypt.compare(password, hash);

export const generateAccessToken = (userId: number, role: string) =>
  jwt.sign({ userId, role }, jwtSecret, {
    expiresIn: (process.env.EXPIRE_IN || "1h") as NonNullable<
      jwt.SignOptions["expiresIn"]
    >,
  });


 
export const verifyToken = (token: string) => jwt.verify(token, jwtSecret);
