import { LucideIcon, ArrowUpRight, ArrowDownRight, AlertCircle } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
  confidence?: number;
  dataFreshness?: string;
}

export function MetricCard({ label, value, change, trend, icon: Icon, confidence = 1, dataFreshness }: MetricCardProps) {
  const getConfidenceColor = () => {
    if (confidence >= 0.9) return 'text-green-400';
    if (confidence >= 0.7) return 'text-yellow-400';
    return 'text-orange-400';
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-6 hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="p-1.5 sm:p-2 bg-slate-800 rounded-lg">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
        </div>
        <div className={`flex items-center gap-1 text-xs sm:text-sm ${
          trend === 'up' ? 'text-green-400' : 'text-red-400'
        }`}>
          {trend === 'up' ? (
            <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
          ) : (
            <ArrowDownRight className="w-3 h-3 sm:w-4 sm:h-4" />
          )}
          <span>{change}</span>
        </div>
      </div>
      
      <div className="text-2xl sm:text-3xl font-semibold mb-1">{value}</div>
      <div className="text-xs sm:text-sm text-slate-400 mb-2 sm:mb-3">{label}</div>

      {/* Data Confidence & Freshness */}
      <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-slate-800">
        <div className="flex items-center gap-1">
          <div className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${getConfidenceColor()}`} />
          <span className="text-xs text-slate-500">
            {Math.round(confidence * 100)}% confidence
          </span>
        </div>
        {dataFreshness && (
          <span className="text-xs text-slate-500">{dataFreshness}</span>
        )}
      </div>
    </div>
  );
}