import React, { useState, useEffect, useRef } from 'react';
import { Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAM_SESSIONS, LINKEDIN_URLS } from '../../data';

// Same column counts as before (2 / 3 / 4 / 5), but leftover cards center on the last row
const TEAM_GRID_CLASS =
  'flex flex-wrap justify-center gap-3 sm:gap-5 max-w-6xl mx-auto';

const TEAM_CARD_CLASS =
  'w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2.5rem)/3)] md:w-[calc((100%-3.75rem)/4)] lg:w-[calc((100%-5rem)/5)] h-auto';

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

function MemberCard({
  member,
  variant = 'standard',
  delay = 0,
  className = '',
}: {
  member: TeamMember;
  variant?: 'hero' | 'standard';
  delay?: number;
  className?: string;
}) {
  const isHero = variant === 'hero';
  const linkedin = LINKEDIN_URLS[member.name];
  const [showLink, setShowLink] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showLink) return;
    const handleOutside = (e: Event) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setShowLink(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [showLink]);

  return (
    <motion.div
      ref={cardRef}
      onClick={() => linkedin && setShowLink((v) => !v)}
      onMouseLeave={() => setShowLink(false)}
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
        
        {/* 🔗 LinkedIn button */}
        {linkedin && (
          <>
          <div
            className={`absolute inset-0 z-[25] pointer-events-none bg-gradient-to-b from-black/30 via-black/60 to-black/30 transition-opacity duration-300 ${
              showLink ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          />
          <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              title={`${member.name} on LinkedIn`}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md bg-white/95 text-[#0A66C2] text-[10px] sm:text-xs font-semibold shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 hover:bg-[#0A66C2] hover:text-white transition-all duration-300 ${
                showLink
                  ? 'opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto'
              }`}
            >
              <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
          </>
        )}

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
          <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4 z-30 flex flex-col items-center text-center">
            <h4 className="text-[11px] sm:text-sm font-bold text-white group-hover:text-[#b784ff] transition-colors mb-0.5 drop-shadow-md leading-snug line-clamp-2">
              {member.name}
            </h4>
            <p className="text-[#b784ff] font-semibold text-[9px] sm:text-xs drop-shadow-sm whitespace-nowrap truncate">
              {member.position}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  const [activeSessionId, setActiveSessionId] = useState<string>(TEAM_SESSIONS[0].id);

  const activeSession =
    TEAM_SESSIONS.find((s) => s.id === activeSessionId) ?? TEAM_SESSIONS[0];

  const MEMBERS = activeSession.members;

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
  const swtMembers = MEMBERS.filter(
    (m) =>
      m.id !== captain?.id &&
      m.id !== coCaptain?.id &&
      (m.position?.toLowerCase().includes('swt') ||
        (!teamLeads.some((l) => l.id === m.id) && !teamCoLeads.some((c) => c.id === m.id)))
  );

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
                  <div className="flex justify-center gap-3 sm:gap-6 max-w-lg mx-auto">
                    {captain && (
                      <MemberCard member={captain} variant="hero" className={HERO_CARD_CLASS} />
                    )}
                    {coCaptain && (
                      <MemberCard member={coCaptain} variant="hero" delay={0.1} className={HERO_CARD_CLASS} />
                    )}
                  </div>
                </div>
              )}
              {/* TIER 2 */}
              {(teamLeads.length > 0 || teamCoLeads.length > 0) && (
                <div className="mb-14 sm:mb-20">
                  <div className="text-center mb-8 sm:mb-10">
                    <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                      Leads and Co leads
                    </h3>
                  </div>
                  {teamLeads.length > 0 && (
                    <div className="mb-5 sm:mb-6">
                      <div className={TEAM_GRID_CLASS}>
                        {teamLeads.map((member, i) => (
                          <MemberCard
                            key={member.id}
                            member={member}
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
                            delay={(i % 5) * 0.07}
                            className={TEAM_CARD_CLASS}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {/* TIER 3 */}
              {swtMembers.length > 0 && (
                <div>
                  <div className="text-center mb-8 sm:mb-10">
                    <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                      {activeSession.workingTeamLabel}
                    </h3>
                  </div>
                  <div className={TEAM_GRID_CLASS}>
                    {swtMembers.map((member, i) => (
                      <MemberCard
                        key={member.id}
                        member={member}
                        delay={(i % 5) * 0.07}
                        className={TEAM_CARD_CLASS}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

    </>
  );
}
