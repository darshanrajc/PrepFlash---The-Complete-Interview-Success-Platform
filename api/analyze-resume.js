// Vercel Serverless Function: /api/analyze-resume
// ATS resume analysis using Groq/Gemini

const groqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;

const SYSTEM_PROMPT = `You are a Principal Technical Recruiter and Chief ATS Parsing Architect.
Analyze the provided resume text thoroughly and objectively.
You MUST output strictly valid JSON.
IMPORTANT RULES:
1. Every score MUST be an integer number between 0 and 100 (e.g. 78, never "78/100" or fractions).
2. Provide actionable, high-quality feedback tailored specifically to the candidate's actual text.
3. Be comprehensive and constructive.`;

const buildUserPrompt = (resumeText) => `Analyze this resume text and output a complete JSON evaluation:
Resume text:
${resumeText.slice(0, 15000)}

Structure your JSON exactly with these keys:
{
  "score": <integer 0-100>,
  "grade": "<Excellent | Competitive | Average | Needs Improvement>",
  "summary": "<2-3 sentence executive evaluation of the candidate>",
  "categoryScores": { "formatting": <0-100>, "keywords": <0-100>, "impact": <0-100>, "brevity": <0-100> },
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>", "<strength 4>"],
  "improvements": ["<critical improvement 1 with rationale>", "<critical improvement 2>", "<critical improvement 3>"],
  "suggestions": ["<strategic suggestion 1>", "<strategic suggestion 2>", "<strategic suggestion 3>"],
  "detectedKeywords": ["<kw1>", "<kw2>", "<kw3>", "<kw4>", "<kw5>", "<kw6>"],
  "missingKeywords": ["<missing kw1>", "<missing kw2>", "<missing kw3>", "<missing kw4>"],
  "sectionFeedback": {
    "summary": "<Feedback on summary/objective or notice if missing>",
    "experience": "<Feedback on work experience, bullet points, and metrics>",
    "skills": "<Feedback on technical skills grouping and categorization>",
    "education": "<Feedback on degrees, certifications, and formatting>"
  },
  "sampleRewrites": [
    { "before": "<a typical or actual weak bullet from the resume>", "after": "<quantified, high-impact rewrite with metrics and action verbs>", "reason": "<why this improves ATS match>" },
    { "before": "<another weak bullet>", "after": "<improved version using Google XYZ formula>", "reason": "<explanation>" }
  ]
}`;

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { resumeText } = req.body;
    if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length === 0) {
      return res.status(400).json({ error: 'resumeText is required' });
    }

    const userPrompt = buildUserPrompt(resumeText);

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
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: userPrompt }
              ],
              response_format: { type: 'json_object' },
              temperature: 0.5,
            })
          });

          if (resp.ok) {
            const data = await resp.json();
            const content = data.choices?.[0]?.message?.content;
            if (content) {
              const cleaned = content.trim().replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '');
              const match = cleaned.match(/\{[\s\S]*\}/);
              if (match) return res.json(JSON.parse(match[0]));
            }
          } else {
            console.warn(`Groq model ${model} failed with ${resp.status}`);
          }
        } catch (modelErr) {
          console.warn(`Groq error on model ${model}:`, modelErr.message);
        }
      }
    }

    return res.status(503).json({ error: 'Resume analysis service temporarily unavailable. Please try again.' });
  } catch (err) {
    console.error('Error in /api/analyze-resume:', err);
    return res.status(500).json({ error: 'Failed to analyze resume', details: err.message });
  }
};
