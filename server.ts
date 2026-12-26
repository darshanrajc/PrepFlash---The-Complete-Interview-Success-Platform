import express from 'express';
// Import types separately for better ESM/CJS compatibility
import type { Express, Request, Response } from 'express';
import { GoogleGenerativeAI, GenerationConfig, SchemaType } from '@google/generative-ai';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config(); 

const app: Express = express(); // Use the default export directly
const port: string | number = process.env.PORT || 3001;

const apiKey: string | undefined = process.env.GEMINI_API_KEY;
const groqKey: string | undefined = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

app.use(cors()); 
app.use(express.json()); // This will now work correctly

// Interface for all incoming requests
interface GenerateRequestBody {
  type: 'flashcards' | 'scenarios' | 'vault' | 'game';
  topic?: string;
  count?: number;
  quantity?: number;
  role?: string;
  industry?: string;
  traits?: string[];
  gameType?: 'response' | 'trait';
}

// Centralized prompt generation
const getPrompt = (body: GenerateRequestBody): string => {
  const { type, topic, count, quantity, role, industry, traits, gameType } = body;

  switch (type) {
    case 'flashcards':
      return `Create ${count || 8} high-quality behavioral flashcards for the topic: ${topic || 'general workplace behavior'}. 
             Each card must have 'id' (a unique string), 'prompt', 'answer', and 'tip'.
             Return an array of these card objects.`;
    
    case 'scenarios':
      return `Create ${quantity || 1} interactive behavioral scenario for the topic: ${topic || 'team conflict'}. 
             Provide a 'title', 'context', 'startNodeId', and a 'nodes' object. 
             Each node in the 'nodes' object must have an 'id', 'text', and 'choices' array. 
             Each choice must have 'id', 'text', 'nextNodeId', and 'traits' (array of strings). 
             Ending nodes must have 'isEnding: true' and 'feedback'.
             Return an array of these scenario objects.`;

    case 'vault':
      return `Generate ${count || 2} high-quality behavioral interview answer examples for role: ${role || 'any role'}, 
             industry: ${industry || 'any industry'}, traits: ${traits?.join(', ') || 'general'}. 
             Each object must have fields: id (unique string), question, answer, situation, task, action, result, traits (array), role, industry, rating (number 4.0-5.0), source ('AI Generated').
             Return an array of these example objects.`;

    case 'game':
      if (gameType === 'trait') {
        return `Generate a professional behavior description and 8 personality traits.
               3 traits should match the behavior (correct: true) and 5 should not match (correct: false).
               Return an object with "scenario" (string) and "responses" (array of {text: string, correct: boolean}).`;
      }
      // Default to 'response' game
      return `Generate a realistic workplace behavioral scenario and 8 possible responses. 
             3 should be good responses (correct: true) and 5 should be poor responses (correct: false).
             Return an object with "scenario" (string) and "responses" (array of {text: string, correct: boolean}).`;

    default:
      return 'Generate a simple JSON object: {"error": "Invalid type"}';
  }
};

// Define the JSON schema for each type
const getSchema = (type: string) => {
  switch (type) {
    case 'flashcards':
      return {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            "id": { "type": SchemaType.STRING },
            "prompt": { "type": SchemaType.STRING },
            "answer": { "type": SchemaType.STRING },
            "tip": { "type": SchemaType.STRING }
          },
          required: ["id", "prompt", "answer"]
        }
      };
    case 'scenarios':
      return {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            "title": { "type": SchemaType.STRING },
            "context": { "type": SchemaType.STRING },
            "startNodeId": { "type": SchemaType.STRING },
            "nodes": { "type": SchemaType.OBJECT } // Simplified schema for brevity, but you could detail it
          },
          required: ["title", "context", "startNodeId", "nodes"]
        }
      };
    case 'vault':
       return {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
             "id": { "type": SchemaType.STRING },
             "question": { "type": SchemaType.STRING },
             "answer": { "type": SchemaType.STRING },
             "situation": { "type": SchemaType.STRING },
             "task": { "type": SchemaType.STRING },
             "action": { "type": SchemaType.STRING },
             "result": { "type": SchemaType.STRING },
             "traits": { "type": SchemaType.ARRAY, "items": { "type": SchemaType.STRING } },
             "role": { "type": SchemaType.STRING },
             "industry": { "type": SchemaType.STRING },
             "rating": { "type": SchemaType.NUMBER },
             "source": { "type": SchemaType.STRING }
          },
          required: ["id", "question", "answer", "situation", "task", "action", "result", "traits", "role", "industry", "rating", "source"]
        }
      };
    case 'game':
      return {
        type: SchemaType.OBJECT,
        properties: {
          "scenario": { "type": SchemaType.STRING },
          "responses": {
            "type": SchemaType.ARRAY,
            "items": {
              "type": SchemaType.OBJECT,
              properties: {
                "text": { "type": SchemaType.STRING },
                "correct": { "type": SchemaType.BOOLEAN }
              },
              required: ["text", "correct"]
            }
          }
        },
        required: ["scenario", "responses"]
      };
    default:
      return { type: SchemaType.OBJECT, properties: { "error": { "type": SchemaType.STRING } } };
  }
}

