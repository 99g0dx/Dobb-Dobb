import { Check, X } from 'lucide-react';

interface PageCardProps {
  page: {
    id: string;
    name: string;
    platform: string;
    followers: string;
    tier: string;
    niche: string;
    region: string;
    confidence: number;
  };
  isApproved: boolean;
  onToggleApproval: () => void;
}

export function PageCard({ page, isApproved, onToggleApproval }: PageCardProps) {
  return (
    <div className={`bg-slate-800/50 border-2 rounded-lg p-4 transition-all ${
      isApproved 
        ? 'border-green-500/50 bg-green-500/5' 
        : 'border-slate-700 hover:border-slate-600'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-medium mb-1">@{page.name}</h4>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="px-2 py-0.5 bg-slate-700 rounded">{page.platform}</span>
            <span>{page.followers} followers</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleApproval}
            className={`p-1.5 rounded transition-colors ${
              isApproved
                ? 'bg-green-500 text-white'
                : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
            }`}
          >
            {isApproved ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xs px-2 py-1 rounded ${
          page.tier === 'Big' 
            ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
            : page.tier === 'Mid'
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
            : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
        }`}>
          {page.tier}
        </span>
        <span className="text-xs px-2 py-1 bg-slate-700 rounded">
          {page.niche}
        </span>
        <span className="text-xs px-2 py-1 bg-slate-700 rounded">
          {page.region}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">Confidence</span>
        <div className="flex items-center gap-2">
          <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${page.confidence}%` }}
            />
          </div>
          <span className="text-xs text-slate-400">{page.confidence}%</span>
        </div>
      </div>
    </div>
  );
}
