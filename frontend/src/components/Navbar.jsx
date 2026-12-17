import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Calendar, Menu, ShieldCheck, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'New Cars', to: '/cars/new' },
  { label: 'Used Cars', to: '/cars/used' },
  { label: 'Electric Cars', to: '/cars/electric' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar({ onOpenTestDrive }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090B]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/60 to-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-10 h-10 rounded-lg bg-[#121216] border border-white/15 flex items-center justify-center overflow-hidden group-hover:border-[#D91E2A] transition-colors">
              <div className="w-5 h-5 border-2 border-white rotate-45 group-hover:border-[#D91E2A] transition-colors" />
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#D91E2A]" />
            </div>
            <div>
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.18em] text-white block leading-none">
                APEX <span className="text-[#D91E2A]">MOTORS</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-400 block mt-1">
                Luxury Automotive Gallery
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/10 border-b-2 border-[#D91E2A]'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white border border-white/10 hover:border-white/25 transition-colors"
              title="Showroom Management Console"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#D91E2A]" />
              Admin
            </Link>
            <button
              type="button"
              onClick={() => onOpenTestDrive(null)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.12em] transition-all duration-200 shadow-lg shadow-[#D91E2A]/25 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Test Drive
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2.5 rounded-lg bg-white/5 border border-white/10 text-white hover:border-[#D91E2A] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#09090B]/98 backdrop-blur-2xl border-t border-white/10 px-4 py-5 space-y-2">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? 'bg-[#D91E2A]/15 text-white border-l-4 border-[#D91E2A]'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-3 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTestDrive(null);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.14em]"
            >
              <Calendar className="w-4 h-4" />
              Book a Test Drive
            </button>
            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 text-zinc-200 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <ShieldCheck className="w-4 h-4 text-[#D91E2A]" />
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
