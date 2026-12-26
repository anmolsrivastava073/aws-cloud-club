import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import LandingPage from './pages/LandingPage';
import EventsPage from './pages/EventsPage';
import EventDetailsPage from './pages/EventDetailsPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * /                 home
 * /events           all events
 * /events/event:id  one event
 * *                 unknown URL
 * The preloader runs only on the first visit to /.
 */
export default function App() {
  const [showPreloader, setShowPreloader] = useState(() => {
    return window.location.pathname === '/';
  });

  return (
    <Router>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      <Navbar />

      <div className="min-h-[100dvh]">
        <Routes>
          <Route path="/" element={<LandingPage introDone={!showPreloader} />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}
