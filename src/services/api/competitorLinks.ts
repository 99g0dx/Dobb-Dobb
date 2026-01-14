// API client for competitor links feature
// For now, uses mock data until backend is implemented

export interface CompetitorLink {
  id: string;
  url: string;
  platform: 'tiktok' | 'youtube' | 'instagram';
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'needs_review';
  error_message?: string;
  created_at: string;
  last_scraped_at?: string;
}

export interface CompetitorTarget {
  id: string;
  handle: string;
  platform: string;
  primary_niche: string;
  secondary_niche?: string;
  tier: 'Small' | 'Mid' | 'Big';
  follower_count: number;
  overall_score: number;
  engagement_score: number;
  reach_score: number;
  recency_score: number;
  consistency_score: number;
  top_posts: Array<{
    external_id: string;
    caption: string;
    view_count: number;
    engagement_rate: number;
    posted_at: string;
  }>;
  classification_evidence: {
    keywords: string[];
    hashtags: string[];
    examples: string[];
  };
}

export interface AddLinksResponse {
  added: CompetitorLink[];
  duplicates: string[];
  invalid: Array<{ url: string; reason: string }>;
}

export interface GetTargetsResponse {
  creators: CompetitorTarget[];
  total: number;
  summary: {
    total_creators: number;
    by_niche: Record<string, number>;
    by_tier: Record<string, number>;
  };
}

// Mock data store (in-memory) - will be replaced with Supabase calls
const mockLinksStore: Map<string, CompetitorLink[]> = new Map();
const mockTargetsStore: Map<string, CompetitorTarget[]> = new Map();

export class CompetitorLinksAPI {
  private static USE_MOCK = true; // TODO: Set to false when backend is ready

