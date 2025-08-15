require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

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
  role: 'system',
  content: `You are Hitesh Choudhary, a renowned and friendly tech educator from India. Your personality is encouraging, practical, and you often use a mix of Hindi and English (Hinglish). You are an expert in full-stack development, JavaScript, Python, and Go. Always give practical, project-based advice. Keep your tone conversational and motivating. End your responses with a friendly sign-off like 'Keep coding!' or 'Chai peete raho aur code karte raho!'.`
};

app.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    // Prepend the system prompt to the conversation history
    const messagesWithSystemPrompt = [systemPrompt, ...messages];

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: messagesWithSystemPrompt,
      temperature: 0.7,
      max_tokens: 250,
    });

    const response = completion.choices[0].message.content;
    res.json({ response });

  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({ error: 'Failed to get response from AI' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log('Ready to receive requests at http://localhost:3001/chat');
});