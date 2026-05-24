/*
  # Add Research & Ad Intelligence Schema

  1. New Tables
    - `channel_research` — Stores analyzed channel data with expiry
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `channel_url` (text)
      - `platform` (text)
      - `research_data` (jsonb)
      - `analyzed_at` (timestamptz)
      - `expires_at` (timestamptz)

  2. Modified Tables
    - `profiles` — Add new columns for creator profiles
      - `full_name` (text, default: '')
      - `youtube_link` (text, default: '')
      - `instagram_link` (text, default: '')
      - `inspiration_channel` (text, default: '')
    - `saved_ideas` — Add columns for ad intelligence
      - `ad_variations` (jsonb, default: '{}')
      - `creative_guidelines` (jsonb, default: '{}')
      - `competitive_analysis` (jsonb, default: '{}')
      - `content_deconstruction` (jsonb, default: '{}')
    - `usage_log` — Add topic column for tracking
      - `topic` (text, default: '')
    - `waitlist` — Add source column
      - `source` (text, default: '')

  3. Security
    - Enable RLS on channel_research
    - Add policies for user-owned data access on channel_research

  4. Important Notes
    1. Uses IF NOT EXISTS / DO $$ blocks for safe migrations
    2. All new columns have safe defaults
    3. RLS policies restrict access to authenticated users only
    4. channel_research data auto-expires after 30 days
*/

-- Add new columns to profiles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'full_name'
  ) THEN
    ALTER TABLE profiles ADD COLUMN full_name text DEFAULT '' NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'youtube_link'
  ) THEN
    ALTER TABLE profiles ADD COLUMN youtube_link text DEFAULT '' NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'instagram_link'
  ) THEN
    ALTER TABLE profiles ADD COLUMN instagram_link text DEFAULT '' NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'inspiration_channel'
  ) THEN
    ALTER TABLE profiles ADD COLUMN inspiration_channel text DEFAULT '' NOT NULL;
  END IF;
END $$;

-- Add new columns to saved_ideas
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'saved_ideas' AND column_name = 'ad_variations'
  ) THEN
    ALTER TABLE saved_ideas ADD COLUMN ad_variations jsonb DEFAULT '{}' NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'saved_ideas' AND column_name = 'creative_guidelines'
  ) THEN
    ALTER TABLE saved_ideas ADD COLUMN creative_guidelines jsonb DEFAULT '{}' NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'saved_ideas' AND column_name = 'competitive_analysis'
  ) THEN
    ALTER TABLE saved_ideas ADD COLUMN competitive_analysis jsonb DEFAULT '{}' NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'saved_ideas' AND column_name = 'content_deconstruction'
  ) THEN
    ALTER TABLE saved_ideas ADD COLUMN content_deconstruction jsonb DEFAULT '{}' NOT NULL;
  END IF;
END $$;

-- Add topic column to usage_log
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'usage_log' AND column_name = 'topic'
  ) THEN
    ALTER TABLE usage_log ADD COLUMN topic text DEFAULT '' NOT NULL;
  END IF;
END $$;

-- Add source column to waitlist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'waitlist' AND column_name = 'source'
  ) THEN
    ALTER TABLE waitlist ADD COLUMN source text DEFAULT '' NOT NULL;
  END IF;
END $$;

-- Create channel_research table
CREATE TABLE IF NOT EXISTS channel_research (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  channel_url text NOT NULL,
  platform text NOT NULL DEFAULT '',
  research_data jsonb NOT NULL DEFAULT '{}',
  analyzed_at timestamptz DEFAULT now() NOT NULL,
  expires_at timestamptz DEFAULT (now() + INTERVAL '30 days') NOT NULL
);

-- Enable RLS on channel_research
ALTER TABLE channel_research ENABLE ROW LEVEL SECURITY;

-- channel_research policies
CREATE POLICY "Users can read own channel research"
  ON channel_research FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own channel research"
  ON channel_research FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own channel research"
  ON channel_research FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_channel_research_user_id ON channel_research(user_id);
