@echo off
echo ========================================
echo Firebase Storage CORS Setup
echo ========================================
echo.
echo This script will configure CORS for your Firebase Storage bucket.
echo.
echo Prerequisites:
echo 1. Google Cloud SDK must be installed
echo 2. You must be logged in with: gcloud auth login
echo.
pause
echo.
echo Setting project...
gcloud config set project prepflashmain
echo.
echo Applying CORS configuration...
gcloud storage buckets update gs://prepflashmain.firebasestorage.app --cors-file=firebase-storage-cors.json
echo.
echo Verifying CORS configuration...
gcloud storage buckets describe gs://prepflashmain.firebasestorage.app --format="default(cors)"
echo.
echo ========================================
echo CORS setup complete!
echo ========================================
pause
