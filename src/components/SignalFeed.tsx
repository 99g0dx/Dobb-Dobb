import { Radio, Users, Disc3, TrendingUp } from 'lucide-react';

export function SignalFeed() {
  const signals = [
    {
      type: 'DJ Break',
      icon: Radio,
      title: 'DJ Mustard broke "Summer Vibes" at Club XYZ',
      time: '2 hours ago',
      metadata: 'Los Angeles • 2.5K attendees',
    },
    {
      type: 'Page Repost',
      icon: Users,
      title: '@viral.lyrics.daily reposted "Heartbreak Anthem"',
      time: '4 hours ago',
      metadata: '847K followers • 12.4K likes already',
    },
    {
      type: 'Playlist Add',
      icon: Disc3,
      title: 'Added to "New Music Friday" (Spotify)',
      time: '6 hours ago',
      metadata: '3.2M followers • 450K playlist reach',
    },
    {
      type: 'Trend Spike',
      icon: TrendingUp,
      title: 'TikTok usage spike detected in Brazil',
      time: '8 hours ago',
      metadata: '+234% in last 24h • 12.4K new videos',
    },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg">
      <div className="p-6 border-b border-slate-800">
        <h3 className="font-semibold">Recent Signals</h3>
        <p className="text-sm text-slate-400 mt-1">
          Live updates on page activity, DJ breaks, and trend spikes
        </p>
      </div>
      
      <div className="divide-y divide-slate-800">
        {signals.map((signal, index) => (
          <div key={index} className="p-4 hover:bg-slate-800/30 transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-slate-800 rounded-lg">
                <signal.icon className="w-5 h-5 text-blue-400" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wide">
                      {signal.type}
                    </span>
                    <p className="text-sm font-medium mt-1">{signal.title}</p>
                  </div>
                  <span className="text-xs text-slate-500">{signal.time}</span>
                </div>
                <p className="text-xs text-slate-400">{signal.metadata}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
