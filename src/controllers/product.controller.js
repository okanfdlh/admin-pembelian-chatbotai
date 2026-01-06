const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getProducts = async (req, res) => {
  const products = await prisma.product.findMany({
    include: {
      stock: true,
    },
  });

  res.render("products", { products });
};

module.exports = {
  getProducts,
};
