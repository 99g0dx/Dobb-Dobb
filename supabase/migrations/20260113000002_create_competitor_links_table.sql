-- Create campaign_competitor_links table
-- Stores competitor URLs submitted by users with processing status

CREATE TABLE campaign_competitor_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('tiktok', 'youtube', 'instagram')),
  url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'succeeded', 'failed', 'needs_review')),
  error_message TEXT,
  retry_count INTEGER NOT NULL DEFAULT 0,
  last_scraped_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Prevent duplicate links per campaign
  CONSTRAINT unique_campaign_url UNIQUE(campaign_id, url)
);

-- Create indexes for efficient queries
CREATE INDEX idx_competitor_links_campaign ON campaign_competitor_links(campaign_id);
CREATE INDEX idx_competitor_links_status ON campaign_competitor_links(status);
CREATE INDEX idx_competitor_links_platform ON campaign_competitor_links(platform);
CREATE INDEX idx_competitor_links_created_at ON campaign_competitor_links(created_at DESC);

-- Add trigger for auto-updating updated_at
CREATE TRIGGER update_competitor_links_updated_at
  BEFORE UPDATE ON campaign_competitor_links
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE campaign_competitor_links ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view competitor links for their own campaigns
CREATE POLICY "Users can view own campaign competitor links"
  ON campaign_competitor_links FOR SELECT
  USING (
    campaign_id IN (
      SELECT id FROM campaigns WHERE user_id = auth.uid()
    )
  );

-- RLS Policy: Users can insert competitor links for their own campaigns
CREATE POLICY "Users can insert competitor links for own campaigns"
  ON campaign_competitor_links FOR INSERT
  WITH CHECK (
    campaign_id IN (
      SELECT id FROM campaigns WHERE user_id = auth.uid()
    )
  );

-- RLS Policy: Users can update competitor links for their own campaigns
CREATE POLICY "Users can update own campaign competitor links"
  ON campaign_competitor_links FOR UPDATE
  USING (
    campaign_id IN (
      SELECT id FROM campaigns WHERE user_id = auth.uid()
    )
  );

-- RLS Policy: Users can delete competitor links for their own campaigns
CREATE POLICY "Users can delete own campaign competitor links"
  ON campaign_competitor_links FOR DELETE
  USING (
    campaign_id IN (
      SELECT id FROM campaigns WHERE user_id = auth.uid()
    )
  );
