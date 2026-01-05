# 🚀 Deploy GrowTrack to Vercel with Supabase

## Prerequisites
- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Your code pushed to GitHub

---

## Method 1: Web Interface Deploy (Recommended) ✨

### Step 1: Push to GitHub
If you haven't already pushed your code:

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for Vercel deployment"

# Add your GitHub remote
git remote add origin YOUR_GITHUB_REPO_URL

# Push
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `growtrack-dashboard` repository
4. Vercel will **auto-detect** it's a Vite project ✅

### Step 3: Configure Environment Variables

In the **"Environment Variables"** section, add these **two variables**:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | `https://gqajzbfxoqbrhbjvedrb.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `sb_publishable_DzBDeXZoV2Y6IMjklbhChw_h7vwVLOq` |

**Important:** Make sure to add these to **all environments** (Production, Preview, Development)

### Step 4: Deploy
Click **"Deploy"** and wait 1-2 minutes. Your app will be live! 🎉

Your live URL will be: `https://your-project-name.vercel.app`

---

## Method 2: CLI Deploy (Alternative)

If you prefer using the terminal:

### Step 1: Login to Vercel
```bash
npx vercel login
```
Follow the browser prompt to authenticate.

### Step 2: Deploy
```bash
npx vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your account
- **Link to existing project?** → No (first time)
- **What's your project's name?** → `growtrack-dashboard` (or your choice)
- **In which directory is your code located?** → `./`
- **Want to override settings?** → No

### Step 3: Add Environment Variables

You can add them via CLI:
```bash
npx vercel env add VITE_SUPABASE_URL production
# Paste: https://gqajzbfxoqbrhbjvedrb.supabase.co

npx vercel env add VITE_SUPABASE_ANON_KEY production
# Paste: sb_publishable_DzBDeXZoV2Y6IMjklbhChw_h7vwVLOq
```

Or add them in the Vercel dashboard: **Project Settings → Environment Variables**

### Step 4: Redeploy with Environment Variables
```bash
npx vercel --prod
```

---

## 🔧 Troubleshooting

### Build Fails?
Check that your `package.json` has:
```json
"scripts": {
  "build": "vite build"
}
```

### Environment Variables Not Working?
- Ensure they start with `VITE_` prefix (Vite requirement)
- Check they're added to **Production** environment
- Redeploy after adding variables

### Supabase Connection Issues?
- Verify your Supabase project is active
- Check the Supabase URL and anon key are correct
- Ensure Row Level Security (RLS) policies are configured in Supabase

---

## 🔒 Security Best Practices

### After Deployment:

1. **Add your Vercel domain to Supabase**:
   - Go to your [Supabase Dashboard](https://app.supabase.com)
   - Navigate to: **Authentication → URL Configuration**
   - Add your Vercel URL to **Site URL** and **Redirect URLs**:
     - `https://your-project.vercel.app`
     - `https://your-project.vercel.app/**`

2. **Consider using Vercel Environment Variables UI** instead of `.env` file for sensitive keys

3. **Add `.env` to `.gitignore`** (should already be there)

---

## 📱 Capacitor (Android) Configuration

If you're using Capacitor for Android builds, update your allowed origins in Supabase:

```
capacitor://localhost
http://localhost
https://your-project.vercel.app
```

---

## ✅ Post-Deployment Checklist

- [ ] App loads successfully
- [ ] Supabase authentication works
- [ ] Database queries are functioning
- [ ] All features work as expected
- [ ] Mobile responsive design looks good
- [ ] Console has no errors

---

## 🎯 Quick Links

- **Vercel Dashboard**: [vercel.com/dashboard](https://vercel.com/dashboard)
- **Supabase Dashboard**: [app.supabase.com](https://app.supabase.com)
- **Deployment Logs**: Check in Vercel project → Deployments tab

---

**Need help?** Check the Vercel logs or Supabase logs for detailed error messages.
