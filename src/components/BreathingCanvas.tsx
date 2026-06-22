import { useEffect, useRef } from 'react';

interface BreathingCanvasProps {
  variant?: 'full' | 'mini';
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number;
}

export default function BreathingCanvas({ variant = 'full' }: BreathingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cvs = canvas;
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 8 : (variant === 'mini' ? 5 : 10);
    const glowRadiusBase = variant === 'mini' ? 200 : (isMobile ? 320 : 400);
    const particleSpeed = 0.3;

    const breathCycleDuration = 10;
    const lissajousA = 0.3;
    const lissajousB = 0.2;
    const lissajousFreqX = 0.07;
    const lissajousFreqY = 0.09;

    function resize() {
      const container = cvs.parentElement;
      if (!container) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      cvs.width = container.clientWidth * dpr;
      cvs.height = container.clientHeight * dpr;
      ctx!.scale(dpr, dpr);
      cvs.style.width = container.clientWidth + 'px';
      cvs.style.height = container.clientHeight + 'px';
    }

    function initParticles(w: number, h: number) {
      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * w,
          y: h + Math.random() * 100,
          radius: 2 + Math.random() * 4,
          opacity: 0.03 + Math.random() * 0.03,
          speed: particleSpeed * (0.5 + Math.random() * 0.5),
        });
      }
    }

    resize();
    const container = cvs.parentElement;
    const w = container ? container.clientWidth : window.innerWidth;
    const h = container ? container.clientHeight : window.innerHeight;
    initParticles(w, h);

    function drawFrame(time: number) {
      if (!ctx || !canvas) return;
      const container = canvas.parentElement;
      const cw = container ? container.clientWidth : window.innerWidth;
      const ch = container ? container.clientHeight : window.innerHeight;

      const seconds = time / 1000;

      // Breathing factor: 0.6 to 1.0
      const breathPhase = Math.sin((seconds * 2 * Math.PI) / breathCycleDuration - Math.PI / 2);
      const breathFactor = 0.6 + 0.4 * (0.5 + 0.5 * breathPhase);

      // Lissajous center
      const cx = 0.5 + lissajousA * Math.sin(seconds * lissajousFreqX);
      const cy = 0.5 + lissajousB * Math.sin(seconds * lissajousFreqY);

      // Clear with warm cream base
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = '#F7F5F0';
      ctx.fillRect(0, 0, cw, ch);

      // Layer 1: Lavender glow
      const g1 = ctx.createRadialGradient(
        cx * cw, cy * ch, 0,
        cx * cw, cy * ch, glowRadiusBase * breathFactor
      );
      g1.addColorStop(0, `rgba(201, 177, 255, ${0.12 * breathFactor})`);
      g1.addColorStop(0.5, `rgba(201, 177, 255, ${0.04 * breathFactor})`);
      g1.addColorStop(1, 'rgba(201, 177, 255, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, cw, ch);

      // Layer 2: Sage green aura (offset center)
      const g2 = ctx.createRadialGradient(
        (cx + 0.05) * cw, (cy - 0.03) * ch, 0,
        (cx + 0.05) * cw, (cy - 0.03) * ch, glowRadiusBase * 1.4 * breathFactor
      );
      g2.addColorStop(0, `rgba(122, 158, 126, ${0.08 * 0.7 * breathFactor})`);
      g2.addColorStop(0.5, `rgba(122, 158, 126, ${0.03 * 0.7 * breathFactor})`);
      g2.addColorStop(1, 'rgba(122, 158, 126, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, cw, ch);

      // Layer 3: Warm blush (offset center)
      const g3 = ctx.createRadialGradient(
        (cx - 0.03) * cw, (cy + 0.05) * ch, 0,
        (cx - 0.03) * cw, (cy + 0.05) * ch, glowRadiusBase * 1.6 * breathFactor
      );
      g3.addColorStop(0, `rgba(250, 172, 168, ${0.05 * 0.5 * breathFactor})`);
      g3.addColorStop(0.6, `rgba(250, 172, 168, ${0.02 * 0.5 * breathFactor})`);
      g3.addColorStop(1, 'rgba(250, 172, 168, 0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, cw, ch);

      // Particles
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speed;
        if (p.y < -20) {
          p.y = ch + 20;
          p.x = Math.random() * cw;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 177, 255, ${p.opacity * breathFactor})`;
        ctx.fill();
      }
    }

    function renderLoop(time: number) {
      if (isVisibleRef.current) {
        drawFrame(time);
      }
      rafRef.current = requestAnimationFrame(renderLoop);
    }

    // IntersectionObserver to pause when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    // Resize handler
    const handleResize = () => {
      resize();
      const container = canvas.parentElement;
      const w = container ? container.clientWidth : window.innerWidth;
      const h = container ? container.clientHeight : window.innerHeight;
      initParticles(w, h);
    };
    window.addEventListener('resize', handleResize);

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      rafRef.current = requestAnimationFrame(renderLoop);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
