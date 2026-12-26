import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data';
import ChipLogo from '../brand/ChipLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'About', to: '/#about', hash: '#about' },
  { label: 'Initiatives', to: '/#what-we-do', hash: '#what-we-do' },
  { label: 'Events', to: '/#events', hash: '#events' },
  { label: 'Team', to: '/#members', hash: '#members' },
  { label: 'Faculty', to: '/#faculty', hash: '#faculty' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const handleHomeClick = () => {
    setMenuOpen(false);
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavClick = (hash: string) => {
    setMenuOpen(false);
    if (!hash) {
      handleHomeClick();
      return;
    }
    if (pathname === '/') {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f3ef]/90 backdrop-blur-md border-b border-black/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* LEFT - LOGO */}
          <Link
            to="/"
            onClick={handleHomeClick}
            className="flex items-center gap-3 shrink-0"
          >
            <ChipLogo className="h-7 w-7 shrink-0" />
            <span className="text-sm font-medium tracking-[-0.02em] text-[#18181b] hidden sm:block">
              AWS
              <span className="text-[#9b5cff]"> Student Builder Group MUJ</span>
            </span>
            <span className="text-sm font-medium tracking-[-0.02em] text-[#18181b] sm:hidden">
              {SITE_CONFIG.shortName}
            </span>
          </Link>

          {/* CENTER NAV */}
          <div className="hidden lg:flex items-center gap-5 text-sm shrink-0">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => handleNavClick(item.hash)}
                className="text-[#666666] hover:text-[#18181b] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <img
              src="/images/mujawslogo.png"
              alt="Manipal University Jaipur Logo"
              className="h-7 w-auto shrink-0"
            />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-black/10 bg-white/80 text-[#18181b] hover:border-[#9b5cff]/50 transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {menuOpen && (
        <div className="lg:hidden border-t border-black/10 bg-[#f5f3ef]/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => handleNavClick(item.hash)}
                className="px-3 py-2.5 rounded-md text-sm font-medium text-[#18181b] hover:bg-black/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
