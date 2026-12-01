import { useState } from 'react';
import Navbar, { type ExtraModalTab } from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection, { type ExternalServiceRequest } from './components/ServicesSection';
import AboutAndApproachSection from './components/AboutAndApproachSection';
import PortfolioSection from './components/PortfolioSection';
import ClientsAndTestimonialsSection from './components/ClientsAndTestimonialsSection';
import ContactAndFooter from './components/ContactAndFooter';
import CompanyExtrasModal from './components/CompanyExtrasModal';
import QuickContactWidget from './components/QuickContactWidget';

export default function App() {
  const [selectedQuoteService, setSelectedQuoteService] = useState<string>('');
  const [externalServiceSelection, setExternalServiceSelection] =
    useState<ExternalServiceRequest | null>(null);
  const [extraModalTab, setExtraModalTab] = useState<ExtraModalTab | null>(null);

  const scrollToContact = (serviceName?: string) => {
    if (serviceName) {
      setSelectedQuoteService(serviceName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceFromMenu = (pillarId: string, subTitle?: string) => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
    setExternalServiceSelection({
      pillarId,
      subTitle,
      nonce: Date.now(),
    });
  };

  return (
    <div className="min-h-screen w-full max-w-[1920px] mx-auto bg-white text-[#181C1F]">
      <Navbar
        onRequestQuote={() => scrollToContact()}
        onSelectServiceFromMenu={handleSelectServiceFromMenu}
        onOpenExtraModal={(tab) => setExtraModalTab(tab)}
      />

      <main>
        <HeroSection onRequestQuote={() => scrollToContact()} />
        <ServicesSection
          onSelectServiceForQuote={(serviceName) => scrollToContact(serviceName)}
          externalSelection={externalServiceSelection}
        />
        <AboutAndApproachSection
          onRequestQuote={() => scrollToContact()}
          onOpenExtraModal={(tab) => setExtraModalTab(tab)}
        />
        <PortfolioSection />
        <ClientsAndTestimonialsSection />
        <ContactAndFooter
          preselectedService={selectedQuoteService}
          onSelectServicePillar={(pillarId) => handleSelectServiceFromMenu(pillarId)}
          onOpenExtraModal={(tab) => setExtraModalTab(tab)}
        />
      </main>

      <CompanyExtrasModal
        activeTab={extraModalTab}
        onChangeTab={(tab) => setExtraModalTab(tab)}
        onRequestQuote={() => scrollToContact()}
      />

      <QuickContactWidget />
    </div>
  );
}
