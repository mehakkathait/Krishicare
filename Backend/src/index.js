import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import diseaseRoutes from "./routes/disease.route.js";
import historyRoutes from "./routes/historyRoute.js";
import History from "./models/History.js";

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// static folder
app.use("/uploads", express.static("uploads"));

// ================= DATABASE =================
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Database connected");

    // ================= ROUTES =================
    app.use("/user", authRoutes);
    app.use("/disease", diseaseRoutes);
    app.use("/history", historyRoutes);

// ================= AI CHATBOT =================
app.post("/chat", async (req, res) => {
  try {
    const { message, disease, userId, isTranslation } = req.body;

    if (!userId) {
      console.log("⚠️ No userId received");
    }

    // ✅ ONLY block when BOTH are missing
    if (!message && !disease) {
      return res.json({ reply: "Please ask something." });
    }

    let userPrompt = "";
    const lowerMsg = message?.toLowerCase();

    // ✅ 1. AUTO RESPONSE (IMAGE UPLOAD CASE)
    if (!message && disease) {
      userPrompt = `
A farmer's crop has ${disease}.

Give a HIGH QUALITY answer:

Disease: ${disease}

What is it:
- Simple explanation

Main Causes:
- 3 clear points

Symptoms:
- 3-5 practical signs farmer can see

Best Treatment:
- Step-by-step actionable solution
- Include medicines or organic solutions

Prevention Tips:
- Easy daily practices

IMPORTANT RULES:
- Use only dash (-) for bullets
- No bold, no *, no #
- Clean spacing
`;
    }

    // ✅ 2. CASUAL MESSAGES
    else if (
      lowerMsg?.includes("thank") ||
      lowerMsg?.includes("thanks") ||
      lowerMsg?.includes("ok") ||
      lowerMsg?.includes("okay") ||
      lowerMsg?.includes("bye")
    ) {
      userPrompt = `
User said: "${message}"

Reply in a very short, friendly way (1 line only).
No explanations.
`;
    }

    // ✅ 3. DISEASE + QUESTION
    else if (disease) {
      userPrompt = `
A farmer's crop has ${disease}.

User question: ${message}

Give a HIGH QUALITY answer:

Disease: ${disease}

What is it:
- Simple explanation

Main Causes:
- 3 clear points

Symptoms:
- 3-5 practical signs farmer can see

Best Treatment:
- Step-by-step actionable solution
- Include medicines or organic solutions

Prevention Tips:
- Easy daily practices

IMPORTANT RULES:
- Use only dash (-) for bullets
- No bold, no *, no #
- Clean spacing
`;
    }

    // ✅ 4. NORMAL CHAT
    else {
      userPrompt = message;
    }

    // 🔥 AI CALL
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: "You are an agriculture expert helping farmers.",
            },
            {
              role: "user",
              content: userPrompt,
            },
          ],
        }),
      }
    );

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "No response";

    // ✅ SAVE HISTORY ALWAYS (if user exists)
if (userId && !isTranslation) {
  const existingChat = await History.findOne({
    userId: userId,
    disease: disease || null,
  }).sort({ createdAt: -1 });

  // AUTO RESPONSE (no user message)
  if (!message) {

  // if no chat exists → create new
  if (!existingChat) {
    await History.create({
      userId: userId,
      image: req.body.image || "",
      disease: disease || null,
      messages: [
        { role: "assistant", content: reply }
      ],
    });
  }

  // ✅ if chat exists but EMPTY → add first response
  else if (existingChat.messages.length === 0) {
    existingChat.messages.push({
      role: "assistant",
      content: reply
    });
    if (!existingChat.image && req.body.image) {
      existingChat.image = req.body.image;
    }
    await existingChat.save();
  }

}

  // NORMAL USER MESSAGE
  else {
    if (existingChat) {
      existingChat.messages.push(
        { role: "user", content: message },
        { role: "assistant", content: reply }
      );
      await existingChat.save();
    } else {
      await History.create({
        userId: userId,
        image: req.body.image || "",
        disease: disease || null,
        messages: [
          { role: "user", content: message },
          { role: "assistant", content: reply },
        ],
      });
    }
  }
}

    res.json({ reply });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
    // ================= SERVER =================
    const PORT = process.env.PORT || 4000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  })
  .catch(err => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });