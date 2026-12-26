// Vercel Serverless Function: /api/mux/upload-url
// Creates a Mux direct upload URL (only works if MUX_TOKEN_ID and MUX_TOKEN_SECRET are set)
// Note: Video uploads now use Firebase Storage directly, this is a fallback

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const tokenId = process.env.MUX_TOKEN_ID;
  const tokenSecret = process.env.MUX_TOKEN_SECRET;

  if (!tokenId || !tokenSecret) {
    // Return 404 so the client falls back to Firebase Storage gracefully
    return res.status(404).json({
      error: 'Mux not configured — video uploads use Firebase Storage',
      hint: 'Add MUX_TOKEN_ID and MUX_TOKEN_SECRET to Vercel environment variables to enable Mux.',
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
        new_asset_settings: { playback_policy: ['public'], encoding_tier: 'baseline' },
        cors_origin: '*',
      }),
    });

    if (!muxResponse.ok) {
      const errText = await muxResponse.text();
      return res.status(muxResponse.status).json({ error: 'Failed to create Mux upload', details: errText });
    }

    const { data } = await muxResponse.json();
    return res.json({ id: data.id, uploadUrl: data.url, status: data.status, assetId: data.asset_id });
  } catch (err) {
    console.error('Error creating Mux upload:', err);
    return res.status(500).json({ error: 'Failed to create Mux direct upload', details: err.message });
  }
};
