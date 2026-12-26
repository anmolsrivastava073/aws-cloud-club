import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHIP_ROWS, CHIP_CELL, CHIP_SIZE, CHIP_PURPLE } from '../brand/ChipLogo';

const TOTAL_MS = 1650;
const EXIT_MS = 450;

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (isExiting) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isExiting]);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(elapsed / TOTAL_MS, 1);
      // Smooth ease-out cubic so it accelerates early and lands cleanly at 100
      const eased = 1 - Math.pow(1 - linear, 3);
      setProgress(Math.round(eased * 100));

      if (linear >= 1) {
        setIsExiting(true);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!isExiting) return;
    const timer = window.setTimeout(() => {
      setIsVisible(false);
      onCompleteRef.current();
    }, EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [isExiting]);

  const statusText =
    progress < 35
      ? 'Connecting chapter'
      : progress < 75
        ? 'Loading workshops & team'
        : 'Ready';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="editorial-preloader"
          role="status"
          aria-label="Loading AWS Student Builder Group MUJ"
          initial={{ opacity: 1, y: 0 }}
          animate={
            isExiting
              ? { opacity: 0, y: -18 }
              : { opacity: 1, y: 0 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col justify-between bg-[#f5f3ef] text-[#18181b] aws-grid-bg px-6 py-6 sm:px-10 sm:py-8 select-none overflow-hidden"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#52525b]">
            <span className="flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9b5cff]" />
              AWS SBG · MUJ
            </span>
            <button
              type="button"
              onClick={() => setIsExiting(true)}
              className="px-3 py-1 rounded-full border border-black/15 bg-white/80 hover:bg-white hover:border-black/30 text-[#18181b] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff]"
            >
              Skip
            </button>
          </div>

          {/* Center mark & wordmark */}
          <div className="flex flex-col items-center justify-center text-center my-auto">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-7 flex items-center justify-center">
              <svg
                viewBox={`-8 -8 ${CHIP_SIZE + 16} ${CHIP_SIZE + 16}`}
                className="w-full h-full"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Faint blueprint grid of the chip */}
                <g fill="none" stroke="rgba(17,17,17,0.1)" strokeWidth="0.6">
                  {CHIP_ROWS.flatMap((cols, r) =>
                    cols.map((c) => (
                      <rect
                        key={`bg-${r}-${c}`}
                        x={c * CHIP_CELL}
                        y={r * CHIP_CELL}
                        width={CHIP_CELL}
                        height={CHIP_CELL}
                      />
                    ))
                  )}
                </g>

                {/* Crisp staggered pixel lock-in */}
                <g shapeRendering="crispEdges">
                  {CHIP_ROWS.flatMap((cols, r) =>
                    cols.map((c, idx) => (
                      <motion.rect
                        key={`fg-${r}-${c}`}
                        x={c * CHIP_CELL}
                        y={r * CHIP_CELL}
                        width={CHIP_CELL + 0.05}
                        height={CHIP_CELL + 0.05}
                        fill={CHIP_PURPLE}
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        initial={{ opacity: 0, scale: 0.45 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: (r * 0.045) + (idx * 0.025),
                          type: 'spring',
                          stiffness: 420,
                          damping: 26,
                        }}
                      />
                    ))
                  )}
                </g>
              </svg>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] text-[#18181b]"
            >
              AWS <span className="text-[#9b5cff]">Student Builder Group</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#52525b]"
            >
              Manipal University Jaipur
            </motion.p>
          </div>

          {/* Bottom hairline progress bar */}
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#52525b] mb-2">
              <span>{statusText}</span>
              <span className="tabular-nums text-[#18181b] font-semibold">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="w-full h-[2px] bg-black/10 overflow-hidden">
              <motion.div
                className="h-full bg-[#18181b] origin-left"
                style={{ scaleX: progress / 100 }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
