# Supabase Setup Guide

## 1. Create KV Store Table

In your Supabase project:

1. Go to **SQL Editor** → **New Query**
2. Run the migration from `supabase/migrations/001_create_kv_store.sql`:

```sql
CREATE TABLE IF NOT EXISTS kv_store_7e7b7057 (
  key TEXT NOT NULL PRIMARY KEY,
  value JSONB NOT NULL
);
```

## 2. Set Gemini API Key

The Edge Function requires `GEMINI_API_KEY` to run audits.

1. Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. In Supabase: **Project Settings** → **Edge Functions** → **Secrets**
3. Add secret: `GEMINI_API_KEY` = your API key value

## 3. Deploy Edge Function (if using your own project)

If you're using a different Supabase project than the default:

1. Install Supabase CLI: `npm install -g supabase`
2. Link project: `supabase link --project-ref YOUR_PROJECT_REF`
3. Deploy: `supabase functions deploy make-server-7e7b7057`

The Edge Function code is in `src/supabase/functions/server/`. You may need to restructure for Supabase CLI (typically `supabase/functions/make-server-7e7b7057/index.ts`).
