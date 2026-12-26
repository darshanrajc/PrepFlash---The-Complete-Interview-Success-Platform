# 🚀 Quick Start: Deploy to Vercel in 5 Minutes

## Step 1: Push to GitHub (1 min)

```bash
# Make sure all changes are committed
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

## Step 2: Connect Vercel (1 min)

1. Go to **https://vercel.com/login**
2. Click **"Continue with GitHub"**
3. Click **"Add New Project"**
4. Find **prepflash-vercel-deploy** repository
5. Click **"Import"**

## Step 3: Add Environment Variables (2 mins)

Open the file `.env.vercel` in this folder and copy ALL variables to Vercel:

1. In Vercel project → **Settings** → **Environment Variables**
2. Copy each variable from `.env.vercel` file:
   - Click "Add New"
   - Paste variable name
   - Paste value
   - Select all 3 environments (Production, Preview, Development)
   - Click Save
3. Repeat for all 11 variables

**Quick Copy Variables:**
```
VITE_GEMINI_API_KEY
GEMINI_API_KEY
VITE_CLOUDINARY_CLOUD_NAME
VITE_CLOUDINARY_UPLOAD_PRESET
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_FIREBASE_MEASUREMENT_ID
```

## Step 4: Deploy (1 min)

1. Click **"Deploy"** button
2. Wait 2-3 minutes for build
3. Your app is live! 🎉

## Your Live URL

After deployment, your app will be at:
```
https://prepflash.vercel.app
```
(or your custom domain)

## Quick Deploy Script

For future deployments, just run:
```bash
./deploy.sh
```

This will:
- ✅ Commit your changes
- ✅ Push to GitHub
- ✅ Auto-trigger Vercel deployment

## Troubleshooting

**Build fails?**
- Check if all environment variables are added
- View build logs in Vercel dashboard

**404 errors?**
- Don't worry! `vercel.json` already handles this

**Firebase not working?**
- Double-check all VITE_FIREBASE_* variables
- Make sure Firestore rules are deployed

## What Happens Next?

✅ Every time you push to `main`, Vercel auto-deploys
✅ You get a unique URL for every deployment
✅ Previous versions are saved (easy rollback)

---

**Need help?** Check `VERCEL_DEPLOYMENT_GUIDE.md` for detailed instructions.
