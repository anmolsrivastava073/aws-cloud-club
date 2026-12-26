import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Component, Suspense, lazy, useState, type ReactNode } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import LandingPage from './pages/LandingPage';

const EventsPage = lazy(() => import('./pages/EventsPage'));
const EventDetailsPage = lazy(() => import('./pages/EventDetailsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const INTRO_SESSION_KEY = 'awssbg_intro_seen';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] flex items-center justify-center bg-[#f5f3ef] px-4 text-center">
          <div>
            <h1 className="text-2xl font-bold text-[#18181b] mb-2">Something went wrong</h1>
            <p className="text-sm text-[#52525b] mb-6">
              Please reload the page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="aws-button-primary cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * /                 home
 * /events           all events
 * /events/:eventId  one event (e.g. /events/event3)
 * *                 unknown URL
 * The preloader runs once per browser session on /, respecting reduced motion.
 */
export default function App() {
  const [showPreloader, setShowPreloader] = useState(() => {
    if (window.location.pathname !== '/') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handlePreloaderComplete = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setShowPreloader(false);
  };

  return (
    <ErrorBoundary>
      <Router>
        {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}

        <Navbar />

        <div className="min-h-[100dvh]">
          <Suspense
            fallback={
              <div className="min-h-[100dvh] flex items-center justify-center bg-[#f5f3ef] text-sm text-[#52525b]">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<LandingPage introDone={!showPreloader} />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:eventId" element={<EventDetailsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>

        <Footer />
      </Router>
    </ErrorBoundary>
  );
}
