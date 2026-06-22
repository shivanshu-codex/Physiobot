import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Lock, Menu, X } from 'lucide-react';
import BookAppointmentDialog from '@/components/BookAppointmentDialog';

export default function Navigation() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const navLinks = [
    { label: 'Home',           href: '/#hero'     },
    { label: 'Services',       href: '/#services' },
    { label: 'Our Team',       href: '/#team'     },
    { label: 'Patient Stories',href: '/#stories'  },
    { label: 'Location',       href: '/#visit'    },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileOpen(false);
  };

  return (
    <>
      <BookAppointmentDialog open={dialogOpen} onOpenChange={setDialogOpen} />

      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(247,245,240,0.96)' : 'rgba(247,245,240,0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: scrolled ? '0 2px 20px rgba(15,76,92,0.06)' : 'none',
          borderBottom: '1px solid rgba(15,76,92,0.08)',
          height: '72px',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            {/* SVG mark: gradient rounded-square with a pulse/ECG line */}
            <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="10" fill="url(#logoGrad)" />
              <path
                d="M8 20 L13.5 20 L16.5 13 L20 27 L23.5 20 L27 20"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%"   stopColor="#0F4C5C" />
                  <stop offset="100%" stopColor="#7A9E7E" />
                </linearGradient>
              </defs>
            </svg>
            <span className="font-display text-xl font-bold" style={{ color: '#0F4C5C' }}>
              Physiobot
            </span>
          </Link>

          {/* ── Desktop nav links ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                className="relative font-body text-sm font-medium transition-colors duration-300 hover:text-[#7A9E7E] group"
                style={{ color: '#0F4C5C', letterSpacing: '0.02em' }}
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-[#7A9E7E] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* ── Desktop CTAs ── */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="flex items-center gap-1.5 font-body text-sm font-semibold transition-colors duration-300 hover:text-[#7A9E7E]"
              style={{ color: '#0F4C5C' }}
            >
              <Lock size={14} />
              Patient Login
            </Link>
            <button
              onClick={() => setDialogOpen(true)}
              className="font-body text-sm font-semibold text-white px-6 py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)',
                letterSpacing: '0.04em',
                boxShadow: '0 4px 16px rgba(15,76,92,0.22)',
              }}
            >
              Book Appointment
            </button>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} color="#0F4C5C" /> : <Menu size={24} color="#0F4C5C" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{
            backgroundColor: 'rgba(247,245,240,0.97)',
            backdropFilter: 'blur(16px)',
            paddingTop: '72px',
          }}
        >
          <div className="flex flex-col items-center gap-6 pt-12">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-body text-lg font-medium"
                style={{ color: '#0F4C5C' }}
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/login"
              className="flex items-center gap-2 font-body text-lg font-medium mt-4"
              style={{ color: '#7A9E7E' }}
              onClick={() => setMobileOpen(false)}
            >
              <Lock size={18} />
              Patient Login
            </Link>
            <button
              onClick={() => { setMobileOpen(false); setDialogOpen(true); }}
              className="font-body text-base font-semibold text-white px-8 py-3 rounded-full mt-2"
              style={{ background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)' }}
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </>
  );
}
