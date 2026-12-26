import { useParams, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Clock, ArrowLeft, Lock, ExternalLink, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EVENTS } from '../data';
import { getEventStatus } from '../components/events/EventCard';

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const event = EVENTS.find((e) => eventId === `event${e.id}`);

  // State for the image lightbox
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const expired = event ? getEventStatus(event.date) === 'past' : false;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [eventId]);

  // Lock body scroll and handle Escape when lightbox is open
  useEffect(() => {
    if (!selectedPhoto) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [selectedPhoto]);

  if (!event) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#f5f3ef] px-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4 text-[#18181b]">
            Event not found
          </h2>
          <Link to="/" className="aws-button-primary">
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="pt-20 sm:pt-28 pb-16 sm:pb-24 bg-[#f5f3ef] min-h-[100dvh] text-[#18181b] aws-grid-bg overflow-x-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* BACK LINK */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 sm:gap-2 text-[#666666] hover:text-[#9b5cff] transition-colors mb-6 sm:mb-10 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Back to Events
            </Link>
          </motion.div>

          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-12">
            
            {/* LEFT CONTENT */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="lg:col-span-2 space-y-8 sm:space-y-10 order-last lg:order-first"
            >
              {/* TITLE */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight sm:tracking-[-0.03em] leading-tight sm:leading-[1.05] text-[#18181b]">
                {event.title}
              </h1>

              {/* META LABELS */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 text-[#666666] text-xs sm:text-sm p-4 sm:p-5 bg-white rounded-2xl border border-black/10 shadow-sm">
                <div className="flex items-center gap-2.5 sm:gap-3 font-medium sm:pr-4 sm:border-r border-black/10">
                  <div className="p-1.5 sm:p-2 bg-[#9b5cff]/10 rounded-lg shrink-0"><Calendar className="w-4 h-4 text-[#9b5cff]" /></div>
                  <span className="truncate">{event.date}</span>
                </div>
                <div className="flex items-center gap-2.5 sm:gap-3 font-medium sm:pr-4 sm:border-r border-black/10">
                  <div className="p-1.5 sm:p-2 bg-[#9b5cff]/10 rounded-lg shrink-0"><Clock className="w-4 h-4 text-[#9b5cff]" /></div>
                  <span className="truncate">{event.time}</span>
                </div>
                <div className="flex items-center gap-2.5 sm:gap-3 font-medium">
                  <div className="p-1.5 sm:p-2 bg-[#9b5cff]/10 rounded-lg shrink-0"><MapPin className="w-4 h-4 text-[#9b5cff]" /></div>
                  <span className="truncate">{event.venue}</span>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div>
                <h3 className="text-lg sm:text-2xl font-semibold tracking-tight mb-2.5 sm:mb-4">
                  About the Event
                </h3>
                <p className="text-[#52525b] text-sm sm:text-base leading-relaxed">
                  {event.fullDescription}
                </p>
              </div>

              {/* SPEAKERS */}
              {event.speakers.length > 0 && (
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold tracking-tight mb-4 sm:mb-6">Featured Speakers</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    {event.speakers.map((speaker, i) => (
                      <div key={i} className="aws-card p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 bg-white rounded-2xl border border-black/10">
                        <img src={speaker.image} alt={speaker.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border border-black/10 shrink-0" />
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm sm:text-lg text-[#18181b] truncate">{speaker.name}</h4>
                          <p className="text-[11px] sm:text-sm text-[#7c3aed] font-semibold truncate">{speaker.designation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RECAP */}
              {expired && event.recap && (
                <div className="border-t border-black/10 pt-8 sm:pt-10">
                  <h3 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 sm:mb-5">
                    {event.recap.title}
                  </h3>
                  <div className="space-y-3 sm:space-y-4 text-[#52525b] text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                    {event.recap.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <div className="flex overflow-x-auto sm:grid sm:grid-cols-3 gap-3 sm:gap-4 pb-4 sm:pb-0 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {event.recap.photos.map((img, i) => (
                      <motion.img
                        key={i}
                        src={img}
                        alt={`Recap photo ${i + 1}`}
                        onClick={() => setSelectedPhoto(img)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="rounded-xl border border-black/10 object-cover h-40 sm:h-48 w-64 sm:w-full shrink-0 snap-center shadow-sm cursor-zoom-in relative z-10"
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* RIGHT SIDEBAR (Registration) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="space-y-6 order-first lg:order-last mb-4 lg:mb-0"
            >
              <div className="bg-white border sm:border-2 border-[#9b5cff]/20 sm:border-[#9b5cff]/30 rounded-2xl p-5 sm:p-7 lg:sticky lg:top-24 shadow-md sm:shadow-[0_12px_40px_rgba(155,92,255,0.08)] relative overflow-hidden">
                
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#9b5cff]/10 rounded-full blur-2xl pointer-events-none" />

                {expired ? (
                  <div className="text-center py-5 sm:py-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                    </div>
                    <h3 className="text-[#18181b] text-base sm:text-lg font-bold mb-1">
                      Event Completed
                    </h3>
                    <p className="text-[#666666] text-xs sm:text-sm">
                      Registrations are closed for this session.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 sm:space-y-5 relative z-10">
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold tracking-tight mb-1">
                        Event Registration
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#666666] leading-relaxed">
                        Secure your spot on our official Meetup page to get instant calendar invites.
                      </p>
                    </div>

                    <a
                      href={event.meetupLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aws-button-primary w-full flex justify-center items-center gap-2 text-xs sm:text-sm py-3.5 sm:py-4 shadow-md shadow-[#9b5cff]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Register on Meetup <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>

                    <p className="text-center text-[10px] sm:text-xs text-[#888888]">
                      Free Admission • Open to all students
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Expanded event recap photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 p-4 sm:p-8 cursor-zoom-out backdrop-blur-sm"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/60 transition-colors z-[1010] cursor-pointer"
              aria-label="Close image"
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
            
            {/* The Image */}
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedPhoto}
              alt="Expanded event recap"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()} // Clicking the image itself won't close it
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
