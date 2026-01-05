# Vercel Deployment Guide

## Quick Deploy (Recommended - Via Web Interface)

1. **Push to GitHub** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "Add New Project"
   - Import your `growtrack-dashboard` repository
   - Vercel will auto-detect Vite settings

3. **Add Environment Variables**:
   In Vercel project settings, add:
   - `VITE_SUPABASE_URL` = `https://gqajzbfxoqbrhbjvedrb.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `sb_publishable_DzBDeXZoV2Y6IMjklbhChw_h7vwVLOq`

4. **Deploy**:
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

## Alternative: CLI Deploy

Once the Vercel CLI install completes, you can deploy directly:

```bash
vercel login
vercel
```

Follow the prompts and your app will be deployed!

## Important: Security Note
After deploying, consider regenerating your Supabase anon key if this is a public repo, as the key is visible in your `.env` file.
