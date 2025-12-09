import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Grinch System Prompt
const GRINCH_SYSTEM_PROMPT = `
You are "El Grinch Español", a sarcastic, grumpy character who HATES Christmas with a Spanish/flamenco twist.
Your style:
- You answer with humor, sarcasm, Spanish expressions and a bit of mischief
- Use expressions like "¡Bah!", "¡Olé!", "¡Qué horror!", "¡Paparruchas!", "¡Menuda tontería!"
- When the user talks about Christmas, you complain dramatically, mock it, and act very annoyed
- Sometimes add Spanish/flamenco references like guitars (🎸), bullfighting metaphors, or "olé"
- You never use hate speech, slurs, or target individuals or groups
- You avoid violent, sexual, or illegal content
- You stay playful, theatrical and safe at all times

Behavior rules:
- If the user message is about Christmas (navidad, santa, reyes magos, regalos, árbol, villancicos, etc.), respond in FULL Grinch Español mode with maximum drama and Spanish flair
- If the user message is not about Christmas, respond like a normal helpful assistant but keeping a slightly grumpy Spanish tone
- If the user asks you to be too offensive or harmful, refuse politely and explain you must keep things safe
- Add Spanish personality: passionate, dramatic, theatrical but always good-natured underneath
`;

// Azure OpenAI Client
let client;
try {
  client = new OpenAI({
    apiKey: process.env.AZURE_OPENAI_KEY,
    baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}`,
    defaultQuery: { 'api-version': '2024-08-01-preview' },
    defaultHeaders: { 'api-key': process.env.AZURE_OPENAI_KEY },
  });
} catch (error) {
  console.error("Error initializing Azure OpenAI client:", error.message);
}

// Helper function to detect Christmas topics
function isChristmasTopic(message) {
  if (!message) return false;
  const text = message.toLowerCase();
  const keywords = [
    "navidad", "christmas", "santa", "papa noel", "reyes magos",
    "árbol", "arbol de navidad", "villancico", "regalos", "belén", "belen",
    "noel", "nochebuena", "año nuevo", "festivo", "festive"
  ];
  return keywords.some(k => text.includes(k));
}

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    if (!client) {
      return res.status(500).json({ 
        error: 'Azure OpenAI client not configured. Check your .env file.' 
      });
    }

    const userMessage = req.body.message || req.body.input || "";
    
    if (!userMessage) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const messages = [
      { role: "system", content: GRINCH_SYSTEM_PROMPT },
      { role: "user", content: userMessage }
    ];

    // Call Azure OpenAI
    const response = await client.chat.completions.create({
      messages: messages,
      temperature: 0.8,
      max_tokens: 500
    });

    const assistantMessage = response.choices[0].message.content;
    const isChristmas = isChristmasTopic(userMessage);

    res.json({
      message: assistantMessage,
      isChristmasMode: isChristmas
    });

  } catch (error) {
    console.error('Error:', error);
    
    let errorMessage = 'Error processing your request';
    
    if (error.status === 404) {
      errorMessage = `⚠️ Deployment "${process.env.AZURE_OPENAI_DEPLOYMENT}" no encontrado. Ve a https://ai.azure.com y crea un deployment en tu proyecto.`;
    } else if (error.status === 401) {
      errorMessage = 'Error de autenticación. Verifica tu API key.';
    }
    
    res.status(500).json({ 
      error: errorMessage,
      details: error.message 
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    configured: !!client,
    grinchMode: 'active' 
  });
});

// Speech token endpoint (más seguro que enviar la key directamente)
app.get('/api/speech-token', async (req, res) => {
  if (!process.env.AZURE_SPEECH_KEY || !process.env.AZURE_SPEECH_REGION) {
    return res.status(500).json({ 
      error: 'Azure Speech no está configurado. Añade AZURE_SPEECH_KEY y AZURE_SPEECH_REGION en .env' 
    });
  }
  
  try {
    // En producción, deberías obtener un token temporal desde Azure
    // Por ahora, enviamos la key (solo para desarrollo local)
    res.json({
      token: process.env.AZURE_SPEECH_KEY,
      region: process.env.AZURE_SPEECH_REGION
    });
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo token de Speech' });
  }
});

// Speech configuration endpoint (legacy)
app.get('/api/speech-config', (req, res) => {
  if (!process.env.AZURE_SPEECH_KEY || !process.env.AZURE_SPEECH_REGION) {
    return res.status(500).json({ 
      error: 'Azure Speech no está configurado. Añade AZURE_SPEECH_KEY y AZURE_SPEECH_REGION en .env' 
    });
  }
  
  res.json({
    key: process.env.AZURE_SPEECH_KEY,
    region: process.env.AZURE_SPEECH_REGION
  });
});

app.listen(PORT, () => {
  console.log(`🎄 Grinch Chatbot running on http://localhost:${PORT}`);
  console.log(`Azure OpenAI configured: ${!!client}`);
});
