const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getPurchases = async (req, res) => {
  const purchases = await prisma.purchase.findMany({
    include: {
      product: true,
    },
    orderBy: { createdAt: "desc" },
  });

  res.render("purchases", { purchases });
};

const createPurchase = async (req, res) => {
  const { productId, quantity } = req.body;

  const stock = await prisma.stock.findUnique({
    where: { productId: Number(productId) },
  });

  if (!stock || stock.quantity < Number(quantity)) {
    return res.send("Stock tidak cukup");
  }

  await prisma.purchase.create({
    data: {
      productId: Number(productId),
      quantity: Number(quantity),
    },
  });

  await prisma.stock.update({
    where: { productId: Number(productId) },
    data: { quantity: stock.quantity - Number(quantity) },
  });

  res.redirect("/purchases");
};

const cancelPurchase = async (req, res) => {
  const id = Number(req.params.id);

  const purchase = await prisma.purchase.findUnique({
    where: { id },
  });

  if (!purchase || purchase.status === "CANCELED") {
    return res.redirect("/purchases");
  }

  await prisma.purchase.update({
    where: { id },
    data: { status: "CANCELED" },
  });

  await prisma.stock.update({
    where: { productId: purchase.productId },
    data: { quantity: { increment: purchase.quantity } },
  });

  res.redirect("/purchases");
};

module.exports = {
  getPurchases,
  createPurchase,
  cancelPurchase,
};