app.post('/api/generate', async (req: Request<{}, {}, GenerateRequestBody>, res: Response) => {
  try {
    const { type } = req.body;
    if (!type) {
      return res.status(400).json({ error: 'Request body must include a "type"' });
    }

    const prompt = getPrompt(req.body);

    // 1. If Groq is available, try it for ultra-fast generation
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
              {
                role: 'system',
                content: 'You are an AI assistant for career preparation. Respond ONLY with valid JSON matching the requested structure. No markdown backticks.',
              },
              { role: 'user', content: prompt }
            ],
            response_format: { type: 'json_object' }
          })
        });

        if (groqResp.ok) {
          const data: any = await groqResp.json();
          const content = data.choices?.[0]?.message?.content;
          if (content) {
            let parsed = JSON.parse(content);
            if (!Array.isArray(parsed) && (type === 'flashcards' || type === 'scenarios' || type === 'vault')) {
              const arrayKey = Object.keys(parsed).find(k => Array.isArray(parsed[k]));
              if (arrayKey) {
                parsed = parsed[arrayKey];
              }
            }
            return res.json(parsed);
          }
        } else {
          const errText = await groqResp.text();
          console.warn(`Groq server call error (${groqResp.status}):`, errText);
        }
      } catch (groqErr) {
        console.warn('Groq generation on server failed, falling back to Gemini:', groqErr);
      }
    }

    // 2. Gemini fallback
    if (genAI) {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash-latest",
      });

      const schema = getSchema(type);
      const generationConfig: GenerationConfig = {
        responseMimeType: "application/json",
        responseSchema: schema as any,
      };

      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig,
      });
      
      const response = result.response;
      const jsonText = response.text();
      const jsonData = JSON.parse(jsonText);
      return res.json(jsonData);
    }

    throw new Error('No AI provider available');
  } catch (error) {
    console.error('Error calling AI in /api/generate:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

// Mux Video Direct Upload Endpoint
app.post('/api/mux/upload-url', async (req: Request, res: Response) => {
  const tokenId = process.env.MUX_TOKEN_ID;
  const tokenSecret = process.env.MUX_TOKEN_SECRET;

  if (!tokenId || !tokenSecret) {
    return res.status(400).json({
      error: 'MUX_TOKEN_ID and MUX_TOKEN_SECRET not configured in .env',
      envKey: process.env.MUX_ENV_KEY || '8lnbtjk2do6pbrejtjm8t38jq',
      hint: 'To enable server-managed Mux direct uploads, add MUX_TOKEN_ID and MUX_TOKEN_SECRET to your .env file.',
    });
  }

  try {
    const authHeader = 'Basic ' + Buffer.from(`${tokenId}:${tokenSecret}`).toString('base64');
    const muxResponse = await fetch('https://api.mux.com/video/v1/uploads', {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        new_asset_settings: {
          playback_policy: ['public'],
          encoding_tier: 'baseline',
        },
        cors_origin: '*',
      }),
    });

    if (!muxResponse.ok) {
      const errText = await muxResponse.text();
      return res.status(muxResponse.status).json({ error: 'Failed to create Mux upload', details: errText });
    }

    const { data } = await muxResponse.json() as any;
    return res.json({
      id: data.id,
      uploadUrl: data.url,
      status: data.status,
      assetId: data.asset_id,
    });
  } catch (err: any) {
    console.error('Error creating Mux upload:', err);
    return res.status(500).json({ error: 'Failed to create Mux direct upload', details: err?.message || err });
  }
});

