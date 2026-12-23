import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const COMMUNITY_LINK =
  'https://chat.whatsapp.com/KcBmAKG9rBI3jwkBWC11kE?s=cl&p=a&iam=2';

interface DeckCard {
  id: string;
  num: string;
  title: string;
  caption: string;
  image: string;
}

const DECK_CARDS: DeckCard[] = [
  {
    id: 'workshops',
    num: '01',
    title: 'Hands-on Workshops',
    caption:
      'Guided coding sessions in campus lecture halls to configure AWS environments and deploy real apps.',
    image: '/images/img3.jpg',
  },
  {
    id: 'speakers',
    num: '02',
    title: 'Invited AWS Professionals',
    caption:
      'Learn directly from AWS Developer Advocates, Community Builders, and working cloud architects.',
    image: '/images/Pawansharmaspeaking.png',
  },
  {
    id: 'qa',
    num: '03',
    title: 'Interactive Live Demos',
    caption:
      'Ask questions live, join cloud quizzes, and explore how real-world systems scale on AWS.',
    image: '/images/img2.jpg',
  },
  {
    id: 'hackathons',
    num: '04',
    title: 'Projects & Study Jams',
    caption:
      'Collaborate across branches on hackathons, cloud projects, and AWS certification study jams.',
    image: '/images/cloudquestimg1.png',
  },
  {
    id: 'mentorship',
    num: '05',
    title: 'Mentorship & Open Access',
    caption:
      'Open to every MUJ student across all years and branches, with all workshops and sessions free.',
    image: '/images/aws-launch-event.jpeg',
  },
  {
    id: 'deploy',
    num: '06',
    title: 'Localhost to Cloud Host',
    caption:
      'Go from writing your first backend endpoint to deploying live, scalable applications on AWS.',
    image: '/images/img1.jpg',
  },
  {
    id: 'careers',
    num: '07',
    title: 'Career Talks & Quizzes',
    caption:
      'Placement insights, real-world architecture breakdowns, and interactive cloud quiz rounds with goodies.',
    image: '/images/cloudquestimg2.png',
  },
  {
    id: 'community',
    num: '08',
    title: 'A Builder Community',
    caption:
      'Connect with fellow student developers, domain leads, and mentors building together at MUJ.',
    image: '/images/aws-launchevent-members.jpeg',
  },
];

const drawTransition = (delay: number, duration = 0.65) => ({
  pathLength: { duration, delay, ease: [0.22, 1, 0.36, 1] as const },
  opacity: { duration: 0.15, delay },
});

