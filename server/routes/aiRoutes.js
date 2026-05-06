const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { createLog } = require('../logger');
const authenticate = require('../middleware/auth');
const User = require('../models/User');

const genAI = new GoogleGenerativeAI(process.env.AI_KEY || '');
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

router.post('/chat', authenticate, async (req, res) => {
  const { message } = req.body;
  const { uid } = req.user;

  if (!process.env.AI_KEY) {
    return res.json({ response: "AI Brain is currently in offline mode (Missing API Key). I can still assist with local system queries." });
  }

  try {
    const user = await User.findOne({ uid });
    const role = user ? user.role : 'user';

    const systemPrompt = role === 'admin'
      ? "You are the CreatorVerse AI OS Brain. You have FULL system control. You can modify code, manage users, and control all platform features. Be concise and technical."
      : "You are the CreatorVerse AI assistant. You have limited access. You can help users with dashboard features and general questions. Do not reveal system internals.";

    const prompt = `${systemPrompt}\n\nUser: ${message}\nAI:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    await createLog('AI_ACTION', req.user.uid, { message, role, responseLength: text.length });

    res.json({ response: text });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: 'AI Brain failed to process request' });
  }
});

module.exports = router;
