-- Create competitor_scrape_results table
-- Stores raw scraped data from competitor posts/videos

CREATE TABLE competitor_scrape_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  competitor_link_id UUID NOT NULL REFERENCES campaign_competitor_links(id) ON DELETE CASCADE,

  -- Content metadata
  content_type TEXT NOT NULL CHECK (content_type IN ('post', 'video', 'reel', 'sound_usage')),
  external_id TEXT NOT NULL, -- TikTok video ID, YouTube video ID, Instagram post ID, etc.

  -- Creator information
  creator_handle TEXT NOT NULL,
  creator_follower_count BIGINT,

  -- Content details
  caption TEXT,
  hashtags TEXT[], -- Array of hashtags extracted from caption

  -- Engagement metrics
  view_count BIGINT,
  like_count BIGINT,
  comment_count BIGINT,
  share_count BIGINT,
  engagement_rate DECIMAL(5,2), -- Calculated percentage

  -- Timestamps
  posted_at TIMESTAMPTZ,
  scraped_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Raw API response for debugging and future analysis
  raw_metadata JSONB,

  -- Prevent duplicate scrape results
  CONSTRAINT unique_external_content UNIQUE(competitor_link_id, external_id)
);

-- Create indexes for efficient queries
CREATE INDEX idx_scrape_results_link ON competitor_scrape_results(competitor_link_id);
CREATE INDEX idx_scrape_results_creator ON competitor_scrape_results(creator_handle);
CREATE INDEX idx_scrape_results_engagement ON competitor_scrape_results(engagement_rate DESC);
CREATE INDEX idx_scrape_results_posted_at ON competitor_scrape_results(posted_at DESC);
CREATE INDEX idx_scrape_results_scraped_at ON competitor_scrape_results(scraped_at DESC);

-- Enable Row Level Security
ALTER TABLE competitor_scrape_results ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view scrape results for their own campaign competitor links
CREATE POLICY "Users can view own scrape results"
  ON competitor_scrape_results FOR SELECT
  USING (
    competitor_link_id IN (
      SELECT id FROM campaign_competitor_links
      WHERE campaign_id IN (
        SELECT id FROM campaigns WHERE user_id = auth.uid()
      )
    )
  );

-- RLS Policy: System can insert scrape results (backend service needs service role key)
-- Note: INSERT/UPDATE/DELETE will be handled by backend with service role key
-- Users don't directly modify scrape results
