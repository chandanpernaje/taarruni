import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutAndApproachSection from './components/AboutAndApproachSection';
import PortfolioSection from './components/PortfolioSection';
import ClientsAndTestimonialsSection from './components/ClientsAndTestimonialsSection';
import ContactAndFooter from './components/ContactAndFooter';

export default function App() {
  const [selectedQuoteService, setSelectedQuoteService] = useState<string>('');

  const scrollToContact = (serviceName?: string) => {
    if (serviceName) {
      setSelectedQuoteService(serviceName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-[1920px] mx-auto bg-white text-[#222222]">
      <Navbar onRequestQuote={() => scrollToContact()} />
      <main>
        <HeroSection onRequestQuote={() => scrollToContact()} />
        <ServicesSection
          onSelectServiceForQuote={(serviceName) => scrollToContact(serviceName)}
        />
        <AboutAndApproachSection onRequestQuote={() => scrollToContact()} />
        <PortfolioSection />
        <ClientsAndTestimonialsSection />
        <ContactAndFooter preselectedService={selectedQuoteService} />
      </main>
    </div>
  );
}
