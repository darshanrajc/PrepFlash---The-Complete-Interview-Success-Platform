# 🧹 Project Cleanup Guide

## Files to Delete (Unused/Redundant)

### 1. **Unused Video Storage (Now using Cloudinary)**
```bash
# Delete IndexedDB implementation (replaced by Cloudinary)
rm src/lib/localVideoStorage.ts
rm src/components/VideoPlayer.tsx  # Uses localVideoStorage (unused)
```

### 2. **Old Documentation Files**
```bash
# Keep only essential docs, remove redundant ones
rm IMPORT_ERRORS.md
rm FALLBACK_QUICK_REFERENCE.md
rm FIREBASE_CORS_SETUP.md  # Replaced by Cloudinary
rm FIREBASE_STORAGE_CORS_FIX.md  # Not needed anymore
rm FIRESTORE_FIX_GUIDE.md
rm VOICE_FEEDBACK_FIX.md
rm REFACTOR_GUIDE.md
rm REFACTOR_PLAN.md
rm MULTI_MODEL_FALLBACK.md
rm INTERVIEW_IMPROVEMENTS.md
rm STATUS_REPORT.md
```

### 3. **Unused Shell Scripts (Windows doesn't use .sh)**
```bash
# These are bash scripts not used in Windows
rm clear-cache.sh
rm final-fix.sh
rm fix-all-errors.sh
rm fix-all-imports.sh
rm fix-imports.sh
rm fix-remaining-imports.sh
rm migrate.sh
rm quick-fix.sh
```

### 4. **Old Config Files**
```bash
# Backup tsconfig files not needed
rm tsconfig.app.BACKUP.json
rm tsconfig.app.NEW.json
```

### 5. **Generated/Temporary Files**
```bash
# Remove scripts output
rm -rf scripts/output/
```

---

## Files to Keep (Essential)

### Core Documentation:
- ✅ `README.md` - Main project documentation
- ✅ `CLOUDINARY_SETUP_GUIDE.md` - Video storage setup
- ✅ `CLOUDINARY_IMPLEMENTATION.md` - Implementation details
- ✅ `VIDEO_INTEGRATION_GUIDE.md` - Video feature guide
- ✅ `AUTHENTICATION_DOCS.md` - Auth setup
- ✅ `FIREBASE_SETUP_GUIDE.md` - Firebase configuration
- ✅ `FIREBASE_RULES_SETUP.md` - Security rules
- ✅ `FEATURES.md` - Feature list

### Core Configuration:
- ✅ `.env` - Environment variables
- ✅ `.env.example` - Template for .env
- ✅ `.gitignore` - Git ignore rules
- ✅ `package.json` - Dependencies
- ✅ `package-lock.json` - Locked dependencies
- ✅ `vite.config.ts` - Vite configuration
- ✅ `tsconfig.json` - TypeScript config
- ✅ `tsconfig.app.json` - App TS config
- ✅ `tsconfig.node.json` - Node TS config
- ✅ `tailwind.config.ts` - Tailwind CSS config
- ✅ `postcss.config.js` - PostCSS config
- ✅ `eslint.config.js` - ESLint config
- ✅ `components.json` - shadcn/ui config
- ✅ `vercel.json` - Vercel deployment

### Firebase Configuration:
- ✅ `firebase.json` - Firebase config
- ✅ `firestore.rules` - Firestore security
- ✅ `firestore.indexes.json` - Firestore indexes
- ✅ `storage.rules` - Storage security

### Source Code:
- ✅ `src/` - All application source code
- ✅ `public/` - Static assets
- ✅ `index.html` - Entry HTML

### Other Projects:
- ✅ `Internship-scrapper/` - Separate project (keep if needed)
- ✅ `Interview_backend/` - Backend project (keep if needed)

---

## Code Cleanup Tasks

### 1. Remove Unused Imports
Run this to check for unused imports:
```bash
npm run build
```

### 2. Remove Console Logs (Production)
Search for excessive console.log statements:
- Keep error logs: `console.error`
- Remove debug logs: `console.log`, `console.debug`

### 3. Remove Commented Code
Search for large blocks of commented code and remove them.

### 4. Fix Inline Styles Warnings
Move inline styles to Tailwind classes or CSS files.

---

## Automated Cleanup Script

Save this as `cleanup.ps1` (PowerShell):

