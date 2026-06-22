import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import ServicesSection from '@/sections/ServicesSection';
import ApproachSection from '@/sections/ApproachSection';
import TeamSection from '@/sections/TeamSection';
import PatientStoriesSection from '@/sections/PatientStoriesSection';
import VisitUsSection from '@/sections/VisitUsSection';
import CTABannerSection from '@/sections/CTABannerSection';

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F5F0' }}>
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <ApproachSection />
        <TeamSection />
        <PatientStoriesSection />
        <VisitUsSection />
        <CTABannerSection />
      </main>
      <Footer />
    </div>
  );
}
