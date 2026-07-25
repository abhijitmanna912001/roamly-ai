import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MOCK_USER_PROFILE } from '../../data/mockData';

interface NavbarProps {
  onOpenChatDrawer?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenChatDrawer }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Plan Trip', path: '/plan' },
    { label: 'Discover', path: '/discover' },
    { label: 'Saved', path: '/saved' },
    { label: 'Notifications', path: '/notifications' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-surface/80 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-white/30 dark:border-white/10 shadow-sm h-16 transition-all">
      <nav className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-full">
        {/* Left: Brand Logo & Links */}
        <div className="flex items-center gap-8">
          <Link 
            to="/" 
            className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-[28px]">explore</span>
            <span>Roamly AI</span>
          </Link>

          <div className="hidden md:flex gap-6 items-center">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-label-sm text-label-sm transition-colors relative py-1 ${
                    active
                      ? 'text-primary font-bold border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                  {item.path === '/notifications' && (
                    <span className="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Ask AI quick floating drawer button */}
          <button
            onClick={onOpenChatDrawer}
            className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full ai-glow-button text-on-primary font-label-sm text-label-sm hover:scale-105 active:scale-95 transition-all"
            title="Ask AI Concierge"
          >
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            <span>Ask AI</span>
          </button>

          <Link
            to="/discover"
            className="p-2 rounded-full hover:bg-primary/10 transition-all text-on-surface-variant flex items-center justify-center"
            title="Search Destinations"
          >
            <span className="material-symbols-outlined text-[22px]">search</span>
          </Link>

          {/* Profile link with avatar */}
          <Link
            to="/profile"
            className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border border-outline-variant/60 hover:border-primary/50 transition-all bg-surface-container-lowest"
          >
            <img
              src={MOCK_USER_PROFILE.avatarUrl}
              alt={MOCK_USER_PROFILE.name}
              className="w-7 h-7 rounded-full object-cover border border-primary/30"
            />
            <span className="hidden md:inline-block font-label-sm text-label-sm text-on-surface font-medium truncate max-w-[100px]">
              Profile
            </span>
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-outline-variant/40 px-gutter py-4 flex flex-col gap-3 shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`font-label-sm text-label-sm py-2 px-3 rounded-lg flex justify-between items-center ${
                isActive(item.path)
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span>{item.label}</span>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </Link>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenChatDrawer?.();
            }}
            className="w-full mt-2 py-2.5 rounded-full ai-glow-button text-on-primary font-label-sm text-label-sm flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            <span>Open AI Concierge Chat</span>
          </button>
        </div>
      )}
    </header>
  );
};
