import { create } from 'zustand';
import {
  MOCK_CAMPAIGNS,
  MOCK_METRICS,
  MOCK_PAGES,
  MOCK_SIGNALS,
  STRATEGY_DATA,
  MARKET_INTELLIGENCE_DATA
} from '../services/mockData';
import type { CompetitorLink, CompetitorTarget } from '../services/api/competitorLinks';

interface Campaign {
  id: string;
  name: string;
  artist: string;
  status: string;
  markets: string;
  pages: string;
  performance: string;
}

interface Page {
  id: string;
  name: string;
  platform: string;
  followers: string;
  tier: string;
  niche: string;
  region: string;
  confidence: number;
}

interface Signal {
  id: string;
  type: string;
  page: string | null;
  timestamp: string;
  metric: string;
  impact: string;
  confidence: number;
  action: string | null;
  region: string;
  performanceChange: string;
  status: 'active' | 'paused' | 'amplified' | 'dropped';
}

interface Market {
  code: string;
  name: string;
  role: string;
  costVsImpact: { cost: string; impact: string; ratio: number };
  typicalFormats: string[];
  genres: string[];
  dataConfidence: number;
  avgCostPerPost: string;
  avgViewsPerPost: string;
  breakTimeframe: string;
}

interface AppState {
  metrics: typeof MOCK_METRICS;
  campaigns: Campaign[];
  discoveryPages: Page[];
  approvedPageIds: Set<string>;
  signals: Signal[];
  strategyData: typeof STRATEGY_DATA;
  marketIntelligence: Market[];

  // Competitor Links feature
  competitorLinks: Map<string, CompetitorLink[]>; // keyed by campaign ID
  competitorTargets: Map<string, CompetitorTarget[]>; // keyed by campaign ID

  // Actions
  addCampaign: (campaign: Omit<Campaign, 'id' | 'status' | 'pages' | 'performance'>) => void;
  togglePageApproval: (pageId: string) => void;
  approveAllPages: () => void;
  updateSignalStatus: (signalId: string, status: 'paused' | 'amplified' | 'dropped') => void;
  setCompetitorLinks: (campaignId: string, links: CompetitorLink[]) => void;
  setCompetitorTargets: (campaignId: string, targets: CompetitorTarget[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  metrics: MOCK_METRICS,
  campaigns: MOCK_CAMPAIGNS,
  discoveryPages: MOCK_PAGES,
  approvedPageIds: new Set(),
  signals: MOCK_SIGNALS as Signal[],
  strategyData: STRATEGY_DATA,
  marketIntelligence: MARKET_INTELLIGENCE_DATA,

  // Competitor Links state
  competitorLinks: new Map(),
  competitorTargets: new Map(),

  addCampaign: (newCampaign) => {
    analytics.track('CAMPAIGN_CREATED', { name: newCampaign.name, artist: newCampaign.artist });
    set((state) => ({
      campaigns: [
        ...state.campaigns,
        {
          ...newCampaign,
          id: Math.random().toString(36).substr(2, 9),
          status: 'Discovery',
          pages: '0 / 100',
          performance: '0% engagement',
        },
      ],
    }));
  },

  togglePageApproval: (pageId) => set((state) => {
    const newSet = new Set(state.approvedPageIds);
    if (newSet.has(pageId)) {
      newSet.delete(pageId);
    } else {
      newSet.add(pageId);
    }
    return { approvedPageIds: newSet };
  }),

  approveAllPages: () => set((state) => ({
    approvedPageIds: new Set(state.discoveryPages.map(p => p.id))
  })),

  updateSignalStatus: (signalId, status) => set((state) => ({
    signals: state.signals.map(s =>
      s.id === signalId ? { ...s, status } : s
    )
  })),

  setCompetitorLinks: (campaignId, links) => set((state) => {
    const newMap = new Map(state.competitorLinks);
    newMap.set(campaignId, links);
    return { competitorLinks: newMap };
  }),

  setCompetitorTargets: (campaignId, targets) => set((state) => {
    const newMap = new Map(state.competitorTargets);
    newMap.set(campaignId, targets);
    return { competitorTargets: newMap };
  }),
}));
