#!/usr/bin/env node
// Sets Firebase Storage CORS rules using the Google Cloud Storage JSON API
// Uses the firebase-admin service account credentials via the Firebase CLI token

const https = require('https');
const { execSync } = require('child_process');

const BUCKET = 'prepflashmain.firebasestorage.app';
const CORS_CONFIG = [
  {
    origin: [
      'http://localhost:8080',
      'http://localhost:3000',
      'https://prepflash-main.vercel.app',
      'https://*.vercel.app',
    ],
    method: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'HEAD'],
    responseHeader: [
      'Content-Type',
      'Content-Length', 
      'Content-Range',
      'Content-Disposition',
      'Authorization',
      'X-Requested-With',
      'X-Goog-Upload-Protocol',
      'X-Goog-Upload-Command',
      'X-Goog-Upload-Offset',
      'X-Goog-Upload-File-Size',
    ],
    maxAgeSeconds: 3600,
  },
];

async function getAccessToken() {
  try {
    // Try to get token from gcloud
    const token = execSync('gcloud auth print-access-token 2>/dev/null', { encoding: 'utf8' }).trim();
    if (token && token.length > 10) return token;
  } catch {}
  
  try {
    // Try firebase CLI token
    const token = execSync('firebase --non-interactive auth:export-token 2>/dev/null', { encoding: 'utf8' }).trim();
    if (token) return token;
  } catch {}

  throw new Error('Could not get access token. Run: gcloud auth login');
}

function httpRequest(options, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function setCORS() {
  console.log('🔧 Setting Firebase Storage CORS rules...');
  console.log('Bucket:', BUCKET);
  
  let token;
  try {
    token = await getAccessToken();
    console.log('✅ Got access token');
  } catch (err) {
    console.error('❌', err.message);
    console.log('\n📋 MANUAL STEPS:');
    console.log('1. Go to https://console.cloud.google.com/storage/browser/prepflashmain.firebasestorage.app');
    console.log('2. Click the bucket → "Permissions" tab → "CORS configuration"');
    console.log('3. Or run: gcloud auth login && gcloud storage buckets update gs://prepflashmain.firebasestorage.app --cors-file=cors.json');
    process.exit(1);
  }

  const body = JSON.stringify({ cors: CORS_CONFIG });
  const options = {
    hostname: 'storage.googleapis.com',
    path: `/storage/v1/b/${encodeURIComponent(BUCKET)}?fields=cors`,
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(body),
    },
  };

  const result = await httpRequest(options, body);
  console.log('Response status:', result.status);
  
  if (result.status === 200) {
    console.log('✅ CORS rules set successfully!');
    console.log('Firebase Storage now accepts uploads from prepflash-main.vercel.app');
  } else {
    console.error('❌ Failed:', result.body);
    throw new Error(`HTTP ${result.status}`);
  }
}

setCORS().catch(console.error);
