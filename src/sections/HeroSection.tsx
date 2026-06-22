import { useEffect, useRef, useState } from 'react';
import {
  Calendar, Award, Users, Star, ChevronDown,
  Activity, Heart, Zap, Leaf, Shield, Wind, Brain, Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import BreathingCanvas from '@/components/BreathingCanvas';
import BookAppointmentDialog from '@/components/BookAppointmentDialog';
import gsap from 'gsap';

type FloatingItem = {
  Icon: LucideIcon;
  left: string;
  top: string;
  size: number;
  parallax: number;
  anim: string;
  dur: string;
  delay: string;
};

const floatingIcons: FloatingItem[] = [
  { Icon: Activity, left: '7%',  top: '22%', size: 20, parallax: 0.025, anim: 'floatA', dur: '7s',   delay: '0s'   },
  { Icon: Heart,    left: '88%', top: '17%', size: 18, parallax: 0.035, anim: 'floatB', dur: '6s',   delay: '0.8s' },
  { Icon: Zap,      left: '5%',  top: '62%', size: 17, parallax: 0.030, anim: 'floatA', dur: '8s',   delay: '1.5s' },
  { Icon: Leaf,     left: '84%', top: '69%', size: 22, parallax: 0.020, anim: 'floatC', dur: '9s',   delay: '0.4s' },
  { Icon: Shield,   left: '17%', top: '80%', size: 16, parallax: 0.040, anim: 'floatB', dur: '7s',   delay: '1.2s' },
  { Icon: Wind,     left: '91%', top: '44%', size: 19, parallax: 0.025, anim: 'floatA', dur: '6.5s', delay: '0.6s' },
  { Icon: Brain,    left: '76%', top: '9%',  size: 18, parallax: 0.030, anim: 'floatC', dur: '8.5s', delay: '1.8s' },
  { Icon: Sparkles, left: '43%', top: '7%',  size: 15, parallax: 0.020, anim: 'floatB', dur: '7.5s', delay: '0.2s' },
];

export default function HeroSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const badgesRef   = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);
  const iconsRef    = useRef<(HTMLDivElement | null)[]>(Array(floatingIcons.length).fill(null));
  const [dialogOpen, setDialogOpen] = useState(false);

  /* ── Entrance animations ── */
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (headlineRef.current)
      tl.fromTo(headlineRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, 0.2);
    if (sublineRef.current)
      tl.fromTo(sublineRef.current,  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 0.55);
    if (ctaRef.current)
      tl.fromTo(ctaRef.current,      { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 0.8);
    if (badgesRef.current)
      tl.fromTo(
        badgesRef.current.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
        1.05
      );
    if (scrollRef.current)
      tl.fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.6);

    iconsRef.current.forEach((el, i) => {
      if (el)
        tl.fromTo(
          el,
          { opacity: 0, scale: 0.3 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
          0.8 + i * 0.07
        );
    });

    return () => { tl.kill(); };
  }, []);

  /* ── Mouse parallax on floating icons ── */
  useEffect(() => {
    let mouseX = 0, mouseY = 0, lerpX = 0, lerpY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    const tick = () => {
      lerpX += (mouseX - lerpX) * 0.06;
      lerpY += (mouseY - lerpY) * 0.06;
      iconsRef.current.forEach((el, i) => {
        if (!el) return;
        const d = floatingIcons[i].parallax * 60;
        gsap.set(el, { x: lerpX * d, y: lerpY * d });
      });
    };

    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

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

        {/* ── Floating ambient icons (desktop only) ── */}
        {floatingIcons.map((item, i) => (
          <div
            key={i}
            ref={el => { iconsRef.current[i] = el; }}
            className="absolute hidden md:block z-[2]"
            style={{ left: item.left, top: item.top }}
          >
            {/* CSS float animation wrapper */}
            <div style={{ animation: `${item.anim} ${item.dur} ease-in-out ${item.delay} infinite` }}>
              {/* Hover target */}
              <div
                className="p-2.5 rounded-2xl transition-all duration-300 cursor-default"
                style={{ color: '#7A9E7E', opacity: 0.28 }}
                onMouseEnter={e => {
                  const t = e.currentTarget as HTMLDivElement;
                  t.style.opacity = '0.9';
                  t.style.transform = 'scale(1.3)';
                  t.style.background = 'rgba(122,158,126,0.10)';
                  t.style.filter = 'drop-shadow(0 0 14px rgba(122,158,126,0.45))';
                }}
                onMouseLeave={e => {
                  const t = e.currentTarget as HTMLDivElement;
                  t.style.opacity = '0.28';
                  t.style.transform = 'scale(1)';
                  t.style.background = 'transparent';
                  t.style.filter = 'none';
                }}
              >
                <item.Icon size={item.size} />
              </div>
            </div>
          </div>
        ))}

        {/* ── Main content ── */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-28">
          <div className="max-w-[840px] text-center">

            {/* Headline */}
            <h1
              ref={headlineRef}
              className="opacity-0 font-display font-bold leading-[1.07] tracking-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 4.75rem)', color: '#0F4C5C' }}
            >
              Heal Better.{' '}
              <span
                style={{
                  background: 'linear-gradient(130deg, #7A9E7E 0%, #0F4C5C 80%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Move Freely.
              </span>
              <br />
              Live Fully.
            </h1>

            {/* Subline */}
            <p
              ref={sublineRef}
              className="opacity-0 mt-7 mx-auto max-w-[520px] text-lg leading-relaxed"
              style={{ color: '#5C7A6B' }}
            >
              Expert physiotherapy care blending precision hands-on treatment with guided recovery
              programs — crafted around your unique healing journey.
            </p>

            {/* CTAs */}
            <div
              ref={ctaRef}
              className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
            >
              <button
                onClick={() => setDialogOpen(true)}
                className="flex items-center gap-2.5 font-body text-sm font-semibold text-white px-9 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)',
                  letterSpacing: '0.04em',
                  boxShadow: '0 6px 28px rgba(15,76,92,0.30)',
                }}
              >
                <Calendar size={16} />
                Book Appointment
              </button>

              <a
                href="/#services"
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 font-body text-sm font-semibold px-9 py-4 rounded-full transition-all duration-300"
                style={{ color: '#0F4C5C', border: '1.5px solid rgba(15,76,92,0.30)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(15,76,92,0.06)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'; }}
              >
                Explore Services
              </a>
            </div>

            {/* Trust Badges */}
            <div
              ref={badgesRef}
              className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 mt-14"
            >
              {[
                { icon: Award, number: '15+',     label: 'Years of Experience' },
                { icon: Users, number: '12,000+', label: 'Patients Treated'   },
                { icon: Star,  number: '4.9★',    label: 'Google Rating'      },
              ].map(badge => (
                <div key={badge.label} className="flex items-center gap-3 opacity-0">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-full"
                    style={{ backgroundColor: 'rgba(122,158,126,0.12)' }}
                  >
                    <badge.icon size={18} style={{ color: '#7A9E7E' }} />
                  </div>
                  <div className="text-left">
                    <span className="block font-display text-sm font-bold" style={{ color: '#0F4C5C' }}>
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

        {/* ── Scroll indicator ── */}
        <div
          ref={scrollRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 flex flex-col items-center gap-1.5 cursor-pointer"
          onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span
            className="font-body text-[10px] uppercase tracking-[0.15em]"
            style={{ color: '#5C7A6B' }}
          >
            Discover
          </span>
          <ChevronDown
            size={18}
            style={{ color: '#7A9E7E', animation: 'scrollPulse 2s ease-in-out infinite' }}
          />
        </div>
      </section>
    </>
  );
}
