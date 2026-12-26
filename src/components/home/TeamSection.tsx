import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Linkedin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAM_SESSIONS, LINKEDIN_URLS } from '../../data';

// Cards wrap and center; leftover cards sit in the middle of the last row
const TEAM_GRID_CLASS =
  'flex flex-wrap justify-center gap-2 sm:gap-4 max-w-6xl mx-auto';

// Phones: 3 per row. From md up: 5 per row (Leads) and 6 per row (Co-Leads)
const TEAM_CARD_CLASS =
  'w-[calc((100%-1rem)/3)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-4rem)/5)] h-auto';

const CO_LEAD_CARD_CLASS =
  'w-[calc((100%-1rem)/3)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-5rem)/6)] h-auto';

// Working Team: 7 per row from md up when the team is large
const WORKING_CARD_CLASS =
  'w-[calc((100%-1rem)/3)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-6rem)/7)] h-auto';

const HERO_CARD_CLASS =
  'w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/2)] h-auto';

const getInitials = (name: string) =>
  name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const target = e.currentTarget;
  const src = target.src;
  if (src.endsWith('.png')) {
    target.src = src.replace('.png', '.jpg');
  } else if (src.endsWith('.jpg')) {
    target.src = src.replace('.jpg', '.jpeg');
  } else {
    target.style.display = 'none';
  }
};

// 👤 Reusable team member card
type TeamMember = (typeof TEAM_SESSIONS)[number]['members'][number];

