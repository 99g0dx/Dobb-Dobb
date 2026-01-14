import { useState, useEffect } from 'react';
import { ChevronLeft, Download, Share2, Info, HelpCircle, Sparkles } from 'lucide-react';
import { ExplainabilityPanel } from './ExplainabilityPanel';
import { CreatorChip } from './CreatorChip';
import { useAppStore } from '../store/useAppStore';
import { CompetitorLinksAPI } from '../services/api/competitorLinks';

interface CampaignBlueprintProps {
  campaignData: any;
  onBack: () => void;
  onViewVersions: () => void;
}

export function CampaignBlueprint({ campaignData, onBack, onViewVersions }: CampaignBlueprintProps) {
  const { strategyData } = useAppStore();
  const [activeTab, setActiveTab] = useState<'first-verse' | 'chorus' | 'second-verse'>('chorus');
  const [showExplainability, setShowExplainability] = useState<string | null>(null);
  const [competitorTargets, setCompetitorTargets] = useState<any[]>([]);

  const { contentCreatorsByNiche, djStrategy, memeFormats, coverStrategy, southAfricaStrategy } = strategyData;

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

  // Group competitor targets by niche and tier
  const groupedCompetitorTargets = competitorTargets.reduce((acc, creator) => {
    const niche = creator.primary_niche;
    if (!acc[niche]) {
      acc[niche] = { Big: [], Mid: [], Small: [] };
    }
    acc[niche][creator.tier].push(creator);
    return acc;
  }, {} as Record<string, { Big: any[]; Mid: any[]; Small: any[] }>);

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Campaign Blueprint</h2>
          <p className="text-slate-400 text-sm">
            Structured, executable release strategy for {campaignData?.songName || 'your track'}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={onViewVersions}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm"
          >
            Version History
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm">
            <Share2 className="w-4 h-4" />
            Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm">
            <Download className="w-4 h-4" />
            Export Blueprint
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Section A: Content Creators by Niche */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">A. Content Creators by Niche</h3>
            <button
              onClick={() => setShowExplainability(showExplainability === 'creators' ? null : 'creators')}
              className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <HelpCircle className="w-4 h-4" />
              Why these pages?
            </button>
          </div>

          {showExplainability === 'creators' && (
            <ExplainabilityPanel
              title="Content Creator Selection Logic"
              explanation={`These pages were selected based on match with ${campaignData?.artistName || 'Artist'}'s improved sound profile. The algorithm analyzed comparable campaigns in ${campaignData?.markets?.[0] || 'target'} markets.`}
              dataPoints={[
                `Similar artists overlap: ${campaignData?.artistName ? 'High' : 'Moderate'}`,
                'Genre overlap: Pop/R&B → 89% match confidence',
                'Avg engagement on similar tracks: 11.2%',
                'Historical break timeframe: 14-21 days'
              ]}
              confidence={0.91}
            />
          )}
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-800">
                <tr>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Niche</th>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Big (500K+)</th>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Mid (100K-500K)</th>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Small (&lt;100K)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {Object.entries(contentCreatorsByNiche).map(([niche, tiers]) => (
                  <tr key={niche} className="border-b border-slate-800/50">
                    <td className="p-3 font-medium capitalize">{niche}</td>
                    <td className="p-3">
                      <div className="space-y-1">
                        {tiers.big.map((page, i) => (
                          <div key={i} className="text-slate-300 text-xs px-2 py-1 bg-slate-800 rounded inline-block mr-2 mb-1">
                            {page}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="space-y-1">
                        {tiers.mid.map((page, i) => (
                          <div key={i} className="text-slate-300 text-xs px-2 py-1 bg-slate-800 rounded inline-block mr-2 mb-1">
                            {page}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="space-y-1">
                        {tiers.small.map((page, i) => (
                          <div key={i} className="text-slate-300 text-xs px-2 py-1 bg-slate-800 rounded inline-block mr-2 mb-1">
                            {page}
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Competitor-Based Targets Section */}
        {Object.keys(groupedCompetitorTargets).length > 0 && (
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  Competitor-Based Targets
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Creators discovered from competitor content analysis
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-purple-500/20">
                  <tr>
                    <th className="text-left p-3 text-sm text-slate-400 font-medium">Niche</th>
                    <th className="text-left p-3 text-sm text-slate-400 font-medium">Big (500K+)</th>
                    <th className="text-left p-3 text-sm text-slate-400 font-medium">Mid (100K-500K)</th>
                    <th className="text-left p-3 text-sm text-slate-400 font-medium">Small (&lt;100K)</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {Object.entries(groupedCompetitorTargets).map(([niche, tiers]: [string, any]) => (
                    <tr key={niche} className="border-b border-purple-500/10">
                      <td className="p-3 font-medium capitalize">{niche}</td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-2">
                          {tiers.Big.map((creator: any) => (
                            <CreatorChip key={creator.id} creator={creator} />
                          ))}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-2">
                          {tiers.Mid.map((creator: any) => (
                            <CreatorChip key={creator.id} creator={creator} />
                          ))}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-2">
                          {tiers.Small.map((creator: any) => (
                            <CreatorChip key={creator.id} creator={creator} />
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Section B: Amplification Rules */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">B. Amplification Rules</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-2 text-sm">Winning Content Definition</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• &gt;5K views in first 24h</li>
                <li>• &gt;8% engagement rate</li>
                <li>• &gt;200 saves or shares</li>
              </ul>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-2 text-sm">Repost Logic</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• If content hits 10K views → repost to 3 similar pages</li>
                <li>• If content hits 50K views → repost to 10 mid-tier pages</li>
                <li>• If content hits 100K+ → repost to all tiers + promote official sound</li>
              </ul>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-2 text-sm">Boosting Sequence</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Day 1-3: Small tier test (10 pages)</li>
                <li>• Day 4-7: Mid tier expansion (20 pages)</li>
                <li>• Day 8+: Big tier amplification (15 pages)</li>
              </ul>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-2 text-sm">Official Sound Promotion</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Promote official sound after 100K+ user-generated videos</li>
                <li>• Use sound in all new content from big pages</li>
                <li>• Creator incentive: $50-200 per viral video</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section C: Lyric Rollout */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">C. Lyric Rollout Strategy</h3>
          
          <div className="flex gap-2 mb-4">
            {(['first-verse', 'chorus', 'second-verse'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {tab.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </button>
            ))}
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            {activeTab === 'chorus' && (
              <div>
                <h4 className="font-medium mb-3">Chorus Focus</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Target Markets</span>
                    <div className="space-y-1">
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block mr-1">US</div>
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block mr-1">UK</div>
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block">BR</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Page Types</span>
                    <div className="text-sm text-slate-300">Lyrics, Memes, Edits</div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Specific Pages</span>
                    <div className="text-sm text-slate-300">@viral.lyrics.daily, @meme.lords.official, @viral.edits.hq</div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'first-verse' && (
              <div>
                <h4 className="font-medium mb-3">First Verse Focus</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Target Markets</span>
                    <div className="space-y-1">
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block mr-1">ZA</div>
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block">BR</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Page Types</span>
                    <div className="text-sm text-slate-300">Lyrics, Love, Fashion</div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Specific Pages</span>
                    <div className="text-sm text-slate-300">@love.quotes.vibe, @fashion.edits.pro</div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'second-verse' && (
              <div>
                <h4 className="font-medium mb-3">Second Verse Focus</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Target Markets</span>
                    <div className="space-y-1">
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block mr-1">US</div>
                      <div className="text-sm px-2 py-1 bg-slate-700 rounded inline-block">CA</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Page Types</span>
                    <div className="text-sm text-slate-300">Hustle, Gym, Edits</div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-2">Specific Pages</span>
                    <div className="text-sm text-slate-300">@entrepreneur.daily, @gym.motivation.hub</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section D: South Africa Strategy */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">D. South Africa Strategy (Cheap Volume Ignition)</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-3 text-sm">SA Lyric Pages</h4>
              <div className="space-y-2 text-sm text-slate-300">
                <div>@sa.lyrics.daily (234K)</div>
                <div>@mzansi.lyrics.official (178K)</div>
                <div>@cape.town.lyrics (89K)</div>
              </div>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-3 text-sm">SA DJs</h4>
              <div className="space-y-2 text-sm text-slate-300">
                <div>@dj.cape.town (67K)</div>
                <div>@sa.club.anthems (112K)</div>
                <div>@dj.johannesburg (93K)</div>
              </div>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-medium mb-3 text-sm">SA TikTok Pages</h4>
              <div className="space-y-2 text-sm text-slate-300">
                <div>@mzansi.vibes (156K)</div>
                <div>@sa.trends.daily (134K)</div>
                <div>@south.african.sounds (98K)</div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
            <p className="text-sm text-orange-400">
              <strong>Purpose:</strong> South Africa provides cost-effective volume and early social proof. 
              Target 50K+ sound uses before US/UK push.
            </p>
          </div>
        </div>

        {/* Section E: DJ Strategy */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">E. DJ Strategy</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-800">
                <tr>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Tier</th>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Purpose</th>
                  <th className="text-left p-3 text-sm text-slate-400 font-medium">Examples</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {djStrategy.map((row, index) => (
                  <tr key={index} className="border-b border-slate-800/50">
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        row.tier === 'Small' 
                          ? 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                          : row.tier === 'Mid'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      }`}>
                        {row.tier}
                      </span>
                    </td>
                    <td className="p-3 font-medium">{row.purpose}</td>
                    <td className="p-3 text-slate-300">
                      {row.examples.map((ex, i) => (
                        <span key={i} className="inline-block mr-2 mb-1 px-2 py-1 bg-slate-800 rounded text-xs">
                          {ex}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section F: Meme + Overlay Playbook */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">F. Meme + Overlay Playbook</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {memeFormats.map((format, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-sm">{format.type}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    format.engagement === 'Very High'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : format.engagement === 'High'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                  }`}>
                    {format.engagement}
                  </span>
                </div>
                <p className="text-sm text-slate-400 italic">"{format.example}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section G: Cover + Instrumental Strategy */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">G. Cover + Instrumental Strategy</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {coverStrategy.map((strategy, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                <h4 className="font-medium mb-3 text-sm">{strategy.instrument}</h4>
                <div className="space-y-1">
                  {strategy.pages.map((page, i) => (
                    <div key={i} className="text-sm text-slate-300 px-2 py-1 bg-slate-700 rounded inline-block mr-2 mb-1">
                      {page}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="mt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Discovery
        </button>
      </div>
    </div>
  );
}