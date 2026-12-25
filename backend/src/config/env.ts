export const PORT = Number(process.env.PORT ?? 3000);
export const DATABASE_URL =
  process.env.DATABASE_URL ?? "postgresql://dev:dev@localhost:5432/ecommerce";