const PILE_SKETCHES = [
  {
    id: 'cloud',
    label: 'Cloud deploy sketch',
    bg: 'bg-[#f5f3ef]',
    idle: { x: 0, y: 2, rotate: -10 },
    hover: { x: -30, y: -10, rotate: -17 },
    renderSvg: (reduceMotion: boolean | null, hovered: boolean) => {
      const target = hovered ? { pathLength: 1, opacity: 1 } : { pathLength: 1, opacity: 1 };
      const initial = reduceMotion ? false : { pathLength: 0, opacity: 0 };
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
          <motion.path
            d="M14 31h21a6.5 6.5 0 0 0 1.2-12.9A9 9 0 0 0 19 15.2a7.5 7.5 0 0 0-5 15.8Z"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.1, 0.85)}
          />
          <motion.path
            d="M24 31v7m-7-4l7-3 7 3"
            stroke="#9b5cff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.45, 0.5)}
          />
          <motion.path
            d="M21 24l3-3 3 3m-3-3v6"
            stroke="#9b5cff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.65, 0.45)}
          />
        </svg>
      );
    },
  },
  {
    id: 'terminal',
    label: 'Code window sketch',
    bg: 'bg-[#efe9ff]',
    idle: { x: 0, y: -2, rotate: -3 },
    hover: { x: -10, y: -15, rotate: -6 },
    renderSvg: (reduceMotion: boolean | null, hovered: boolean) => {
      const target = hovered ? { pathLength: 1, opacity: 1 } : { pathLength: 1, opacity: 1 };
      const initial = reduceMotion ? false : { pathLength: 0, opacity: 0 };
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
          <motion.rect
            x="7"
            y="10"
            width="34"
            height="28"
            rx="5"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.18, 0.8)}
          />
          <motion.path
            d="M7 18h34"
            stroke="#111111"
            strokeWidth="1.75"
            strokeLinecap="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.45, 0.4)}
          />
          <circle cx="13" cy="14" r="1.3" fill="#9b5cff" />
          <circle cx="17.5" cy="14" r="1.3" fill="#111111" />
          <motion.path
            d="M15 24l4 3.5-4 3.5"
            stroke="#9b5cff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.6, 0.45)}
          />
          <motion.path
            d="M23 31h9"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.75, 0.4)}
          />
        </svg>
      );
    },
  },
  {
    id: 'idea',
    label: 'Lightbulb idea sketch',
    bg: 'bg-[#f5f3ef]',
    idle: { x: 0, y: 3, rotate: 5 },
    hover: { x: 10, y: -13, rotate: 7 },
    renderSvg: (reduceMotion: boolean | null, hovered: boolean) => {
      const target = hovered ? { pathLength: 1, opacity: 1 } : { pathLength: 1, opacity: 1 };
      const initial = reduceMotion ? false : { pathLength: 0, opacity: 0 };
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
          <motion.path
            d="M24 11a10 10 0 0 0-6.2 17.8c1.1.9 1.7 2.2 1.7 3.6V34h9v-1.6c0-1.4.6-2.7 1.7-3.6A10 10 0 0 0 24 11Z"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.25, 0.85)}
          />
          <motion.path
            d="M20 38h8m-6.5-10.5l2.5-3 2.5 3"
            stroke="#9b5cff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.6, 0.45)}
          />
          <motion.path
            d="M24 5v2.5M10 17l2.2 1M38 17l-2.2 1M13 8l1.8 1.8M35 8l-1.8 1.8"
            stroke="#9b5cff"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.75, 0.5)}
          />
        </svg>
      );
    },
  },
  {
    id: 'rocket',
    label: 'Launch rocket sketch',
    bg: 'bg-white',
    idle: { x: 0, y: -1, rotate: 11 },
    hover: { x: 30, y: -8, rotate: 17 },
    renderSvg: (reduceMotion: boolean | null, hovered: boolean) => {
      const target = hovered ? { pathLength: 1, opacity: 1 } : { pathLength: 1, opacity: 1 };
      const initial = reduceMotion ? false : { pathLength: 0, opacity: 0 };
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
          <motion.path
            d="M24 9c5.5 4.2 8.5 10.6 8.5 17.5L24 31l-8.5-4.5C15.5 19.6 18.5 13.2 24 9Z"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.32, 0.85)}
          />
          <motion.path
            d="M15.5 26.5l-4.5 5 5.5 1m16-6l4.5 5-5.5 1"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.65, 0.45)}
          />
          <circle cx="24" cy="20" r="2.7" stroke="#9b5cff" strokeWidth="2" />
          <motion.path
            d="M21 34l3 5 3-5"
            stroke="#9b5cff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={initial}
            whileInView={target}
            viewport={{ once: true }}
            transition={drawTransition(0.8, 0.4)}
          />
        </svg>
      );
    },
  },
];

