#!/bin/bash

# PrepFlash - Vercel Deployment Script
# This script helps you deploy to Vercel quickly

echo "🚀 PrepFlash Vercel Deployment Helper"
echo "======================================"
echo ""

# Check if git is clean
if [[ -n $(git status -s) ]]; then
    echo "⚠️  You have uncommitted changes!"
    echo ""
    read -p "Do you want to commit all changes? (y/n): " commit_choice
    
    if [ "$commit_choice" = "y" ]; then
        echo ""
        read -p "Enter commit message: " commit_msg
        git add .
        git commit -m "$commit_msg"
        echo "✅ Changes committed!"
    else
        echo "❌ Please commit your changes manually before deploying."
        exit 1
    fi
fi

echo ""
echo "📊 Current Git Status:"
git status
echo ""

# Push to GitHub
echo "📤 Pushing to GitHub..."
git push origin main

if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🎉 Vercel will automatically deploy your changes!"
    echo ""
    echo "📍 Check deployment status at:"
    echo "   https://vercel.com/dashboard"
    echo ""
    echo "⏱️  Build typically takes 2-3 minutes"
else
    echo "❌ Failed to push to GitHub"
    exit 1
fi

echo ""
echo "📋 Deployment Checklist:"
echo "========================"
echo "[ ] Environment variables are set in Vercel"
echo "[ ] Firebase config is correct"
echo "[ ] All API keys are valid"
echo "[ ] Test the deployed app after build completes"
echo ""
echo "Happy deploying! 🚀"
