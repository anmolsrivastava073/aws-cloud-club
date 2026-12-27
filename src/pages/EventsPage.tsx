import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import EventCard from '../components/events/EventCard';
import { EVENTS } from '../data';
import { setPageMeta } from '../lib/seo';

export default function EventsPage() {
  const sortedEvents = [...EVENTS].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMeta({
      title: 'Events | AWS Student Builder Group MUJ',
      description:
        'Explore AWS workshops, cloud sessions, and past events hosted by the AWS Student Builder Group at Manipal University Jaipur.',
      path: '/events',
    });
  }, []);

  return (
    <div className="relative bg-[#f5f3ef] min-h-[100dvh] text-[#18181b] aws-grid-bg overflow-x-hidden">
      {/* HEADER BAND */}
      <header className="relative border-b border-black/10 bg-white/70 backdrop-blur-[2px] pt-24 sm:pt-32 pb-12 sm:pb-16 overflow-hidden">
        {/* Top gradient hairline */}
        <div className="absolute top-16 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9b5cff] via-[#c084fc] to-transparent pointer-events-none" />

        {/* Ambient theme glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#9b5cff]/[0.1] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 left-1/4 w-72 h-72 bg-[#c084fc]/[0.08] rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-8 sm:mb-10 flex justify-center sm:justify-start"
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-black/12 hover:border-[#9b5cff] text-[#52525b] hover:text-[#7c3aed] rounded-none text-xs sm:text-sm font-semibold shadow-sm hover:shadow-[0_6px_20px_rgba(155,92,255,0.12)] transition-all duration-200"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-none mb-3 text-[#111111]">
              Our <span className="text-[#9b5cff]">Events</span>
            </h1>
            <p className="text-[#5f5f5f] text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Explore our workshops, sessions, and past events.
            </p>
          </motion.div>
        </div>
      </header>

      {/* EVENTS GRID */}
      <main className="relative max-w-6xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="absolute top-12 right-0 w-80 h-80 bg-[#9b5cff]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {sortedEvents.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
