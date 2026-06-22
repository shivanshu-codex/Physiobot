import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BookAppointmentDialog from '@/components/BookAppointmentDialog';

gsap.registerPlugin(ScrollTrigger);

export default function CTABannerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, scale: 0.98 },
          {
            opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: contentRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setDialogOpen(true);
  };

  return (
    <>
    <BookAppointmentDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    <section
      ref={sectionRef}
      className="py-20 px-6"
      style={{ background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)' }}
    >
      <div ref={contentRef} className="max-w-[700px] mx-auto text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Ready to Start Your Recovery?
        </h2>
        <p className="mt-5 text-base sm:text-lg" style={{ color: 'rgba(255,255,255,0.9)' }}>
          Book your initial assessment today. New patients receive a comprehensive evaluation and personalized treatment plan.
        </p>
        <button
          onClick={handleBookClick}
          className="inline-block mt-8 font-body text-base font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
          style={{ backgroundColor: '#FFFFFF', color: '#0F4C5C' }}
        >
          Book Your Appointment
        </button>
        <p className="mt-4">
          <a
            href="tel:+91522XXXXXX"
            className="text-sm font-medium text-white underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Or call us: +91 522-XXX-XXXX
          </a>
        </p>
      </div>
    </section>
    </>
  );
}
