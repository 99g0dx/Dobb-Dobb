import { DbCampaign, DbCampaignCompetitorLink, DbCompetitorScrapeResult, DbCreatorNicheScore, DbCreatorProfile } from './tables';

// Request: Create Campaign
export interface CreateCampaignRequest {
  name: string;
  artist: string;
  song_title?: string;
}

// Request: Add Competitor Links
export interface AddCompetitorLinksRequest {
  campaign_id: string;
  links: string[]; // List of URLs to parse and add
}

// Response: Campaign Details (Composite)
export interface CampaignDetailResponse extends DbCampaign {
  stats: {
    total_links: number;
    processed_links: number;
    discovered_creators: number;
  };
  links: DbCampaignCompetitorLink[];
}

// Response: Discovery Results (Enriched with Creator Info)
export interface DiscoveryResultItem {
  target_id: string; // from campaign_targets
  creator: DbCreatorProfile;
  score: DbCreatorNicheScore;
  evidence: {
    post_url: string;
    views: number;
    posted_at: string;
  }[];
}

export interface GetDiscoveryResultsResponse {
  campaign_id: string;
  results: DiscoveryResultItem[];
  metadata: {
    total: number;
    filters: {
      niche?: string[];
      tier?: string[];
    };
  };
}
