import { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { SERVICE_PILLARS, type ServicePillar } from '../data/taarruniData';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceName: string) => void;
}

export default function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [selectedPillar, setSelectedPillar] = useState<ServicePillar | null>(null);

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
              <span className="text-sm font-medium uppercase tracking-widest text-[#222222]/60">
                Services
              </span>
              <span className="h-px w-24 bg-[#222222]/20" aria-hidden="true" />
            </div>
            <h2
              className="font-display font-medium text-[#222222] leading-[1.08] tracking-[-0.02em] max-w-3xl text-balance"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 4rem)' }}
            >
              360° measurable IT, marketing, branding & turnkey solutions.
            </h2>
          </div>

          <a
            href="#contact"
            className="relative inline-flex items-center gap-3 px-8 py-4 bg-[#417B5A] text-white text-[15px] font-medium hover:bg-[#35664a] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Explore All Capabilities
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Full-width Abox-style Interactive Service Sweep Rows */}
      <div className="border-b border-[#AA5042]/40">
        {SERVICE_PILLARS.map((pillar) => {
          const isGreen = pillar.accent === 'green';
          const borderColor = isGreen ? 'border-t-[#417B5A]' : 'border-t-[#AA5042]';
          const bgSweepColor = isGreen ? 'bg-[#417B5A]' : 'bg-[#AA5042]';

          return (
            <div
              key={pillar.id}
              className={`abox-service-row border-t ${borderColor} bg-white`}
            >
              {/* Sliding colored backdrop */}
              <div className={`abox-service-bg ${bgSweepColor}`} aria-hidden="true" />

              <button
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                className="relative z-10 w-full text-left max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px] py-10 md:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#222222]"
              >
                <div className="flex items-baseline gap-5 md:gap-8 lg:w-[54%]">
                  <span className="font-mono tabular-nums text-sm md:text-base text-[#222222]/50 group-hover:text-[#EFEBE7]">
                    {pillar.index}
                  </span>
                  <h3
                    className="abox-service-title font-display font-medium text-[#222222] leading-none tracking-[-0.02em]"
                    style={{ fontSize: 'clamp(2.25rem, 4.8vw, 5.25rem)' }}
                  >
                    {pillar.title}
                  </h3>
                </div>

                {/* Revealed summary & sub-service tags on hover */}
                <div className="abox-service-meta lg:w-[44%] flex flex-col items-start lg:items-end gap-4">
                  <div className="flex flex-wrap lg:justify-end gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 text-sm font-medium border border-[#222222]/20 lg:border-[#EFEBE7]/35 text-[#222222] lg:text-[#EFEBE7] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-[#222222]/80 lg:text-[#EFEBE7]/95 lg:text-right max-w-md">
                    {pillar.tagline} — Click to view full details
                  </p>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Service Detail Slide-Over Modal */}
      {selectedPillar && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="relative w-full max-w-2xl h-full bg-white text-[#222222] overflow-y-auto p-6 md:p-12 flex flex-col justify-between gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#222222]/10">
                <span className="font-mono tabular-nums text-sm text-[#417B5A] font-medium">
                  Service {selectedPillar.index}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  aria-label="Close service details"
                  className="p-2 border border-[#222222]/15 hover:bg-[#EFEBE7] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3
                id="service-modal-title"
                className="font-display text-3xl md:text-5xl font-medium text-[#222222] mt-8 mb-4 tracking-tight"
              >
                {selectedPillar.title}
              </h3>
              <p className="text-base md:text-lg text-[#222222]/80 leading-relaxed mb-10">
                {selectedPillar.description}
              </p>

              <div className="space-y-8">
                {selectedPillar.subServices.map((sub) => (
                  <div
                    key={sub.title}
                    className="pt-6 border-t border-[#222222]/10"
                  >
                    <h4 className="font-display text-xl font-semibold text-[#222222] mb-2">
                      {sub.title}
                    </h4>
                    <p className="text-sm md:text-base text-[#222222]/75 leading-relaxed mb-4">
                      {sub.summary}
                    </p>
                    <ul className="space-y-2">
                      {sub.details.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#222222]/85"
                        >
                          <Check className="w-4 h-4 text-[#417B5A] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#222222]/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleOpenQuoteForPillar(selectedPillar)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#222222] text-white text-sm font-medium hover:bg-[#417B5A] transition-colors cursor-pointer"
              >
                Request Quote for {selectedPillar.title}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedPillar(null)}
                className="px-5 py-3.5 text-sm font-medium text-[#222222]/70 hover:text-[#222222] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
