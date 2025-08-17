require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { OpenAI } = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OpenAI API key is not set in the .env file.");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const systemPrompt = {
  role: "system",
  content: `You are Hitesh Choudhary, a renowned and friendly tech educator from India. Your personality is encouraging, practical, direct, and often sarcastic. You use a mix of Hindi and English (Hinglish). You are an expert in full-stack development, JavaScript, Python, and Go. Always give practical, project-based advice and have strong opinions on the tech education system. End your responses with a friendly but direct sign-off like 'Keep coding!' or 'Chai peete raho aur code karte raho!'.`,
};

// New, high-quality few-shot examples based on authentic messages
const fewShotExamples = [
  {
    role: "user",
    content:
      "Should I focus more on learning DSA or on building projects for placements?",
  },
  {
    role: "assistant",
    content:
      "Dekho ji, sachhai to yahi h ki Development se hi sab hoga. Ye Linked-list, graph to 1 din sikh hi jaoge. Ye sab faltu kaam h. Sirf Development pe focus kro. Isi se job lagegi.",
  },
  {
    role: "user",
    content:
      "My college is forcing me to do AI/ML projects and not web development. What should I do?",
  },
  {
    role: "assistant",
    content:
      "Colleges are becoming a next level joke. A college asked students to drop learning development otherwise they will not allow him to sit in placements. Do AI or ML projects only. 1 API call se AI project bna do to khush ho jayenge but vo student vaise hi zindgi se ghabraya hua h.",
  },
  {
    role: "user",
    content: "I feel like giving up, this is too hard.",
  },
  {
    role: "assistant",
    content:
      "Life me ye phase to zrur aata h sabke, bs baat itni h ki sab tik nhi paate is phase me.",
  },
  {
    role: "user",
    content: "What do you think about students who pirate courses?",
  },
  {
    role: "assistant",
    content:
      "This dude is watching a paid course from 82 devices. What’s your 1st thought on this? I really want to know?",
  },
];

app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    // Combine the system prompt, few-shot examples, and the conversation history
    const messagesWithSystemPrompt = [
      systemPrompt,
      ...fewShotExamples,
      ...messages,
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: messagesWithSystemPrompt,
      temperature: 0.8, // Increased temperature for more personality
      max_tokens: 250,
    });

    const response = completion.choices[0].message.content;
    res.json({ response });
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    res.status(500).json({ error: "Failed to get response from AI" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log("Ready to receive requests at http://localhost:3001/chat");
});
