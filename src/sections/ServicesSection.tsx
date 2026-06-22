import { useEffect, useRef } from 'react';
import { ArrowRight, Activity, Cross, Waves, Brain, Baby, Heart } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Activity,
    title: 'Sports Injury Rehabilitation',
    desc: 'Specialized treatment for ACL tears, sprains, muscle strains, and sports-related injuries. Get back to your game stronger.',
  },
  {
    icon: Cross,
    title: 'Post-Surgery Recovery',
    desc: 'Structured rehabilitation programs following joint replacement, spinal surgery, or fracture repair. Safe, progressive recovery.',
  },
  {
    icon: Waves,
    title: 'Chronic Pain Management',
    desc: 'Evidence-based therapies for back pain, neck pain, arthritis, and fibromyalgia. Long-term relief strategies.',
  },
  {
    icon: Brain,
    title: 'Neurological Physiotherapy',
    desc: "Specialized care for stroke recovery, Parkinson's, multiple sclerosis, and balance disorders. Restore function and independence.",
  },
  {
    icon: Baby,
    title: 'Pediatric Therapy',
    desc: 'Gentle, play-based physiotherapy for developmental delays, cerebral palsy, and congenital conditions.',
  },
  {
    icon: Heart,
    title: "Women's Health Physio",
    desc: 'Pre and postnatal care, pelvic floor rehabilitation, and osteoporosis management.',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20, rotate: 2 },
          {
            opacity: 1, y: 0, rotate: 0, duration: 0.6, stagger: 0.1,
            scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 75%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ backgroundColor: '#F7F5F0', padding: '120px 0' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <span
            className="inline-block font-body text-xs font-medium uppercase tracking-[0.12em] mb-4"
            style={{ color: '#7A9E7E' }}
          >
            Our Services
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold max-w-[600px]"
            style={{ color: '#0F4C5C' }}
          >
            Personalized Care For Every Stage of Recovery
          </h2>
          <p className="mt-4 text-base sm:text-lg max-w-[600px]" style={{ color: '#5C7A6B' }}>
            From sports injuries to post-surgical rehabilitation, our expert physiotherapists design treatment plans tailored to your unique needs.
          </p>
        </div>

        {/* Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-2xl p-8 transition-all duration-400 hover:-translate-y-1 cursor-pointer"
              style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}
            >
              <service.icon
                size={48}
                className="mb-5 transition-colors duration-300 group-hover:text-[#0F4C5C]"
                style={{ color: '#7A9E7E' }}
              />
              <h3
                className="font-body text-xl font-semibold mb-3"
                style={{ color: '#0F4C5C' }}
              >
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#5C7A6B' }}>
                {service.desc}
              </p>
              <span
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-300"
                style={{ color: '#7A9E7E' }}
              >
                Learn More <ArrowRight size={14} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