```powershell
# Project Cleanup Script
Write-Host "🧹 Starting Project Cleanup..." -ForegroundColor Green

# Remove unused video storage files
Write-Host "Removing unused video storage files..." -ForegroundColor Yellow
Remove-Item -Path "src/lib/localVideoStorage.ts" -ErrorAction SilentlyContinue
Remove-Item -Path "src/components/VideoPlayer.tsx" -ErrorAction SilentlyContinue

# Remove old documentation
Write-Host "Removing redundant documentation..." -ForegroundColor Yellow
$docsToRemove = @(
    "IMPORT_ERRORS.md",
    "FALLBACK_QUICK_REFERENCE.md",
    "FIREBASE_CORS_SETUP.md",
    "FIREBASE_STORAGE_CORS_FIX.md",
    "FIRESTORE_FIX_GUIDE.md",
    "VOICE_FEEDBACK_FIX.md",
    "REFACTOR_GUIDE.md",
    "REFACTOR_PLAN.md",
    "MULTI_MODEL_FALLBACK.md",
    "INTERVIEW_IMPROVEMENTS.md",
    "STATUS_REPORT.md"
)
foreach ($doc in $docsToRemove) {
    Remove-Item -Path $doc -ErrorAction SilentlyContinue
}

# Remove shell scripts (not used in Windows)
Write-Host "Removing unused shell scripts..." -ForegroundColor Yellow
Get-ChildItem -Path "." -Filter "*.sh" | Remove-Item -ErrorAction SilentlyContinue

# Remove backup config files
Write-Host "Removing backup config files..." -ForegroundColor Yellow
Remove-Item -Path "tsconfig.app.BACKUP.json" -ErrorAction SilentlyContinue
Remove-Item -Path "tsconfig.app.NEW.json" -ErrorAction SilentlyContinue

# Remove scripts output
Write-Host "Removing generated files..." -ForegroundColor Yellow
Remove-Item -Path "scripts/output" -Recurse -ErrorAction SilentlyContinue

# Clean node_modules and reinstall (optional)
Write-Host "Do you want to clean and reinstall node_modules? (y/n)" -ForegroundColor Cyan
$response = Read-Host
if ($response -eq 'y') {
    Write-Host "Cleaning node_modules..." -ForegroundColor Yellow
    Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -Path "package-lock.json" -ErrorAction SilentlyContinue
    Write-Host "Reinstalling dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "✅ Cleanup complete!" -ForegroundColor Green
Write-Host "Run 'npm run build' to verify everything still works." -ForegroundColor Cyan
```

---

## Manual Review Checklist

### Before Merging:
- [ ] Run `npm run build` - Ensure no errors
- [ ] Run `npm run dev` - Test app works
- [ ] Check git status - Verify no sensitive data
- [ ] Review `.gitignore` - Ensure proper exclusions
- [ ] Document breaking changes
- [ ] Create a backup branch

### Merge Preparation:
```bash
# Create backup branch
git checkout -b backup/pre-merge
git push origin backup/pre-merge

# Switch back to main branch
git checkout feature/fix-imports-and-types

# Pull latest changes
git pull origin main

# Resolve conflicts if any
```

---

## Git Cleanup

### Remove Large Files from History:
```bash
# Check repo size
git count-objects -vH

# Find large files
git rev-list --objects --all | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' | awk '/^blob/ {print substr($0,6)}' | sort --numeric-sort --key=2 | tail -n 10
```

### Clean Git Cache:
```bash
git gc --aggressive --prune=now
```

---

## Before Sharing with Friend

1. **Remove sensitive data**:
   ```bash
   # Check .env is in .gitignore
   cat .gitignore | grep .env
   
   # Never commit .env files
   git rm --cached .env
   git rm --cached Interview_backend/.env
   ```

2. **Create clean .env.example**:
   ```env
   # Gemini API Key
   VITE_GEMINI_API_KEY=your-gemini-api-key-here
   
   # Cloudinary Configuration
   VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
   VITE_CLOUDINARY_UPLOAD_PRESET=your-upload-preset
   ```

3. **Document merge strategy**:
   - List your features
   - List friend's features
   - Identify conflicts
   - Plan integration approach

---

## Post-Cleanup Verification

```bash
# Build the project
npm run build

# Run tests (if any)
npm test

# Check bundle size
npm run build -- --mode=analyze

# Verify deployment
npm run preview
```

---

## Summary

### Files to Delete: ~20 files
- Unused code: `localVideoStorage.ts`, `VideoPlayer.tsx`
- Old docs: 11 markdown files
- Shell scripts: 8 .sh files
- Backup configs: 2 json files

### Keep Essential: ~40 files
- Core source code
- Configuration files
- Essential documentation
- Firebase setup files

**Next Steps:**
1. Review and run the cleanup script
2. Test the application
3. Commit changes
4. Share clean code with your friend
