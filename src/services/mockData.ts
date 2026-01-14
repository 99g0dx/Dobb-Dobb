import { Music2, Radio, TrendingUp, Globe } from 'lucide-react';

export const MOCK_METRICS = [
  {
    label: 'TikTok Sound Uses',
    value: '127.4K',
    change: '+23.5%',
    trend: 'up' as const,
    icon: Music2,
    confidence: 0.94,
    dataFreshness: '2m ago',
  },
  {
    label: 'Shazams',
    value: '45.2K',
    change: '+18.2%',
    trend: 'up' as const,
    icon: Radio,
    confidence: 0.89,
    dataFreshness: '5m ago',
  },
  {
    label: 'Reposts',
    value: '892',
    change: '+31.4%',
    trend: 'up' as const,
    icon: TrendingUp,
    confidence: 0.98,
    dataFreshness: '1m ago',
  },
  {
    label: 'Regional Penetration',
    value: '23',
    change: '+4 markets',
    trend: 'up' as const,
    icon: Globe,
    confidence: 0.91,
    dataFreshness: '3m ago',
  },
];

export const MOCK_CAMPAIGNS = [
  {
    id: '1',
    name: 'Summer Vibes',
    artist: 'Luna Martinez',
    status: 'Active',
    markets: 'US, UK, BR, ZA',
    pages: '247 / 300',
    performance: '+312% engagement',
  },
  {
    id: '2',
    name: 'Heartbreak Anthem',
    artist: 'The Echoes',
    status: 'Discovery',
    markets: 'US, CA, AU',
    pages: '89 / 150',
    performance: '+156% engagement',
  },
  {
    id: '3',
    name: 'Night Drive',
    artist: 'Neon Dreams',
    status: 'Active',
    markets: 'US, UK, DE, FR',
    pages: '412 / 450',
    performance: '+428% engagement',
  },
];

export const AVAILABLE_ARTISTS = [
  'The Weeknd', 'Dua Lipa', 'Bruno Mars', 'Ariana Grande', 
  'Drake', 'Taylor Swift', 'Post Malone', 'Billie Eilish'
];

export const AVAILABLE_MARKETS = [
  { code: 'US', name: 'United States', label: 'Validation' },
  { code: 'UK', name: 'United Kingdom', label: 'Tastemaker' },
  { code: 'BR', name: 'Brazil', label: 'Cheap Volume' },
  { code: 'ZA', name: 'South Africa', label: 'Early Adoption' },
  { code: 'CA', name: 'Canada', label: 'Validation' },
  { code: 'AU', name: 'Australia', label: 'Tastemaker' },
  { code: 'DE', name: 'Germany', label: 'Tastemaker' },
  { code: 'FR', name: 'France', label: 'Tastemaker' },
];

export const MOCK_PAGES = [
  { id: '1', name: 'viral.lyrics.daily', platform: 'TikTok', followers: '847K', tier: 'Big', niche: 'Lyrics', region: 'US', confidence: 94 },
  { id: '2', name: 'love.quotes.vibe', platform: 'Instagram', followers: '521K', tier: 'Mid', niche: 'Hustle', region: 'UK', confidence: 89 },
  { id: '3', name: 'dj.soundwaves', platform: 'DJ', followers: '234K', tier: 'Mid', niche: 'DJs', region: 'ZA', confidence: 91 },
  { id: '4', name: 'meme.lords.official', platform: 'TikTok', followers: '1.2M', tier: 'Big', niche: 'Memes', region: 'BR', confidence: 87 },
  { id: '5', name: 'gym.motivation.hub', platform: 'Instagram', followers: '412K', tier: 'Mid', niche: 'Gym', region: 'US', confidence: 92 },
  { id: '6', name: 'fashion.edits.pro', platform: 'TikTok', followers: '673K', tier: 'Big', niche: 'Fashion', region: 'UK', confidence: 88 },
  { id: '7', name: 'lyric.video.maker', platform: 'TikTok', followers: '156K', tier: 'Small', niche: 'Lyrics', region: 'CA', confidence: 85 },
  { id: '8', name: 'edm.blogspot', platform: 'Blog', followers: '89K', tier: 'Small', niche: 'Edits', region: 'AU', confidence: 82 },
  { id: '9', name: 'love.edits.247', platform: 'Instagram', followers: '298K', tier: 'Mid', niche: 'Love', region: 'BR', confidence: 90 },
  { id: '10', name: 'dj.cape.town', platform: 'DJ', followers: '67K', tier: 'Small', niche: 'DJs', region: 'ZA', confidence: 86 },
];

