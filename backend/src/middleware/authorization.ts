import type { Request, Response, NextFunction } from "express";

export const authorizationMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

    req.headers.authorization






};
