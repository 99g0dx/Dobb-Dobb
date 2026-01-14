import { useState } from 'react';
import { TrendingUp, TrendingDown, Pause, Play, X, MapPin, Activity } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';
import { useAppStore } from '../store/useAppStore';

interface SignalFeedbackDashboardProps {
  onBack: () => void;
  onViewPageProfile: (page: any) => void;
}

export function SignalFeedbackDashboard({ onBack, onViewPageProfile }: SignalFeedbackDashboardProps) {
  const { signals, updateSignalStatus } = useAppStore();
  const [selectedCampaign, setSelectedCampaign] = useState('summer-vibes');
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('7d');

  const handleAction = (signalId: string, action: 'amplify' | 'pause' | 'drop') => {
    updateSignalStatus(signalId, action === 'amplify' ? 'amplified' : action === 'pause' ? 'paused' : 'dropped');
  };

  const pagePerformance = [
    {
      page: '@viral.lyrics.daily',
      views: '847K',
      engagement: '12.4%',
      wins: 23,
      total: 28,
      winRate: 82,
      confidenceChange: '+12%',
      status: 'winning',
    },
    {
      page: '@meme.lords.official',
      views: '1.2M',
      engagement: '15.7%',
      wins: 31,
      total: 34,
      winRate: 91,
      confidenceChange: '+8%',
      status: 'winning',
    },
    {
      page: '@fashion.edits.pro',
      views: '234K',
      engagement: '4.2%',
      wins: 8,
      total: 19,
      winRate: 42,
      confidenceChange: '-15%',
      status: 'underperforming',
    },
  ];



  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Signal Feedback Loop</h2>
        <p className="text-slate-400 text-sm">
          Real-time campaign learning and performance attribution
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-6">
        <select
          value={selectedCampaign}
          onChange={(e) => setSelectedCampaign(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm"
        >
          <option value="summer-vibes">Summer Vibes Campaign</option>
          <option value="heartbreak">Heartbreak Anthem Campaign</option>
          <option value="night-drive">Night Drive Campaign</option>
        </select>

        <div className="flex items-center gap-2">
          {(['24h', '7d', '30d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Signal Timeline */}
        <div className="col-span-8 space-y-6">
          {/* Live Signals */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Live Signal Stream</h3>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                <span className="text-xs text-slate-400">Real-time</span>
              </div>
            </div>

            <div className="space-y-3">
              {signals.map((signal) => (
                <div
                  key={signal.id}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          signal.type === 'repost' 
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : signal.type === 'shazam'
                            ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                            : signal.type === 'sound_use'
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                        }`}>
                          {signal.type.replace('_', ' ')}
                        </span>
                        {signal.page && (
                          <button
                            onClick={() => onViewPageProfile(signal.page)}
                            className="text-sm font-medium text-blue-400 hover:text-blue-300"
                          >
                            {signal.page}
                          </button>
                        )}
                        <span className="text-xs text-slate-500">{signal.timestamp}</span>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-slate-300">{signal.impact}</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          <span className="text-slate-400">{signal.region}</span>
                        </div>
                        <span className={`font-medium ${
                          signal.performanceChange.startsWith('+') ? 'text-green-400' : 'text-orange-400'
                        }`}>
                          {signal.performanceChange}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <ConfidenceIndicator value={signal.confidence} size="sm" />
                      
                      {signal.action && (
                        <div className="flex items-center gap-1 ml-4">
                          <button
                            onClick={() => handleAction(signal.id, 'amplify')}
                            className="p-1.5 bg-green-500/10 text-green-400 hover:bg-green-500/20 rounded transition-colors"
                            title="Amplify"
                          >
                            <TrendingUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleAction(signal.id, 'pause')}
                            className="p-1.5 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 rounded transition-colors"
                            title="Pause"
                          >
                            <Pause className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleAction(signal.id, 'drop')}
                            className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded transition-colors"
                            title="Drop"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Page Performance Cards */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <h3 className="font-semibold mb-4">Page-Level Performance Attribution</h3>
            
            <div className="space-y-3">
              {pagePerformance.map((page, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <button
                        onClick={() => onViewPageProfile(page.page)}
                        className="font-medium text-blue-400 hover:text-blue-300 mb-1"
                      >
                        {page.page}
                      </button>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span>{page.views} views</span>
                        <span>{page.engagement} engagement</span>
                      </div>
                    </div>

                    <span className={`text-xs px-2 py-1 rounded border ${
                      page.status === 'winning'
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                    }`}>
                      {page.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <span className="text-xs text-slate-500 block mb-1">Win Rate</span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${page.winRate}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{page.winRate}%</span>
                      </div>
                      <span className="text-xs text-slate-500">{page.wins}/{page.total} posts</span>
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 block mb-1">Confidence Change</span>
                      <span className={`text-sm font-medium ${
                        page.confidenceChange.startsWith('+') ? 'text-green-400' : 'text-orange-400'
                      }`}>
                        {page.confidenceChange}
                      </span>
                      <span className="text-xs text-slate-500 block">Last 7 days</span>
                    </div>

                    <div className="flex items-center justify-end">
                      <button className="text-xs text-blue-400 hover:text-blue-300">
                        View Full Profile →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Region Heatmap */}
        <div className="col-span-4">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 sticky top-24">
            <h3 className="font-semibold mb-4">Regional Performance</h3>
            
            <div className="space-y-3">
              {[
                { region: 'United States', code: 'US', impact: 'high', signalStrength: 0.94 },
                { region: 'Brazil', code: 'BR', impact: 'medium', signalStrength: 0.87 },
                { region: 'United Kingdom', code: 'UK', impact: 'high', signalStrength: 0.91 },
                { region: 'South Africa', code: 'ZA', impact: 'low', signalStrength: 0.68 },
              ].map((region, index) => (
                <div key={index} className="bg-slate-800/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{region.code}</span>
                      <span className="text-xs text-slate-400">{region.region}</span>
                    </div>
                    <ConfidenceIndicator value={region.signalStrength} size="xs" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          region.impact === 'high' 
                            ? 'bg-green-500' 
                            : region.impact === 'medium'
                            ? 'bg-yellow-500'
                            : 'bg-orange-500'
                        }`}
                        style={{ 
                          width: region.impact === 'high' ? '90%' : region.impact === 'medium' ? '60%' : '30%' 
                        }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 capitalize">{region.impact}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <h4 className="text-sm font-medium mb-3">Signal Strength Legend</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-slate-400">High Confidence (&gt;90%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <span className="text-slate-400">Medium Confidence (70-90%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="text-slate-400">Low Confidence (&lt;70%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