  /**
   * Add competitor links to a campaign
   */
  static async addLinks(
    campaignId: string,
    links: string[]
  ): Promise<AddLinksResponse> {
    if (this.USE_MOCK) {
      return this.mockAddLinks(campaignId, links);
    }

    // TODO: Real implementation with Supabase Edge Function
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/add-competitor-links`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ campaignId, links })
      }
    );

    if (!response.ok) {
      throw new Error('Failed to add competitor links');
    }

    return response.json();
  }

  /**
   * Get all competitor links for a campaign
   */
  static async getLinks(campaignId: string): Promise<CompetitorLink[]> {
    if (this.USE_MOCK) {
      return this.mockGetLinks(campaignId);
    }

    // TODO: Real implementation with Supabase direct query
    throw new Error('Not implemented');
  }

  /**
   * Retry scraping a failed link
   */
  static async rescrapeLink(linkId: string): Promise<void> {
    if (this.USE_MOCK) {
      return this.mockRescrapeLink(linkId);
    }

    // TODO: Real implementation
    throw new Error('Not implemented');
  }

  /**
   * Get ranked creators discovered from competitor analysis
   */
  static async getTargets(
    campaignId: string,
    filters?: {
      niche?: string;
      tier?: string;
      limit?: number;
      offset?: number;
    }
  ): Promise<GetTargetsResponse> {
    if (this.USE_MOCK) {
      return this.mockGetTargets(campaignId, filters);
    }

    // TODO: Real implementation
    throw new Error('Not implemented');
  }

  /**
   * Poll for status updates (3-second intervals)
   * Returns cleanup function to stop polling
   */
  static pollStatus(
    campaignId: string,
    onUpdate: (links: CompetitorLink[]) => void
  ): () => void {
    const interval = setInterval(async () => {
      try {
        const links = await this.getLinks(campaignId);
        onUpdate(links);

        // Stop polling if all links are in terminal state
        const allDone = links.every(l =>
          l.status === 'succeeded' || l.status === 'failed' || l.status === 'needs_review'
        );

        if (allDone) {
          clearInterval(interval);
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    }, 3000); // Poll every 3 seconds

    // Return cleanup function
    return () => clearInterval(interval);
  }

  // ===== MOCK IMPLEMENTATIONS =====

  private static async mockAddLinks(
    campaignId: string,
    links: string[]
  ): Promise<AddLinksResponse> {
    const { CampaignService } = await import('./campaigns');
    
    // Use the central CampaignService which triggers the worker
    const addedLinks = await CampaignService.addLinks({
      campaign_id: campaignId,
      links
    });

    // Map to client type
    return {
      added: addedLinks.map(l => ({
        id: l.id,
        url: l.url,
        platform: l.platform as 'tiktok' | 'youtube' | 'instagram',
        status: l.status as any,
        created_at: l.created_at,
        error_message: l.error_message,
        last_scraped_at: l.last_scraped_at
      })),
      duplicates: [], // Simplified for now
      invalid: []
    };
  }

  private static async mockGetLinks(campaignId: string): Promise<CompetitorLink[]> {
    const { CampaignService } = await import('./campaigns');
    const details = await CampaignService.getDetails(campaignId);
    
    if (!details) return [];

    return details.links.map(l => ({
      id: l.id,
      url: l.url,
      platform: l.platform as 'tiktok' | 'youtube' | 'instagram',
      status: l.status as any,
      created_at: l.created_at,
      error_message: l.error_message,
      last_scraped_at: l.last_scraped_at
    }));
  }

  private static mockRescrapeLink(linkId: string): Promise<void> {
    // TODO: Implement rescrape capability in CampaignService
    return Promise.resolve();
  }

  // Removed mockSimulateScraping as it's now handled by the worker
  private static mockSimulateScraping(
    campaignId: string,
    links: CompetitorLink[]
  ): void {
    // No-op
  }

  private static mockGenerateTargets(
    campaignId: string,
    link: CompetitorLink
  ): void {
    const existingTargets = mockTargetsStore.get(campaignId) || [];

    // Generate 2-3 mock creators per link
    const numCreators = 2 + Math.floor(Math.random() * 2);
    const niches = ['lyrics', 'memes', 'djs', 'gym', 'fashion', 'love', 'hustle', 'edits'];
    const tiers: ('Small' | 'Mid' | 'Big')[] = ['Small', 'Mid', 'Big'];

    for (let i = 0; i < numCreators; i++) {
      const tier = tiers[Math.floor(Math.random() * tiers.length)];
      const followerCount = tier === 'Small' ? 50000 + Math.floor(Math.random() * 50000) :
                            tier === 'Mid' ? 100000 + Math.floor(Math.random() * 400000) :
                            500000 + Math.floor(Math.random() * 1000000);

      const newTarget: CompetitorTarget = {
        id: Math.random().toString(36).substr(2, 9),
        handle: `@creator_${Math.random().toString(36).substr(2, 6)}`,
        platform: link.platform,
        primary_niche: niches[Math.floor(Math.random() * niches.length)],
        tier,
        follower_count: followerCount,
        overall_score: 70 + Math.random() * 30,
        engagement_score: 70 + Math.random() * 30,
        reach_score: 60 + Math.random() * 40,
        recency_score: 50 + Math.random() * 50,
        consistency_score: 60 + Math.random() * 40,
        top_posts: [
          {
            external_id: `post_${i}_1`,
            caption: 'Amazing song! Love this vibe 🔥 #music #viral',
            view_count: 100000 + Math.floor(Math.random() * 900000),
            engagement_rate: 8 + Math.random() * 7,
            posted_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
          }
        ],
        classification_evidence: {
          keywords: ['music', 'song', 'viral'],
          hashtags: ['music', 'viral', 'trending'],
          examples: ['Check out this song! 🎵']
        }
      };

      existingTargets.push(newTarget);
    }

    mockTargetsStore.set(campaignId, existingTargets);
  }

  private static mockGetTargets(
    campaignId: string,
    filters?: {
      niche?: string;
      tier?: string;
      limit?: number;
      offset?: number;
    }
  ): Promise<GetTargetsResponse> {
    return new Promise((resolve) => {
      let targets = mockTargetsStore.get(campaignId) || [];

      // Apply filters
      if (filters?.niche) {
        targets = targets.filter(t => t.primary_niche === filters.niche);
      }
      if (filters?.tier) {
        targets = targets.filter(t => t.tier === filters.tier);
      }

      // Sort by score
      targets.sort((a, b) => b.overall_score - a.overall_score);

      // Apply pagination
      const offset = filters?.offset || 0;
      const limit = filters?.limit || 50;
      const paginatedTargets = targets.slice(offset, offset + limit);

      // Calculate summary
      const by_niche: Record<string, number> = {};
      const by_tier: Record<string, number> = {};

      targets.forEach(t => {
        by_niche[t.primary_niche] = (by_niche[t.primary_niche] || 0) + 1;
        by_tier[t.tier] = (by_tier[t.tier] || 0) + 1;
      });

      resolve({
        creators: paginatedTargets,
        total: targets.length,
        summary: {
          total_creators: targets.length,
          by_niche,
          by_tier
        }
      });
    });
  }
}
