-- Create KV store table for audit data
-- Run this in Supabase SQL Editor: Dashboard -> SQL Editor -> New Query

CREATE TABLE IF NOT EXISTS kv_store_7e7b7057 (
  key TEXT NOT NULL PRIMARY KEY,
  value JSONB NOT NULL
);
