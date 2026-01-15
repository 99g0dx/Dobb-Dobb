import { useState, useEffect } from 'react';
import { Link as LinkIcon, Loader2, Check, X, AlertCircle, RefreshCw } from 'lucide-react';
import { LinkValidator } from '../services/validation/linkValidator';
import { CompetitorLinksAPI, CompetitorLink } from '../services/api/competitorLinks';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

interface CompetitorLinksStepProps {
  campaignId: string;
  onContinue: () => void;
  onBack: () => void;
}

export function CompetitorLinksStep({
  campaignId,
  onContinue,
  onBack
}: CompetitorLinksStepProps) {
  const [input, setInput] = useState('');
  const [links, setLinks] = useState<CompetitorLink[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'tiktok' | 'youtube' | 'instagram'>('tiktok');

  // Load existing links on mount
  useEffect(() => {
    loadLinks();
  }, [campaignId]);

  // Poll for status updates when scraping
  useEffect(() => {
    const hasProcessing = links.some(l =>
      l.status === 'processing' || l.status === 'pending'
    );

    if (hasProcessing) {
      const stopPolling = CompetitorLinksAPI.pollStatus(campaignId, (updatedLinks) => {
        setLinks(updatedLinks);
      });

      return stopPolling; // Cleanup function
    }
  }, [links, campaignId]);

  const loadLinks = async () => {
    try {
      console.log('[CompetitorLinksStep] Loading links for campaign:', campaignId);
      const data = await CompetitorLinksAPI.getLinks(campaignId);
      console.log('[CompetitorLinksStep] Loaded links:', data);
      console.log('[CompetitorLinksStep] Links count:', data.length);
      setLinks(data);
    } catch (err) {
      console.error('[CompetitorLinksStep] Failed to load links:', err);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);

    try {
      // Parse and validate links
      const parsedLinks = LinkValidator.parseLinks(input);

      if (parsedLinks.length === 0) {
        setError('Please enter at least one link');
        setIsSubmitting(false);
        return;
      }

      // Client-side validation
      const { valid, invalid } = LinkValidator.validateBatch(input);

      if (invalid.length > 0) {
        setError(
          `Invalid links detected: ${invalid.map(r => r.url).slice(0, 2).join(', ')}${invalid.length > 2 ? ` and ${invalid.length - 2} more` : ''}`
        );
        setIsSubmitting(false);
        return;
      }

      // Submit to API
      const result = await CompetitorLinksAPI.addLinks(
        campaignId,
        valid.map(v => v.url)
      );

      // Show results
      if (result.duplicates.length > 0) {
        console.warn('Duplicate links skipped:', result.duplicates);
      }

      if (result.invalid.length > 0) {
        setError(
          `Some links were invalid: ${result.invalid.map(i => i.url).join(', ')}`
        );
      }

      // Clear input and reload
      setInput('');
      await loadLinks();

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add links');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = async (linkId: string) => {
    try {
      await CompetitorLinksAPI.rescrapeLink(linkId);
      await loadLinks();
    } catch (err) {
      console.error('Retry failed:', err);
    }
  };

  const canContinue = links.length === 0 || links.some(l => l.status === 'succeeded');
  const isProcessing = links.some(l => l.status === 'processing' || l.status === 'pending');
  const succeededCount = links.filter(l => l.status === 'succeeded').length;

  const getStatusBadgeClass = (status: CompetitorLink['status']) => {
    switch (status) {
      case 'succeeded':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'failed':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'processing':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'needs_review':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getStatusIcon = (status: CompetitorLink['status']) => {
    switch (status) {
      case 'succeeded':
        return <Check className="w-3 h-3" />;
      case 'failed':
        return <X className="w-3 h-3" />;
      case 'processing':
      case 'pending':
        return <Loader2 className="w-3 h-3 animate-spin" />;
      case 'needs_review':
        return <AlertCircle className="w-3 h-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2">Competitor Links (Optional)</h3>
        <p className="text-sm text-slate-400">
          Add links to competitor content to discover similar creators and analyze their audience.
          We'll scrape these links and find the best creators to target.
        </p>
      </div>

      {/* Platform Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tiktok">TikTok</TabsTrigger>
          <TabsTrigger value="youtube">YouTube</TabsTrigger>
          <TabsTrigger value="instagram">Instagram</TabsTrigger>
        </TabsList>

        <TabsContent value="tiktok" className="space-y-4 mt-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              TikTok Links
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Paste video URLs, user profiles, or sound links. One per line or comma-separated.
            </p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://tiktok.com/@user/video/123&#10;https://tiktok.com/@creator&#10;https://tiktok.com/music/song-name"
              className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm font-mono resize-none"
            />
          </div>
        </TabsContent>

        <TabsContent value="youtube" className="space-y-4 mt-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              YouTube Links
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Paste video URLs, channel links, or shorts. One per line or comma-separated.
            </p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://youtube.com/watch?v=abc123&#10;https://youtube.com/@channel&#10;https://youtube.com/shorts/xyz789"
              className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm font-mono resize-none"
            />
          </div>
        </TabsContent>

        <TabsContent value="instagram" className="space-y-4 mt-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Instagram Links
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Paste reels, posts, or profile links. One per line or comma-separated.
            </p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://instagram.com/reel/abc123&#10;https://instagram.com/p/xyz789&#10;https://instagram.com/creator"
              className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm font-mono resize-none"
            />
          </div>
        </TabsContent>
      </Tabs>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={isSubmitting || !input.trim()}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 font-medium"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Adding Links...
          </>
        ) : (
          <>
            <LinkIcon className="w-4 h-4" />
            Add Links
          </>
        )}
      </button>

      {/* Status Display */}
      {links.length > 0 && (
        <div className="bg-slate-800/50 rounded-lg p-4 space-y-3 border border-slate-700">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-sm">
              Added Links ({links.length})
            </h4>
            {succeededCount > 0 && (
              <span className="text-xs text-green-400">
                {succeededCount} analyzed
              </span>
            )}
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {links.map(link => (
              <div
                key={link.id}
                className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800"
              >
                <div className="flex-1 min-w-0 mr-4">
                  <p className="text-sm truncate font-mono text-slate-300">{link.url}</p>
                  {link.error_message && (
                    <p className="text-xs text-red-400 mt-1">{link.error_message}</p>
                  )}
                  <p className="text-xs text-slate-500 mt-1">
                    Added {new Date(link.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs border flex items-center gap-1 ${getStatusBadgeClass(link.status)}`}>
                    {getStatusIcon(link.status)}
                    {link.status}
                  </span>

                  {link.status === 'failed' && (
                    <button
                      onClick={() => handleRetry(link.id)}
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 px-2 py-1 hover:bg-slate-800 rounded transition-colors"
                      title="Retry scraping"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Retry
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {isProcessing && (
            <div className="flex items-center gap-2 text-sm text-blue-400 pt-2 border-t border-slate-700">
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing competitor content...
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-800">
        <button
          onClick={onBack}
          className="px-6 py-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          Back
        </button>

        <button
          onClick={onContinue}
          disabled={!canContinue}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition-colors font-medium"
        >
          {links.length === 0 ? 'Skip' : 'Continue'}
        </button>
      </div>
    </div>
  );
}
