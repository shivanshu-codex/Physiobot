import { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { title: 'Personalized Treatment Plans', desc: 'Tailored to your condition and goals' },
  { title: 'Advanced Progress Tracking', desc: 'Monitor recovery through our patient portal' },
  { title: 'Hands-On Manual Therapy', desc: 'Combined with guided exercise programs' },
  { title: 'Convenient Gomti Nagar Location', desc: 'Easily accessible in Lucknow' },
];

export default function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
            scrollTrigger: { trigger: leftRef.current, start: 'top 80%' },
          }
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current.querySelector('.approach-img'),
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1, scale: 1, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: rightRef.current, start: 'top 80%' },
          }
        );
      }

      if (floatRef.current) {
        gsap.fromTo(
          floatRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6, delay: 0.5,
            scrollTrigger: { trigger: rightRef.current, start: 'top 80%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'linear-gradient(180deg, #DDD6F3 0%, #F7F5F0 100%)',
        padding: '120px 0',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div ref={leftRef}>
            <span
              className="inline-block font-body text-xs font-medium uppercase tracking-[0.12em] mb-4"
              style={{ color: '#0F4C5C' }}
            >
              Why Physiobot
            </span>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold mb-5"
              style={{ color: '#0F4C5C' }}
            >
              A Different Approach to Healing
            </h2>
            <p className="text-base sm:text-lg mb-8" style={{ color: '#5C7A6B' }}>
              We combine evidence-based physiotherapy with modern technology to track your progress at every step. Our patient portal keeps you connected to your treatment plan, exercise routines, and recovery milestones.
            </p>

            {/* Features */}
            <div className="space-y-5">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 mt-0.5"
                    style={{ backgroundColor: '#7A9E7E' }}
                  >
                    <CheckCircle2 size={16} color="white" />
                  </div>
                  <div>
                    <h3 className="font-body text-base font-semibold" style={{ color: '#0F4C5C' }}>
                      {f.title}
                    </h3>
                    <p className="text-sm" style={{ color: '#5C7A6B' }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div ref={rightRef} className="relative">
            <div className="approach-img relative rounded-2xl overflow-hidden" style={{ boxShadow: '0 12px 40px rgba(15, 76, 92, 0.1)' }}>
              <img
                src="/assets/approach-main.jpg"
                alt="Physiotherapist performing manual therapy"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating stat card */}
            <div
              ref={floatRef}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5 shadow-lg opacity-0"
              style={{ boxShadow: '0 8px 32px rgba(15, 76, 92, 0.12)' }}
            >
              <span
                className="font-display text-4xl font-bold"
                style={{ color: '#7A9E7E' }}
              >
                97%
              </span>
              <p className="text-xs mt-1 max-w-[160px]" style={{ color: '#5C7A6B' }}>
                of patients complete their full recovery program
              </p>
            </div>

            {/* Accreditation badge */}
            <div
              className="absolute -top-3 -right-3 px-4 py-2 rounded-full text-xs font-semibold"
              style={{ backgroundColor: '#DDD6F3', color: '#0F4C5C' }}
            >
              QIP Accredited
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
