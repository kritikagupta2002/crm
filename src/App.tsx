import AnimatedWaveFooter from '@/components/ui/animated-wave-footer';
import { useEffect } from 'react';
import { CoreBusinessSection } from './components/CoreBusinessSection';
import { ServicesSection } from './components/ServicesSection';
import { SiteHeader } from './components/SiteHeader';
import { ZoomHeroSection } from './components/ZoomHeroSection';
import { AboutSection } from './components/AboutSection';
import { CompanyPage } from './components/CompanyPage';
import { ConsultationModal } from './components/ConsultationModal';
import { ContactSection } from './components/ContactSection';

export function App() {
  const page = location.pathname.split('/')[1];
  useEffect(() => {
    if (!location.hash) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="min-h-screen bg-[#0B0C0F] text-[#F5F4F6]">
      <SiteHeader />
      <ConsultationModal />
      <main>
        {page === 'about' || page === 'services' ? <CompanyPage page={page} /> : (
          <>
            <ZoomHeroSection />
            <AboutSection />
            <CoreBusinessSection />
            <ServicesSection />
          </>
        )}
      </main>
      <ContactSection />
      <AnimatedWaveFooter />
    </div>
  );
}

export default App;

