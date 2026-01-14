import { ExternalLink, TrendingUp } from 'lucide-react';
import type { CompetitorTarget } from '../services/api/competitorLinks';

interface CompetitorTargetCardProps {
  creator: CompetitorTarget;
  onAddToCampaign?: (creatorId: string) => void;
}

export function CompetitorTargetCard({ creator, onAddToCampaign }: CompetitorTargetCardProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Big':
        return 'text-purple-400 border-purple-500/20 bg-purple-500/10';
      case 'Mid':
        return 'text-blue-400 border-blue-500/20 bg-blue-500/10';
      case 'Small':
        return 'text-slate-400 border-slate-500/20 bg-slate-500/10';
      default:
        return 'text-slate-400 border-slate-500/20 bg-slate-500/10';
    }
  };

  const formatFollowerCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'tiktok':
        return 'text-pink-400 border-pink-500/20 bg-pink-500/10';
      case 'youtube':
        return 'text-red-400 border-red-500/20 bg-red-500/10';
      case 'instagram':
        return 'text-orange-400 border-orange-500/20 bg-orange-500/10';
      default:
        return 'text-slate-400 border-slate-500/20 bg-slate-500/10';
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 hover:border-slate-700 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-slate-100 truncate">
            {creator.handle}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {formatFollowerCount(creator.follower_count)} followers
          </p>
        </div>

        {/* Platform Badge */}
        <span className={`px-2 py-1 rounded text-xs border capitalize ${getPlatformColor(creator.platform)}`}>
          {creator.platform}
        </span>
      </div>

      {/* Niche and Tier */}
      <div className="flex items-center gap-2 mb-3">
        <span className="px-2 py-1 rounded text-xs bg-slate-800 text-slate-300 border border-slate-700 capitalize">
          {creator.primary_niche}
        </span>
        <span className={`px-2 py-1 rounded text-xs border ${getTierColor(creator.tier)}`}>
          {creator.tier}
        </span>
      </div>

      {/* Score Display */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">Overall Score</span>
          <span className="text-sm font-semibold text-slate-200">
            {creator.overall_score.toFixed(1)}
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full transition-all"
            style={{ width: `${creator.overall_score}%` }}
          />
        </div>
      </div>

      {/* Sub-scores */}
      <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Engagement</span>
          <span className="text-slate-300">{creator.engagement_score.toFixed(0)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Reach</span>
          <span className="text-slate-300">{creator.reach_score.toFixed(0)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Recency</span>
          <span className="text-slate-300">{creator.recency_score.toFixed(0)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Consistency</span>
          <span className="text-slate-300">{creator.consistency_score.toFixed(0)}</span>
        </div>
      </div>

      {/* Evidence */}
      {creator.top_posts.length > 0 && (
        <div className="border-t border-slate-800 pt-3 mb-3">
          <p className="text-xs text-slate-500 mb-2">Top Post Evidence:</p>
          <div className="bg-slate-800/50 rounded p-2">
            <p className="text-xs text-slate-400 truncate mb-1">
              {creator.top_posts[0].caption}
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>{formatFollowerCount(creator.top_posts[0].view_count)} views</span>
              <span>{creator.top_posts[0].engagement_rate.toFixed(1)}% engagement</span>
            </div>
          </div>
        </div>
      )}

      {/* Classification Evidence Tags */}
      {creator.classification_evidence.hashtags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {creator.classification_evidence.hashtags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-xs text-slate-500 bg-slate-800/50 px-2 py-0.5 rounded">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2">
        {onAddToCampaign && (
          <button
            onClick={() => onAddToCampaign(creator.id)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-2 rounded transition-colors flex items-center justify-center gap-1"
          >
            <TrendingUp className="w-3 h-3" />
            Add to Campaign
          </button>
        )}

        {creator.top_posts.length > 0 && (
          <a
            href={`#post-${creator.top_posts[0].external_id}`}
            className="text-slate-400 hover:text-slate-200 transition-colors p-2"
            title="View evidence"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
}
