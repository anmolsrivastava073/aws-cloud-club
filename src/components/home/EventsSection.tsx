import { motion } from 'motion/react';
import EventCard from '../events/EventCard';
import { EVENTS } from '../../data';

export default function EventsSection() {
  const sortedEvents = [...EVENTS].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <>
      {/* EVENTS */}
      <section id="events" className="py-12 sm:py-16 border-b border-black/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-6 sm:mb-7 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 text-center sm:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-none mb-2">
                Events
              </h2>
              <p className="text-[#5f5f5f] text-xs sm:text-sm md:text-base">
                Explore our workshops, sessions, and past events.
              </p>
            </motion.div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {sortedEvents.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
