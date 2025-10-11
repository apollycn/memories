import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

beforeAll(async () => {
    await prisma.$connect();
});

beforeEach(async () => {
    await prisma.$executeRaw`BEGIN`;
});

afterEach(async () => {
    await prisma.$executeRaw`ROLLBACK`;
});

afterAll(async () => {
    await prisma.$disconnect();
});

export { prisma };
