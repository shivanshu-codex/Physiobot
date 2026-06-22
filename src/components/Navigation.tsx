import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Lock, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', href: '/#hero' },
    { label: 'Services', href: '/#services' },
    { label: 'Our Team', href: '/#team' },
    { label: 'Patient Stories', href: '/#stories' },
    { label: 'Location', href: '/#visit' },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname === '/') {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(247, 245, 240, 0.95)' : 'rgba(247, 245, 240, 0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: scrolled ? '0 2px 20px rgba(15, 76, 92, 0.06)' : 'none',
          borderBottom: '1px solid rgba(15, 76, 92, 0.08)',
          height: '72px',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-0 shrink-0">
            <span className="font-display text-xl font-bold" style={{ color: '#0F4C5C' }}>
              Physi
              <span className="inline-block" style={{
                background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>o</span>
              bot
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative font-body text-sm font-medium transition-colors duration-300 hover:text-[#7A9E7E] group"
                style={{ color: '#0F4C5C', letterSpacing: '0.02em' }}
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-[#7A9E7E] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="flex items-center gap-1.5 font-body text-sm font-semibold transition-colors duration-300 hover:text-[#7A9E7E]"
              style={{ color: '#0F4C5C' }}
            >
              <Lock size={14} />
              Patient Login
            </Link>
            <a
              href="/#visit"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/#visit');
              }}
              className="font-body text-sm font-semibold text-white px-6 py-3 rounded-full transition-all duration-300 hover:bg-[#0F4C5C]"
              style={{ backgroundColor: '#7A9E7E', letterSpacing: '0.04em' }}
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} color="#0F4C5C" /> : <Menu size={24} color="#0F4C5C" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{
            backgroundColor: 'rgba(247, 245, 240, 0.97)',
            backdropFilter: 'blur(16px)',
            paddingTop: '72px',
          }}
        >
          <div className="flex flex-col items-center gap-6 pt-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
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
            <a
              href="/#visit"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/#visit');
              }}
              className="font-body text-base font-semibold text-white px-8 py-3 rounded-full mt-2"
              style={{ backgroundColor: '#7A9E7E' }}
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </>
  );
}
