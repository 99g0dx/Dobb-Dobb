-- Create campaigns table (base table for the system)
CREATE TABLE IF NOT EXISTS campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL, -- Will be linked to auth.users later
  name TEXT NOT NULL,
  artist TEXT NOT NULL,
  song_name TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'discovery', 'active', 'paused', 'completed')),

  -- Campaign configuration
  similar_artists TEXT[],
  theme TEXT,
  mood TEXT,
  release_date TIMESTAMPTZ,
  markets TEXT[],

  -- Competitor links feature
  competitor_links_enabled BOOLEAN DEFAULT false,
  competitor_scrape_status TEXT DEFAULT 'not_started' CHECK (competitor_scrape_status IN ('not_started', 'in_progress', 'completed', 'failed')),

  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create index on user_id for efficient queries
CREATE INDEX idx_campaigns_user_id ON campaigns(user_id);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_campaigns_created_at ON campaigns(created_at DESC);

-- Create function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for campaigns table
CREATE TRIGGER update_campaigns_updated_at
  BEFORE UPDATE ON campaigns
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view their own campaigns
CREATE POLICY "Users can view own campaigns"
  ON campaigns FOR SELECT
  USING (user_id = auth.uid());

-- RLS Policy: Users can insert their own campaigns
CREATE POLICY "Users can insert own campaigns"
  ON campaigns FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- RLS Policy: Users can update their own campaigns
CREATE POLICY "Users can update own campaigns"
  ON campaigns FOR UPDATE
  USING (user_id = auth.uid());

-- RLS Policy: Users can delete their own campaigns
CREATE POLICY "Users can delete own campaigns"
  ON campaigns FOR DELETE
  USING (user_id = auth.uid());
