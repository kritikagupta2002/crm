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
  const isHome = page === '' || page === 'index.html';
  const isCompany = page === 'about' || page === 'services';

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
        {isCompany ? (
          <CompanyPage page={page} />
        ) : isHome ? (
          <>
            <ZoomHeroSection />
            <AboutSection />
            <CoreBusinessSection />
            <ServicesSection />
          </>
        ) : (
          <section className="bg-white px-6 py-40 text-center text-[#181B20]">
            <div className="mx-auto max-w-[600px]">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#805b19] uppercase">404</p>
              <h1 className="mt-3 text-4xl font-medium tracking-tight">Page not found</h1>
              <p className="mt-3 text-[#41454a]">
                The page you requested could not be found. Return to the home page or browse our services.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <a href="/" className="rounded-full bg-[#17191c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#956b19]">
                  Go Home
                </a>
                <a href="/services/" className="rounded-full border border-[#d5d9df] px-6 py-2.5 text-sm font-semibold text-[#17191c] transition hover:border-[#956b19]">
                  View Services
                </a>
              </div>
            </div>
          </section>
        )}
      </main>
      <ContactSection />
      <AnimatedWaveFooter />
    </div>
  );
}

export default App;

