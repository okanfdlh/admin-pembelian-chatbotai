const express = require("express");
const router = express.Router();

const {
  getPurchases,
  createPurchase,
  cancelPurchase,
} = require("../controllers/purchase.controller");

router.get("/", getPurchases);
router.post("/", createPurchase);
router.post("/:id/cancel", cancelPurchase);

module.exports = router;
