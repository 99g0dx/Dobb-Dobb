import { useState } from 'react';
import { ChevronLeft, Award, TrendingUp, Target, DollarSign, Zap } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface CreatorSpotlightProps {
  onBack: () => void;
  onViewProfile: (creator: any) => void;
}

export function CreatorSpotlight({ onBack, onViewProfile }: CreatorSpotlightProps) {
  const [selectedNiche, setSelectedNiche] = useState('afro-rnb');
  const [timeframe, setTimeframe] = useState('Q1-2026');

  const spotlightLists = {
    'afro-rnb': {
      title: 'Top 27 Pages To Blow Up Afro R&B in Q1 2026',
      subtitle: 'Ranked by historical performance, cost efficiency, and market timing',
      confidence: 0.93,
      totalReach: '34.2M',
      avgCost: '$287',
      creators: [
        {
          rank: 1,
          name: '@afrobeats.global',
          platform: 'TikTok',
          followers: '2.1M',
          niche: 'Afrobeats',
          region: 'Global',
          whyTheyMatter: 'Broke 12 Afro R&B tracks in last 6 months. Highest conversion rate for this genre.',
          goodAt: ['First-week momentum', 'Cross-genre appeal', 'Viral choruses'],
          avgCost: '$850-1200',
          winRate: 94,
          avgEngagement: '16.2%',
          recentBreaks: ['Burna Boy - Last Last', 'Tems - Free Mind', 'Rema - Calm Down'],
          dataConfidence: 0.96,
        },
        {
          rank: 2,
          name: '@uk.afrobeats.blog',
          platform: 'Blog',
          followers: '456K',
          niche: 'Afrobeats',
          region: 'UK',
          whyTheyMatter: 'UK tastemaker with strong Nigeria → UK → US pipeline. Early validation signal.',
          goodAt: ['Tastemaker credibility', 'Blog features', 'Playlist placements'],
          avgCost: '$200-350',
          winRate: 87,
          avgEngagement: '11.4%',
          recentBreaks: ['Asake - Terminator', 'Fireboy DML - Peru', 'Omah Lay - Understand'],
          dataConfidence: 0.91,
        },
        {
          rank: 3,
          name: '@sa.amapiano.vibes',
          platform: 'TikTok',
          followers: '1.3M',
          niche: 'Amapiano',
          region: 'ZA',
          whyTheyMatter: 'Cheapest high-volume ignition point. SA always breaks Afro R&B first.',
          goodAt: ['Early adoption', 'Cost efficiency', 'Dance challenges'],
          avgCost: '$120-200',
          winRate: 91,
          avgEngagement: '18.7%',
          recentBreaks: ['Uncle Waffles - Tanzania', 'Focalistic - Ke Star', 'DJ Maphorisa - Izolo'],
          dataConfidence: 0.89,
        },
        {
          rank: 4,
          name: '@afro.lyric.pages',
          platform: 'Instagram',
          followers: '847K',
          niche: 'Lyrics',
          region: 'US',
          whyTheyMatter: 'Converts lyric-focused audiences. Strong with emotional Afro R&B.',
          goodAt: ['Lyric breakdown', 'Emotional resonance', 'US market validation'],
          avgCost: '$300-500',
          winRate: 82,
          avgEngagement: '12.8%',
          recentBreaks: ['Wizkid - Essence', 'Ckay - Love Nwantiti', 'Ayra Starr - Rush'],
          dataConfidence: 0.93,
        },
        {
          rank: 5,
          name: '@dj.afro.anthems',
          platform: 'DJ',
          followers: '234K',
          niche: 'DJs',
          region: 'UK',
          whyTheyMatter: 'Club validation = streaming lift. Proven correlation.',
          goodAt: ['Club plays', 'DJ sets', 'Live events'],
          avgCost: '$250-400',
          winRate: 79,
          avgEngagement: '—',
          recentBreaks: ['Davido - Fall', 'Mr Eazi - Leg Over', 'Tekno - Pana'],
          dataConfidence: 0.84,
        },
      ],
    },
  };

  const currentList = spotlightLists[selectedNiche as keyof typeof spotlightLists];

  return (
    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-4 sm:mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm sm:text-base">Back to Dashboard</span>
      </button>

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
          <h2 className="text-xl sm:text-2xl font-semibold">Creator Spotlight Engine</h2>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl mb-1">{currentList.title}</h3>
            <p className="text-sm text-slate-400">{currentList.subtitle}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm"
            >
              <option value="Q1-2026">Q1 2026</option>
              <option value="Q2-2026">Q2 2026</option>
              <option value="Q3-2026">Q3 2026</option>
              <option value="Q4-2026">Q4 2026</option>
            </select>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <ConfidenceIndicator value={currentList.confidence} size="sm" />
            <span className="text-sm text-slate-400">List Confidence</span>
          </div>
          <div className="text-2xl font-semibold">{Math.round(currentList.confidence * 100)}%</div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-slate-400">Total Reach</span>
          </div>
          <div className="text-2xl font-semibold">{currentList.totalReach}</div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-sm text-slate-400">Avg Cost</span>
          </div>
          <div className="text-2xl font-semibold text-green-400">{currentList.avgCost}</div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-slate-400">Creators Listed</span>
          </div>
          <div className="text-2xl font-semibold">{currentList.creators.length}</div>
        </div>
      </div>

      {/* Creator Cards */}
      <div className="space-y-3 sm:space-y-4">
        {currentList.creators.map((creator) => (
          <div
            key={creator.rank}
            className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-6 hover:border-slate-700 transition-all cursor-pointer"
            onClick={() => onViewProfile(creator)}
          >
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              {/* Rank Badge */}
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center ${
                  creator.rank === 1
                    ? 'bg-yellow-500/10 border-2 border-yellow-500/50'
                    : creator.rank === 2
                    ? 'bg-slate-400/10 border-2 border-slate-400/50'
                    : creator.rank === 3
                    ? 'bg-orange-500/10 border-2 border-orange-500/50'
                    : 'bg-slate-800 border border-slate-700'
                }`}>
                  <span className={`text-xl sm:text-2xl font-bold ${
                    creator.rank === 1 ? 'text-yellow-400' : 'text-slate-300'
                  }`}>
                    #{creator.rank}
                  </span>
                </div>
              </div>

              {/* Creator Info */}
              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-0 mb-3">
                  <div>
                    <h4 className="text-lg sm:text-xl font-semibold mb-1">{creator.name}</h4>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-400">
                      <span className="px-2 py-0.5 bg-slate-800 rounded">{creator.platform}</span>
                      <span>{creator.followers} followers</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{creator.region}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="text-blue-400">{creator.niche}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-500">Win Rate</div>
                      <div className="text-base sm:text-lg font-semibold text-green-400">{creator.winRate}%</div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-500">Avg Cost</div>
                      <div className="text-base sm:text-lg font-semibold text-slate-300">{creator.avgCost}</div>
                    </div>
                    <ConfidenceIndicator value={creator.dataConfidence} size="sm" />
                  </div>
                </div>

                {/* Why They Matter */}
                <div className="mb-3 p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-xs text-blue-400 font-medium mb-1">Why They Matter</div>
                      <p className="text-xs sm:text-sm text-slate-300">{creator.whyTheyMatter}</p>
                    </div>
                  </div>
                </div>

                {/* Good At */}
                <div className="mb-3">
                  <div className="text-xs text-slate-500 mb-2">What They're Good At:</div>
                  <div className="flex flex-wrap gap-2">
                    {creator.goodAt.map((skill, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-slate-800 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent Breaks */}
                <div>
                  <div className="text-xs text-slate-500 mb-2">Recent Breaks:</div>
                  <div className="flex flex-wrap gap-2">
                    {creator.recentBreaks.map((track, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded">
                        {track}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Engagement Metric */}
                {creator.avgEngagement !== '—' && (
                  <div className="mt-3 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-sm">
                    <span className="text-slate-400">Avg Engagement Rate</span>
                    <span className="font-medium text-purple-400">{creator.avgEngagement}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Export List */}
      <div className="mt-8 p-6 bg-slate-900/50 border border-slate-800 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold mb-1">Export This Spotlight List</h4>
            <p className="text-sm text-slate-400">
              Share this definitive ranking with your team or clients
            </p>
          </div>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors">
            Export as PDF
          </button>
        </div>
      </div>
    </div>
  );
}