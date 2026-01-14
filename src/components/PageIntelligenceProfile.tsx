import { ChevronLeft, TrendingUp, Target, Globe, Award, AlertTriangle } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface PageIntelligenceProfileProps {
  page: any;
  onBack: () => void;
}

export function PageIntelligenceProfile({ page, onBack }: PageIntelligenceProfileProps) {
  const historicalPerformance = [
    { campaign: 'Summer Vibes', result: 'viral', views: '2.1M', engagement: '14.2%', date: '2025-12-15' },
    { campaign: 'Heartbreak Anthem', result: 'moderate', views: '412K', engagement: '8.7%', date: '2025-11-28' },
    { campaign: 'Night Drive', result: 'viral', views: '1.8M', engagement: '12.9%', date: '2025-11-10' },
    { campaign: 'Electric Dreams', result: 'underperform', views: '89K', engagement: '3.2%', date: '2025-10-22' },
    { campaign: 'Sunset Boulevard', result: 'viral', views: '3.2M', engagement: '16.4%', date: '2025-10-05' },
  ];

  const nichePerformance = [
    { niche: 'Love', posts: 45, wins: 38, winRate: 84, avgEngagement: '12.4%' },
    { niche: 'Lyrics', posts: 52, wins: 41, winRate: 79, avgEngagement: '11.2%' },
    { niche: 'Memes', posts: 23, wins: 19, winRate: 83, avgEngagement: '13.8%' },
    { niche: 'Fashion', posts: 18, wins: 9, winRate: 50, avgEngagement: '6.7%' },
  ];

  const regionalPerformance = [
    { region: 'US', posts: 67, wins: 54, winRate: 81, signalStrength: 0.94 },
    { region: 'UK', posts: 43, wins: 32, winRate: 74, signalStrength: 0.87 },
    { region: 'BR', posts: 28, wins: 24, winRate: 86, signalStrength: 0.91 },
    { region: 'ZA', posts: 12, wins: 5, winRate: 42, signalStrength: 0.62 },
  ];

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8">
      {/* Header */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Signals
      </button>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Page Intelligence Profile</h2>
        <p className="text-slate-400 text-sm">
          Deep performance analytics and attribution data
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-slate-400">Overall Win Rate</span>
          </div>
          <div className="text-3xl font-semibold mb-1">73%</div>
          <div className="text-xs text-slate-500">107 / 147 campaigns</div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-sm text-slate-400">Avg Engagement</span>
          </div>
          <div className="text-3xl font-semibold mb-1">11.2%</div>
          <div className="text-xs text-slate-500">Industry avg: 7.8%</div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-purple-400" />
            <span className="text-sm text-slate-400">Credibility Score</span>
          </div>
          <div className="text-3xl font-semibold mb-1 flex items-center gap-2">
            87
            <ConfidenceIndicator value={0.87} size="sm" showLabel={false} />
          </div>
          <div className="text-xs text-slate-500">+5 last 30 days</div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5 text-orange-400" />
            <span className="text-sm text-slate-400">Best Region</span>
          </div>
          <div className="text-3xl font-semibold mb-1">BR</div>
          <div className="text-xs text-slate-500">86% win rate</div>
        </div>
      </div>

      {/* Historical Performance */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mb-6">
        <h3 className="font-semibold mb-4">Historical Performance Across Campaigns</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-slate-800">
              <tr className="text-sm text-slate-400">
                <th className="text-left p-3 font-medium">Campaign</th>
                <th className="text-left p-3 font-medium">Result</th>
                <th className="text-left p-3 font-medium">Views Generated</th>
                <th className="text-left p-3 font-medium">Engagement Rate</th>
                <th className="text-left p-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {historicalPerformance.map((perf, index) => (
                <tr key={index} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="p-3 font-medium">{perf.campaign}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs border ${
                      perf.result === 'viral'
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : perf.result === 'moderate'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                    }`}>
                      {perf.result}
                    </span>
                  </td>
                  <td className="p-3 text-slate-300">{perf.views}</td>
                  <td className="p-3">
                    <span className={
                      parseFloat(perf.engagement) > 10 
                        ? 'text-green-400' 
                        : parseFloat(perf.engagement) > 6
                        ? 'text-slate-300'
                        : 'text-orange-400'
                    }>
                      {perf.engagement}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400">{perf.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Niche Performance */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="font-semibold mb-4">Best-Performing Niches</h3>
          
          <div className="space-y-4">
            {nichePerformance.map((niche, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{niche.niche}</span>
                  <span className="text-sm text-slate-400">{niche.posts} posts</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-2">
                  <div>
                    <span className="text-xs text-slate-500 block mb-1">Win Rate</span>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${niche.winRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{niche.winRate}%</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-xs text-slate-500 block mb-1">Avg Engagement</span>
                    <span className="text-sm font-medium">{niche.avgEngagement}</span>
                  </div>
                </div>
                
                <span className="text-xs text-slate-500">{niche.wins} / {niche.posts} wins</span>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Performance */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="font-semibold mb-4">Regional Performance Analysis</h3>
          
          <div className="space-y-4">
            {regionalPerformance.map((region, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{region.region}</span>
                    <ConfidenceIndicator value={region.signalStrength} size="sm" />
                  </div>
                  <span className="text-sm text-slate-400">{region.posts} posts</span>
                </div>
                
                <div className="mb-2">
                  <span className="text-xs text-slate-500 block mb-1">Win Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          region.winRate >= 75 ? 'bg-green-500' : region.winRate >= 50 ? 'bg-yellow-500' : 'bg-orange-500'
                        }`}
                        style={{ width: `${region.winRate}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{region.winRate}%</span>
                  </div>
                </div>
                
                <span className="text-xs text-slate-500">{region.wins} / {region.posts} wins</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Credibility Score Breakdown */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mt-6">
        <h3 className="font-semibold mb-4">Credibility Score Breakdown (Dynamic)</h3>
        
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <span className="text-xs text-slate-400 block mb-2">Historical Win Rate</span>
            <div className="text-2xl font-semibold mb-1">73%</div>
            <div className="text-xs text-slate-500">Weight: 40%</div>
          </div>
          
          <div className="bg-slate-800/50 rounded-lg p-4">
            <span className="text-xs text-slate-400 block mb-2">Engagement Consistency</span>
            <div className="text-2xl font-semibold mb-1">91%</div>
            <div className="text-xs text-slate-500">Weight: 30%</div>
          </div>
          
          <div className="bg-slate-800/50 rounded-lg p-4">
            <span className="text-xs text-slate-400 block mb-2">Audience Quality</span>
            <div className="text-2xl font-semibold mb-1">84%</div>
            <div className="text-xs text-slate-500">Weight: 20%</div>
          </div>
          
          <div className="bg-slate-800/50 rounded-lg p-4">
            <span className="text-xs text-slate-400 block mb-2">Recent Performance</span>
            <div className="text-2xl font-semibold mb-1">89%</div>
            <div className="text-xs text-slate-500">Weight: 10%</div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <p className="text-sm text-blue-400">
            <strong>Note:</strong> Credibility score is recalculated after each campaign. 
            Pages with scores below 60 are automatically flagged for review.
          </p>
        </div>
      </div>
    </div>
  );
}
