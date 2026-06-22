import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: 'Dr. Priya Sharma',
    title: 'Senior Physiotherapist',
    credentials: 'MPT Ortho, 15+ years',
    image: '/assets/team-priya.jpg',
    tags: ['Sports Rehab', 'Manual Therapy'],
  },
  {
    name: 'Dr. Arjun Patel',
    title: 'Head of Neurological Physio',
    credentials: 'MPT Neuro, 10+ years',
    image: '/assets/team-arjun.jpg',
    tags: ['Stroke Rehab', 'Balance Disorders'],
  },
  {
    name: 'Dr. Sneha Gupta',
    title: "Women's Health Specialist",
    credentials: 'MPT, Certified Pelvic Floor Therapist',
    image: '/assets/team-sneha.jpg',
    tags: ['Prenatal Care', 'Pelvic Health'],
  },
  {
    name: 'Dr. Rahul Verma',
    title: 'Sports Physiotherapist',
    credentials: 'MPT Sports, Former Team Physio',
    image: '/assets/team-rahul.jpg',
    tags: ['Athlete Care', 'Injury Prevention'],
  },
];

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
            scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 75%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="team"
      ref={sectionRef}
      style={{ backgroundColor: '#FFFFFF', padding: '120px 0' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-14">
          <span
            className="inline-block font-body text-xs font-medium uppercase tracking-[0.12em] mb-4"
            style={{ color: '#7A9E7E' }}
          >
            Our Experts
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold"
            style={{ color: '#0F4C5C' }}
          >
            Led by Experienced Physiotherapists
          </h2>
          <p className="mt-4 text-base sm:text-lg max-w-[600px]" style={{ color: '#5C7A6B' }}>
            Our team of qualified physiotherapists brings together decades of clinical experience across orthopedic, neurological, and sports rehabilitation.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-1 cursor-pointer"
              style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(15,76,92,0.8), transparent)' }}
                >
                  <span className="text-white text-sm font-medium">Book with {member.name.split(' ')[1]}</span>
                </div>
              </div>
              <div className="p-6">
                <h3
                  className="font-body text-lg font-semibold transition-colors duration-300 group-hover:text-[#7A9E7E]"
                  style={{ color: '#0F4C5C' }}
                >
                  {member.name}
                </h3>
                <span
                  className="inline-block mt-1 font-body text-xs font-medium uppercase tracking-[0.08em]"
                  style={{ color: '#7A9E7E' }}
                >
                  {member.title}
                </span>
                <p className="mt-2 text-sm" style={{ color: '#5C7A6B' }}>
                  {member.credentials}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                      style={{ backgroundColor: '#D4E4D5', color: '#0F4C5C' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
