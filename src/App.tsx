import { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandMarquee } from './components/BrandMarquee';
import { AboutFounder } from './components/AboutFounder';
import { ServicesBento } from './components/ServicesBento';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { WorkPortfolio } from './components/WorkPortfolio';
import { ProcessSticky } from './components/ProcessSticky';
import { StatsAndTestimonials } from './components/StatsAndTestimonials';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection, FloatingWhatsApp, Footer } from './components/FaqAndFooter';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('Growth Retainer');

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen bg-[#070707] text-[#F5ECE2]">
      {/* Fine agency grain texture */}
      <div aria-hidden="true" className="noise-overlay" />

      {/* Scroll progress hairline & signature diamond morph cursor */}
      <ScrollProgressBar />
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <BrandMarquee />
        <AboutFounder />
        <ServicesBento />
        <BeforeAfterShowcase />
        <WorkPortfolio />
        <ProcessSticky />
        <StatsAndTestimonials />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <ContactSection selectedPlan={selectedPlan} />
        <FaqSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
