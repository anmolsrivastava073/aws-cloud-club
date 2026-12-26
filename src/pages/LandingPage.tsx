import { useState, useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import LearnAndBuildSection from '../components/home/LearnAndBuildSection';
import EventsSection from '../components/home/EventsSection';
import TeamSection from '../components/home/TeamSection';
import FacultySection from '../components/home/FacultySection';
import CommunitySection from '../components/home/CommunitySection';

// introDone: false while the preloader is on screen. The hero logo stays perfectly
// still until then, so it sits exactly where the preloader's logo ends up.
export default function LandingPage({ introDone = true }: { introDone?: boolean }) {
  // True only when mounted while the preloader was active (initial load on "/")
  const [hadPreloader] = useState(() => !introDone);

  // Support navigating from sub-pages to /#section, while keeping fresh reloads at top
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto';
      }
    };
  }, []);


  return (
    <div className="bg-[#f5f3ef] text-black aws-grid-bg overflow-x-hidden">
      <HeroSection introDone={introDone} hadPreloader={hadPreloader} />
      <AboutSection />
      <LearnAndBuildSection />
      <EventsSection />
      <TeamSection />
      <FacultySection />
      <CommunitySection />
    </div>
  );
}
