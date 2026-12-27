import type { Request, Response, NextFunction } from "express";
import { prisma } from "../../lib/prisma.js";
import { verifyToken } from "../util/token.js";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: "No autenticado" });
  }

  try {
    const decodedToken = await verifyToken(token);

    if (typeof decodedToken === "string" || typeof decodedToken.userId !== "number") {
      return res.status(401).json({ message: "Token inválido" });
    }

    res.locals.userId = decodedToken.userId;
  } catch {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }

  next();
};
