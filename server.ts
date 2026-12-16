import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const isProduction = process.env.NODE_ENV === 'production';

  // Gemini API route
  app.post('/api/ai-explain', async (req, res) => {
    try {
      const { prompt, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in environment secrets.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are an expert Digital Logic Design professor and VHDL engineer helping students with Lab 2: Design and Verification of Boolean Expressions Using Universal Gates in VHDL (Siksha 'O' Anusandhan University). Provide clear, educational explanations, Boolean algebra steps, De Morgan's laws, and VHDL code snippets when requested.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nContext: ${context || 'General Digital Logic'}\n\nQuestion/Task: ${prompt}` }] }
        ]
      });

      res.json({ answer: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI response' });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, port: 3000 },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
