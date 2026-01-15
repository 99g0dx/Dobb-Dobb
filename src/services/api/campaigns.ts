import { CreateCampaignRequest, CampaignDetailResponse, AddCompetitorLinksRequest } from '../../types/api';
import { DbCampaign, DbCampaignCompetitorLink } from '../../types/tables';
import { MOCK_CAMPAIGNS } from '../mockData';
import { mainQueue } from '../queue/mockQueue';

// In-memory store (mimicking DB)
let campaigns: DbCampaign[] = MOCK_CAMPAIGNS.map(c => ({
  id: c.id,
  user_id: 'admin-1',
  name: c.name,
  artist: c.artist,
  status: 'active',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}));

let links: DbCampaignCompetitorLink[] = [];

export const CampaignService = {
  async create(data: CreateCampaignRequest): Promise<DbCampaign> {
    const newCampaign: DbCampaign = {
      id: Math.random().toString(36).substr(2, 9),
      user_id: 'admin-1', // Mock user
      name: data.name,
      artist: data.artist,
      song_title: data.song_title,
      status: 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    campaigns.push(newCampaign);
    return newCampaign;
  },

  async addLinks(data: AddCompetitorLinksRequest): Promise<DbCampaignCompetitorLink[]> {
    console.log('[CampaignService] addLinks called for campaign:', data.campaign_id);
    const newLinks: DbCampaignCompetitorLink[] = data.links.map(url => ({
      id: Math.random().toString(36).substr(2, 9),
      campaign_id: data.campaign_id,
      platform: url.includes('tiktok') ? 'tiktok' : url.includes('instagram') ? 'instagram' : 'youtube',
      url,
      status: 'pending',
      created_at: new Date().toISOString(),
    }));

    links = [...links, ...newLinks];
    console.log('[CampaignService] Added links, total links now:', links.length);
    console.log('[CampaignService] New links:', newLinks);

    // Enqueue jobs for processing
    newLinks.forEach(link => {
      mainQueue.add({
        id: Math.random().toString(36).substr(2, 9),
        type: 'SCRAPE_LINK',
        created_at: new Date().toISOString(),
        payload: {
          link_id: link.id,
          url: link.url,
          platform: link.platform
        }
      });
    });

    return newLinks;
  },

  async getDetails(id: string): Promise<CampaignDetailResponse | null> {
    console.log('[CampaignService] getDetails called for campaign:', id);
    const campaign = campaigns.find(c => c.id === id);
    if (!campaign) {
      console.log('[CampaignService] Campaign not found!');
      return null;
    }

    const campaignLinks = links.filter(l => l.campaign_id === id);
    console.log('[CampaignService] Found', campaignLinks.length, 'links for campaign');
    console.log('[CampaignService] All links in store:', links);
    console.log('[CampaignService] Campaign links:', campaignLinks);

    return {
      ...campaign,
      links: campaignLinks,
      stats: {
        total_links: campaignLinks.length,
        processed_links: campaignLinks.filter(l => l.status === 'succeeded').length,
        discovered_creators: 0 // Mock
      }
    };
  },

  // Internal method for worker to update status
  async updateLinkStatus(id: string, status: DbCampaignCompetitorLink['status'], error?: string) {
    console.log('[CampaignService] updateLinkStatus:', id, '->', status);
    links = links.map(l => l.id === id ? { ...l, status, error_message: error } : l);
    console.log('[CampaignService] Link updated. All links:', links);
  }
};
