import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/plan?query=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/plan');
    }
  };

  return (
    <div className="space-y-stack-lg pb-12">
      {/* Hero Section */}
      <section className="relative h-[650px] md:h-[780px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=80"
            alt="Misty mountain sunrise"
            className="w-full h-full object-cover filter brightness-[0.82]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-black/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-4xl px-gutter text-center space-y-6">
          <Badge variant="primary" icon="auto_awesome" className="mx-auto shadow-md">
            AI-POWERED TRIP CURATION
          </Badge>

          <h1 className="font-display-lg text-4xl md:text-6xl text-white font-bold tracking-tight drop-shadow-md">
            Travel with <span className="italic font-normal font-serif">Quiet Intelligence</span>
          </h1>

          <p className="text-white/90 font-body-lg text-lg md:text-xl max-w-2xl mx-auto drop-shadow">
            Experience effortless, bespoke itinerary planning tailored to your exact aesthetic, mood, and pace.
          </p>

          {/* Search Glass Panel */}
          <form onSubmit={handleSearchSubmit} className="glass-panel rounded-full p-2 flex flex-col md:flex-row items-center max-w-2xl mx-auto shadow-2xl transition-transform hover:scale-[1.01] gap-2">
            <div className="flex-1 flex items-center px-6 w-full">
              <span className="material-symbols-outlined text-on-surface-variant mr-3 text-[22px]">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Where do you want to go next? (e.g. Kyoto, Japan)"
                className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body-lg text-base placeholder:text-on-surface-variant/70 py-3 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto bg-primary text-on-primary px-8 py-3.5 rounded-full font-headline-md font-bold text-sm md:text-base transition-all hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
              Ask AI
            </button>
          </form>

          {/* Quick Prompt Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-white/90 text-xs">
            <span className="text-white/70 self-center">Popular:</span>
            {['Kyoto Autumn Leaf Walk', 'Santorini Caldera Wine Tour', 'Swiss Alps Zermatt Skiing', 'Ubud Yoga Sanctuary'].map((pill, i) => (
              <button
                key={i}
                onClick={() => navigate(`/plan?destination=${encodeURIComponent(pill.split(' ')[0])}`)}
                className="px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md transition-colors"
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid: Curated Collections */}
      <section className="max-w-container-max mx-auto px-gutter py-8 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-on-surface">Curated Collections</h2>
            <p className="text-on-surface-variant font-body-md text-base">Hand-picked by our intelligence engine for your aesthetic.</p>
          </div>
          <Button variant="ghost" icon="arrow_forward" onClick={() => navigate('/discover')}>
            Explore All
          </Button>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[580px]">
          {/* Main Large Card (Santorini) */}
          <div 
            onClick={() => navigate('/discover')}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl border border-outline-variant/40 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[320px]"
          >
            <img
              src={POPULAR_DESTINATIONS[0].imageUrl}
              alt={POPULAR_DESTINATIONS[0].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 space-y-2">
              <Badge variant="secondary" icon="trending_up">Trending</Badge>
              <h3 className="text-white font-display-lg text-2xl md:text-3xl font-bold">{POPULAR_DESTINATIONS[0].title}</h3>
              <p className="text-white/80 font-body-md text-sm md:text-base">{POPULAR_DESTINATIONS[0].subtitle}</p>
            </div>
          </div>

          {/* Card 2 (Kyoto) */}
          <div 
            onClick={() => navigate('/itinerary')}
            className="md:col-span-2 relative group overflow-hidden rounded-3xl border border-outline-variant/40 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[260px]"
          >
            <img
              src={POPULAR_DESTINATIONS[1].imageUrl}
              alt={POPULAR_DESTINATIONS[1].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 space-y-1">
              <Badge variant="tertiary" icon="temple_buddhist">Featured Itinerary</Badge>
              <h3 className="text-white font-headline-md text-xl md:text-2xl font-bold">{POPULAR_DESTINATIONS[1].title}</h3>
              <p className="text-white/80 font-body-md text-xs md:text-sm">{POPULAR_DESTINATIONS[1].subtitle}</p>
            </div>
          </div>

          {/* Card 3 (Amalfi Coast) */}
          <div 
            onClick={() => navigate('/discover')}
            className="relative group overflow-hidden rounded-3xl border border-outline-variant/40 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[260px]"
          >
            <img
              src={POPULAR_DESTINATIONS[2].imageUrl}
              alt={POPULAR_DESTINATIONS[2].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-5 space-y-1">
              <h4 className="text-white font-headline-md text-lg font-bold">{POPULAR_DESTINATIONS[2].title}</h4>
              <p className="text-white/80 text-xs line-clamp-1">{POPULAR_DESTINATIONS[2].subtitle}</p>
            </div>
          </div>

          {/* Card 4 (Swiss Alps) */}
          <div 
            onClick={() => navigate('/discover')}
            className="relative group overflow-hidden rounded-3xl border border-outline-variant/40 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[260px]"
          >
            <img
              src={POPULAR_DESTINATIONS[3].imageUrl}
              alt={POPULAR_DESTINATIONS[3].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-5 space-y-1">
              <h4 className="text-white font-headline-md text-lg font-bold">{POPULAR_DESTINATIONS[3].title}</h4>
              <p className="text-white/80 text-xs line-clamp-1">{POPULAR_DESTINATIONS[3].subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features: Quiet Intelligence Highlights */}
      <section className="bg-surface-container-low py-16 px-gutter border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="primary">THE ROAMLY DIFFERENCE</Badge>
            <h2 className="font-headline-md text-3xl font-bold text-on-surface">Designed with Quiet Intelligence</h2>
            <p className="text-on-surface-variant font-body-md text-base">
              Say goodbye to overwhelming 50-tab browser chaos. Our AI agent synthesizes local culture, weather patterns, crowd density, and personal preferences into seamless journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">psychology</span>
              </div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface">Bespoke Pacing</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Whether you prefer dawn bamboo walks or slow 3-hour lunches, our engine balances travel logistics effortlessly.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">thermostat</span>
              </div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface">Real-Time Forecasts</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Live monitoring for autumn foliage peaks, seasonal rainfalls, and optimal golden-hour photography windows.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">handshake</span>
              </div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface">Local Hidden Gems</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Curated dining reservations, secret temple gardens, and authentic tea houses verified by local experts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-container-max mx-auto px-gutter py-8">
        <div className="glass-panel rounded-3xl p-10 md:p-16 text-center space-y-6 border border-primary/20 relative overflow-hidden bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5">
          <h2 className="font-display-lg text-3xl md:text-5xl font-bold text-on-surface">
            Ready to craft your next journey?
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto text-base md:text-lg">
            Join thousands of modern travelers experiencing serene, intelligent travel curation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Button size="lg" variant="ai" icon="auto_awesome" onClick={() => navigate('/plan')}>
              Build Free AI Itinerary
            </Button>
            <Button size="lg" variant="outline" icon="explore" onClick={() => navigate('/discover')}>
              Browse Destinations
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
