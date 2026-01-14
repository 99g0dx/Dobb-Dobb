export type Platform = 'tiktok' | 'instagram' | 'youtube';
export type LinkStatus = 'pending' | 'processing' | 'succeeded' | 'failed' | 'needs_review';
export type TargetStatus = 'shortlisted' | 'selected' | 'removed';

export interface DbCampaign {
  id: string;
  user_id: string;
  name: string;
  artist: string;
  song_title?: string;
  status: 'draft' | 'active' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface DbCampaignCompetitorLink {
  id: string;
  campaign_id: string;
  platform: Platform;
  url: string;
  status: LinkStatus;
  last_scraped_at?: string;
  error_message?: string;
  created_at: string;
}

export interface DbCompetitorScrapeResult {
  id: string;
  link_id: string;
  campaign_id: string;
  platform: Platform;
  post_url: string;
  caption?: string;
  posted_at?: string;
  // Metrics JSON
  views: number;
  likes: number;
  comments: number;
  shares: number;
  // Creator info extracted from post
  creator_handle: string;
  creator_profile_url?: string;
  raw_data?: any; // JSONB
  created_at: string;
}

export interface DbCreatorProfile {
  id: string;
  platform: Platform;
  handle: string;
  display_name?: string;
  profile_url: string;
  follower_count?: number;
  region_code?: string;
  profile_pic_url?: string;
  last_seen_at: string;
  created_at: string;
  updated_at: string;
}

export interface DbCreatorNicheScore {
  id: string;
  creator_id: string;
  campaign_id: string;
  niche: string;
  tier: 'small' | 'mid' | 'big';
  score: number; // 0-100 performance score
  confidence: number; // 0-1.0
  reasoning?: string;
  created_at: string;
}

export interface DbCampaignTarget {
  id: string;
  campaign_id: string;
  creator_id: string;
  status: TargetStatus;
  source: 'scrape' | 'manual' | 'admin';
  notes?: string;
  created_at: string;
  updated_at: string;
}
