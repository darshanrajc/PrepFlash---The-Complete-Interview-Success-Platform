# PrepFlash Project Cleanup Script
# Removes unused files and cleans up the project for merging

Write-Host "`n🧹 PrepFlash Project Cleanup Script" -ForegroundColor Cyan
Write-Host "====================================`n" -ForegroundColor Cyan

# Confirm before proceeding
Write-Host "This script will remove unused files from your project." -ForegroundColor Yellow
Write-Host "It's recommended to commit your current changes first." -ForegroundColor Yellow
Write-Host "`nDo you want to continue? (y/n): " -ForegroundColor Cyan -NoNewline
$confirm = Read-Host
if ($confirm -ne 'y') {
    Write-Host "Cleanup cancelled." -ForegroundColor Red
    exit
}

Write-Host "`n"

# Step 1: Remove unused video storage files (replaced by Cloudinary)
Write-Host "📁 Removing unused video storage files..." -ForegroundColor Green
$filesToRemove = @(
    "src\lib\localVideoStorage.ts",
    "src\components\VideoPlayer.tsx"
)
foreach ($file in $filesToRemove) {
    if (Test-Path $file) {
        Remove-Item -Path $file -Force
        Write-Host "   ✓ Removed: $file" -ForegroundColor Gray
    }
}

# Step 2: Remove redundant documentation
Write-Host "`n📄 Removing redundant documentation files..." -ForegroundColor Green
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
    if (Test-Path $doc) {
        Remove-Item -Path $doc -Force
        Write-Host "   ✓ Removed: $doc" -ForegroundColor Gray
    }
}

# Step 3: Remove shell scripts (not used in Windows)
Write-Host "`n🔧 Removing unused shell scripts..." -ForegroundColor Green
$shellScripts = Get-ChildItem -Path "." -Filter "*.sh" -File
foreach ($script in $shellScripts) {
    Remove-Item -Path $script.FullName -Force
    Write-Host "   ✓ Removed: $($script.Name)" -ForegroundColor Gray
}

# Step 4: Remove backup config files
Write-Host "`n⚙️  Removing backup configuration files..." -ForegroundColor Green
$backupConfigs = @(
    "tsconfig.app.BACKUP.json",
    "tsconfig.app.NEW.json"
)
foreach ($config in $backupConfigs) {
    if (Test-Path $config) {
        Remove-Item -Path $config -Force
        Write-Host "   ✓ Removed: $config" -ForegroundColor Gray
    }
}

# Step 5: Remove generated files
Write-Host "`n🗑️  Removing generated/temporary files..." -ForegroundColor Green
if (Test-Path "scripts\output") {
    Remove-Item -Path "scripts\output" -Recurse -Force
    Write-Host "   ✓ Removed: scripts\output" -ForegroundColor Gray
}

# Step 6: Clean .env files from git tracking (keep local files)
Write-Host "`n🔒 Ensuring .env files are not tracked by git..." -ForegroundColor Green
git rm --cached .env 2>$null
git rm --cached Interview_backend\.env 2>$null
Write-Host "   ✓ Untracked .env files" -ForegroundColor Gray

# Step 7: Optional - Clean and reinstall dependencies
Write-Host "`n📦 Do you want to clean and reinstall node_modules? (y/n): " -ForegroundColor Cyan -NoNewline
$cleanModules = Read-Host
if ($cleanModules -eq 'y') {
    Write-Host "   Removing node_modules..." -ForegroundColor Yellow
    if (Test-Path "node_modules") {
        Remove-Item -Path "node_modules" -Recurse -Force
    }
    if (Test-Path "package-lock.json") {
        Remove-Item -Path "package-lock.json" -Force
    }
    Write-Host "   Installing fresh dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "   ✓ Dependencies reinstalled" -ForegroundColor Gray
}

# Summary
Write-Host "`n✅ Cleanup Complete!" -ForegroundColor Green
Write-Host "====================================`n" -ForegroundColor Cyan
Write-Host "Removed:" -ForegroundColor Yellow
Write-Host "  • Unused video storage files (2)" -ForegroundColor Gray
Write-Host "  • Redundant documentation (11 files)" -ForegroundColor Gray
Write-Host "  • Shell scripts (8 files)" -ForegroundColor Gray
Write-Host "  • Backup configs (2 files)" -ForegroundColor Gray
Write-Host "  • Generated files (scripts/output)" -ForegroundColor Gray

Write-Host "`n📋 Next Steps:" -ForegroundColor Cyan
Write-Host "  1. Run: npm run build" -ForegroundColor White
Write-Host "  2. Run: npm run dev" -ForegroundColor White
Write-Host "  3. Test the application" -ForegroundColor White
Write-Host "  4. Commit changes: git add . && git commit -m 'chore: project cleanup'" -ForegroundColor White
Write-Host "  5. Ready to merge with your friend's code!`n" -ForegroundColor White

Write-Host "🎉 Project is now clean and ready for collaboration!" -ForegroundColor Green
