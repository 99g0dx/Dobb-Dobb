import { useState } from 'react';
import { ChevronLeft, Network, Search, Filter, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface GlobalPageGraphProps {
  onBack: () => void;
  onViewPage: (page: any) => void;
  onBuildRoute: (path: any[]) => void;
}

export function GlobalPageGraph({ onBack, onViewPage, onBuildRoute }: GlobalPageGraphProps) {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [pathMode, setPathMode] = useState(false);
  const [startNode, setStartNode] = useState<string | null>(null);
  const [endNode, setEndNode] = useState<string | null>(null);

  const pages = [
    { 
      id: 'sa-lyric-1', 
      name: '@sa.lyrics.daily', 
      tier: 'Small', 
      region: 'ZA', 
      niche: 'Lyrics',
      followers: '234K',
      cost: '$30-80',
      winRate: 86,
      x: 15, 
      y: 70,
      edges: ['sa-dj-1', 'br-edit-1', 'uk-blog-1'],
    },
    { 
      id: 'sa-dj-1', 
      name: '@dj.cape.town', 
      tier: 'Small', 
      region: 'ZA', 
      niche: 'DJs',
      followers: '67K',
      cost: '$50-100',
      winRate: 78,
      x: 30, 
      y: 50,
      edges: ['uk-blog-1', 'us-curator-1'],
    },
    { 
      id: 'br-edit-1', 
      name: '@love.edits.247', 
      tier: 'Mid', 
      region: 'BR', 
      niche: 'Edits',
      followers: '298K',
      cost: '$80-150',
      winRate: 90,
      x: 35, 
      y: 75,
      edges: ['br-meme-1', 'us-lyric-1'],
    },
    { 
      id: 'uk-blog-1', 
      name: '@afrobeats.uk', 
      tier: 'Mid', 
      region: 'UK', 
      niche: 'Blog',
      followers: '156K',
      cost: '$200-350',
      winRate: 74,
      x: 50, 
      y: 45,
      edges: ['us-curator-1', 'uk-dj-1'],
    },
    { 
      id: 'br-meme-1', 
      name: '@meme.lords.official', 
      tier: 'Big', 
      region: 'BR', 
      niche: 'Memes',
      followers: '1.2M',
      cost: '$150-300',
      winRate: 91,
      x: 55, 
      y: 80,
      edges: ['us-meme-1', 'global-viral-1'],
    },
    { 
      id: 'us-lyric-1', 
      name: '@viral.lyrics.daily', 
      tier: 'Big', 
      region: 'US', 
      niche: 'Lyrics',
      followers: '847K',
      cost: '$300-500',
      winRate: 82,
      x: 60, 
      y: 65,
      edges: ['us-curator-1', 'global-viral-1'],
    },
    { 
      id: 'us-curator-1', 
      name: '@tiktok.tastemaker', 
      tier: 'Mid', 
      region: 'US', 
      niche: 'Curators',
      followers: '521K',
      cost: '$250-450',
      winRate: 88,
      x: 70, 
      y: 50,
      edges: ['us-meme-1', 'global-viral-1'],
    },
    { 
      id: 'uk-dj-1', 
      name: '@dj.soundwaves', 
      tier: 'Mid', 
      region: 'UK', 
      niche: 'DJs',
      followers: '234K',
      cost: '$200-400',
      winRate: 79,
      x: 65, 
      y: 35,
      edges: ['us-curator-1'],
    },
    { 
      id: 'us-meme-1', 
      name: '@viral.moments', 
      tier: 'Big', 
      region: 'US', 
      niche: 'Memes',
      followers: '2.1M',
      cost: '$400-700',
      winRate: 87,
      x: 80, 
      y: 60,
      edges: ['global-viral-1'],
    },
    { 
      id: 'global-viral-1', 
      name: '@global.culture', 
      tier: 'Big', 
      region: 'Global', 
      niche: 'Viral',
      followers: '4.2M',
      cost: '$800-1500',
      winRate: 94,
      x: 92, 
      y: 55,
      edges: [],
    },
  ];

  const shortestPath = [
    { id: 'sa-lyric-1', name: '@sa.lyrics.daily', cost: '$50', timeframe: '0-3 days' },
    { id: 'br-edit-1', name: '@love.edits.247', cost: '$120', timeframe: '3-7 days' },
    { id: 'br-meme-1', name: '@meme.lords.official', cost: '$200', timeframe: '7-14 days' },
    { id: 'us-meme-1', name: '@viral.moments', cost: '$500', timeframe: '14-21 days' },
    { id: 'global-viral-1', name: '@global.culture', cost: '$1000', timeframe: '21-30 days' },
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Big': return '#a855f7'; // purple
      case 'Mid': return '#3b82f6'; // blue
      case 'Small': return '#64748b'; // slate
      default: return '#64748b';
    }
  };

  const getRegionColor = (region: string) => {
    switch (region) {
      case 'ZA': return '#f97316'; // orange
      case 'BR': return '#10b981'; // green
      case 'UK': return '#8b5cf6'; // violet
      case 'US': return '#3b82f6'; // blue
      case 'Global': return '#fbbf24'; // yellow
      default: return '#64748b';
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Network className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
            <h2 className="text-xl sm:text-2xl font-semibold">Global Page Graph</h2>
          </div>
          <p className="text-slate-400 text-sm">
            The living map of cultural influence and attention flow
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPathMode(!pathMode)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors ${
              pathMode
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            <Zap className="w-4 h-4 inline mr-2" />
            {pathMode ? 'Exit Pathfinding' : 'Find Shortest Path'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Graph Visualization */}
        <div className="lg:col-span-8">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-6 h-[400px] sm:h-[500px] lg:h-[700px] relative overflow-hidden">
            {/* SVG Network Graph */}
            <svg className="w-full h-full">
              {/* Draw edges first */}
              {pages.map((page) =>
                page.edges.map((targetId) => {
                  const target = pages.find((p) => p.id === targetId);
                  if (!target) return null;
                  
                  const isInPath = pathMode && startNode === page.id;
                  
                  return (
                    <line
                      key={`${page.id}-${targetId}`}
                      x1={`${page.x}%`}
                      y1={`${page.y}%`}
                      x2={`${target.x}%`}
                      y2={`${target.y}%`}
                      stroke={isInPath ? '#3b82f6' : '#334155'}
                      strokeWidth={isInPath ? '3' : '1.5'}
                      strokeOpacity={isInPath ? '0.8' : '0.3'}
                      markerEnd="url(#arrowhead)"
                    />
                  );
                })
              )}
              
              {/* Arrow marker definition */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#334155" opacity="0.5" />
                </marker>
              </defs>

              {/* Draw nodes */}
              {pages.map((page) => {
                const isSelected = selectedNode === page.id;
                const isStart = startNode === page.id;
                const isEnd = endNode === page.id;
                
                return (
                  <g key={page.id}>
                    {/* Outer glow for selected */}
                    {(isSelected || isStart || isEnd) && (
                      <circle
                        cx={`${page.x}%`}
                        cy={`${page.y}%`}
                        r="25"
                        fill={isStart ? '#10b981' : isEnd ? '#f97316' : '#3b82f6'}
                        opacity="0.2"
                      />
                    )}
                    
                    {/* Main node */}
                    <circle
                      cx={`${page.x}%`}
                      cy={`${page.y}%`}
                      r={page.tier === 'Big' ? '16' : page.tier === 'Mid' ? '12' : '8'}
                      fill={getTierColor(page.tier)}
                      stroke={getRegionColor(page.region)}
                      strokeWidth="2"
                      className="cursor-pointer transition-all hover:opacity-80"
                      onClick={() => {
                        if (pathMode) {
                          if (!startNode) setStartNode(page.id);
                          else if (!endNode && page.id !== startNode) setEndNode(page.id);
                          else {
                            setStartNode(null);
                            setEndNode(null);
                          }
                        } else {
                          setSelectedNode(page.id);
                          onViewPage(page);
                        }
                      }}
                    />
                    
                    {/* Win rate indicator */}
                    <circle
                      cx={`${page.x}%`}
                      cy={`${page.y}%`}
                      r={page.tier === 'Big' ? '20' : page.tier === 'Mid' ? '16' : '12'}
                      fill="none"
                      stroke={page.winRate > 85 ? '#10b981' : page.winRate > 70 ? '#3b82f6' : '#64748b'}
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-slate-800/90 border border-slate-700 rounded-lg p-3 sm:p-4 backdrop-blur-sm max-w-[200px] sm:max-w-none">
              <div className="text-xs font-medium text-slate-400 mb-2 sm:mb-3">Graph Legend</div>
              
              <div className="space-y-1.5 sm:space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-purple-500" />
                  <span className="text-slate-300 text-xs">Big Tier (500K+)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-blue-500" />
                  <span className="text-slate-300 text-xs">Mid Tier (100K-500K)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-500" />
                  <span className="text-slate-300 text-xs">Small Tier (&lt;100K)</span>
                </div>
              </div>

              <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-slate-700 space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-orange-500" />
                  <span className="text-slate-300 text-xs">South Africa</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-green-500" />
                  <span className="text-slate-300 text-xs">Brazil</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-violet-500" />
                  <span className="text-slate-300 text-xs">United Kingdom</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-blue-500" />
                  <span className="text-slate-300 text-xs">United States</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4">
          {!pathMode ? (
            /* Node Details */
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
              <h3 className="font-semibold mb-4">Network Analysis</h3>
              
              <div className="space-y-4 text-sm">
                <div className="p-3 bg-slate-800/50 rounded-lg">
                  <div className="text-slate-400 mb-1">Total Pages in Graph</div>
                  <div className="text-2xl font-semibold">{pages.length}</div>
                </div>

                <div className="p-3 bg-slate-800/50 rounded-lg">
                  <div className="text-slate-400 mb-1">Total Influence Edges</div>
                  <div className="text-2xl font-semibold">
                    {pages.reduce((sum, page) => sum + page.edges.length, 0)}
                  </div>
                </div>

                <div className="p-3 bg-slate-800/50 rounded-lg">
                  <div className="text-slate-400 mb-1">Avg Path to Viral</div>
                  <div className="text-2xl font-semibold">4.2 hops</div>
                </div>

                <div className="p-3 bg-slate-800/50 rounded-lg">
                  <div className="text-slate-400 mb-1">Fastest Route</div>
                  <div className="text-2xl font-semibold">21 days</div>
                  <div className="text-xs text-slate-500 mt-1">ZA → BR → US → Global</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <div className="text-sm font-medium text-slate-400 mb-3">Most Connected Pages</div>
                <div className="space-y-2">
                  {pages
                    .sort((a, b) => b.edges.length - a.edges.length)
                    .slice(0, 5)
                    .map((page) => (
                      <div key={page.id} className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">{page.name}</span>
                        <span className="text-blue-400">{page.edges.length} edges</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            /* Pathfinding Results */
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
              <h3 className="font-semibold mb-4">Shortest Path: SA → Global Viral</h3>
              
              {startNode && endNode ? (
                <>
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-slate-400">Total Cost</span>
                      <span className="font-semibold text-green-400">$1,870</span>
                    </div>
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-slate-400">Timeframe</span>
                      <span className="font-semibold text-blue-400">21-30 days</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Success Probability</span>
                      <span className="font-semibold text-purple-400">78%</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {shortestPath.map((node, index) => (
                      <div key={node.id}>
                        <div className="bg-slate-800/50 rounded-lg p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="text-sm font-medium">{node.name}</div>
                              <div className="text-xs text-slate-400">{node.timeframe}</div>
                            </div>
                            <div className="text-sm text-green-400">{node.cost}</div>
                          </div>
                        </div>
                        
                        {index < shortestPath.length - 1 && (
                          <div className="flex justify-center py-1">
                            <ArrowRight className="w-4 h-4 text-slate-600" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onBuildRoute(shortestPath)}
                    className="w-full mt-6 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    Build Campaign from Path
                  </button>
                </>
              ) : (
                <div className="text-sm text-slate-400 text-center py-8">
                  <Network className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                  <p className="mb-2">Click a node to set start point</p>
                  <p>Then click another to find the optimal path</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}