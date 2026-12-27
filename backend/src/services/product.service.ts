import { prisma } from "../../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import type { CreateProductInput } from "../types/product/product.type.js";
import { AppError } from "../util/app-error.js";

export const createProduct = async (productData: CreateProductInput) => {
  try {
    return await prisma.product.create({ data: productData });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      throw new AppError("La categoría no existe", 400);
    }
    throw error;
  }
};
