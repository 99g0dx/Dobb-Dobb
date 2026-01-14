import { ChevronLeft, GitBranch, Clock, User } from 'lucide-react';

interface CampaignVersioningProps {
  campaignData: any;
  onBack: () => void;
}

export function CampaignVersioning({ campaignData, onBack }: CampaignVersioningProps) {
  const versions = [
    {
      version: 'v3',
      date: '2026-01-08 14:23',
      author: 'Sarah Chen',
      status: 'current',
      changes: [
        'Added 12 new lyric pages in Brazil market',
        'Removed @fashion.edits.pro (low performance)',
        'Increased DJ tier budget by 15%',
        'Updated South Africa strategy with 3 new pages'
      ],
      notes: 'Performance optimization based on 7-day data. Brazil showing strong engagement, fashion niche underperforming.'
    },
    {
      version: 'v2',
      date: '2026-01-05 09:41',
      author: 'Marcus Rodriguez',
      status: 'archived',
      changes: [
        'Expanded UK market from 15 to 23 pages',
        'Added meme overlay playbook section',
        'Adjusted amplification rules (lowered viral threshold)',
        'Removed underperforming gym niche pages'
      ],
      notes: 'Mid-campaign adjustment after initial 3-day signals showed UK market potential.'
    },
    {
      version: 'v1',
      date: '2026-01-02 16:15',
      author: 'Sarah Chen',
      status: 'archived',
      changes: [
        'Initial campaign creation',
        'Selected 45 pages across 4 markets',
        'Set baseline amplification rules',
        'Configured lyric rollout by verse'
      ],
      notes: 'Initial strategy based on discovery engine recommendations.'
    }
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Blueprint
      </button>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Campaign Version History</h2>
        <p className="text-slate-400 text-sm">
          Track changes, iterations, and strategy evolution
        </p>
      </div>

      <div className="space-y-4">
        {versions.map((version, index) => (
          <div key={index} className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            {/* Version Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  version.status === 'current'
                    ? 'bg-green-500/10'
                    : 'bg-slate-800'
                }`}>
                  <GitBranch className={`w-5 h-5 ${
                    version.status === 'current'
                      ? 'text-green-400'
                      : 'text-slate-400'
                  }`} />
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{version.version}</h3>
                    {version.status === 'current' && (
                      <span className="text-xs px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{version.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{version.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {version.status !== 'current' && (
                  <button className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 rounded transition-colors">
                    Restore
                  </button>
                )}
                <button className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 rounded transition-colors">
                  View Full
                </button>
              </div>
            </div>

            {/* Changes */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-slate-400 mb-2">Changes:</h4>
              <div className="space-y-1.5">
                {version.changes.map((change, changeIndex) => (
                  <div key={changeIndex} className="flex items-start gap-2 text-sm">
                    <span className="text-blue-400 mt-0.5">•</span>
                    <span className="text-slate-300">{change}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
              <span className="text-xs text-slate-500 block mb-1">Notes:</span>
              <p className="text-sm text-slate-300">{version.notes}</p>
            </div>

            {/* Diff Preview (only for non-initial versions) */}
            {index > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-800">
                <button className="text-sm text-blue-400 hover:text-blue-300">
                  View diff from {versions[index + 1]?.version || 'previous'} →
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
