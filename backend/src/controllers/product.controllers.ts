import type { Request, Response } from "express";
import { createProductSchema } from "../types/product/product.type.js";
import { createProduct } from "../services/product.service.js";

export const createProductHandler = async (req: Request, res: Response) => {
  const parseResult = createProductSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({ errors: parseResult.error.flatten() });
  }

  const createdProduct = await createProduct(parseResult.data);
  return res.status(201).json(createdProduct);
};
