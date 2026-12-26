# Gemini API Rate Limit Solutions (429 Error)

## Current Issue
You're seeing: `POST https://generativelanguage.googleapis.com/.../gemini-2.0-flash:generateContent 429 (Too Many Requests)`

## Why This Happens
The free tier of Gemini API has these limits:
- **15 requests per minute (RPM)**
- **1 million tokens per minute (TPM)**
- **1,500 requests per day (RPD)**

You've likely exceeded one of these limits.

## Immediate Solutions

### Option 1: Wait It Out ⏰
- Wait 60 seconds for the per-minute limit to reset
- Wait until tomorrow if you hit the daily limit
- Your app will automatically fallback to other models in the meantime

### Option 2: Use Multiple API Keys (FREE) 🔑
Create multiple Google AI Studio API keys and rotate between them:

1. Go to https://aistudio.google.com/app/apikey
2. Create 2-3 more API keys (each gets separate rate limits)
3. Update your `.env` file with multiple keys

I can help you implement automatic key rotation if needed.

### Option 3: Upgrade to Paid Tier 💳
Upgrade to Google Cloud Vertex AI for higher limits:
- **2,000 RPM** (vs 15 on free tier)
- **4 million TPM** (vs 1M on free tier)
- Pay-as-you-go pricing (very cheap: ~$0.075 per 1M input tokens)

**To upgrade:**
1. Go to https://console.cloud.google.com/
2. Enable Vertex AI API
3. Create a new API key for Vertex AI
4. Update VITE_GEMINI_API_KEY in `.env`

### Option 4: Implement Rate Limiting in Your App 🛡️
Add client-side throttling to prevent hitting limits:
- Queue requests
- Add delays between requests
- Cache responses
- Show loading states

I can implement this for you if needed.

## Recommended Action
**For now**: Wait 60 seconds and refresh. Your app should work again.

**Long term**: Get a paid API key or implement multi-key rotation (I can help with both).

## Check Your Current Usage
Run this command to check your API usage:
```bash
./check-gemini-usage.sh
```

Or visit: https://aistudio.google.com/app/apikey (click on your key to see usage)
