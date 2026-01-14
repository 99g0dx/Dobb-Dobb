import type { CompetitorTarget } from '../services/api/competitorLinks';

interface CreatorChipProps {
  creator: CompetitorTarget;
}

export function CreatorChip({ creator }: CreatorChipProps) {
  const formatFollowerCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Big':
        return 'border-purple-500/30 bg-purple-500/10 text-purple-300';
      case 'Mid':
        return 'border-blue-500/30 bg-blue-500/10 text-blue-300';
      case 'Small':
        return 'border-slate-500/30 bg-slate-500/10 text-slate-300';
      default:
        return 'border-slate-500/30 bg-slate-500/10 text-slate-300';
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded border text-xs ${getTierColor(creator.tier)} hover:brightness-110 transition-all cursor-pointer group`}
      title={`Score: ${creator.overall_score.toFixed(1)} | ${creator.primary_niche} | ${creator.platform}`}
    >
      <span className="font-medium">{creator.handle}</span>
      <span className="text-[10px] opacity-70">
        ({formatFollowerCount(creator.follower_count)})
      </span>

      {/* Show score on hover */}
      <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity ml-0.5 font-semibold">
        {creator.overall_score.toFixed(0)}
      </span>
    </div>
  );
}