// Detailed ATS Resume Analysis Endpoint
app.post('/api/analyze-resume', async (req: Request, res: Response) => {
  try {
    const { resumeText } = req.body;
    if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length === 0) {
      return res.status(400).json({ error: 'resumeText is required' });
    }

    const systemPrompt = `You are a Principal Technical Recruiter and Chief ATS Parsing Architect.
Analyze the provided resume text thoroughly and objectively.
You MUST output strictly valid JSON.
IMPORTANT RULES:
1. Every score MUST be an integer number between 0 and 100 (e.g. 78, never "78/100" or fractions).
2. Provide actionable, high-quality feedback tailored specifically to the candidate's actual text.
3. Be comprehensive and constructive.`;

    const userPrompt = `Analyze this resume text and output a complete JSON evaluation:
Resume text:
${resumeText.slice(0, 15000)}

Structure your JSON exactly with these keys:
{
  "score": <integer 0-100>,
  "grade": "<Excellent | Competitive | Average | Needs Improvement>",
  "summary": "<2-3 sentence executive evaluation of the candidate>",
  "categoryScores": {
    "formatting": <integer 0-100>,
    "keywords": <integer 0-100>,
    "impact": <integer 0-100>,
    "brevity": <integer 0-100>
  },
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>", "<strength 4>"],
  "improvements": ["<critical improvement 1 with rationale>", "<critical improvement 2 with rationale>", "<critical improvement 3 with rationale>"],
  "suggestions": ["<strategic suggestion 1>", "<strategic suggestion 2>", "<strategic suggestion 3>"],
  "detectedKeywords": ["<keyword 1>", "<keyword 2>", "<keyword 3>", "<keyword 4>", "<keyword 5>", "<keyword 6>"],
  "missingKeywords": ["<missing keyword 1>", "<missing keyword 2>", "<missing keyword 3>", "<missing keyword 4>"],
  "sectionFeedback": {
    "summary": "<Feedback on summary/objective or notice if missing>",
    "experience": "<Feedback on work experience, bullet points, and metrics>",
    "skills": "<Feedback on technical skills grouping and categorization>",
    "education": "<Feedback on degrees, certifications, and formatting>"
  },
  "sampleRewrites": [
    {
      "before": "<a typical or actual weak bullet from the resume>",
      "after": "<quantified, high-impact rewrite with metrics and action verbs>",
      "reason": "<why this improves ATS match and recruiter perception>"
    },
    {
      "before": "<another weak or unquantified bullet>",
      "after": "<improved version using Google XYZ formula (Accomplished [X] as measured by [Y] by doing [Z])>",
      "reason": "<explanation of the metric/impact added>"
    }
  ]
}`;

    if (groqKey) {
      const models = ['openai/gpt-oss-20b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-120b'];
      for (const model of models) {
        try {
          const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${groqKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model,
              messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
              ],
              response_format: { type: 'json_object' },
              temperature: 0.5,
            })
          });

          if (resp.ok) {
            const data: any = await resp.json();
            const content = data.choices?.[0]?.message?.content;
            if (content) {
              const cleaned = content.trim().replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '');
              const match = cleaned.match(/\{[\s\S]*\}/);
              if (match) {
                const parsed = JSON.parse(match[0]);
                return res.json(parsed);
              }
            }
          } else {
            console.warn(`Groq model ${model} failed with ${resp.status}`);
          }
        } catch (modelErr) {
          console.warn(`Groq error on model ${model}:`, modelErr);
        }
      }
    }

    throw new Error('All AI analysis providers failed');
  } catch (err: any) {
    console.error('Error in /api/analyze-resume:', err);
    return res.status(500).json({ error: 'Failed to analyze resume', details: err?.message || err });
  }
});

app.listen(port, () => {
  console.log(`================================================`);
  console.log(`Backend server listening on http://localhost:${port}`);
  console.log(`AI & Mux Video endpoints ready.`);
  console.log(`================================================`);
});