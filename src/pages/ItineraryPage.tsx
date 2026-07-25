import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { KYOTO_ITINERARY, type TripItinerary } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

interface ItineraryPageProps {
  onOpenChatDrawer?: () => void;
}

export const ItineraryPage: React.FC<ItineraryPageProps> = ({ onOpenChatDrawer }) => {
  const location = useLocation();

  const activeItinerary: TripItinerary = location.state?.generatedItinerary || KYOTO_ITINERARY;

  const [selectedDay, setSelectedDay] = useState(1);
  const [checklist, setChecklist] = useState(activeItinerary.packingChecklist || KYOTO_ITINERARY.packingChecklist);
  const [copiedShare, setCopiedShare] = useState(false);

  const activeDayData = activeItinerary.days?.find((d) => d.dayNumber === selectedDay) || activeItinerary.days?.[0] || KYOTO_ITINERARY.days[0];

  const toggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleShare = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="space-y-stack-lg pb-16">
      {/* Hero Cover Banner */}
      <section className="relative h-[380px] md:h-[450px] w-full flex items-end overflow-hidden">
        <img
          src={activeItinerary.coverImage || KYOTO_ITINERARY.coverImage}
          alt={activeItinerary.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20"></div>

        <div className="relative z-10 max-w-container-max w-full mx-auto px-gutter pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-white">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" icon="auto_awesome">
                {location.state?.generatedItinerary ? 'GEMINI AI GENERATED' : 'AI CURATED ITINERARY'}
              </Badge>
              <Badge variant="surface" icon="calendar_today">{activeItinerary.dates}</Badge>
              <Badge variant="tertiary" icon="group">{activeItinerary.companions}</Badge>
            </div>
            <h1 className="font-display-lg text-3xl md:text-5xl font-bold tracking-tight">
              {activeItinerary.title}
            </h1>
            <p className="text-white/80 font-body-md text-sm md:text-base">
              {activeItinerary.vibe} • {activeItinerary.durationDays} Days Exploration
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <Button variant="glass" size="sm" icon={copiedShare ? 'check' : 'share'} onClick={handleShare}>
              {copiedShare ? 'Link Copied!' : 'Share'}
            </Button>

            <Button variant="ai" size="sm" icon="picture_as_pdf">
              Export PDF
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
        {/* Left Column: Timeline & Day Tabs */}
        <div className="lg:col-span-8 space-y-8">
          {/* Days Tabs Bar */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar border-b border-outline-variant/30 pb-3">
            {activeItinerary.days.map((day) => (
              <button
                key={day.dayNumber}
                onClick={() => setSelectedDay(day.dayNumber)}
                className={`px-5 py-3 rounded-2xl font-label-sm text-xs font-bold shrink-0 transition-all text-left flex flex-col gap-0.5 ${
                  selectedDay === day.dayNumber
                    ? 'bg-primary text-on-primary shadow-md scale-105'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span>DAY {day.dayNumber}</span>
                <span className="text-[11px] font-normal opacity-90">{day.date}</span>
              </button>
            ))}
          </div>

          {/* Active Day Header */}
          <div className="space-y-1">
            <h2 className="font-headline-md text-2xl font-bold text-on-surface">
              Day {activeDayData.dayNumber}: {activeDayData.title}
            </h2>
            <p className="text-on-surface-variant text-sm font-medium">
              Scheduled activities for {activeDayData.date}
            </p>
          </div>

          {/* Timeline Activity Cards */}
          <div className="space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-outline-variant/40 pl-10">
            {activeDayData.activities?.map((activity) => (
              <div key={activity.id} className="relative group">
                {/* Timeline icon node */}
                <div className="absolute -left-10 top-1 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary text-primary flex items-center justify-center bg-surface z-10">
                  <span className="material-symbols-outlined text-[16px]">{activity.icon || 'explore'}</span>
                </div>

                {/* Card Container */}
                <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/40 shadow-sm hover:shadow-md transition-shadow space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 bg-surface-container rounded-md text-primary">
                        {activity.time}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 bg-secondary-container/60 text-on-secondary-container rounded-full">
                        {activity.category}
                      </span>
                    </div>

                    <div className="text-xs text-on-surface-variant flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {activity.duration}
                      </span>
                      <span className="font-semibold text-on-surface">{activity.estimatedCost}</span>
                    </div>
                  </div>

                  <h3 className="font-headline-md text-lg font-bold text-on-surface">{activity.title}</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{activity.description}</p>

                  <div className="flex items-center gap-1.5 text-xs text-outline pt-1">
                    <span className="material-symbols-outlined text-[16px] text-primary">location_on</span>
                    <span>{activity.location}</span>
                  </div>

                  {/* AI Pro Tip highlight box */}
                  {activity.aiTip && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-primary/5 border border-primary/20 flex items-start gap-2.5 text-xs text-on-surface">
                      <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">auto_awesome</span>
                      <div>
                        <span className="font-bold text-primary mr-1">Quiet Intelligence Tip:</span>
                        <span className="text-on-surface-variant">{activity.aiTip}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Widgets */}
        <div className="lg:col-span-4 space-y-6">
          {/* Weather Widget */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-md text-sm font-bold text-on-surface uppercase tracking-wider">
                Weather Forecast
              </h3>
              <span className="material-symbols-outlined text-amber-500 text-[24px]">
                {activeItinerary.weatherSummary?.icon || 'wb_sunny'}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-display-lg text-primary">
                {activeItinerary.weatherSummary?.temp || '20°C'}
              </span>
              <span className="text-sm font-medium text-on-surface-variant">
                {activeItinerary.weatherSummary?.condition || 'Clear'}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {activeItinerary.weatherSummary?.forecast}
            </p>
          </div>

          {/* Budget Breakdown */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/40 shadow-sm space-y-4">
            <h3 className="font-headline-md text-sm font-bold text-on-surface uppercase tracking-wider">
              Budget Estimate
            </h3>
            <div className="text-2xl font-bold font-display-lg text-secondary">
              {activeItinerary.totalBudgetEstimate}
            </div>
            <p className="text-xs text-on-surface-variant border-t border-outline-variant/20 pt-3">
              Estimated for {activeItinerary.companions} traveling at a {activeItinerary.budgetTier} budget tier over {activeItinerary.durationDays} days.
            </p>
          </div>

          {/* Packing Checklist */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/40 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-headline-md text-sm font-bold text-on-surface uppercase tracking-wider">
                Packing Checklist
              </h3>
              <span className="text-xs text-outline font-semibold">
                {checklist.filter((c) => c.checked).length}/{checklist.length}
              </span>
            </div>
            <div className="space-y-2.5">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 text-xs text-on-surface cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleChecklist(item.id)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant"
                  />
                  <span className={item.checked ? 'line-through text-outline' : ''}>
                    {item.item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Ask AI Assistant Card */}
          <div className="glass-panel p-6 rounded-3xl border border-primary/30 text-center space-y-3 bg-gradient-to-br from-primary/10 to-secondary/10 shadow-md">
            <span className="material-symbols-outlined text-primary text-[32px]">auto_awesome</span>
            <h4 className="font-headline-md text-base font-bold text-on-surface">Need adjustments?</h4>
            <p className="text-xs text-on-surface-variant">
              Ask your AI concierge to swap an activity, find a quiet restaurant nearby, or adjust timing.
            </p>
            <Button variant="ai" size="sm" icon="chat" onClick={onOpenChatDrawer} className="w-full">
              Open AI Concierge
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};
