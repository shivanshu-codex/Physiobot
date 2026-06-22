import { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VisitUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current.children,
          { opacity: 0, x: -20 },
          {
            opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: leftRef.current, start: 'top 80%' },
          }
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current.children,
          { opacity: 0, x: 20 },
          {
            opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: rightRef.current, start: 'top 80%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Callback request:', formData);
    alert('Thank you! We will call you back soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section
      id="visit"
      ref={sectionRef}
      style={{ backgroundColor: '#FFFFFF', padding: '120px 0' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div ref={leftRef}>
            <span
              className="inline-block font-body text-xs font-medium uppercase tracking-[0.12em] mb-4"
              style={{ color: '#7A9E7E' }}
            >
              Visit Physiobot
            </span>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold mb-6"
              style={{ color: '#0F4C5C' }}
            >
              Your Path to Recovery Starts Here
            </h2>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 shrink-0" style={{ color: '#7A9E7E' }} />
                <p className="text-base sm:text-lg" style={{ color: '#0F4C5C' }}>
                  Physiobot Clinic, Gomti Nagar, Lucknow, Uttar Pradesh 226010, India
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={20} className="mt-1 shrink-0" style={{ color: '#7A9E7E' }} />
                <p className="text-base" style={{ color: '#5C7A6B' }}>
                  Mon–Sat: 8:00 AM – 8:00 PM | Sunday: 10:00 AM – 2:00 PM
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={20} className="shrink-0" style={{ color: '#7A9E7E' }} />
                <a
                  href="tel:+91522XXXXXX"
                  className="text-base sm:text-lg font-medium"
                  style={{ color: '#7A9E7E' }}
                >
                  +91 522-XXX-XXXX
                </a>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/place/Gomti+Nagar,+Lucknow,+Uttar+Pradesh+226010"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 font-body text-sm font-semibold text-white px-6 py-3.5 rounded-full transition-all duration-300 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)' }}
            >
              Get Directions on Google Maps
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Right Column */}
          <div ref={rightRef} className="space-y-6">
            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(15, 76, 92, 0.08)' }}>
              <iframe
                title="Physiobot Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28450.97485528339!2d81.0045!3d26.8485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16f%3A0x93ccba8909978dbe!2sGomti%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh%20226010!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Quick Contact Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border" style={{ borderColor: '#D4E4D5' }}>
              <h3 className="font-body text-lg font-semibold mb-4" style={{ color: '#0F4C5C' }}>
                Request a Callback
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all focus:ring-2"
                  style={{ borderColor: '#D4E4D5', color: '#0F4C5C' }}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all focus:ring-2"
                  style={{ borderColor: '#D4E4D5', color: '#0F4C5C' }}
                  required
                />
              </div>
              <textarea
                placeholder="Your message (optional)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all focus:ring-2 resize-none mb-4"
                style={{ borderColor: '#D4E4D5', color: '#0F4C5C' }}
              />
              <button
                type="submit"
                className="w-full font-body text-sm font-semibold text-white py-3.5 rounded-full transition-all duration-300 hover:bg-[#0F4C5C]"
                style={{ backgroundColor: '#7A9E7E' }}
              >
                Request Callback
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
