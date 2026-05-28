import type { PrismaClient } from "./generated/prisma";

declare const prisma: PrismaClient;

export { prisma };
export default prisma;
export * from "./generated/prisma";
