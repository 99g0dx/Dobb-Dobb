import { useState } from 'react';
import { ChevronLeft, Lock, Unlock, AlertTriangle, RefreshCw, Shield } from 'lucide-react';

interface AdminControlsProps {
  onBack: () => void;
}

export function AdminControls({ onBack }: AdminControlsProps) {
  const [selectedPage, setSelectedPage] = useState<string | null>(null);

  const pages = [
    { id: '1', name: '@viral.lyrics.daily', tier: 'Big', region: 'US', reliability: 'high', locked: false, flags: 0 },
    { id: '2', name: '@meme.lords.official', tier: 'Big', region: 'BR', reliability: 'high', locked: true, flags: 0 },
    { id: '3', name: '@fashion.edits.pro', tier: 'Mid', region: 'UK', reliability: 'low', locked: false, flags: 2 },
    { id: '4', name: '@gym.motivation.hub', tier: 'Mid', region: 'US', reliability: 'medium', locked: false, flags: 1 },
  ];

  const overrideHistory = [
    {
      action: 'Override Tier',
      target: '@fashion.edits.pro',
      change: 'Mid → Small',
      reason: 'Consistent underperformance in last 3 campaigns',
      user: 'Sarah Chen',
      timestamp: '2026-01-07 11:23',
    },
    {
      action: 'Lock Page',
      target: '@meme.lords.official',
      change: 'Added to all future campaigns',
      reason: '91% win rate, proven performer',
      user: 'Marcus Rodriguez',
      timestamp: '2026-01-06 14:45',
    },
    {
      action: 'Mark Unreliable',
      target: '@random.page.xyz',
      change: 'Flagged for review',
      reason: 'Multiple failed deliverables, poor communication',
      user: 'Sarah Chen',
      timestamp: '2026-01-05 09:12',
    },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Dashboard
      </button>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-semibold">Admin Controls</h2>
        </div>
        <p className="text-slate-400 text-sm">
          Human-in-the-loop overrides and manual intelligence adjustments
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Page Management */}
        <div className="col-span-7">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mb-6">
            <h3 className="font-semibold mb-4">Page Management & Overrides</h3>
            
            <div className="space-y-3">
              {pages.map((page) => (
                <div
                  key={page.id}
                  className={`bg-slate-800/50 border rounded-lg p-4 transition-all ${
                    selectedPage === page.id
                      ? 'border-blue-500'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{page.name}</h4>
                        {page.locked && (
                          <Lock className="w-4 h-4 text-green-400" title="Locked for future campaigns" />
                        )}
                        {page.flags > 0 && (
                          <div className="flex items-center gap-1 text-orange-400">
                            <AlertTriangle className="w-4 h-4" />
                            <span className="text-xs">{page.flags}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-3 text-sm">
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          page.tier === 'Big'
                            ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                            : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {page.tier}
                        </span>
                        <span className="text-slate-400">{page.region}</span>
                        <span className={`text-xs ${
                          page.reliability === 'high'
                            ? 'text-green-400'
                            : page.reliability === 'medium'
                            ? 'text-yellow-400'
                            : 'text-orange-400'
                        }`}>
                          {page.reliability} reliability
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Override Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-700">
                    <select className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs">
                      <option>Override Tier</option>
                      <option>Big</option>
                      <option>Mid</option>
                      <option>Small</option>
                    </select>

                    <select className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs">
                      <option>Override Region</option>
                      <option>US</option>
                      <option>UK</option>
                      <option>BR</option>
                      <option>ZA</option>
                    </select>

                    <button className={`px-3 py-1 text-xs rounded transition-colors ${
                      page.locked
                        ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}>
                      {page.locked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    </button>

                    <button className="px-3 py-1 text-xs bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 rounded transition-colors">
                      Flag as Unreliable
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Override History */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <h3 className="font-semibold mb-4">Override History</h3>
            
            <div className="space-y-3">
              {overrideHistory.map((override, index) => (
                <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-blue-400">{override.action}</span>
                        <span className="text-xs text-slate-500">→ {override.target}</span>
                      </div>
                      <p className="text-sm text-slate-300 mb-1">{override.change}</p>
                      <p className="text-xs text-slate-500 italic">"{override.reason}"</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-slate-700 text-xs text-slate-500">
                    <span>{override.user}</span>
                    <span>{override.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Controls */}
        <div className="col-span-5">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mb-6">
            <h3 className="font-semibold mb-4">System Controls</h3>
            
            <div className="space-y-4">
              <div className="bg-slate-800/50 rounded-lg p-4">
                <h4 className="text-sm font-medium mb-2">Data Refresh</h4>
                <p className="text-xs text-slate-400 mb-3">
                  Manually trigger data refresh for all pages and markets
                </p>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors text-sm">
                  <RefreshCw className="w-4 h-4" />
                  Refresh All Data
                </button>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-4">
                <h4 className="text-sm font-medium mb-2">Confidence Threshold</h4>
                <p className="text-xs text-slate-400 mb-3">
                  Minimum confidence for auto-recommendations
                </p>
                <input
                  type="range"
                  min="60"
                  max="95"
                  defaultValue="75"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>60%</span>
                  <span>75%</span>
                  <span>95%</span>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-4">
                <h4 className="text-sm font-medium mb-2">Auto-Flag Settings</h4>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-slate-300">Flag pages with &lt;40% win rate</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-slate-300">Flag pages with 3+ failed campaigns</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-slate-300">Auto-remove flagged pages after 30 days</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Data Quality Monitor */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <h3 className="font-semibold mb-4">Data Quality Monitor</h3>
            
            <div className="space-y-3">
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">US Market Data</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-xs text-green-400">Fresh</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">Last updated: 2m ago</span>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">BR Market Data</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-xs text-green-400">Fresh</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">Last updated: 5m ago</span>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">UK Market Data</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span className="text-xs text-yellow-400">Stale</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">Last updated: 2h ago</span>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">ZA Market Data</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-orange-400" />
                    <span className="text-xs text-orange-400">Low Quality</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">Limited data density</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
