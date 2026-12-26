// Vercel Serverless Function: /api/tts (ES Module)
// Streams natural human studio voice audio with authentic regional accents
// Supported accents: en-IN (Indian English), en-US (US English), en-GB (UK English), en-AU (Australian English)

import https from 'https'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  const text = (req.query?.text || req.body?.text || '').trim()
  const lang = (req.query?.lang || req.body?.lang || 'en-US').trim()

  if (!text) {
    return res.status(400).json({ error: 'Text parameter is required' })
  }

  try {
    const textChunk = text.slice(0, 190)
    const encodedText = encodeURIComponent(textChunk)
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(lang)}&client=tw-ob&q=${encodedText}`

    const request = https.get(
      ttsUrl,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'audio/mpeg, audio/*',
        },
        timeout: 8000,
      },
      (upstreamRes) => {
        if (upstreamRes.statusCode !== 200) {
          console.warn(`Upstream TTS status: ${upstreamRes.statusCode}`)
          return res.status(upstreamRes.statusCode || 502).json({ error: 'Upstream TTS error' })
        }

        res.setHeader('Content-Type', 'audio/mpeg')
        res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400')
        upstreamRes.pipe(res)
      }
    )

    request.on('error', (err) => {
      console.error('TTS request error:', err)
      if (!res.headersSent) {
        res.status(500).json({ error: 'TTS stream failed' })
      }
    })

    request.on('timeout', () => {
      request.destroy()
      if (!res.headersSent) {
        res.status(504).json({ error: 'TTS request timed out' })
      }
    })
  } catch (error) {
    console.error('TTS handler error:', error)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to synthesize speech audio' })
    }
  }
}
