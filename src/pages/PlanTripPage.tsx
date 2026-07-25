import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { apiUrl } from '../config/api';

export const PlanTripPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const defaultDestination = searchParams.get('destination') || searchParams.get('query') || 'Kyoto, Japan';

  const [destination, setDestination] = useState(defaultDestination);
  const [days, setDays] = useState(5);
  const [budgetTier, setBudgetTier] = useState<'Budget' | 'Mid-range' | 'Luxury'>('Mid-range');
  const [companion, setCompanion] = useState('Couple');
  const [travelStyle, setTravelStyle] = useState('Minimalist Luxury & Cultural Immersion');
  const [pace, setPace] = useState<'Relaxed' | 'Balanced' | 'Fast-paced'>('Balanced');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Food', 'Cafes', 'Culture', 'Nature']);
  const [isGenerating, setIsGenerating] = useState(false);

  const interestsList = [
    { name: 'Food', icon: 'restaurant' },
    { name: 'Cafes', icon: 'local_cafe' },
    { name: 'Adventure', icon: 'hiking' },
    { name: 'Nature', icon: 'park' },
    { name: 'Shopping', icon: 'shopping_bag' },
    { name: 'Nightlife', icon: 'nightlife' },
    { name: 'Photography', icon: 'photo_camera' },
    { name: 'Culture', icon: 'temple_buddhist' },
    { name: 'Wellness', icon: 'spa' }
  ];

  const toggleInterest = (name: string) => {
    setSelectedInterests((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch(apiUrl('/api/itineraries/generate'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          days,
          budgetTier,
          companions: companion,
          interests: selectedInterests,
          travelStyle,
          pace
        })
      });

      const json = await response.json();
      setIsGenerating(false);

      if (json.success && json.data) {
        navigate('/itinerary', { state: { generatedItinerary: json.data } });
      } else {
        navigate('/itinerary');
      }
    } catch (err) {
      console.warn('Backend unavailable, navigating to static preview:', err);
      setIsGenerating(false);
      navigate('/itinerary');
    }
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg space-y-10">
      {/* Page Title */}
      <div className="space-y-2">
        <Badge variant="primary" icon="auto_awesome">AI TRIP BUILDER (GEMINI POWERED)</Badge>
        <h1 className="font-display-lg text-3xl md:text-5xl font-bold text-on-surface">Where to next?</h1>
        <p className="text-on-surface-variant font-body-lg text-base md:text-lg">
          Tell us your vision, and our Gemini AI engine will craft the perfect bespoke itinerary.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-7 space-y-8 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/40 shadow-sm">
          {/* Destination & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
            <div className="space-y-2">
              <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">DESTINATION</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  location_on
                </span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Kyoto, Japan"
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant/30 rounded-xl font-body-md text-sm focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">HOW MANY DAYS?</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  calendar_month
                </span>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant/30 rounded-xl font-body-md text-sm focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Budget Selector */}
          <div className="space-y-2">
            <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">BUDGET TIER</label>
            <div className="flex gap-4">
              {[
                { id: 'Budget', label: 'Budget', symbol: '$' },
                { id: 'Mid-range', label: 'Mid-range', symbol: '$$' },
                { id: 'Luxury', label: 'Luxury', symbol: '$$$' },
              ].map((b) => (
                <button
                  key={b.id}
                  onClick={() => setBudgetTier(b.id as any)}
                  className={`flex-1 py-4 px-2 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all ${
                    budgetTier === b.id
                      ? 'border-primary bg-primary/5 text-primary shadow-sm'
                      : 'border-outline-variant/40 hover:border-primary/40 text-on-surface-variant'
                  }`}
                >
                  <span className="font-headline-md text-xl font-bold">{b.symbol}</span>
                  <span className="font-label-sm text-xs font-medium">{b.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Pace & Travel Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
            <div className="space-y-2">
              <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">PACING</label>
              <div className="flex gap-2">
                {(['Relaxed', 'Balanced', 'Fast-paced'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPace(p)}
                    className={`flex-1 py-2.5 rounded-xl font-label-sm text-xs transition-all ${
                      pace === p
                        ? 'bg-secondary-container text-on-secondary-container font-bold shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">TRAVEL STYLE</label>
              <input
                type="text"
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                placeholder="e.g. Minimalist Luxury & Foodie"
                className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Companions */}
          <div className="space-y-2">
            <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">TRAVEL COMPANIONS</label>
            <div className="flex flex-wrap gap-3">
              {['Solo', 'Couple', 'Family', 'Friends'].map((comp) => (
                <button
                  key={comp}
                  onClick={() => setCompanion(comp)}
                  className={`px-6 py-2.5 rounded-full font-body-md text-sm transition-all ${
                    companion === comp
                      ? 'border-2 border-primary bg-primary/5 text-primary font-bold shadow-sm'
                      : 'border border-outline-variant/40 text-on-surface-variant hover:border-primary/50'
                  }`}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>

          {/* Interests Visual Chips */}
          <div className="space-y-3">
            <label className="font-label-sm text-xs font-bold text-outline uppercase px-1">INTERESTS & VIBE</label>
            <div className="flex flex-wrap gap-2.5">
              {interestsList.map((item) => {
                const isSelected = selectedInterests.includes(item.name);
                return (
                  <button
                    key={item.name}
                    onClick={() => toggleInterest(item.name)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-label-sm text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-secondary-container text-on-secondary-container shadow-sm scale-105'
                        : 'bg-surface-container text-on-surface-variant border border-outline-variant/30 hover:bg-surface-container-high'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              size="lg"
              variant="ai"
              icon="auto_awesome"
              isLoading={isGenerating}
              onClick={handleGenerate}
              className="w-full text-base py-4 shadow-xl font-bold tracking-wide"
            >
              {isGenerating ? 'Gemini AI is Curating Your Itinerary...' : 'Generate Bespoke Itinerary'}
            </Button>
          </div>
        </div>

        {/* Right Column: AI Live Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-4 border border-primary/20 shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-xs text-primary font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                GEMINI AI PARAMETERS PREVIEW
              </span>
              <span className="text-xs text-outline font-mono">gemini-2.5-flash</span>
            </div>

            <div className="relative h-48 rounded-2xl overflow-hidden border border-outline-variant/30">
              <img
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
                alt="Kyoto preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs font-semibold text-white/80">TARGET DESTINATION</p>
                <h3 className="font-headline-md text-xl font-bold">{destination}</h3>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-sm text-on-surface">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low">
                <span className="material-symbols-outlined text-primary text-[20px]">psychology</span>
                <div>
                  <p className="font-bold text-xs">Pacing & Style Configuration</p>
                  <p className="text-xs text-on-surface-variant">{pace} pace • {travelStyle}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low">
                <span className="material-symbols-outlined text-secondary text-[20px]">auto_awesome</span>
                <div>
                  <p className="font-bold text-xs">Structured Curation Filters</p>
                  <p className="text-xs text-on-surface-variant">{days} Days • {companion} Travel • {budgetTier} Budget</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