function JoinCommunity() {
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="max-w-3xl mx-auto pt-6 sm:pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-7 text-center sm:text-left"
    >
      {/* Left: Animated sketch pile + headline */}
      <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
        <div
          aria-hidden="true"
          className="relative flex items-center justify-center -space-x-5 sm:-space-x-6 py-2 px-4 cursor-pointer"
        >
          {PILE_SKETCHES.map((sketch, idx) => (
            <motion.div
              key={`${sketch.id}-${isHovered ? 'draw' : 'rest'}`}
              aria-label={sketch.label}
              initial={false}
              animate={
                reduceMotion
                  ? { x: 0, y: 0, rotate: 0, scale: 1 }
                  : isHovered
                    ? { ...sketch.hover, scale: 1.1 }
                    : { ...sketch.idle, scale: 1 }
              }
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 20,
                delay: isHovered ? idx * 0.03 : 0,
              }}
              style={{ zIndex: PILE_SKETCHES.length - idx }}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-black/15 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.2)] flex items-center justify-center shrink-0 ${sketch.bg}`}
            >
              {sketch.renderSvg(reduceMotion, isHovered)}
            </motion.div>
          ))}
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.04em] text-[#111111] leading-tight">
            Join our <span className="text-[#9b5cff]">community</span>
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#52525b]">
            Open to every MUJ student. Workshops, study jams, and builder sessions.
          </p>
        </div>
      </div>

      {/* Right: Larger pill CTA balanced with the headline and sketches */}
      <motion.a
        href={COMMUNITY_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join our WhatsApp community"
        whileHover={reduceMotion ? undefined : { scale: 1.04, y: -1 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className="group relative inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#9b5cff] px-7 py-4 text-base font-semibold !text-white hover:!text-white shadow-[0_14px_28px_-10px_rgba(17,17,17,0.45)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative z-10 w-5 h-5 text-white shrink-0"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.17-1.56-1.17-2.98 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.66.78 1.95.92.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
        <span className="relative z-10 whitespace-nowrap text-white">Join WhatsApp</span>
      </motion.a>
    </motion.div>
  );
}

export default function LearnAndBuildSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-advance every 3 seconds only while the section is in view; resets on manual navigation
  useEffect(() => {
    if (!isInView) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DECK_CARDS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isInView, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DECK_CARDS.length) % DECK_CARDS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DECK_CARDS.length);
  };

  const handleCardClick = (
    e: MouseEvent<HTMLDivElement>,
    idx: number,
    isCenter: boolean
  ) => {
    if (!isCenter) {
      setActiveIndex(idx);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width / 2) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    const total = DECK_CARDS.length;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <section
      ref={sectionRef}
      id="what-we-do"
      className="scroll-mt-16 pt-16 sm:pt-24 pb-14 sm:pb-20 border-b border-black/10 bg-white aws-grid-bg overflow-hidden"
    >
      <div id="perks" className="sr-only" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-tight sm:leading-none mb-4 text-[#111111]">
            How We <span className="text-[#9b5cff]">Learn &amp; Build</span>
          </h2>
          <p className="text-[#52525b] text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From <span className="aws-highlight font-medium text-[#111111]">campus workshops</span> and{' '}
            <span className="aws-highlight font-medium text-[#111111]">hackathons</span> to direct sessions with invited AWS professionals.
          </p>
        </motion.div>

        {/* Fanned Real-Photo Poster Deck */}
        <div className="relative h-[260px] sm:h-[330px] md:h-[360px] flex items-center justify-center mb-10 sm:mb-12 select-none">
          {DECK_CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const xStep = isMobile ? 42 : 148;
            const translateX = offset * xStep;
            const rotate = offset * (isMobile ? 4.5 : 5.5);
            const scale = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.76;
            const translateY = absOffset * (isMobile ? 8 : 12);
            const zIndex = 30 - absOffset * 10;
            const opacity = absOffset > 2 ? 0 : isCenter ? 1 : absOffset === 1 ? 0.92 : 0.75;

            return (
              <motion.div
                key={card.id}
                onClick={(e) => handleCardClick(e, idx, isCenter)}
                animate={{
                  x: translateX,
                  y: translateY,
                  rotate,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                }}
                style={{ zIndex }}
                className={`absolute w-[280px] sm:w-[390px] md:w-[440px] aspect-[4/3] rounded-xl overflow-hidden cursor-pointer border transition-shadow duration-300 ${
                  isCenter
                    ? 'border-black/20 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.32)]'
                    : 'border-black/15 shadow-md hover:brightness-105'
                }`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Clean poster legibility scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isCenter
                      ? 'bg-gradient-to-t from-black/85 via-black/20 to-black/10'
                      : 'bg-black/25'
                  }`}
                />

                {/* Top Poster Number */}
                <div className="absolute top-3 left-3 flex items-center">
                  <span
                    className={`text-[10px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded-sm ${
                      isCenter
                        ? 'bg-white text-[#111111]'
                        : 'bg-black/60 text-white/90'
                    }`}
                  >
                    {card.num}
                  </span>
                </div>

                {/* Bottom Card Copy */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-left transition-opacity duration-200 ${
                    isCenter ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <h3 className="text-base sm:text-xl font-bold tracking-tight text-white mb-1 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-200 leading-relaxed">
                    {card.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <JoinCommunity />
      </div>
    </section>
  );
}
