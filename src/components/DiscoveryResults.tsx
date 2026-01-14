import { useState, useEffect } from 'react';
import { Filter, Check, X, ChevronRight, Search, Sparkles } from 'lucide-react';
import { PageCard } from './PageCard';
import { CompetitorTargetCard } from './CompetitorTargetCard';
import { useAppStore } from '../store/useAppStore';
import { CompetitorLinksAPI } from '../services/api/competitorLinks';

interface DiscoveryResultsProps {
  campaignData: any;
  onContinue: () => void;
  onBack: () => void;
  onViewPageProfile: (page: any) => void;
}

export function DiscoveryResults({ campaignData, onContinue, onBack, onViewPageProfile }: DiscoveryResultsProps) {
  const { discoveryPages, approvedPageIds, togglePageApproval, approveAllPages } = useAppStore();

  const [filters, setFilters] = useState({
    platform: 'all',
    tier: 'all',
    region: 'all',
    niche: 'all',
  });

  const [showCompetitorTargets, setShowCompetitorTargets] = useState(true);
  const [competitorTargets, setCompetitorTargets] = useState<any[]>([]);

  // Load competitor targets if campaign has them
  useEffect(() => {
    const loadCompetitorTargets = async () => {
      if (campaignData?.id) {
        try {
          const result = await CompetitorLinksAPI.getTargets(campaignData.id);
          setCompetitorTargets(result.creators);
        } catch (error) {
          console.error('Failed to load competitor targets:', error);
        }
      }
    };

    loadCompetitorTargets();
  }, [campaignData]);

  const filteredPages = discoveryPages.filter(page => {
    if (filters.platform !== 'all' && page.platform !== filters.platform) return false;
    if (filters.tier !== 'all' && page.tier !== filters.tier) return false;
    if (filters.region !== 'all' && page.region !== filters.region) return false;
    if (filters.niche !== 'all' && page.niche !== filters.niche) return false;
    return true;
  });

  return (
    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold mb-2">Discovery Results</h2>
        <p className="text-slate-400 text-sm">
          Review and approve pages identified by the discovery engine
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-3">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-6 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-blue-400" />
              <h3 className="font-semibold">Filters</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Platform</label>
                <select
                  value={filters.platform}
                  onChange={(e) => setFilters({ ...filters, platform: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Platforms</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Instagram">Instagram</option>
                  <option value="DJ">DJ</option>
                  <option value="Blog">Blog</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Tier</label>
                <select
                  value={filters.tier}
                  onChange={(e) => setFilters({ ...filters, tier: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Tiers</option>
                  <option value="Big">Big</option>
                  <option value="Mid">Mid</option>
                  <option value="Small">Small</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Niche</label>
                <select
                  value={filters.niche}
                  onChange={(e) => setFilters({ ...filters, niche: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Niches</option>
                  <option value="Lyrics">Lyrics</option>
                  <option value="Memes">Memes</option>
                  <option value="DJs">DJs</option>
                  <option value="Edits">Edits</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Gym">Gym</option>
                  <option value="Love">Love</option>
                  <option value="Hustle">Hustle</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Region</label>
                <select
                  value={filters.region}
                  onChange={(e) => setFilters({ ...filters, region: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Regions</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="BR">Brazil</option>
                  <option value="ZA">South Africa</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                </select>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <div className="text-sm text-slate-400 mb-2">Approved</div>
              <div className="text-2xl font-semibold text-blue-400">
                {approvedPageIds.size} / {discoveryPages.length}
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="lg:col-span-9 space-y-6">
          {/* Competitor-Based Targets Section */}
          {competitorTargets.length > 0 && (
            <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Competitor-Based Targets
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    {competitorTargets.length} creators discovered from competitor content analysis
                  </p>
                </div>
                <button
                  onClick={() => setShowCompetitorTargets(!showCompetitorTargets)}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  {showCompetitorTargets ? 'Hide' : 'Show'}
                </button>
              </div>

              {showCompetitorTargets && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {competitorTargets.map(creator => (
                    <CompetitorTargetCard
                      key={creator.id}
                      creator={creator}
                      onAddToCampaign={(creatorId) => {
                        console.log('Add creator to campaign:', creatorId);
                        // TODO: Implement add to campaign logic
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Regular Discovery Results */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
              <div className="flex items-center gap-4">
                <h3 className="font-semibold">Discovered Pages</h3>
                <span className="text-sm text-slate-400">
                  {filteredPages.length} pages found
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={approveAllPages}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors"
                >
                  Approve All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {filteredPages.map((page) => (
                <div key={page.id} onClick={() => onViewPageProfile(page)}>
                  <PageCard
                    page={page}
                    isApproved={approvedPageIds.has(page.id)}
                    onToggleApproval={() => togglePageApproval(page.id)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0 mt-6">
            <button
              onClick={onBack}
              className="px-6 py-2 text-slate-400 hover:text-slate-200 transition-colors text-center"
            >
              Back
            </button>

            <button
              onClick={onContinue}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Generate Campaign Blueprint
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}