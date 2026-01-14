import { useState } from 'react';
import { ChevronLeft, GitBranch, Play, Pause, Check, AlertCircle } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface AttentionFlowRouterProps {
  campaignData: any;
  onBack: () => void;
}

type FlowStage = 'seed' | 'validate' | 'amplify' | 'explode';

export function AttentionFlowRouter({ campaignData, onBack }: AttentionFlowRouterProps) {
  const [activeStage, setActiveStage] = useState<FlowStage | null>(null);

  const flowStages = [
    {
      id: 'seed' as FlowStage,
      name: 'Seed',
      description: 'Low-cost volume ignition',
      timeframe: '0-7 days',
      budget: '$240-580',
      status: 'active',
      pages: [
        { name: '@sa.lyrics.daily', region: 'ZA', cost: '$50', status: 'live', reach: '234K', engagement: '12.4%' },
        { name: '@mzansi.vibes', region: 'ZA', cost: '$60', status: 'live', reach: '156K', engagement: '14.1%' },
        { name: '@cape.town.lyrics', region: 'ZA', cost: '$40', status: 'pending', reach: '89K', engagement: '10.2%' },
        { name: '@br.lyric.page', region: 'BR', cost: '$90', status: 'live', reach: '412K', engagement: '15.7%' },
      ],
      metrics: {
        totalReach: '891K',
        avgEngagement: '13.1%',
        soundUses: '1,247',
        cost: '$240',
      },
      triggerCondition: '>5K sound uses OR >10% engagement',
    },
    {
      id: 'validate' as FlowStage,
      name: 'Validate',
      description: 'Mid-tier confirmation',
      timeframe: '7-14 days',
      budget: '$680-1,200',
      status: 'scheduled',
      pages: [
        { name: '@love.edits.247', region: 'BR', cost: '$120', status: 'scheduled', reach: '298K', engagement: '—' },
        { name: '@uk.afrobeats.blog', region: 'UK', cost: '$250', status: 'scheduled', reach: '156K', engagement: '—' },
        { name: '@dj.soundwaves', region: 'UK', cost: '$200', status: 'scheduled', reach: '234K', engagement: '—' },
        { name: '@tiktok.curators', region: 'US', cost: '$310', status: 'scheduled', reach: '521K', engagement: '—' },
      ],
      metrics: {
        totalReach: '1.2M',
        avgEngagement: '—',
        soundUses: '—',
        cost: '$0',
      },
      triggerCondition: '>15K sound uses OR validation in 2+ markets',
    },
    {
      id: 'amplify' as FlowStage,
      name: 'Amplify',
      description: 'Big page deployment',
      timeframe: '14-21 days',
      budget: '$1,400-2,100',
      status: 'pending',
      pages: [
        { name: '@viral.lyrics.daily', region: 'US', cost: '$400', status: 'pending', reach: '847K', engagement: '—' },
        { name: '@meme.lords.official', region: 'BR', cost: '$250', status: 'pending', reach: '1.2M', engagement: '—' },
        { name: '@viral.moments', region: 'US', cost: '$550', status: 'pending', reach: '2.1M', engagement: '—' },
        { name: '@fashion.edits.pro', region: 'UK', cost: '$300', status: 'pending', reach: '673K', engagement: '—' },
      ],
      metrics: {
        totalReach: '4.8M',
        avgEngagement: '—',
        soundUses: '—',
        cost: '$0',
      },
      triggerCondition: '>50K sound uses OR trending in 3+ regions',
    },
    {
      id: 'explode' as FlowStage,
      name: 'Explode',
      description: 'Global saturation',
      timeframe: '21-30 days',
      budget: '$2,000-3,500',
      status: 'pending',
      pages: [
        { name: '@global.culture', region: 'Global', cost: '$1,000', status: 'pending', reach: '4.2M', engagement: '—' },
        { name: '@worldwide.viral', region: 'Global', cost: '$850', status: 'pending', reach: '3.8M', engagement: '—' },
        { name: '@music.discovery', region: 'US', cost: '$650', status: 'pending', reach: '2.9M', engagement: '—' },
      ],
      metrics: {
        totalReach: '10.9M',
        avgEngagement: '—',
        soundUses: '—',
        cost: '$0',
      },
      triggerCondition: '>100K sound uses OR Billboard chart signal',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'live': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'scheduled': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'pending': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-4 sm:mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm sm:text-base">Back to Dashboard</span>
      </button>

      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2 mb-2">
          <GitBranch className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
          <h2 className="text-xl sm:text-2xl font-semibold">Attention Flow Router</h2>
        </div>
        <p className="text-slate-400 text-sm">
          Campaign as flow logic, not checklist • {campaignData?.songName || 'Summer Vibes'}
        </p>
      </div>

      {/* Flow Visualization */}
      <div className="mb-6 sm:mb-8 bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-8">
        <div className="relative">
          {/* Desktop Flow stages */}
          <div className="hidden md:flex items-center justify-between mb-12">
            {flowStages.map((stage, index) => (
              <div key={stage.id} className="flex items-center">
                <button
                  onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
                  className={`flex flex-col items-center ${
                    activeStage === stage.id ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                  } transition-opacity`}
                >
                  <div className={`relative mb-3`}>
                    <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center ${
                      stage.status === 'active'
                        ? 'border-green-500 bg-green-500/10'
                        : stage.status === 'scheduled'
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-slate-600 bg-slate-800/50'
                    }`}>
                      {stage.status === 'active' ? (
                        <Play className="w-8 h-8 text-green-400" />
                      ) : stage.status === 'scheduled' ? (
                        <Pause className="w-8 h-8 text-blue-400" />
                      ) : (
                        <AlertCircle className="w-8 h-8 text-slate-500" />
                      )}
                    </div>
                    
                    {/* Progress indicator */}
                    {stage.status === 'active' && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="text-center">
                    <div className="font-semibold mb-1">{stage.name}</div>
                    <div className="text-xs text-slate-400 mb-1">{stage.timeframe}</div>
                    <div className={`text-xs px-2 py-1 rounded border ${getStatusColor(stage.status)}`}>
                      {stage.status}
                    </div>
                  </div>
                </button>

                {/* Arrow connector */}
                {index < flowStages.length - 1 && (
                  <div className="w-32 h-0.5 bg-slate-700 mx-4 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border-r-2 border-t-2 border-slate-700" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Trigger conditions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {flowStages.map((stage) => (
              <div key={stage.id} className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">Trigger:</div>
                <div className="text-xs text-slate-300">{stage.triggerCondition}</div>
              </div>
            ))}
          </div>

          {/* Mobile Flow stages */}
          <div className="md:hidden space-y-4 mb-6">
            {flowStages.map((stage, index) => (
              <div key={stage.id}>
                <button
                  onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
                  className="w-full bg-slate-800/50 rounded-lg p-4"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center flex-shrink-0 ${
                      stage.status === 'active'
                        ? 'border-green-500 bg-green-500/10'
                        : stage.status === 'scheduled'
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-slate-600 bg-slate-800/50'
                    }`}>
                      {stage.status === 'active' ? (
                        <Play className="w-6 h-6 text-green-400" />
                      ) : stage.status === 'scheduled' ? (
                        <Pause className="w-6 h-6 text-blue-400" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-slate-500" />
                      )}
                    </div>
                    
                    <div className="flex-1 text-left">
                      <div className="font-semibold mb-1">{stage.name}</div>
                      <div className="text-xs text-slate-400">{stage.timeframe}</div>
                    </div>
                    
                    <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(stage.status)}`}>
                      {stage.status}
                    </span>
                  </div>
                  
                  <div className="text-xs text-slate-500 text-left">
                    Trigger: {stage.triggerCondition}
                  </div>
                </button>
                
                {index < flowStages.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-0.5 h-4 bg-slate-700" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stage Details */}
      {activeStage && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          {(() => {
            const stage = flowStages.find(s => s.id === activeStage);
            if (!stage) return null;

            return (
              <>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{stage.name} Stage</h3>
                    <p className="text-sm text-slate-400">{stage.description}</p>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-slate-400">Budget Range</div>
                    <div className="text-xl font-semibold text-green-400">{stage.budget}</div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <div className="text-xs text-slate-500 mb-1">Total Reach</div>
                    <div className="text-xl font-semibold">{stage.metrics.totalReach}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <div className="text-xs text-slate-500 mb-1">Avg Engagement</div>
                    <div className="text-xl font-semibold">{stage.metrics.avgEngagement}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <div className="text-xs text-slate-500 mb-1">Sound Uses</div>
                    <div className="text-xl font-semibold">{stage.metrics.soundUses}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <div className="text-xs text-slate-500 mb-1">Cost Spent</div>
                    <div className="text-xl font-semibold text-green-400">{stage.metrics.cost}</div>
                  </div>
                </div>

                {/* Pages Table */}
                <div>
                  <h4 className="font-medium mb-3">Active Pages in This Stage</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-slate-800">
                        <tr className="text-sm text-slate-400">
                          <th className="text-left p-3 font-medium">Page</th>
                          <th className="text-left p-3 font-medium">Region</th>
                          <th className="text-left p-3 font-medium">Status</th>
                          <th className="text-left p-3 font-medium">Reach</th>
                          <th className="text-left p-3 font-medium">Engagement</th>
                          <th className="text-left p-3 font-medium">Cost</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {stage.pages.map((page, index) => (
                          <tr key={index} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                            <td className="p-3 font-medium">{page.name}</td>
                            <td className="p-3 text-slate-300">{page.region}</td>
                            <td className="p-3">
                              <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(page.status)}`}>
                                {page.status}
                              </span>
                            </td>
                            <td className="p-3 text-slate-300">{page.reach}</td>
                            <td className="p-3 text-slate-300">{page.engagement}</td>
                            <td className="p-3 text-green-400">{page.cost}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}