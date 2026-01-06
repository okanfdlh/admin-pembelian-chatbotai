const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.purchase.deleteMany();
  await prisma.stock.deleteMany();
  await prisma.product.deleteMany();

  const products = await prisma.product.createMany({
    data: [
      { name: "Laptop", price: 12000000 },
      { name: "Mouse", price: 150000 },
      { name: "Keyboard", price: 300000 },
      { name: "Monitor", price: 2500000 },
      { name: "Headset", price: 400000 },
      { name: "Printer", price: 1800000 },
      { name: "Webcam", price: 350000 },
      { name: "Flashdisk", price: 100000 },
      { name: "Harddisk", price: 900000 },
      { name: "Router", price: 600000 },
    ],
  });

  const allProducts = await prisma.product.findMany();

  for (const product of allProducts) {
    await prisma.stock.create({
      data: {
        productId: product.id,
        quantity: 20,
      },
    });
  }

  console.log("✅ Seed data berhasil");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
