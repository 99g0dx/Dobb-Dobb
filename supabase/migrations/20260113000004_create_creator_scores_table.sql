-- Create creator_niche_scores table
-- Stores classification, ranking, and evidence for discovered creators

CREATE TABLE creator_niche_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  competitor_link_id UUID REFERENCES campaign_competitor_links(id) ON DELETE SET NULL,

  -- Creator identification
  creator_handle TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('tiktok', 'youtube', 'instagram')),

  -- Niche classification (dynamic - not limited to predefined niches)
  primary_niche TEXT NOT NULL,
  secondary_niche TEXT,
  niche_confidence DECIMAL(3,2) NOT NULL CHECK (niche_confidence >= 0 AND niche_confidence <= 1), -- 0.00 to 1.00

  -- Tier classification
  tier TEXT NOT NULL CHECK (tier IN ('Small', 'Mid', 'Big')),
  follower_count BIGINT NOT NULL,

  -- Scoring metrics (all 0.00 to 100.00)
  overall_score DECIMAL(5,2) NOT NULL CHECK (overall_score >= 0 AND overall_score <= 100),
  engagement_score DECIMAL(5,2) NOT NULL CHECK (engagement_score >= 0 AND engagement_score <= 100),
  reach_score DECIMAL(5,2) NOT NULL CHECK (reach_score >= 0 AND reach_score <= 100),
  recency_score DECIMAL(5,2) NOT NULL CHECK (recency_score >= 0 AND recency_score <= 100),
  consistency_score DECIMAL(5,2) NOT NULL CHECK (consistency_score >= 0 AND consistency_score <= 100),

  -- Evidence for explainability
  top_posts JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of top performing post IDs with metrics
  classification_evidence JSONB NOT NULL DEFAULT '{}'::jsonb, -- Keywords, hashtags, examples

  -- Timestamps
  last_analyzed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Prevent duplicate creator scores per campaign
  CONSTRAINT unique_campaign_creator UNIQUE(campaign_id, creator_handle, platform)
);

-- Create indexes for efficient queries
CREATE INDEX idx_creator_scores_campaign ON creator_niche_scores(campaign_id);
CREATE INDEX idx_creator_scores_niche ON creator_niche_scores(primary_niche);
CREATE INDEX idx_creator_scores_tier ON creator_niche_scores(tier);
CREATE INDEX idx_creator_scores_score ON creator_niche_scores(overall_score DESC);
CREATE INDEX idx_creator_scores_platform ON creator_niche_scores(platform);
CREATE INDEX idx_creator_scores_creator ON creator_niche_scores(creator_handle);

-- Enable Row Level Security
ALTER TABLE creator_niche_scores ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view creator scores for their own campaigns
CREATE POLICY "Users can view own creator scores"
  ON creator_niche_scores FOR SELECT
  USING (
    campaign_id IN (
      SELECT id FROM campaigns WHERE user_id = auth.uid()
    )
  );

-- RLS Policy: System can insert/update creator scores (backend service needs service role key)
-- Note: INSERT/UPDATE/DELETE will be handled by backend with service role key
-- Users don't directly modify creator scores
