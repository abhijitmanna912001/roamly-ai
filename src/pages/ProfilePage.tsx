import React from 'react';
import { MOCK_USER_PROFILE } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const ProfilePage: React.FC = () => {
  return (
    <div className="max-w-container-max mx-auto px-gutter py-10 space-y-10">
      {/* Header Profile Card */}
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-primary/20 shadow-md flex flex-col md:flex-row items-center md:items-start gap-8 bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent">
        <div className="relative">
          <img
            src={MOCK_USER_PROFILE.avatarUrl}
            alt={MOCK_USER_PROFILE.name}
            className="w-28 h-28 rounded-3xl object-cover border-4 border-white shadow-lg"
          />
          <button className="absolute -bottom-2 -right-2 p-2 bg-primary text-on-primary rounded-full shadow-md hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-[18px]">photo_camera</span>
          </button>
        </div>

        <div className="flex-1 text-center md:text-left space-y-3">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <h1 className="font-display-lg text-2xl md:text-4xl font-bold text-on-surface">
              {MOCK_USER_PROFILE.name}
            </h1>
            <Badge variant="primary" icon="workspace_premium">
              {MOCK_USER_PROFILE.tier}
            </Badge>
          </div>
          <p className="text-on-surface-variant font-body-md text-sm">{MOCK_USER_PROFILE.email}</p>

          <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-2 text-sm text-on-surface">
            <div>
              <span className="font-bold text-primary text-lg block">{MOCK_USER_PROFILE.stats.tripsPlanned}</span>
              <span className="text-xs text-outline">Trips Planned</span>
            </div>
            <div>
              <span className="font-bold text-secondary text-lg block">{MOCK_USER_PROFILE.stats.countriesVisited}</span>
              <span className="text-xs text-outline font-medium">Countries Visited</span>
            </div>
            <div>
              <span className="font-bold text-tertiary text-lg block">{MOCK_USER_PROFILE.stats.aiTokensUsed}</span>
              <span className="text-xs text-outline font-medium">AI Tokens Used</span>
            </div>
            <div>
              <span className="font-bold text-amber-600 text-lg block">{MOCK_USER_PROFILE.stats.favoriteSpots}</span>
              <span className="text-xs text-outline font-medium">Saved Spots</span>
            </div>
          </div>
        </div>

        <Button variant="outline" icon="edit">
          Edit Profile
        </Button>
      </div>

      {/* Main Grid: Preferences & Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
        {/* Left Column: Preferences */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/40 shadow-sm space-y-6">
            <h3 className="font-headline-md text-xl font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[24px]">tune</span>
              Travel Preferences & Intelligence Tuning
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-outline uppercase">HOME AIRPORT</label>
                <div className="p-3.5 rounded-2xl bg-surface-container-low text-sm font-semibold text-on-surface">
                  {MOCK_USER_PROFILE.preferences.homeAirport}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-outline uppercase">TRAVEL STYLE</label>
                <div className="p-3.5 rounded-2xl bg-surface-container-low text-sm font-semibold text-on-surface">
                  {MOCK_USER_PROFILE.preferences.travelStyle}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-outline uppercase">DIETARY RESTRICTIONS</label>
              <div className="flex flex-wrap gap-2">
                {MOCK_USER_PROFILE.preferences.dietary.map((diet, idx) => (
                  <Badge key={idx} variant="secondary" icon="restaurant">
                    {diet}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-outline uppercase">PREFERRED AIRLINES</label>
              <div className="flex flex-wrap gap-2">
                {MOCK_USER_PROFILE.preferences.preferredAirlines.map((air, idx) => (
                  <Badge key={idx} variant="surface" icon="flight font-medium">
                    {air}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Subscription & Security */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-secondary/30 space-y-4 bg-gradient-to-br from-secondary/5 to-primary/5 shadow-sm">
            <div className="flex justify-between items-center">
              <h4 className="font-headline-md text-sm font-bold text-on-surface uppercase">Current Plan</h4>
              <Badge variant="secondary">Active</Badge>
            </div>

            <div className="space-y-1">
              <h3 className="font-headline-md text-xl font-bold text-on-surface">Quiet Intelligence Pro</h3>
              <p className="text-xs text-on-surface-variant">Unlimited AI itinerary curation & priority support.</p>
            </div>

            <Button variant="ai" size="sm" className="w-full">
              Manage Membership
            </Button>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/40 shadow-sm space-y-3">
            <h4 className="font-headline-md text-sm font-bold text-on-surface uppercase">Account & Security</h4>
            <div className="space-y-2 text-sm text-on-surface-variant">
              <button className="w-full text-left py-2 hover:text-primary transition-colors flex justify-between items-center">
                <span>Change Password</span>
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
              <button className="w-full text-left py-2 hover:text-primary transition-colors flex justify-between items-center">
                <span>Two-Factor Authentication</span>
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
              <button className="w-full text-left py-2 text-red-500 hover:underline flex justify-between items-center pt-2 border-t border-outline-variant/20">
                <span>Sign Out</span>
                <span className="material-symbols-outlined text-[18px]">logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
