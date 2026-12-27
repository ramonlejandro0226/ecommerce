import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  stock: z.number().int().min(0).optional(),
  imageUrl: z.url().optional(),
  categoryId: z.number().int().positive().optional(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
