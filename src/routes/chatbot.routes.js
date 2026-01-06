const express = require("express");
const router = express.Router();

const {
  renderChatbot,
  chatWithAI,
} = require("../controllers/chatbot.controller");

router.get("/", renderChatbot);
router.post("/", chatWithAI);

module.exports = router;