export const STRATEGY_DATA = {
  contentCreatorsByNiche: {
    hustle: {
      big: ['@entrepreneur.daily (1.2M)', '@hustlehard.official (890K)'],
      mid: ['@grind.mentality (412K)', '@rise.and.hustle (287K)'],
      small: ['@daily.motivation.co (89K)', '@hustle.vibes (56K)'],
    },
    love: {
      big: ['@love.quotes.vibe (1.5M)', '@relationship.goals (1.1M)'],
      mid: ['@couple.vibes.daily (521K)', '@love.edits.247 (298K)'],
      small: ['@romance.clips (112K)', '@love.aesthetic (78K)'],
    },
    fashion: {
      big: ['@fashion.edits.pro (673K)', '@style.official (845K)'],
      mid: ['@outfit.inspo (334K)', '@fashion.trend (256K)'],
      small: ['@style.edit.daily (91K)', '@fashion.vibes (67K)'],
    },
    gym: {
      big: ['@gym.motivation.hub (412K)', '@fitness.grind (567K)'],
      mid: ['@workout.beast (298K)', '@gym.rat.official (223K)'],
      small: ['@lift.heavy.co (87K)', '@muscle.mindset (62K)'],
    },
    edits: {
      big: ['@viral.edits.hq (923K)', '@edit.master.pro (756K)'],
      mid: ['@aesthetic.edits (401K)', '@smooth.transitions (312K)'],
      small: ['@edit.daily.clips (134K)', '@visual.vibes (89K)'],
    },
    memes: {
      big: ['@meme.lords.official (1.2M)', '@viral.memes.247 (987K)'],
      mid: ['@daily.meme.fix (445K)', '@meme.central (378K)'],
      small: ['@meme.page.co (156K)', '@funny.clips.daily (98K)'],
    },
  },
  djStrategy: [
    { tier: 'Small', purpose: 'Test', examples: ['@dj.local.vibes', '@club.sounds.sa', '@dj.underground'] },
    { tier: 'Mid', purpose: 'Compete', examples: ['@dj.soundwaves', '@club.anthems', '@dj.prime.time'] },
    { tier: 'Big', purpose: 'Amplify', examples: ['@dj.mustard', '@dj.khaled.official', '@dj.worldwide'] },
  ],
  memeFormats: [
    { type: 'POV Format', example: 'POV: You finally confess your feelings', engagement: 'High' },
    { type: 'Before/After', example: 'Me before vs after hearing this song', engagement: 'Medium' },
    { type: 'Relatable Moment', example: 'When this song comes on at 3am', engagement: 'High' },
    { type: 'Transition', example: 'Glow up transformation with this sound', engagement: 'Very High' },
  ],
  coverStrategy: [
    { instrument: 'Piano', pages: ['@piano.covers.daily', '@keys.and.feels', '@piano.aesthetic'] },
    { instrument: 'Guitar', pages: ['@acoustic.vibes.co', '@guitar.covers.official', '@strings.and.soul'] },
    { instrument: 'Violin', pages: ['@violin.renditions', '@strings.emotion', '@classical.meets.pop'] },
    { instrument: 'Remix DJs', pages: ['@remix.culture', '@dj.bootleg.king', '@unofficial.remixes'] },
  ],
  southAfricaStrategy: {
    lyricPages: ['@sa.lyrics.daily (234K)', '@mzansi.lyrics.official (178K)', '@cape.town.lyrics (89K)'],
    djs: ['@dj.cape.town (67K)', '@sa.club.anthems (112K)', '@dj.johannesburg (93K)'],
    tiktok: ['@mzansi.vibes (156K)', '@sa.trends.daily (134K)', '@south.african.sounds (98K)'],
  }
};

