const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const renderChatbot = (req, res) => {
  res.render("chatbot", { reply: null });
};

const chatWithAI = async (req, res) => {
  const { message } = req.body;

  try {
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: `Kamu adalah asisten admin toko.\nUser: ${message}`,
    });

    const reply = response.output_text;

    res.render("chatbot", { reply });
  } catch (error) {
    console.error("OpenAI Error:", error);
    res.render("chatbot", {
      reply: "Terjadi kesalahan saat menghubungi AI.",
    });
  }
};

module.exports = {
  renderChatbot,
  chatWithAI,
};
