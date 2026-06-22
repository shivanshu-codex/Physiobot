import { useEffect, useRef, useState } from 'react';
import { Calendar, Award, Users, Star } from 'lucide-react';
import BreathingCanvas from '@/components/BreathingCanvas';
import BookAppointmentDialog from '@/components/BookAppointmentDialog';
import gsap from 'gsap';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    if (labelRef.current) {
      tl.fromTo(labelRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, 0.3);
    }

    if (headlineRef.current) {
      tl.fromTo(headlineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.5);
    }

    if (sublineRef.current) {
      tl.fromTo(sublineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.9);
    }

    if (ctaRef.current) {
      tl.fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 1.1);
    }

    if (badgesRef.current) {
      const badges = badgesRef.current.children;
      tl.fromTo(badges, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 1.3);
    }

    return () => {
      tl.kill();
    };
  }, []);

  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setDialogOpen(true);
  };

  const handleServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <BookAppointmentDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      <BreathingCanvas variant="full" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-24">
        <div className="max-w-[800px] text-center">
          {/* Label */}
          <div ref={labelRef} className="opacity-0 mb-6">
            <span
              className="font-body text-xs font-medium uppercase tracking-[0.12em]"
              style={{ color: '#7A9E7E' }}
            >
              Gomti Nagar, Lucknow&apos;s Trusted Physiotherapy Clinic
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="opacity-0 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight"
            style={{ color: '#0F4C5C', letterSpacing: '-0.02em' }}
          >
            Heal Better. Move Freely. Live Fully.
          </h1>

          {/* Subline */}
          <p
            ref={sublineRef}
            className="opacity-0 mt-6 mx-auto max-w-[560px] text-base sm:text-lg leading-relaxed"
            style={{ color: '#5C7A6B' }}
          >
            Expert physiotherapy care combining hands-on treatment with guided exercise programs — personalized to your recovery goals at our Gomti Nagar clinic.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button
              onClick={handleBookClick}
              className="flex items-center gap-2 font-body text-sm font-semibold text-white px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#0F4C5C] hover:-translate-y-0.5"
              style={{ backgroundColor: '#7A9E7E', letterSpacing: '0.04em' }}
            >
              <Calendar size={16} />
              Book Appointment
            </button>
            <a
              href="/#services"
              onClick={handleServicesClick}
              className="flex items-center gap-2 font-body text-sm font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#7A9E7E] hover:text-white"
              style={{ color: '#7A9E7E', border: '1.5px solid #7A9E7E' }}
            >
              Explore Services
            </a>
          </div>

          {/* Trust Badges */}
          <div
            ref={badgesRef}
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mt-12"
          >
            {[
              { icon: Award, number: '15+', label: 'Years of Experience' },
              { icon: Users, number: '12,000+', label: 'Patients Treated' },
              { icon: Star, number: '4.9★', label: 'Google Rating' },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-2.5 opacity-0">
                <badge.icon size={22} style={{ color: '#7A9E7E' }} />
                <div className="text-left">
                  <span className="block font-body text-sm font-bold" style={{ color: '#0F4C5C' }}>
                    {badge.number}
                  </span>
                  <span className="block font-body text-xs" style={{ color: '#5C7A6B' }}>
                    {badge.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
