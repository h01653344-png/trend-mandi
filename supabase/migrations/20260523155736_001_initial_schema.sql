/*
  # Trend Mandi Initial Schema

  1. New Tables
    - `profiles` — User profiles with credits and language preference
      - `id` (uuid, primary key, references auth.users)
      - `email` (text, unique)
      - `credits` (integer, default: 3)
      - `language_preference` (text, default: 'english')
      - `created_at` (timestamptz)
    
    - `saved_ideas` — Saved trend packages from users
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `trend_topic` (text)
      - `variant_type` (text)
      - `script` (jsonb)
      - `visuals` (jsonb)
      - `shooting_guide` (jsonb)
      - `thumbnail_concept` (text)
      - `platform` (text)
      - `trend_freshness` (text)
      - `ai_reasoning` (text)
      - `created_at` (timestamptz)
    
    - `waitlist` — Priority waitlist for users out of credits
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `created_at` (timestamptz)
    
    - `usage_log` — Track credit usage
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `action` (text)
      - `credits_used` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Policies for user-owned data access
    - Waitlist allows anonymous inserts
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  credits integer DEFAULT 3 NOT NULL,
  language_preference text DEFAULT 'english' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Saved ideas table
CREATE TABLE IF NOT EXISTS saved_ideas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  trend_topic text NOT NULL,
  variant_type text NOT NULL,
  script jsonb NOT NULL DEFAULT '{}',
  visuals jsonb NOT NULL DEFAULT '{}',
  shooting_guide jsonb NOT NULL DEFAULT '{}',
  thumbnail_concept text NOT NULL DEFAULT '',
  platform text NOT NULL,
  trend_freshness text NOT NULL DEFAULT '',
  ai_reasoning text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Usage log table
CREATE TABLE IF NOT EXISTS usage_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  action text NOT NULL,
  credits_used integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_log ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Saved ideas policies
CREATE POLICY "Users can read own saved ideas"
  ON saved_ideas FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own saved ideas"
  ON saved_ideas FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own saved ideas"
  ON saved_ideas FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Waitlist policies (allow anonymous signups)
CREATE POLICY "Anyone can join waitlist"
  ON waitlist FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can check own waitlist status"
  ON waitlist FOR SELECT
  TO authenticated
  USING (email = (SELECT email FROM profiles WHERE id = auth.uid()));

-- Usage log policies
CREATE POLICY "Users can read own usage logs"
  ON usage_log FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own usage logs"
  ON usage_log FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile automatically
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_saved_ideas_user_id ON saved_ideas(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_log_user_id ON usage_log(user_id);
