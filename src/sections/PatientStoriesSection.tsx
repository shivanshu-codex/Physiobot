import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "After my ACL surgery, I thought I'd never play cricket again. The team at Physiobot not only got me back on the field — I'm bowling better than before!",
    name: 'Vikram S.',
    condition: 'Sports Injury Rehab',
    avatar: '/assets/testimonial-1.jpg',
    stars: 5,
  },
  {
    quote: 'The chronic back pain that plagued me for 8 years is finally manageable. Their combination of manual therapy and exercise guidance changed my life.',
    name: 'Ananya M.',
    condition: 'Chronic Pain Management',
    avatar: '/assets/testimonial-2.jpg',
    stars: 5,
  },
  {
    quote: "My mother's stroke recovery seemed hopeless until we found Physiobot. The neurological physio team brought back her mobility and her smile.",
    name: 'Rajesh K.',
    condition: 'Stroke Rehabilitation',
    avatar: '/assets/testimonial-3.jpg',
    stars: 5,
  },
  {
    quote: 'The patient portal let me track every exercise and see my progress. It kept me motivated throughout my post-surgery recovery.',
    name: 'Priya T.',
    condition: 'Post-Surgery Recovery',
    avatar: '/assets/testimonial-4.jpg',
    stars: 5,
  },
];

export default function PatientStoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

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

      if (carouselRef.current) {
        gsap.fromTo(
          carouselRef.current.children,
          { opacity: 0, x: 40 },
          {
            opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
            scrollTrigger: { trigger: carouselRef.current, start: 'top 75%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      style={{ backgroundColor: '#F7F5F0', padding: '120px 0' }}
    >
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <span
            className="inline-block font-body text-xs font-medium uppercase tracking-[0.12em] mb-4"
            style={{ color: '#7A9E7E' }}
          >
            Patient Stories
          </span>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold"
            style={{ color: '#0F4C5C' }}
          >
            Real Recovery, Real Results
          </h2>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="snap-center shrink-0 w-[300px] sm:w-[340px] bg-white rounded-2xl p-8 relative"
              style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}
            >
              <Quote size={48} className="absolute top-6 left-6" style={{ color: '#DDD6F3' }} />
              <div className="relative z-10 mt-10">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={14} fill="#7A9E7E" color="#7A9E7E" />
                  ))}
                </div>

                {/* Quote */}
                <p
                  className="font-display text-base sm:text-lg italic leading-relaxed mb-6"
                  style={{ color: '#0F4C5C' }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Attribution */}
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <span className="block font-body text-sm font-semibold" style={{ color: '#0F4C5C' }}>
                      {t.name}
                    </span>
                    <span className="block text-xs" style={{ color: '#5C7A6B' }}>
                      {t.condition}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
