import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const databaseUrl = `${process.env.DATABASE_URL}`;

const prismaAdapter = new PrismaPg({ connectionString: databaseUrl });
const prisma = new PrismaClient({ adapter: prismaAdapter });

export { prisma };
