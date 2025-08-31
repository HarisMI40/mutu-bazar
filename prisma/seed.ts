import { PrismaClient, Prisma } from "../app/generated/prisma";

const prisma = new PrismaClient();

// const userData: Prisma.UserCreateInput[] = [
//   {
//     name: "Alice",
//     email: "alice@prisma.io",
//   },
//   {
//     name: "Bob",
//     email: "bob@prisma.io",
//   },
// ];


const StandData: Prisma.StandCreateInput[] = [
  {
    // id: "st-1",
    name: "Picnic & Co.",
    slug: "picnic-and-co",
    className: "12 RPL 1",
    location: "Lapangan Volly",
    description:"Menu menu terbaik didalam bazar kami!",
    bannerImage: "/image/products/stand-verly.jpg",
    students: "Verlyza, Aditya, Divana, Jesika,Razy,Vhika",
    contact : "6285156477565",
    owner: {
      connect : {id : "cmeyjalt400001wi06sb90nj0"}
    }
  }
];

export async function main() {
  for (const s of StandData) {
    await prisma.stand.create({ data: s });
  }
}

// export async function main() {
//   for (const u of userData) {
//     await prisma.user.create({ data: u });
//   }
// }

main();