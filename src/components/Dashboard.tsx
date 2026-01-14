import { Plus } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { SignalFeed } from './SignalFeed';
import { useAppStore } from '../store/useAppStore';

interface DashboardProps {
  onCreateCampaign: () => void;
  onViewSignals: () => void;
  onViewMarkets: () => void;
  onViewGraph: () => void;
  onViewSpotlight: () => void;
}

export function Dashboard({ onCreateCampaign, onViewSignals, onViewMarkets, onViewGraph, onViewSpotlight }: DashboardProps) {
  const { metrics, campaigns } = useAppStore();



  return (
    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-1">Active Campaigns</h2>
          <p className="text-slate-400 text-sm">
            Monitor performance and create new growth strategies
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={onViewGraph}
            className="px-3 sm:px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-xs sm:text-sm whitespace-nowrap"
          >
            Page Graph
          </button>
          <button
            onClick={onViewSpotlight}
            className="px-3 sm:px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-xs sm:text-sm whitespace-nowrap"
          >
            Creator Spotlight
          </button>
          <button
            onClick={onViewMarkets}
            className="hidden sm:inline-flex px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm"
          >
            Market Intelligence
          </button>
          <button
            onClick={onViewSignals}
            className="hidden sm:inline-flex px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm"
          >
            Signal Dashboard
          </button>
          <button
            onClick={onCreateCampaign}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors font-medium text-xs sm:text-sm"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Create New Campaign</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Active Campaigns Table */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg mb-6 sm:mb-8">
        <div className="p-4 sm:p-6 border-b border-slate-800">
          <h3 className="font-semibold">Campaign Overview</h3>
        </div>
        
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="text-sm text-slate-400 border-b border-slate-800">
              <tr>
                <th className="text-left p-4 font-medium">Campaign</th>
                <th className="text-left p-4 font-medium">Artist</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Markets</th>
                <th className="text-left p-4 font-medium">Pages Activated</th>
                <th className="text-left p-4 font-medium">Performance</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {campaigns.map((campaign, index) => (
                <tr key={index} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 font-medium">{campaign.name}</td>
                  <td className="p-4 text-slate-300">{campaign.artist}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      campaign.status === 'Active' 
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="p-4 text-slate-300">{campaign.markets}</td>
                  <td className="p-4 text-slate-300">{campaign.pages}</td>
                  <td className="p-4 text-green-400">{campaign.performance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-slate-800">
          {campaigns.map((campaign, index) => (
            <div key={index} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium mb-1">{campaign.name}</h4>
                  <p className="text-sm text-slate-400">{campaign.artist}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  campaign.status === 'Active' 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                }`}>
                  {campaign.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-slate-500 text-xs">Markets</span>
                  <p className="text-slate-300">{campaign.markets}</p>
                </div>
                <div>
                  <span className="text-slate-500 text-xs">Pages</span>
                  <p className="text-slate-300">{campaign.pages}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-500 text-xs">Performance</span>
                  <p className="text-green-400">{campaign.performance}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Signals Feed */}
      <SignalFeed />
    </div>
  );
}