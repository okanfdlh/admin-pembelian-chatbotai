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
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "Kamu adalah asisten admin toko.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply = completion.choices[0].message.content;

    res.render("chatbot", { reply });
  } catch (error) {
    console.error(error);
    res.render("chatbot", { reply: "Terjadi kesalahan pada AI." });
  }
};

module.exports = {
  renderChatbot,
  chatWithAI,
};
