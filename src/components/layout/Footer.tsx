import { Instagram, Linkedin, MapPin, Mail, MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../../data';
import ChipLogo from '../brand/ChipLogo';

const QUICK_LINKS = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'About Us', to: '/#about', hash: '#about' },
  { label: 'Initiatives', to: '/#what-we-do', hash: '#what-we-do' },
  { label: 'Events', to: '/#events', hash: '#events' },
  { label: 'Team', to: '/#members', hash: '#members' },
  { label: 'Faculty', to: '/#faculty', hash: '#faculty' },
];

export default function Footer() {
  const { pathname } = useLocation();

  const handleLinkClick = (hash: string) => {
    if (pathname === '/') {
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-black/10 bg-[#f5f3ef] pt-10 pb-6 text-[#18181b]">
      <div className="max-w-6xl mx-auto px-4">
        {/* TOP */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* LOGO & DESC */}
          <div className="md:col-span-2">
            <Link
              to="/"
              onClick={() => handleLinkClick('')}
              className="flex items-center gap-3 mb-4 group"
            >
              <div className="h-8 w-8 rounded-md bg-white border border-black/10 p-1 shrink-0 group-hover:scale-105 transition-transform flex items-center justify-center">
                <ChipLogo className="h-full w-full" />
              </div>
              <span className="text-base font-semibold tracking-[-0.02em] text-[#18181b]">
                AWS
                <span className="text-[#9b5cff]"> Student Builder Group MUJ</span>
              </span>
            </Link>

            <p className="text-sm text-[#666666] leading-relaxed max-w-sm mb-6">
              Empowering students to learn, build, and grow with
              AWS cloud technologies through workshops, collaboration,
              and hands-on learning experiences.
            </p>

            <div className="flex flex-col gap-2 text-xs text-[#666666]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#9b5cff]" />
                {SITE_CONFIG.location}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#9b5cff]" />
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9b5cff]"
                >
                  Contact the Core Team via LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-[#18181b] mb-4">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => handleLinkClick(item.hash)}
                  className="text-[#666666] hover:text-[#9b5cff] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CONNECT */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-[#18181b] mb-4">
              Connect
            </h4>
            <div className="flex gap-3 mb-6">
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Follow on Instagram"
                aria-label="Follow AWS Student Builder Group MUJ on Instagram"
                className="p-2.5 rounded-md border border-black/10 bg-white hover:border-[#9b5cff]/50 hover:text-[#9b5cff] hover:-translate-y-[2px] transition-all duration-200 shadow-sm text-[#52525b]"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="Connect on LinkedIn"
                aria-label="Connect with AWS Student Builder Group MUJ on LinkedIn"
                className="p-2.5 rounded-md border border-black/10 bg-white hover:border-[#9b5cff]/50 hover:text-[#9b5cff] hover:-translate-y-[2px] transition-all duration-200 shadow-sm text-[#52525b]"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                title="Join the Official Community"
                aria-label="Join the Official Community on WhatsApp"
                className="p-2.5 rounded-md border border-black/10 bg-white hover:border-[#9b5cff]/50 hover:text-[#9b5cff] hover:-translate-y-[2px] transition-all duration-200 shadow-sm text-[#52525b]"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-black/10 pt-6 flex flex-col gap-3 text-xs text-[#666666]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <p className="font-medium">
              Built with
              <span className="mx-1.5 text-[#9b5cff] text-sm">♥</span>
              by AWS Student Builder Group Team, MUJ
            </p>
          </div>
          <p className="text-[11px] text-[#71717a] text-center md:text-left">
            {SITE_CONFIG.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
