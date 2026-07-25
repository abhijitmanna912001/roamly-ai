import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SAVED_TRIPS, type SavedTrip } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const SavedTripsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>('All');

  const tabs = ['All', 'Upcoming', 'Draft', 'Completed', 'Favorites'];

  const filteredTrips = SAVED_TRIPS.filter((trip) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Favorites') return trip.isFavorite;
    return trip.status === activeTab;
  });

  return (
    <div className="max-w-container-max mx-auto px-gutter py-10 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <Badge variant="primary" icon="bookmark">SAVED JOURNEYS</Badge>
        <h1 className="font-display-lg text-3xl md:text-5xl font-bold text-on-surface">
          Your Saved Itineraries
        </h1>
        <p className="text-on-surface-variant font-body-lg text-base md:text-lg max-w-2xl">
          Manage upcoming trips, draft ideas, and completed memories curated by Quiet Intelligence.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-outline-variant/30 pb-3 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full font-label-sm text-xs font-bold shrink-0 transition-all ${
              activeTab === tab
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid of Saved Trip Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTrips.map((trip: SavedTrip) => (
          <div
            key={trip.id}
            onClick={() => navigate('/itinerary')}
            className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={trip.coverImage}
                alt={trip.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              <div className="absolute top-4 left-4">
                <Badge
                  variant={
                    trip.status === 'Upcoming'
                      ? 'secondary'
                      : trip.status === 'Draft'
                      ? 'tertiary'
                      : 'outline'
                  }
                >
                  {trip.status}
                </Badge>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold text-white/80">{trip.destination}</p>
                <h3 className="font-headline-md text-xl font-bold">{trip.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2 text-xs text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Dates:</span>
                  <span className="font-semibold text-on-surface">{trip.dates}</span>
                </div>
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-semibold text-on-surface">{trip.durationDays} Days</span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1 pt-2">
                  <div className="flex justify-between text-[11px]">
                    <span>Planning Readiness</span>
                    <span className="font-bold text-primary">{trip.progressPercentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${trip.progressPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-center">
                <Button size="sm" variant="primary" icon="visibility">
                  View Plan
                </Button>

                <div className="flex gap-1 text-on-surface-variant">
                  <button className="p-2 hover:bg-surface-container rounded-full" title="Share">
                    <span className="material-symbols-outlined text-[18px]">share</span>
                  </button>
                  <button className="p-2 hover:bg-surface-container rounded-full" title="More options">
                    <span className="material-symbols-outlined text-[18px]">more_vert</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
