import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { SERVICE_PILLARS, type ServicePillar } from '../data/taarruniData';
import { StaggeredRollingLabel } from './RollingText';

export interface ExternalServiceRequest {
  pillarId: string;
  subTitle?: string;
  nonce: number;
}

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceName: string) => void;
  externalSelection: ExternalServiceRequest | null;
}

export default function ServicesSection({
  onSelectServiceForQuote,
  externalSelection,
}: ServicesSectionProps) {
  const [selectedPillar, setSelectedPillar] = useState<ServicePillar | null>(null);
  const [highlightedSub, setHighlightedSub] = useState<string | null>(null);

  useEffect(() => {
    if (!externalSelection) return;
    const found = SERVICE_PILLARS.find((p) => p.id === externalSelection.pillarId);
    if (found) {
      setSelectedPillar(found);
      setHighlightedSub(externalSelection.subTitle ?? null);
    }
  }, [externalSelection]);

  useEffect(() => {
    if (!selectedPillar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPillar(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPillar]);

  const handleOpenQuoteForPillar = (pillar: ServicePillar) => {
    const map: Record<string, string> = {
      marketing: 'Digital Marketing / SEO',
      'it-solutions': 'IT Solutions / CMS / E-Commerce',
      'all-india-branding': 'All India Branding',
      'architectural-civil': 'Architectural & Civil',
    };
    setSelectedPillar(null);
    onSelectServiceForQuote(map[pillar.id] ?? 'Web Development');
  };

  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="text-sm font-medium uppercase tracking-widest text-[#181C1F]/60">
                Services
              </span>
              <span className="h-px w-24 bg-[#181C1F]/20" aria-hidden="true" />
            </div>
            <h2
              className="font-display font-medium text-[#181C1F] leading-[1.08] tracking-[-0.02em] max-w-3xl text-balance"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 4rem)' }}
            >
              360° measurable IT, marketing, branding & turnkey solutions.
            </h2>
          </div>

          <a
            href="#contact"
            aria-label="Explore All Capabilities"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1E6B52] text-white text-[15px] font-medium hover:bg-[#154f3c] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <StaggeredRollingLabel text="Explore All Capabilities" revealColor="#ffffff" />
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Full-width Abox-style Interactive Service Sweep Rows */}
      <div className="border-b border-[#C4382B]/40">
        {SERVICE_PILLARS.map((pillar) => {
          const isGreen = pillar.accent === 'green';
          const borderColor = isGreen ? 'border-t-[#1E6B52]' : 'border-t-[#C4382B]';
          const bgSweepColor = isGreen ? 'bg-[#1E6B52]' : 'bg-[#C4382B]';

          return (
            <div
              key={pillar.id}
              className={`abox-service-row group border-t ${borderColor} bg-white`}
            >
              {/* Sliding colored backdrop */}
              <div className={`abox-service-bg ${bgSweepColor}`} aria-hidden="true" />

              <button
                type="button"
                onClick={() => {
                  setHighlightedSub(null);
                  setSelectedPillar(pillar);
                }}
                className="relative z-10 w-full text-left max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px] py-9 md:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#181C1F]"
              >
                <div className="flex items-baseline gap-4 md:gap-8 lg:w-[54%]">
                  <span className="abox-service-index font-mono tabular-nums text-sm md:text-base text-[#181C1F]/50">
                    {pillar.index}
                  </span>
                  <h3
                    className="abox-service-title font-display font-medium text-[#181C1F] leading-none tracking-[-0.02em]"
                    style={{ fontSize: 'clamp(2rem, 4.6vw, 5rem)' }}
                  >
                    {pillar.title}
                  </h3>
                </div>

                {/* Revealed summary & sub-service tags (safe across both desktop hover and touch tablets) */}
                <div className="abox-service-meta lg:w-[44%] flex flex-col items-start lg:items-end gap-3.5">
                  <div className="flex flex-wrap lg:justify-end gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-[#181C1F]/20 text-[#181C1F] group-hover:border-[#F7F4EF]/45 group-hover:text-[#F7F4EF] group-focus-within:border-[#F7F4EF]/45 group-focus-within:text-[#F7F4EF] transition-colors whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-[#181C1F]/75 group-hover:text-[#F7F4EF]/95 group-focus-within:text-[#F7F4EF]/95 lg:text-right max-w-md transition-colors">
                    {pillar.tagline} — Click for details
                  </p>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Service Detail Slide-Over Modal */}
      <AnimatePresence>
        {selectedPillar && (
          <motion.div
            key="service-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.22 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs"
            onClick={() => setSelectedPillar(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{
                x: 0,
                transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
              }}
              exit={{
                x: '100%',
                transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
              }}
              className="relative w-full max-w-2xl h-full bg-white text-[#181C1F] overflow-y-auto p-6 md:p-12 flex flex-col justify-between gap-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#181C1F]/10">
                  <span className="font-mono tabular-nums text-sm text-[#1E6B52] font-semibold">
                    Service {selectedPillar.index}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPillar(null)}
                    aria-label="Close service details"
                    className="w-10 h-10 rounded-full border border-[#181C1F]/15 flex items-center justify-center hover:bg-[#F7F4EF] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="service-modal-title"
                  className="font-display text-3xl md:text-5xl font-medium text-[#181C1F] mt-8 mb-4 tracking-tight"
                >
                  {selectedPillar.title}
                </h3>
                <p className="text-base md:text-lg text-[#181C1F]/80 leading-relaxed mb-10">
                  {selectedPillar.description}
                </p>

                <div className="space-y-6">
                  {selectedPillar.subServices.map((sub) => {
                    const isHighlighted = highlightedSub === sub.title;
                    return (
                      <div
                        key={sub.title}
                        className={`p-6 rounded-2xl border transition-colors ${
                          isHighlighted
                            ? 'border-[#1E6B52] bg-[#F7F4EF]'
                            : 'border-[#181C1F]/10 bg-white'
                        }`}
                      >
                        <h4 className="font-display text-xl font-semibold text-[#181C1F] mb-2">
                          {sub.title}
                        </h4>
                        <p className="text-sm md:text-base text-[#181C1F]/75 leading-relaxed mb-4">
                          {sub.summary}
                        </p>
                        <ul className="space-y-2">
                          {sub.details.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#181C1F]/85"
                            >
                              <Check
                                className="w-4 h-4 text-[#1E6B52] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-[#181C1F]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleOpenQuoteForPillar(selectedPillar)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#181C1F] text-white text-sm font-medium hover:bg-[#1E6B52] transition-colors cursor-pointer"
                >
                  Request Quote for {selectedPillar.title}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  className="px-5 py-3.5 rounded-full text-sm font-medium text-[#181C1F]/70 hover:text-[#181C1F] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
