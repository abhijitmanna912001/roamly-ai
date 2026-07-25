import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-high border-t border-outline-variant/30 text-on-surface mt-20 pt-16 pb-12">
      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-[28px]">explore</span>
            <span>Roamly AI</span>
          </Link>
          <p className="text-on-surface-variant font-body-md text-body-md max-w-sm">
            Travel with Quiet Intelligence. Sophisticated AI-driven trip curation designed for serene, effortless global exploration.
          </p>
          <div className="flex gap-3 text-on-surface-variant">
            <a href="#" className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[18px]">public</span>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[18px]">send</span>
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-3">
          <h4 className="font-label-sm text-label-sm font-bold text-on-surface tracking-wider uppercase">Explore</h4>
          <ul className="space-y-2 text-on-surface-variant font-body-md text-body-md">
            <li><Link to="/discover" className="hover:text-primary transition-colors">Curated Collections</Link></li>
            <li><Link to="/discover?cat=Beach" className="hover:text-primary transition-colors">Coastal Retreats</Link></li>
            <li><Link to="/discover?cat=Cultural" className="hover:text-primary transition-colors">Heritage Temples</Link></li>
            <li><Link to="/discover?cat=Mountain" className="hover:text-primary transition-colors">Alpine Escapes</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-3">
          <h4 className="font-label-sm text-label-sm font-bold text-on-surface tracking-wider uppercase">AI Curation</h4>
          <ul className="space-y-2 text-on-surface-variant font-body-md text-body-md">
            <li><Link to="/plan" className="hover:text-primary transition-colors">AI Itinerary Builder</Link></li>
            <li><Link to="/itinerary" className="hover:text-primary transition-colors">Sample Kyoto Plan</Link></li>
            <li><Link to="/chat" className="hover:text-primary transition-colors">AI Travel Concierge</Link></li>
            <li><Link to="/saved" className="hover:text-primary transition-colors">Saved Journeys</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-3">
          <h4 className="font-label-sm text-label-sm font-bold text-on-surface tracking-wider uppercase">Stay Inspired</h4>
          <p className="text-on-surface-variant text-sm">
            Subscribe for quiet intelligence travel digests and seasonal leaf/weather forecasts.
          </p>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <button className="w-full bg-primary text-on-primary py-2 rounded-xl font-label-sm text-label-sm hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-gutter mt-12 pt-6 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center text-on-surface-variant text-xs gap-4">
        <div>© 2026 Roamly AI Inc. All rights reserved. Powered by Material Design 3.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Security</a>
        </div>
      </div>
    </footer>
  );
};
