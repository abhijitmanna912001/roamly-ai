import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { POPULAR_DESTINATIONS, type Destination } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const DiscoverPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('cat') || 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Beach', 'Mountain', 'Cultural', 'Wellness', 'Luxury', 'Foodie'];

  const filteredDestinations = POPULAR_DESTINATIONS.filter((dest) => {
    const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
    const matchesSearch = dest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dest.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dest.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-container-max mx-auto px-gutter py-10 space-y-8">
      {/* Header Banner */}
      <div className="space-y-4">
        <Badge variant="primary" icon="travel_explore">DISCOVER DESTINATIONS</Badge>
        <h1 className="font-display-lg text-3xl md:text-5xl font-bold text-on-surface">
          Explore Curated Journeys
        </h1>
        <p className="text-on-surface-variant font-body-lg text-base md:text-lg max-w-2xl">
          Browse serene destinations recommended by our Quiet Intelligence engine based on seasonal foliage, climate, and cultural events.
        </p>
      </div>

      {/* Controls Bar: Search & Category Chips */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[22px]">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by city, country, or vibe..."
            className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant/40 rounded-full text-sm focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:outline-none transition-all"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-label-sm text-xs font-semibold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high border border-outline-variant/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Destination Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredDestinations.map((dest: Destination) => (
          <div
            key={dest.id}
            onClick={() => navigate(dest.id.includes('kyoto') ? '/itinerary' : `/plan?destination=${encodeURIComponent(dest.title)}`)}
            className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
          >
            {/* Image header */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={dest.imageUrl}
                alt={dest.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {dest.isTrending && <Badge variant="secondary" icon="trending_up">Trending</Badge>}
                <Badge variant="surface" icon="sell">${dest.pricePerDay}/day</Badge>
              </div>

              {/* Favorite button */}
              <button
                onClick={(e) => toggleFavorite(dest.id, e)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/50 transition-colors"
              >
                <span className={`material-symbols-outlined text-[20px] ${favorites[dest.id] ? 'text-red-400 font-fill' : ''}`}>
                  {favorites[dest.id] ? 'favorite' : 'favorite_border'}
                </span>
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-medium text-white/80">{dest.country}</span>
                <h3 className="font-headline-md text-xl font-bold">{dest.title}</h3>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p className="text-on-surface-variant text-sm line-clamp-2">{dest.subtitle}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {dest.tags.map((tag, idx) => (
                  <span key={idx} className="text-[11px] px-2.5 py-0.5 rounded-md bg-surface-container text-on-surface-variant">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Footer row */}
              <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-center">
                <div className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                  <span className="material-symbols-outlined text-[16px] text-amber-500">star</span>
                  <span>{dest.rating}</span>
                  <span className="text-on-surface-variant font-normal">({dest.reviewsCount})</span>
                </div>
                <Button size="sm" variant="outline" icon="auto_awesome">
                  Plan Trip
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
