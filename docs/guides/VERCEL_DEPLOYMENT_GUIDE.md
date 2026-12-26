# 🚀 Vercel Deployment Guide for PrepFlash

## Prerequisites
- ✅ GitHub account
- ✅ Vercel account (free) - Sign up at https://vercel.com
- ✅ Your code pushed to GitHub

## Step-by-Step Deployment Process

### 1. Push Your Code to GitHub

First, make sure all your changes are committed and pushed:

```bash
# Check current status
git status

# If you have uncommitted changes, commit them
git add .
git commit -m "Ready for Vercel deployment"

# Push to GitHub
git push origin main
```

### 2. Connect to Vercel

**Option A: Deploy via Vercel Dashboard (Recommended)**

1. Go to https://vercel.com/login
2. Sign in with your GitHub account
3. Click **"Add New Project"**
4. Click **"Import Git Repository"**
5. Find and select your `prepflash-vercel-deploy` repository
6. Click **"Import"**

**Option B: Deploy via Vercel CLI**

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (run from project root)
vercel
```

### 3. Configure Build Settings

Vercel should auto-detect these settings (they're already in `vercel.json`):

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

✅ **You don't need to change these** - they're already configured!

### 4. Set Up Environment Variables

**CRITICAL:** You must add environment variables in Vercel Dashboard:

1. In your Vercel project dashboard, go to **Settings** → **Environment Variables**
2. Add the following variables:

#### Required Environment Variables:

| Variable Name | Value | Where to Get It |
|--------------|-------|-----------------|
| `VITE_GEMINI_API_KEY` | `your_gemini_api_key_here` | Your Gemini API key |
| `GEMINI_API_KEY` | `your_gemini_api_key_here` | Same as above |
| `VITE_CLOUDINARY_CLOUD_NAME` | `dyodjfrfd` | Your Cloudinary account |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | `Prep_flash` | Your Cloudinary preset |

**Firebase Environment Variables** (from your Firebase project):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

**To find Firebase config:**
1. Go to https://console.firebase.google.com/
2. Select your `prepflashmain` project
3. Go to Project Settings → General
4. Scroll down to "Your apps" → Web app → Config
5. Copy each value

#### How to Add Environment Variables in Vercel:

```
1. Click "Add New"
2. Enter Variable Name (e.g., VITE_GEMINI_API_KEY)
3. Enter Value (your actual API key)
4. Select environments: Production, Preview, Development (check all)
5. Click "Save"
6. Repeat for each variable
```

### 5. Deploy!

After adding environment variables:

1. Click **"Deploy"** button in Vercel
2. Wait 2-3 minutes for build to complete
3. Your app will be live at: `https://your-project-name.vercel.app`

### 6. Custom Domain (Optional)

To add a custom domain:

1. Go to **Settings** → **Domains**
2. Add your domain (e.g., `prepflash.com`)
3. Follow DNS configuration instructions
4. Wait for DNS propagation (5-30 minutes)

## Environment Variables Template

Create a `.env.production` file (for reference, don't commit this):

```bash
# Gemini AI API
VITE_GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

# Cloudinary
VITE_CLOUDINARY_CLOUD_NAME=dyodjfrfd
VITE_CLOUDINARY_UPLOAD_PRESET=Prep_flash

# Firebase Config (get from Firebase Console)
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=prepflashmain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=prepflashmain
VITE_FIREBASE_STORAGE_BUCKET=prepflashmain.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Post-Deployment Checklist

After successful deployment:

- [ ] Test all pages (Practice, Projects, Jobs, etc.)
- [ ] Test authentication (sign up/login)
- [ ] Test AI features (chat practice, voice interview)
- [ ] Test Firebase features (workspace, save progress)
- [ ] Verify dark mode works
- [ ] Check mobile responsiveness
- [ ] Test performance (should load fast)

## Automatic Deployments

✅ **Good news:** Vercel automatically deploys on every push to `main`!

Every time you:
```bash
git push origin main
```

Vercel will:
1. Automatically detect the push
2. Build your app
3. Deploy to production
4. Update your live site

## Troubleshooting

### Build Fails?

**Check build logs in Vercel Dashboard:**
1. Go to your project
2. Click on the failed deployment
3. View logs
4. Look for errors

**Common fixes:**
- Missing environment variables
- TypeScript errors
- Missing dependencies

### Environment Variables Not Working?

1. Make sure variable names start with `VITE_` (for Vite to expose them)
2. Redeploy after adding variables
3. Check spelling (case-sensitive)

### Firebase Not Working?

1. Verify all Firebase env variables are set
2. Check Firebase Console for correct values
3. Make sure Firestore rules are deployed
4. Verify Firebase project is active

### 404 Errors on Routes?

This is already handled by `vercel.json` rewrites. If you still see 404s:
1. Check `vercel.json` exists
2. Verify rewrites configuration
3. Clear Vercel cache and redeploy

## Performance Optimization

To improve performance:

1. **Enable Vercel Analytics** (free)
   - Go to Analytics tab in Vercel
   - Click "Enable"

2. **Enable Speed Insights** (free)
   - Go to Speed Insights tab
   - Click "Enable"

3. **Add Caching Headers** (already configured in vercel.json)

## Monitoring

Monitor your deployment:
- **Deployments:** https://vercel.com/your-username/prepflash/deployments
- **Analytics:** https://vercel.com/your-username/prepflash/analytics
- **Logs:** https://vercel.com/your-username/prepflash/logs

## Support & Resources

- **Vercel Docs:** https://vercel.com/docs
- **Vite + Vercel:** https://vercel.com/docs/frameworks/vite
- **Environment Variables:** https://vercel.com/docs/environment-variables

## Quick Commands

```bash
# Push to GitHub (triggers auto-deploy)
git push origin main

# Deploy via CLI (if you prefer)
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs
```

---

🎉 **Your app is now live!** Share your Vercel URL with users and start getting feedback!
