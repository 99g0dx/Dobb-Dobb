import { useState, useEffect } from 'react';
import { X, Check, ChevronRight } from 'lucide-react';
import { AVAILABLE_ARTISTS, AVAILABLE_MARKETS } from '../services/mockData';
import { useAppStore } from '../store/useAppStore';
import { CompetitorLinksStep } from './CompetitorLinksStep';

interface CampaignIntakeProps {
  onComplete: (data: any) => void;
  onCancel: () => void;
}

type Step = 1 | 2 | 3 | 4;

export function CampaignIntake({ onComplete, onCancel }: CampaignIntakeProps) {
  const { addCampaign } = useAppStore();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [campaignId, setCampaignId] = useState<string>('');
  const [formData, setFormData] = useState({
    artistName: '',
    songName: '',
    similarArtists: [] as string[],
    theme: '',
    mood: '',
    releaseDate: '',
    markets: [] as string[],
  });

  // Ensure campaignId exists when reaching Step 3
  useEffect(() => {
    if (currentStep === 3 && !campaignId) {
      const newCampaignId = Math.random().toString(36).substr(2, 9);
      setCampaignId(newCampaignId);
      console.log('[CampaignIntake] Generate campaignId:', newCampaignId);
    }
  }, [currentStep, campaignId]);

  const toggleArtist = (artist: string) => {
    setFormData(prev => ({
      ...prev,
      similarArtists: prev.similarArtists.includes(artist)
        ? prev.similarArtists.filter(a => a !== artist)
        : [...prev.similarArtists, artist]
    }));
  };

  const toggleMarket = (code: string) => {
    setFormData(prev => ({
      ...prev,
      markets: prev.markets.includes(code)
        ? prev.markets.filter(m => m !== code)
        : [...prev.markets, code]
    }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((currentStep + 1) as Step);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step);
    }
  };

  const handleLaunch = () => {
    addCampaign({
      name: formData.songName || 'Untitled Campaign',
      artist: formData.artistName || 'Unknown Artist',
      markets: formData.markets.join(', '),
    });
    onComplete(formData);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Progress Indicator */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 transition-colors ${
                currentStep >= step
                  ? 'border-blue-500 bg-blue-500 text-white'
                  : 'border-slate-700 bg-slate-900 text-slate-500'
              }`}>
                {currentStep > step ? (
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <span className="text-sm sm:text-base">{step}</span>
                )}
              </div>
              {step < 4 && (
                <div className={`flex-1 h-0.5 mx-2 sm:mx-4 transition-colors ${
                  currentStep > step ? 'bg-blue-500' : 'bg-slate-800'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between text-xs sm:text-sm">
          <span className={currentStep >= 1 ? 'text-blue-400' : 'text-slate-500'}>
            Song Context
          </span>
          <span className={currentStep >= 2 ? 'text-blue-400' : 'text-slate-500'}>
            Markets
          </span>
          <span className={currentStep >= 3 ? 'text-blue-400' : 'text-slate-500'}>
            Competitor Links
          </span>
          <span className={currentStep >= 4 ? 'text-blue-400' : 'text-slate-500'}>
            Review & Launch
          </span>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 sm:p-8">
        {/* Step 1: Song Context */}
        {currentStep === 1 && (
          <div className="space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Song Context</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Artist Name</label>
                <input
                  type="text"
                  value={formData.artistName}
                  onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
                  placeholder="Enter artist name"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Song Name</label>
                <input
                  type="text"
                  value={formData.songName}
                  onChange={(e) => setFormData({ ...formData, songName: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
                  placeholder="Enter song name"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Similar Artists</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {AVAILABLE_ARTISTS.map((artist) => (
                  <button
                    key={artist}
                    onClick={() => toggleArtist(artist)}
                    className={`px-3 sm:px-4 py-2 sm:py-3 rounded-lg border-2 text-xs sm:text-sm transition-colors ${
                      formData.similarArtists.includes(artist)
                        ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                        : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {artist}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Theme</label>
                <input
                  type="text"
                  value={formData.theme}
                  onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
                  placeholder="e.g., Summer, Love, Party"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Mood</label>
                <input
                  type="text"
                  value={formData.mood}
                  onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
                  placeholder="e.g., Upbeat, Melancholic"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Release Date</label>
                <input
                  type="date"
                  value={formData.releaseDate}
                  onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Markets */}
        {currentStep === 2 && (
          <div className="space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Target Markets</h3>
              <p className="text-sm text-slate-400">
                Select markets based on intelligence labels for strategic growth
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {AVAILABLE_MARKETS.map((market) => (
                <button
                  key={market.code}
                  onClick={() => toggleMarket(market.code)}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    formData.markets.includes(market.code)
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{market.name}</span>
                    <span className="text-xs text-slate-500">{market.code}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    market.label === 'Cheap Volume' 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : market.label === 'Tastemaker'
                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      : market.label === 'Early Adoption'
                      ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}>
                    {market.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Competitor Links */}
        {currentStep === 3 && campaignId && (
          <CompetitorLinksStep
            campaignId={campaignId}
            onContinue={handleNext}
            onBack={handleBack}
          />
        )}

        {/* Step 4: Review & Launch */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">Review & Launch Discovery</h3>
              <p className="text-sm text-slate-400">
                Verify campaign details before running the discovery engine
              </p>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="text-sm text-slate-400">Artist</span>
                  <p className="font-medium mt-1">{formData.artistName || '—'}</p>
                </div>
                <div>
                  <span className="text-sm text-slate-400">Song</span>
                  <p className="font-medium mt-1">{formData.songName || '—'}</p>
                </div>
              </div>

              <div>
                <span className="text-sm text-slate-400">Similar Artists</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.similarArtists.length > 0 ? (
                    formData.similarArtists.map((artist) => (
                      <span key={artist} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                        {artist}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500">—</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <span className="text-sm text-slate-400">Theme</span>
                  <p className="font-medium mt-1">{formData.theme || '—'}</p>
                </div>
                <div>
                  <span className="text-sm text-slate-400">Mood</span>
                  <p className="font-medium mt-1">{formData.mood || '—'}</p>
                </div>
                <div>
                  <span className="text-sm text-slate-400">Release Date</span>
                  <p className="font-medium mt-1">{formData.releaseDate || '—'}</p>
                </div>
              </div>

              <div>
                <span className="text-sm text-slate-400">Target Markets</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.markets.length > 0 ? (
                    formData.markets.map((code) => {
                      const market = AVAILABLE_MARKETS.find(m => m.code === code);
                      return (
                        <span key={code} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                          {market?.name}
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-slate-500">—</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons - Only show for non-Step 3 (Competitor Links has its own nav) */}
        {currentStep !== 3 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-800">
            <button
              onClick={currentStep === 1 ? onCancel : handleBack}
              className="px-6 py-2 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {currentStep === 1 ? 'Cancel' : 'Back'}
            </button>

            <button
              onClick={currentStep === 4 ? handleLaunch : handleNext}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              {currentStep === 4 ? 'Run Discovery Engine' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}