#!/bin/bash

# GrowTrack Vercel Deployment Script
# Run this script to deploy your app to Vercel with Supabase configured

echo "🚀 GrowTrack Vercel Deployment"
echo "================================"
echo ""

# Step 1: Secure .env file
echo "📦 Step 1: Securing environment variables..."
git rm --cached .env 2>/dev/null || true
git add .gitignore
git commit -m "chore: secure .env file" 2>/dev/null || echo "Already committed"
echo "✅ .env secured"
echo ""

# Step 2: Deploy to Vercel
echo "🌐 Step 2: Deploying to Vercel..."
echo "This will open Vercel CLI deployment..."
echo ""

# Deploy with Vercel
npx vercel

echo ""
echo "📝 Next Steps After Deployment:"
echo "================================"
echo "1. Run: npx vercel env add VITE_SUPABASE_URL production"
echo "   Value: https://gqajzbfxoqbrhbjvedrb.supabase.co"
echo ""
echo "2. Run: npx vercel env add VITE_SUPABASE_ANON_KEY production"
echo "   Value: sb_publishable_DzBDeXZoV2Y6IMjklbhChw_h7vwVLOq"
echo ""
echo "3. Run: npx vercel --prod"
echo "   (to deploy to production with env variables)"
echo ""
echo "Or add environment variables via Vercel Dashboard:"
echo "https://vercel.com/dashboard → Your Project → Settings → Environment Variables"
