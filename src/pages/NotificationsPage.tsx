import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_NOTIFICATIONS, type NotificationItem } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState<string>('All');

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isUnread: false })));
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'All') return true;
    return n.category === filter;
  });

  return (
    <div className="max-w-container-max mx-auto px-gutter py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-2">
          <Badge variant="primary" icon="notifications">ACTIVITY & ALERTS</Badge>
          <h1 className="font-display-lg text-3xl md:text-5xl font-bold text-on-surface">Notifications</h1>
          <p className="text-on-surface-variant font-body-lg text-base">
            Stay informed with real-time flight updates, leaf forecasts, and AI itinerary ready alerts.
          </p>
        </div>

        <Button variant="outline" size="sm" icon="done_all" onClick={markAllRead}>
          Mark All as Read
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-outline-variant/30 pb-3">
        {['All', 'Trip', 'Offer', 'System'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full font-label-sm text-xs font-bold transition-all ${
              filter === cat
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feed List */}
      <div className="space-y-4 max-w-3xl">
        {filteredNotifications.map((notif) => (
          <div
            key={notif.id}
            className={`p-6 rounded-3xl border transition-all flex items-start gap-4 ${
              notif.isUnread
                ? 'bg-surface-container-lowest border-primary/40 shadow-sm'
                : 'bg-surface-container-low border-outline-variant/30 opacity-80'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                notif.category === 'Offer'
                  ? 'bg-secondary-container text-on-secondary-container'
                  : notif.category === 'Trip'
                  ? 'bg-primary/10 text-primary'
                  : 'bg-tertiary-fixed text-on-tertiary-fixed'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">
                {notif.category === 'Offer' ? 'flight_takeoff' : notif.category === 'Trip' ? 'auto_awesome' : 'security'}
              </span>
            </div>

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-headline-md text-base font-bold text-on-surface flex items-center gap-2">
                  {notif.title}
                  {notif.isUnread && (
                    <span className="w-2 h-2 rounded-full bg-secondary inline-block"></span>
                  )}
                </h4>
                <span className="text-xs text-outline font-medium">{notif.timestamp}</span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">{notif.message}</p>

              {notif.actionUrl && (
                <div className="pt-2">
                  <Button size="sm" variant="ai" icon="arrow_forward" onClick={() => navigate(notif.actionUrl!)}>
                    View Itinerary
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
