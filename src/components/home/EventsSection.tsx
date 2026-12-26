import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EventCard from '../events/EventCard';
import { EVENTS } from '../../data';

export default function EventsSection() {
  const recentEvents = [...EVENTS]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <>
      {/* EVENTS */}
      <section
        id="events"
        className="relative py-16 sm:py-24 border-b border-black/10 overflow-hidden"
      >
        {/* Subtle theme ambient glows */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[38rem] h-[20rem] bg-[#9b5cff]/[0.07] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-72 h-72 bg-[#c084fc]/[0.06] rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4">
          {/* Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-10 sm:mb-12 text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-none mb-3 text-[#111111]">
              Our <span className="text-[#9b5cff]">Events</span>
            </h2>
            <p className="text-[#5f5f5f] text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Explore our workshops, sessions, and past events.
            </p>
          </motion.div>

          {/* 3-Card Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {recentEvents.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
                interactive={false}
              />
            ))}
          </div>

          {/* Sharp Editorial CTA Divider */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-12 sm:mt-14 flex items-center gap-4 sm:gap-6"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-black/15 to-black/20" />

            <Link
              to="/events"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#18181b] text-white hover:!text-white text-sm font-semibold tracking-[-0.01em] rounded-none border border-[#18181b] shadow-[0_10px_30px_rgba(24,24,27,0.14)] hover:shadow-[0_14px_36px_rgba(155,92,255,0.3)] hover:border-[#7c3aed] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 overflow-hidden"
            >
              {/* Purple wipe fill on hover */}
              <span className="absolute inset-0 bg-gradient-to-r from-[#9b5cff] via-[#8b5cf6] to-[#7c3aed] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">See All Events</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-black/15 to-black/20" />
          </motion.div>
        </div>
      </section>
    </>
  );
}
