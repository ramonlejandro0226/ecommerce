import type { Request, Response, NextFunction } from "express";
import { prisma } from "../../lib/prisma.js";

export const requireRole = (role: "ADMIN" | "CUSTOMER") => {
  return async (_req: Request, res: Response, next: NextFunction) => {
    const user = await prisma.user.findUnique({
      where: { id: res.locals.userId },
      select: { role: true },
    });

    if (user?.role !== role) {
      return res.status(403).json({ message: "No tienes permiso" });
    }

    next();
  };
};