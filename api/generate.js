// Vercel Serverless Function: /api/generate
// Handles flashcard, scenario, vault, and game generation via Groq/Gemini

const { GoogleGenerativeAI, SchemaType } = require('@google/generative-ai');

const groqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;
const geminiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

const getPrompt = (body) => {
  const { type, topic, count, quantity, role, industry, traits, gameType } = body;
  switch (type) {
    case 'flashcards':
      return `Create ${count || 8} high-quality behavioral flashcards for: ${topic || 'general workplace behavior'}. Each card: id (unique string), prompt, answer, tip. Return JSON array.`;
    case 'scenarios':
      return `Create ${quantity || 1} interactive behavioral scenario for: ${topic || 'team conflict'}. Provide title, context, startNodeId, nodes object. Each node: id, text, choices array. Each choice: id, text, nextNodeId, traits. Ending nodes: isEnding:true, feedback. Return JSON array.`;
    case 'vault':
      return `Generate ${count || 2} behavioral interview answers for role: ${role || 'any'}, industry: ${industry || 'any'}, traits: ${traits?.join(', ') || 'general'}. Fields: id, question, answer, situation, task, action, result, traits(array), role, industry, rating(4.0-5.0), source('AI Generated'). Return JSON array.`;
    case 'game':
      if (gameType === 'trait') {
        return `Generate a professional behavior description and 8 personality traits. 3 matching (correct:true), 5 not matching (correct:false). Return: {"scenario": string, "responses": [{text, correct}]}.`;
      }
      return `Generate a workplace scenario and 8 possible responses. 3 good (correct:true), 5 poor (correct:false). Return: {"scenario": string, "responses": [{text, correct}]}.`;
    default:
      return '{"error": "Invalid type"}';
  }
};

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const body = req.body;
    const { type } = body;
    if (!type) return res.status(400).json({ error: 'Request body must include "type"' });

    const prompt = getPrompt(body);

    // 1. Try Groq first (ultra-fast)
    if (groqKey) {
      try {
        const groqResp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${groqKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'qwen/qwen3.8-27b',
            messages: [
              { role: 'system', content: 'You are an AI assistant for career preparation. Respond ONLY with valid JSON. No markdown.' },
              { role: 'user', content: prompt }
            ],
            response_format: { type: 'json_object' }
          })
        });

        if (groqResp.ok) {
          const data = await groqResp.json();
          const content = data.choices?.[0]?.message?.content;
          if (content) {
            let parsed = JSON.parse(content);
            if (!Array.isArray(parsed) && (type === 'flashcards' || type === 'scenarios' || type === 'vault')) {
              const arrayKey = Object.keys(parsed).find(k => Array.isArray(parsed[k]));
              if (arrayKey) parsed = parsed[arrayKey];
            }
            return res.json(parsed);
          }
        }
      } catch (groqErr) {
        console.warn('Groq failed, falling back to Gemini:', groqErr.message);
      }
    }

    // 2. Gemini fallback
    if (geminiKey) {
      const genAI = new GoogleGenerativeAI(geminiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      });
      const jsonData = JSON.parse(result.response.text());
      return res.json(jsonData);
    }

    throw new Error('No AI provider available');
  } catch (error) {
    console.error('Error in /api/generate:', error);
    return res.status(500).json({ error: 'Failed to generate content', details: error.message });
  }
};
