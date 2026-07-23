import { PrismaClient } from "@prisma/client";

// One shared Prisma client for talking to the database
const prisma = new PrismaClient();

export default prisma;