// 🔗 LinkedIn icon pinned to the top-left corner
function LinkedInCorner({ name, url }: { name: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
      title={`${name} on LinkedIn`}
      className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-40 inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-white/95 text-[#0A66C2] shadow-md hover:bg-[#0A66C2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
    >
      <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
    </a>
  );
}

function MemberCard({
  member,
  onView,
  variant = 'standard',
  delay = 0,
  className = '',
}: {
  key?: React.Key;
  member: TeamMember;
  onView: (member: TeamMember) => void;
  variant?: 'hero' | 'standard';
  delay?: number;
  className?: string;
}) {
  const isHero = variant === 'hero';
  const linkedin = LINKEDIN_URLS[member.name];

  return (
    <motion.div
      initial={{ opacity: 0, y: isHero ? 24 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: isHero ? 0.4 : 0.35, delay }}
      className={`relative group rounded-2xl overflow-hidden bg-[#18181b] transition-all duration-300 ${
        isHero ? 'shadow-lg hover:shadow-2xl' : 'shadow-md hover:shadow-xl'
      } ${className}`}
    >
      <div className="aspect-[3/4] relative overflow-hidden bg-[#18181b]">
        {/* Fallback avatar initials */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1e1b2e] to-[#120f1d] text-center ${isHero ? 'p-4' : 'p-3'}`}>
          <div
            className={`rounded-full bg-[#9b5cff]/20 border border-[#9b5cff]/40 flex items-center justify-center font-bold text-[#b784ff] mb-2 shadow-inner ${
              isHero ? 'w-14 h-14 sm:w-16 sm:h-16 text-lg sm:text-xl' : 'w-10 h-10 sm:w-12 sm:h-12 text-sm sm:text-base'
            }`}
          >
            {getInitials(member.name)}
          </div>
          <span className="text-xs font-semibold text-white/90 truncate max-w-full px-2">{member.name}</span>
        </div>

        <img
          src={member.image}
          alt={member.name}
          className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 z-10 ${
            isHero ? 'transition-transform duration-700' : 'transition-transform duration-500'
          }`}
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none z-20" />

        {/* Click anywhere on the photo to view it larger */}
        <button
          type="button"
          onClick={() => onView(member)}
          aria-label={`View photo of ${member.name}`}
          className="absolute inset-0 z-[35] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9b5cff]"
        />

        {linkedin && <LinkedInCorner name={member.name} url={linkedin} />}

        {isHero ? (
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 z-30 flex flex-col items-center text-center">
            <h3 className="text-sm sm:text-xl font-bold text-white mb-0.5 drop-shadow-md leading-snug line-clamp-2">
              {member.name}
            </h3>
            <p className="text-[#b784ff] font-semibold text-[10px] sm:text-sm drop-shadow-sm whitespace-nowrap truncate">
              {member.position}
            </p>
          </div>
        ) : (
          <div className="absolute bottom-0 left-0 right-0 p-1.5 sm:p-2.5 z-30 flex flex-col items-center text-center">
            <h4 className="text-[10px] sm:text-xs font-bold text-white group-hover:text-[#b784ff] transition-colors mb-0.5 drop-shadow-md leading-tight line-clamp-2">
              {member.name}
            </h4>
            <p className="text-[#b784ff] font-semibold text-[8px] sm:text-[10px] drop-shadow-sm leading-tight line-clamp-3">
              {member.position}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// 🔍 Full-size photo viewer
function PhotoViewer({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const linkedin = LINKEDIN_URLS[member.name];

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={member.name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[min(26rem,calc((100vh-8rem)*0.75))] rounded-2xl overflow-hidden bg-[#18181b]"
      >
        <div className="aspect-[3/4] relative">
          <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-[#b784ff]">
            {getInitials(member.name)}
          </div>
          <img
            src={member.image}
            alt={member.name}
            className="absolute inset-0 w-full h-full object-cover"
            onError={handleImageError}
          />
          {linkedin && <LinkedInCorner name={member.name} url={linkedin} />}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            className="absolute top-2 right-2 z-40 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 text-center">
          <h3 className="text-lg font-bold text-white">{member.name}</h3>
          <p className="text-[#b784ff] text-sm font-semibold">{member.position}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  const [activeSessionId, setActiveSessionId] = useState<string>(TEAM_SESSIONS[0].id);

  const activeSession =
    TEAM_SESSIONS.find((s) => s.id === activeSessionId) ?? TEAM_SESSIONS[0];

  const MEMBERS = activeSession.members;
  const [viewing, setViewing] = useState<TeamMember | null>(null);
  const closeViewer = React.useCallback(() => setViewing(null), []);

  const captain = MEMBERS.find(
    (m) =>
      m.position?.toLowerCase().includes('captain') &&
      !m.position?.toLowerCase().includes('co-captain')
  );
  const coCaptain = MEMBERS.find(
    (m) => m.position?.toLowerCase().includes('co-captain')
  );
  const teamLeads = MEMBERS.filter(
    (m) =>
      m.id !== captain?.id &&
      m.id !== coCaptain?.id &&
      m.position?.toLowerCase().includes('lead') &&
      !m.position?.toLowerCase().includes('co-lead') &&
      !m.position?.toLowerCase().includes('swt')
  );
  const teamCoLeads = MEMBERS.filter(
    (m) =>
      m.id !== captain?.id &&
      m.id !== coCaptain?.id &&
      m.position?.toLowerCase().includes('co-lead') &&
      !m.position?.toLowerCase().includes('swt')
  );
  const assigned = new Set(
    [captain, coCaptain, ...teamLeads, ...teamCoLeads].map((m) => m?.id)
  );
  const rest = MEMBERS.filter((m) => !assigned.has(m.id));
  // Seniors and juniors get separate titles and grids
  const isJunior = (m: TeamMember) => m.position?.toUpperCase().includes('JWT');
  const hasSplit = rest.some((m) => /SWT|JWT/i.test(m.position ?? ''));
  const workingGroups = [
    {
      title: hasSplit ? 'Senior Working Team' : 'Working Team',
      members: rest.filter((m) => !isJunior(m)),
    },
    {
      title: 'Junior Working Team',
      members: rest.filter((m) => isJunior(m)),
    },
  ].filter((group) => group.members.length > 0);
  // Small cards are only needed for a large team
  const isLargeTeam = rest.length > 15;
  const workingCardClass = isLargeTeam ? WORKING_CARD_CLASS : TEAM_CARD_CLASS;

  return (
    <>
      {/* 👥 1. MEMBERS SECTION */}
      <section id="members" className="py-12 sm:py-24 border-b border-black/10 bg-[#f5f3ef]">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 sm:mb-10 text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-none mb-2 sm:mb-3">
              Our <span className="text-[#9b5cff]">Team</span>
            </h2>
            <p className="text-[#5f5f5f] text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Meet the passionate builders and student leaders driving the AWS Student Builder Group MUJ.
            </p>
          </motion.div>

          <div className="flex justify-center mb-10 sm:mb-16 overflow-x-auto pb-4 sm:pb-0 px-2">
            <div
              role="tablist"
              aria-label="Select team session"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-black/10 shadow-sm whitespace-nowrap"
            >
              {TEAM_SESSIONS.map((session, idx) => {
                const isActive = session.id === activeSession.id;
                return (
                  <button
                    key={session.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSessionId(session.id)}
                    className={`relative px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-[#52525b] hover:text-[#18181b]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="team-session-pill"
                        className="absolute inset-0 rounded-full bg-[#18181b]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                      {session.label}
                      {idx === 0 && (
                        <span
                          className={`text-[8px] sm:text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-full ${
                            isActive ? 'bg-[#9b5cff] text-white' : 'bg-purple-50 text-[#7c3aed]'
                          }`}
                        >
                          Current
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSession.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {/* TIER 1 */}
              {(captain || coCaptain) && (
                <div className="mb-10 sm:mb-16">
                  <div className="text-center mb-8 sm:mb-10">
                    <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                      {captain && coCaptain
                        ? 'Captain and Co-Captain'
                        : captain
                          ? 'Captain'
                          : 'Co-Captain'}
                    </h3>
                  </div>
                  <div className="flex justify-center gap-3 sm:gap-6 max-w-lg mx-auto">
                    {captain && (
                      <MemberCard member={captain} onView={setViewing} variant="hero" className={HERO_CARD_CLASS} />
                    )}
                    {coCaptain && (
                      <MemberCard member={coCaptain} onView={setViewing} variant="hero" delay={0.1} className={HERO_CARD_CLASS} />
                    )}
                  </div>
                </div>
              )}
              {/* TIER 2 */}
              {(teamLeads.length > 0 || teamCoLeads.length > 0) && (
                <div className="mb-14 sm:mb-20">
                  <div className="text-center mb-8 sm:mb-10">
                    <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                      Leads & Co-Leads
                    </h3>
                  </div>
                  {teamLeads.length > 0 && (
                    <div className="mb-5 sm:mb-6">
                      <div className={TEAM_GRID_CLASS}>
                        {teamLeads.map((member, i) => (
                          <MemberCard
                            key={member.id}
                            member={member}
                            onView={setViewing}
                            delay={(i % 5) * 0.07}
                            className={TEAM_CARD_CLASS}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  {teamCoLeads.length > 0 && (
                    <div>
                      <div className={TEAM_GRID_CLASS}>
                        {teamCoLeads.map((member, i) => (
                          <MemberCard
                            key={member.id}
                            member={member}
                            onView={setViewing}
                            delay={(i % 5) * 0.07}
                            className={CO_LEAD_CARD_CLASS}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {/* TIER 3 */}
              {workingGroups.map((group) => (
                <div key={group.title} className="mb-14 sm:mb-20 last:mb-0">
                  <div className="text-center mb-8 sm:mb-10">
                    <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                      {group.title}
                    </h3>
                  </div>
                  <div className={TEAM_GRID_CLASS}>
                    {group.members.map((member, i) => (
                      <MemberCard
                        key={member.id}
                        member={member}
                        onView={setViewing}
                        delay={(i % 7) * 0.05}
                        className={workingCardClass}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {createPortal(
        <AnimatePresence>
          {viewing && <PhotoViewer key={viewing.id} member={viewing} onClose={closeViewer} />}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
