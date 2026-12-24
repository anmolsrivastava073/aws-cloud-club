import { ArrowRight, Instagram, Linkedin, ExternalLink, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';


export default function CommunitySection() {
  return (
    <>
      {/* 🚀 COMMUNITY HUB & CONNECT SECTION */}
      <section className="py-14 sm:py-24 border-t border-black/10 bg-[#f5f3ef] text-[#18181b] relative overflow-hidden aws-grid-bg">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15], x: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] h-[250px] sm:h-[380px] bg-[#9B5CFF]/15 blur-[100px] sm:blur-[130px] rounded-full"
          />
        </div>
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.05em] leading-[1.05] text-[#18181b] mb-4"
          >
            Ready to Build <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9B5CFF] via-[#C084FC] to-[#7C3AED]">
              with Us?
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#52525b] text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12 font-medium"
          >
            Connect with student builders, domain leads, and faculty coordinators at Manipal University Jaipur. Follow our journey, network with leaders, and reserve your seat for upcoming hands-on labs.
          </motion.p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10 text-left">
            <motion.a
              href="https://www.instagram.com/awssbg_muj/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-black/10 p-5 sm:p-7 shadow-xs hover:border-[#9B5CFF]/50 hover:shadow-[0_16px_36px_rgba(155,92,255,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#7C3AED] group-hover:scale-110 group-hover:bg-[#9B5CFF] group-hover:text-white transition-all duration-300 shadow-xs mb-4">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                
                <div className="text-[11px] sm:text-xs font-mono text-[#7C3AED] font-semibold mb-1">
                  @awssbg_muj
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#18181b] group-hover:text-[#7C3AED] transition-colors mb-2">
                  Instagram
                </h3>
                <p className="text-[11px] sm:text-[13px] text-[#52525b] leading-relaxed">
                  Event galleries, speaker reveals, workshop teasers, and real-time stories from Manipal University Jaipur.
                </p>
              </div>
              <div className="mt-5 sm:mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-[11px] sm:text-xs font-bold text-[#18181b] group-hover:text-[#7C3AED] transition-colors">
                <span>Follow on Instagram</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </div>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/company/aws-cloud-club-muj/posts/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-black/10 p-5 sm:p-7 shadow-xs hover:border-[#9B5CFF]/50 hover:shadow-[0_16px_36px_rgba(155,92,255,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#7C3AED] group-hover:scale-110 group-hover:bg-[#0A66C2] group-hover:text-white transition-all duration-300 shadow-xs mb-4">
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-[11px] sm:text-xs font-mono text-[#0A66C2] font-semibold mb-1">
                  AWS Student Builder Group MUJ
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#18181b] group-hover:text-[#7C3AED] transition-colors mb-2">
                  LinkedIn
                </h3>
                <p className="text-[11px] sm:text-[13px] text-[#52525b] leading-relaxed">
                  Session recaps, professional networking, certification cohorts, and career referrals across the cloud ecosystem.
                </p>
              </div>
              <div className="mt-5 sm:mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-[11px] sm:text-xs font-bold text-[#18181b] group-hover:text-[#7C3AED] transition-colors">
                <span>Connect on LinkedIn</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </div>
            </motion.a>
            <motion.a
              href="https://www.meetup.com/aws-cloud-club-at-manipal-university-jaipur/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border border-black/10 p-5 sm:p-7 shadow-xs hover:border-[#9B5CFF]/50 hover:shadow-[0_16px_36px_rgba(155,92,255,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#7C3AED] group-hover:scale-110 group-hover:bg-[#ED1C40] group-hover:text-white transition-all duration-300 shadow-xs mb-4">
                  <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-[11px] sm:text-xs font-mono text-[#ED1C40] font-semibold mb-1">
                  Official Chapter
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#18181b] group-hover:text-[#7C3AED] transition-colors mb-2">
                  Meetup
                </h3>
                <p className="text-[11px] sm:text-[13px] text-[#52525b] leading-relaxed">
                  The primary registration gateway for all hands-on cloud labs, lab seats, and guest speaker sessions.
                </p>
              </div>
              <div className="mt-5 sm:mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-[11px] sm:text-xs font-bold text-[#18181b] group-hover:text-[#7C3AED] transition-colors">
                <span>RSVP on Meetup</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </div>
            </motion.a>
            <motion.a
              href="https://chat.whatsapp.com/KcBmAKG9rBI3jwkBWC11kE?s=cl&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl border border-black/10 p-5 sm:p-7 shadow-xs hover:border-[#9B5CFF]/50 hover:shadow-[0_16px_36px_rgba(155,92,255,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#7C3AED] group-hover:scale-110 group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300 shadow-xs mb-4">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-[11px] sm:text-xs font-mono text-[#128C7E] font-semibold mb-1">
                  WhatsApp
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#18181b] group-hover:text-[#7C3AED] transition-colors mb-2">
                  Official Community
                </h3>
                <p className="text-[11px] sm:text-[13px] text-[#52525b] leading-relaxed">
                  Announcements, event reminders, and conversations with fellow student builders.
                </p>
              </div>
              <div className="mt-5 sm:mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-[11px] sm:text-xs font-bold text-[#18181b] group-hover:text-[#7C3AED] transition-colors">
                <span>Join the Community</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </div>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="p-4 sm:p-6 rounded-2xl bg-white border border-black/10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-5 text-center sm:text-left"
          >
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <img
                src="/newlogo.jpg"
                alt="AWS Student Builder Group Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-contain border border-black/10 shadow-xs shrink-0"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/mujawslogo.png';
                }}
              />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#18181b] mb-0.5">
                  AWS Student Builder Group MUJ
                </h4>
                <p className="text-[10px] sm:text-xs text-[#52525b]">
                  Department of Computer Science &amp; Engineering • Manipal University Jaipur
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto shrink-0 mt-2 md:mt-0">
              <a
                href="#events"
                className="group relative overflow-hidden w-full md:w-auto px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-[#111111] text-white font-bold text-[11px] sm:text-sm shadow-md transition-all duration-300 hover:shadow-[0_8px_30px_rgba(155,92,255,0.3)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 sm:gap-2.5"
              >
                <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-25 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
                <span className="relative z-10">View Upcoming Workshops</span>
                <ArrowRight className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#b784ff]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
