import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import HeroAmbientGlow from '../brand/HeroAmbientGlow';
import ChipLogo from '../brand/ChipLogo';


export default function HeroSection({ introDone, hadPreloader }: { introDone: boolean; hadPreloader: boolean }) {
  return (
    <>
      <section className="relative w-full h-[100dvh] min-h-[850px] border-b border-black/10 bg-[#f5f3ef]">
        <HeroAmbientGlow />

        {/* EXACT MATHEMATICAL CENTER - Shifted up */}
        <div className="absolute top-[38%] md:top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl flex flex-col items-center justify-center text-center z-10 px-4 sm:px-8">
          
          <motion.div
            animate={introDone ? { y: [0, -6, 0] } : { y: 0 }}
            transition={
              introDone
                ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
            className="relative w-24 sm:w-32 md:w-40 lg:w-48 aspect-square mb-6 sm:mb-8 mx-auto flex items-center justify-center overflow-visible origin-center group cursor-pointer shrink-0"
          >
            <div className="absolute inset-0 bg-[#9b5cff]/8 rounded-full blur-xl sm:blur-2xl pointer-events-none group-hover:bg-[#9b5cff]/15 transition-all duration-500" />
            <ChipLogo className="h-full w-full overflow-visible transition-transform duration-300 group-hover:scale-[1.02]" />
          </motion.div>

          <motion.div
            initial={hadPreloader ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              hadPreloader
                ? { duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0 }
            }
            className="relative flex flex-col items-center justify-center w-full"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight flex flex-wrap items-center justify-center gap-x-[0.35em] gap-y-3 sm:gap-y-4 leading-normal w-full max-w-[90vw]">
              {['AWS', 'STUDENT', 'BUILDER', 'GROUP'].map((word, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5">
                  {word.split('').map((char, cIdx) => (
                    <span key={cIdx} className="inline-block font-bold text-[#18181b] hover:text-[#9b5cff] transition-colors duration-150">
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <h2 className="mt-3 sm:mt-4 text-xs sm:text-[13px] md:text-sm lg:text-base font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] flex flex-wrap items-center justify-center gap-x-[0.8em] gap-y-2 sm:gap-y-3 leading-normal w-full max-w-[90vw] text-center">
              {['MANIPAL', 'UNIVERSITY', 'JAIPUR'].map((word, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap">
                  {word.split('').map((char, cIdx) => (
                    <span key={cIdx} className="inline-block font-semibold text-[#9b5cff]">
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <div className="mt-5 sm:mt-6 flex items-center justify-center w-full">
              <div className="w-32 sm:w-80 h-[1.5px] bg-gradient-to-r from-transparent via-[#9b5cff]/40 to-transparent" />
            </div>

            {/* 
              🔥 FIX FOR ZOOM COLLISION: 
              Attached to the bottom of the absolutely centered title block.
              Since this flows down from the center, it never affects the height of the core layout,
              keeping the Preloader perfectly aligned while avoiding the collision.
            */}
            <div className="absolute top-full left-0 w-full pt-8 sm:pt-12 flex flex-col items-center z-20 pointer-events-auto">
              <p className="text-[#5f5f5f] text-xs sm:text-sm md:text-base max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed text-center px-2">
                A student-led community at Manipal University Jaipur focused on learning,
                building, and growing with cloud technologies through real-world exposure
                and collaboration.
              </p>
              
              <div className="flex flex-col sm:flex-row w-full sm:w-auto justify-center gap-3 sm:gap-4 px-2 sm:px-0">
                <Link
                  to="/#events"
                  onClick={() => document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative overflow-hidden w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#18181b] text-white font-bold text-sm shadow-md transition-all duration-300 hover:shadow-[0_8px_30px_rgba(155,92,255,0.3)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2.5"
                >
                  <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-25 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
                  <span>Explore Events</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#b784ff]" />
                </Link>
                <Link
                  to="/#about"
                  onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/80 hover:bg-white text-[#18181b] font-semibold text-sm border border-black/10 hover:border-[#9b5cff]/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center backdrop-blur-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>
            
          </motion.div>
        </div>
      </section>

    </>
  );
}
