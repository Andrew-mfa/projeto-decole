-- Run this in Supabase Dashboard → SQL Editor
-- Adds Cakto and Kiwify transaction columns to profiles

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS cakto_transaction_id TEXT,
  ADD COLUMN IF NOT EXISTS kiwify_order_id TEXT;
