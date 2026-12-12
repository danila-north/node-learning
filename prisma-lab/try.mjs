import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// const users = await prisma.users.findMany({
//   include: { posts: true },
// });
// console.dir(users, { depth: null });

// const updated = await prisma.notes.update({ 
//     where: {id: 12},
//     data: {text: "Обновил через Prisma"}
//  })
// console.log(updated);

// const deleted = await prisma.notes.delete({
//     where: {id: 12}
// })
// console.log(deleted);

// const notes = await prisma.notes.findMany({ 
//     where: { id: {gt: 5} },
//     orderBy: { id: "desc" },
//     take: 3
//  })
//  console.log(notes);

//  const sqlNotes = await prisma.notes.findMany({
//     where: { text: { contains: "SQL" } }
//  })
// console.log(sqlNotes);

// const deleted = await prisma.notes.delete({
//     where: {id: 11}
// })
// console.log(deleted);

const products = await prisma.products.findMany({
    where: { price: {lt: 1500} }
})
console.log(products);

const notes = await prisma.posts.findMany({ 
    where: {title: { contains: "notes"}}
 })
console.log(notes);

const note = await prisma.notes.findMany({
    where: { id: {lte: 5} },
    orderBy: { id: "asc" }
})
console.log(note)

await prisma.$disconnect();