import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.ts";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const user = await prisma.user.create({
    data: {
        name: "Даня",
        email: "danya@example.com",
        posts: {
            create: [
                { title: "Первый пост", published: true },
                { title: "Черновик" },
            ],
        },
    },
    include: { posts: true },
});
console.dir(user, { depth: null });

await prisma.$disconnect();