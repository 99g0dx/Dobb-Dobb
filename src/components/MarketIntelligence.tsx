import { useState } from 'react';
import { ChevronLeft, TrendingUp, DollarSign, Target, Music } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';
import { useAppStore } from '../store/useAppStore';

interface MarketIntelligenceProps {
  onBack: () => void;
}

export function MarketIntelligence({ onBack }: MarketIntelligenceProps) {
  const { marketIntelligence: markets } = useAppStore();
  const [compareMode, setCompareMode] = useState(false);
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(['US', 'BR']);

  const toggleMarketSelection = (code: string) => {
    if (selectedMarkets.includes(code)) {
      if (selectedMarkets.length > 1) {
        setSelectedMarkets(selectedMarkets.filter(m => m !== code));
      }
    } else {
      setSelectedMarkets([...selectedMarkets, code]);
    }
  };

  const getSelectedMarketData = () => {
    return markets.filter(m => selectedMarkets.includes(m.code));
  };

  return (
    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-4 sm:mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm sm:text-base">Back to Dashboard</span>
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">Market Intelligence System</h2>
          <p className="text-slate-400 text-sm">
            Strategic market analysis and cost-impact modeling
          </p>
        </div>

        <button
          onClick={() => setCompareMode(!compareMode)}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            compareMode
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          {compareMode ? 'Exit Compare Mode' : 'Compare Markets'}
        </button>
      </div>

      {/* Market Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {markets.map((market) => (
          <div
            key={market.code}
            className={`bg-slate-900/50 border-2 rounded-lg p-6 transition-all ${
              compareMode && selectedMarkets.includes(market.code)
                ? 'border-blue-500'
                : 'border-slate-800 hover:border-slate-700'
            } ${compareMode ? 'cursor-pointer' : ''}`}
            onClick={() => compareMode && toggleMarketSelection(market.code)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-semibold">{market.code}</h3>
                  <span className="text-sm text-slate-400">{market.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded border ${
                  market.role === 'Cheap Volume'
                    ? 'bg-green-500/10 text-green-400 border-green-500/20'
                    : market.role === 'Tastemaker'
                    ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                    : market.role === 'Early Adoption'
                    ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                    : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                }`}>
                  {market.role}
                </span>
              </div>
              <ConfidenceIndicator value={market.dataConfidence} size="sm" />
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center gap-1 mb-1">
                  <DollarSign className="w-3 h-3 text-slate-500" />
                  <span className="text-xs text-slate-500">Avg Cost</span>
                </div>
                <div className="text-sm font-medium">{market.avgCostPerPost}</div>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center gap-1 mb-1">
                  <TrendingUp className="w-3 h-3 text-slate-500" />
                  <span className="text-xs text-slate-500">Avg Views</span>
                </div>
                <div className="text-sm font-medium">{market.avgViewsPerPost}</div>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="flex items-center gap-1 mb-1">
                  <Target className="w-3 h-3 text-slate-500" />
                  <span className="text-xs text-slate-500">Break Time</span>
                </div>
                <div className="text-sm font-medium">{market.breakTimeframe}</div>
              </div>
            </div>

            {/* Cost vs Impact */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">Cost vs Impact Ratio</span>
                <span className="text-sm font-medium text-blue-400">{market.costVsImpact.ratio}x</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className={`px-2 py-0.5 rounded ${
                  market.costVsImpact.cost === 'Very Low' || market.costVsImpact.cost === 'Low'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-orange-500/10 text-orange-400'
                }`}>
                  Cost: {market.costVsImpact.cost}
                </span>
                <span>→</span>
                <span className={`px-2 py-0.5 rounded ${
                  market.costVsImpact.impact === 'High'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-blue-500/10 text-blue-400'
                }`}>
                  Impact: {market.costVsImpact.impact}
                </span>
              </div>
            </div>

            {/* Typical Formats */}
            <div className="mb-4">
              <span className="text-xs text-slate-400 block mb-2">Typical Formats</span>
              <div className="flex flex-wrap gap-1">
                {market.typicalFormats.map((format, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-slate-800 rounded">
                    {format}
                  </span>
                ))}
              </div>
            </div>

            {/* Genres */}
            <div>
              <span className="text-xs text-slate-400 block mb-2">
                <Music className="w-3 h-3 inline mr-1" />
                Genres That Break
              </span>
              <div className="flex flex-wrap gap-1">
                {market.genres.map((genre, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-slate-700 rounded">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison View */}
      {compareMode && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
          <h3 className="font-semibold mb-4">Market Comparison</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-800">
                <tr className="text-sm text-slate-400">
                  <th className="text-left p-3 font-medium">Metric</th>
                  {getSelectedMarketData().map(market => (
                    <th key={market.code} className="text-left p-3 font-medium">{market.code}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-slate-800/50">
                  <td className="p-3 text-slate-400">Market Role</td>
                  {getSelectedMarketData().map(market => (
                    <td key={market.code} className="p-3">{market.role}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/50">
                  <td className="p-3 text-slate-400">Avg Cost Per Post</td>
                  {getSelectedMarketData().map(market => (
                    <td key={market.code} className="p-3">{market.avgCostPerPost}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/50">
                  <td className="p-3 text-slate-400">Avg Views Per Post</td>
                  {getSelectedMarketData().map(market => (
                    <td key={market.code} className="p-3 text-green-400">{market.avgViewsPerPost}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/50">
                  <td className="p-3 text-slate-400">Cost/Impact Ratio</td>
                  {getSelectedMarketData().map(market => (
                    <td key={market.code} className="p-3 text-blue-400">{market.costVsImpact.ratio}x</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/50">
                  <td className="p-3 text-slate-400">Break Timeframe</td>
                  {getSelectedMarketData().map(market => (
                    <td key={market.code} className="p-3">{market.breakTimeframe}</td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/50">
                  <td className="p-3 text-slate-400">Data Confidence</td>
                  {getSelectedMarketData().map(market => (
                    <td key={market.code} className="p-3">
                      <ConfidenceIndicator value={market.dataConfidence} size="sm" />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}