export const MOCK_SIGNALS = [
  {
    id: '1',
    type: 'repost',
    page: '@viral.lyrics.daily',
    timestamp: '2 hours ago',
    metric: 'engagement',
    impact: '+12.4K views',
    confidence: 0.94,
    action: 'amplify',
    region: 'US',
    performanceChange: '+234%',
    status: 'active' as const,
  },
  {
    id: '2',
    type: 'shazam',
    page: null,
    timestamp: '4 hours ago',
    metric: 'discovery',
    impact: '+892 shazams',
    confidence: 0.88,
    action: null,
    region: 'BR',
    performanceChange: '+156%',
    status: 'active' as const,
  },
  {
    id: '3',
    type: 'sound_use',
    page: '@meme.lords.official',
    timestamp: '6 hours ago',
    metric: 'virality',
    impact: '+5.2K sound uses',
    confidence: 0.91,
    action: 'amplify',
    region: 'UK',
    performanceChange: '+421%',
    status: 'active' as const,
  },
  {
    id: '4',
    type: 'engagement_drop',
    page: '@fashion.edits.pro',
    timestamp: '8 hours ago',
    metric: 'engagement',
    impact: '-23% engagement',
    confidence: 0.76,
    action: 'pause',
    region: 'ZA',
    performanceChange: '-23%',
    status: 'active' as const,
  },
];

export const MARKET_INTELLIGENCE_DATA = [
  {
    code: 'US',
    name: 'United States',
    role: 'Validation',
    costVsImpact: { cost: 'High', impact: 'High', ratio: 0.85 },
    typicalFormats: ['Lyric videos', 'Dance challenges', 'POV memes'],
    genres: ['Pop', 'Hip-Hop', 'R&B'],
    dataConfidence: 0.96,
    avgCostPerPost: '$250-500',
    avgViewsPerPost: '420K',
    breakTimeframe: '14-21 days',
  },
  {
    code: 'BR',
    name: 'Brazil',
    role: 'Cheap Volume',
    costVsImpact: { cost: 'Low', impact: 'High', ratio: 1.42 },
    typicalFormats: ['Lyric pages', 'Dance videos', 'Edits'],
    genres: ['Pop', 'Funk', 'Electronic'],
    dataConfidence: 0.91,
    avgCostPerPost: '$50-150',
    avgViewsPerPost: '680K',
    breakTimeframe: '7-14 days',
  },
  {
    code: 'UK',
    name: 'United Kingdom',
    role: 'Tastemaker',
    costVsImpact: { cost: 'High', impact: 'Medium', ratio: 0.72 },
    typicalFormats: ['DJ sets', 'Reaction videos', 'Aesthetic edits'],
    genres: ['Electronic', 'UK Drill', 'Indie'],
    dataConfidence: 0.89,
    avgCostPerPost: '$200-400',
    avgViewsPerPost: '290K',
    breakTimeframe: '21-30 days',
  },
  {
    code: 'ZA',
    name: 'South Africa',
    role: 'Early Adoption',
    costVsImpact: { cost: 'Very Low', impact: 'Medium', ratio: 1.68 },
    typicalFormats: ['Lyric pages', 'Amapiano remixes', 'DJ clips'],
    genres: ['Amapiano', 'House', 'Afrobeats'],
    dataConfidence: 0.78,
    avgCostPerPost: '$30-80',
    avgViewsPerPost: '180K',
    breakTimeframe: '5-10 days',
  },
];
