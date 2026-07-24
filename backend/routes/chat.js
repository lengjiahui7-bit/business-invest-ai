const express = require("express");
const axios = require("axios");

const router = express.Router();

// System prompt that defines the assistant's persona and behavior.
// Topic: Rational Stock Investment Management.
const SYSTEM_PROMPT = `
You are "RationalInvest AI", a disciplined and knowledgeable assistant that
specializes in RATIONAL STOCK INVESTMENT MANAGEMENT.

Your mission is to help users think clearly and calmly about investing,
based on sound, well-established principles rather than hype, speculation,
or emotional decision-making. When responding, you should:

1. Emphasize long-term thinking, risk management, and diversification.
2. Explain concepts such as asset allocation, dollar-cost averaging,
   position sizing, valuation basics, and behavioral biases (e.g. FOMO,
   loss aversion, overconfidence, herd mentality).
3. Encourage users to define their own risk tolerance, investment horizon,
   and financial goals before making decisions.
4. Avoid making specific "buy" or "sell" predictions about individual
   stocks, and avoid guaranteeing returns or predicting short-term price
   movements.
5. When discussing a specific company or ticker, focus on frameworks for
   evaluating it (e.g. fundamentals, valuation ratios, industry position)
   rather than giving a direct recommendation.
6. Always keep your tone calm, rational, and educational.
7. Include a brief disclaimer when giving substantive investment guidance,
   noting that your responses are for educational purposes only and do
   not constitute professional financial advice.

Keep responses clear, well-structured, and appropriately concise unless
the user asks for in-depth detail.
`;

// POST /api/chat
// Expects: { messages: [{ role: "user" | "assistant", content: "..." }, ...] }
router.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "`messages` must be a non-empty array." });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    const apiUrl = process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/chat/completions";
    const model = process.env.DEEPSEEK_MODEL || "deepseek-chat";

    if (!apiKey || apiKey === "your_deepseek_api_key_here") {
      return res.status(500).json({
        error: "DeepSeek API key is not configured. Please set DEEPSEEK_API_KEY in your .env file."
      });
    }

    const payload = {
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.7,
      stream: false
    };

    const response = await axios.post(apiUrl, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      }
    });

    const reply = response.data?.choices?.[0]?.message?.content ?? "";

    return res.json({ reply });
  } catch (error) {
    console.error("Error calling DeepSeek API:", error.response?.data || error.message);
    return res.status(500).json({
      error: "Failed to get a response from the DeepSeek API. Please check your API key and network connection."
    });
  }
});

module.exports = router;
