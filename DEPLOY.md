# Deployment Guide

## Prerequisites

1. **Supabase project** - Create at [supabase.com](https://supabase.com)
2. **Gemini API key** - Get from [Google AI Studio](https://aistudio.google.com/app/apikey)
3. **Vercel or Netlify account** (for frontend deployment)

---

## Step 1: Supabase Setup

1. Run the KV store migration in Supabase SQL Editor:
   - Copy contents of `supabase/migrations/001_create_kv_store.sql`
   - Execute in **SQL Editor** → **New Query**

2. Set **GEMINI_API_KEY** secret:
   - **Project Settings** → **Edge Functions** → **Secrets**
   - Add: `GEMINI_API_KEY` = your Gemini API key

3. Note your project URL and anon key from **Project Settings** → **API**

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for details.

---

## Step 2: Local Development

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your Supabase credentials
# VITE_SUPABASE_URL=https://your-project.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key

# Install and run
npm install
npm run dev
```

Open http://localhost:3000

---

## Step 3: Deploy Frontend to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `VITE_SUPABASE_URL` - Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` - Your Supabase anon/public key
4. Deploy (Vercel auto-detects Vite)

---

## Step 4: Deploy Frontend to Netlify

1. Push your code to GitHub
2. **New site from Git** in [Netlify](https://netlify.com)
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
4. Add environment variables:
   - `VITE_SUPABASE_URL` - Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` - Your Supabase anon/public key
5. Deploy

---

## Architecture

- **Frontend** (Vercel/Netlify): React + Vite app
- **Backend** (Supabase Edge Functions): Handles audit requests, Gemini API calls
- **Database** (Supabase): `kv_store_7e7b7057` table for audit history

The Edge Function is deployed with your Supabase project. If using the default Figma Make project (`wezcqjrjmzjggnswdngd`), it may already be deployed. For your own project, deploy via Supabase CLI.
