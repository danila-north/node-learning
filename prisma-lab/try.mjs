import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// const users = await prisma.users.findMany({
//   include: { posts: true },
// });
// console.dir(users, { depth: null });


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
// console.log(deleted);// const updated = await prisma.notes.update({ 
//     where: {id: 12},
//     data: {text: "Обновил через Prisma"}
//  })
// console.log(updated);

// const products = await prisma.products.findMany({
//     where: { price: {lt: 1500} }
// })
// console.log(products);

// const notes = await prisma.posts.findMany({ 
//     where: {title: { contains: "notes"}}
//  })
// console.log(notes);

// const note = await prisma.notes.findMany({
//     where: { id: {lte: 5} },
//     orderBy: { id: "asc" }
// })
// console.log(note)


// const newPost = await prisma.posts.create({
//     data: { user_id: 2, title: "Учу Prisma" },
// })
// console.log(newPost)

// const deletePost = await prisma.posts.delete({
//     where: { id: 5 }
// })
// console.log(deletePost)

//  const updatePost = await prisma.posts.update({
//     where: { id: 3 },
//     data: {title: "Купил велосипед"}
//  })

// const igor = await prisma.users.findFirst({
//     where: { name: "Игорь"},
//     include: { posts: true }
// })
// console.log(igor)

// const expensiveProduct = await prisma.products.findMany({
//     orderBy: { price: "desc" },
//     take: 2
// })
// console.log(expensiveProduct)

// const containsNotes = await prisma.posts.findMany({
//     where: { title  : { contains: "notes" } },
//     include: { users: true }
// })
// console.log(containsNotes)

// const cheapProduct = await prisma.products.findMany({
//     where: { price: {lt: 2000} },
//     orderBy: { price: "asc" }
// })
// console.log(cheapProduct);

// const milk = await prisma.notes.findMany({
//     where: { text: { contains: "молоко" } }
// })
// console.log(milk);

// const all = await prisma.users.findMany({
//     include: { posts: true }
// })
// console.dir(all, { depth: null })

// const newNote = await prisma.notes.create({
//     data: { text: "Привет из Prisma!"}
// })
// console.log(newNote);

// const updated = await prisma.products.update({
//     where: {id: 2},
//     data: {price: 300}
// })
// console.log(updated);

// const ths = await prisma.products.findFirst({
//     where: { price: {gt: 1000} },
//     orderBy: { price: "asc" }
// })
// console.log(ths)

// const newTag = await prisma.tags.create({
//     data: { name: "Новый тег"}
// })
// console.log(newTag)

// const deleteTag = await prisma.tags.delete({
//     where: {id: 8}
// })
// console.log(deleteTag)

// const cheaperProducts = await prisma.products.findMany({
//     where: { price: {lt: 2000} },
//     orderBy: { price: "asc" }
// })
// console.log(cheaperProducts)

const containsGym = await prisma.posts.findMany({
    where: { title: { contains: "зал" } },
    include: { users: true }
})

console.log(containsGym)



await prisma.$disconnect();