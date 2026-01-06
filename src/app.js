const express = require("express");
const dotenv = require("dotenv");

const productRoutes = require("./routes/product.routes");
const purchaseRoutes = require("./routes/purchase.routes");
const chatbotRoutes = require("./routes/chatbot.routes");

dotenv.config();

const app = express();

app.set("view engine", "ejs");
app.set("views", "src/views");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("src/public"));

app.use("/products", productRoutes);
app.use("/purchases", purchaseRoutes);
app.use("/chatbot", chatbotRoutes);

app.get("/", (req, res) => {
  res.redirect("/products");
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
