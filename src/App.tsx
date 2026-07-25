import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AiChatDrawer } from './components/chat/AiChatDrawer';

import { LandingPage } from './pages/LandingPage';
import { SignInPage } from './pages/SignInPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { PlanTripPage } from './pages/PlanTripPage';
import { ItineraryPage } from './pages/ItineraryPage';
import { ChatPage } from './pages/ChatPage';
import { SavedTripsPage } from './pages/SavedTripsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';

export function App() {
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-on-surface font-body-md">
        {/* Navigation bar */}
        <Navbar onOpenChatDrawer={() => setChatDrawerOpen(true)} />

        {/* Main Route Content */}
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/plan" element={<PlanTripPage />} />
            <Route path="/itinerary" element={<ItineraryPage onOpenChatDrawer={() => setChatDrawerOpen(true)} />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/saved" element={<SavedTripsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </div>

        {/* Footer */}
        <Footer />

        {/* Floating AI Chat Drawer */}
        <AiChatDrawer isOpen={chatDrawerOpen} onClose={() => setChatDrawerOpen(false)} />
      </div>
    </Router>
  );
}

export default App;
