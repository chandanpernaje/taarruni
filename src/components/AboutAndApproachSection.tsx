import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { TAARRUNI_ABOUT } from '../data/taarruniData';
import type { ExtraModalTab } from './Navbar';

interface AboutAndApproachSectionProps {
  onRequestQuote: () => void;
  onOpenExtraModal: (tab: ExtraModalTab) => void;
}

export default function AboutAndApproachSection({
  onRequestQuote,
  onOpenExtraModal,
}: AboutAndApproachSectionProps) {
  const [openAccordion, setOpenAccordion] = useState<number>(0);

  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
        {/* Abox-style Stepped Progression & Circular "Hire Us" Orbital Anchor */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 pb-20 border-b border-[#181C1F]/10">
          <div className="max-w-3xl">
            <p
              className="font-display font-normal text-[#181C1F] leading-[1.26] mb-10 text-balance"
              style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.5rem)' }}
            >
              {TAARRUNI_ABOUT.lead}
            </p>

            {/* Abox-signature stepped progression bar refined in Taarruni Crimson-Terracotta */}
            <div className="flex items-center flex-wrap gap-y-2">
              <button
                type="button"
                onClick={onRequestQuote}
                className="h-11 px-6 rounded-l-full bg-[#C4382B]/15 text-[#C4382B] text-sm md:text-base font-medium uppercase tracking-wider flex items-center gap-2 hover:bg-[#C4382B]/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="h-11 w-10 sm:w-20 bg-[#C4382B]/35 ml-[3px]" aria-hidden="true" />
              <div className="h-11 w-8 sm:w-16 bg-[#C4382B]/55 ml-[3px]" aria-hidden="true" />
              <div className="h-11 w-6 sm:w-11 bg-[#C4382B]/80 ml-[3px]" aria-hidden="true" />
              <div
                className="h-11 w-11 rounded-r-full bg-[#C4382B] ml-[3px] flex items-center justify-center text-white"
                aria-hidden="true"
              >
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Abox-signature Circular Orbital "Hire Us" Badge */}
          <button
            type="button"
            onClick={onRequestQuote}
            aria-label="Hire Taarruni Design Solutions"
            className="group relative w-[200px] h-[200px] shrink-0 flex items-center justify-center cursor-pointer self-start lg:self-auto"
          >
            <svg
              className="w-[200px] h-[200px] transition-transform duration-500 group-hover:rotate-12"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="99" stroke="#181C1F" strokeOpacity="0.28" />
              <ellipse cx="100" cy="100" rx="74" ry="99" stroke="#181C1F" strokeOpacity="0.22" />
              <ellipse cx="100" cy="100" rx="45" ry="99" stroke="#181C1F" strokeOpacity="0.22" />
              <ellipse
                cx="100"
                cy="100"
                rx="99"
                ry="29"
                fill="#F7F4EF"
                fillOpacity="0.7"
                stroke="#181C1F"
                strokeOpacity="0.35"
              />
              {/* Four architectural corner brackets */}
              <path d="M1 18V1H18" stroke="#181C1F" strokeWidth="1.5" />
              <path d="M182 1H199V18" stroke="#181C1F" strokeWidth="1.5" />
              <path d="M1 182V199H18" stroke="#181C1F" strokeWidth="1.5" />
              <path d="M182 199H199V182" stroke="#181C1F" strokeWidth="1.5" />
            </svg>
            <span className="absolute font-display text-[28px] font-normal text-[#181C1F] tracking-tight group-hover:text-[#1E6B52] transition-colors">
              hire us
            </span>
          </button>
        </div>

        {/* Geometric Architectural Approach Band ("20+ Years" + Company History / Team / What We Do) */}
        <div className="relative py-20 md:py-24 overflow-hidden">
          <svg
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full opacity-45"
            viewBox="0 0 1440 480"
            fill="none"
            preserveAspectRatio="none"
          >
            <line x1="720" y1="0" x2="720" y2="480" stroke="#181C1F" strokeOpacity="0.16" />
            <line x1="0" y1="310" x2="1440" y2="310" stroke="#181C1F" strokeOpacity="0.16" />
            <path
              d="M440 310C440 160 565 40 720 40C910 40 1070 155 1135 310"
              stroke="#C4382B"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <circle cx="1320" cy="215" r="44" stroke="#1E6B52" strokeWidth="1.5" strokeOpacity="0.7" />
            <rect x="1260" y="155" width="24" height="24" stroke="#1E6B52" strokeWidth="1.5" strokeOpacity="0.7" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-base font-medium text-[#181C1F]/65 mb-3">
                Incorporated in Bangalore
              </p>
              <h2
                className="font-display font-medium text-[#181C1F] leading-[0.95] tracking-[-0.03em] tabular-nums"
                style={{ fontSize: 'clamp(3.25rem, 6vw, 6.25rem)' }}
              >
                20<sup className="text-[#1E6B52]">+</sup>
                <br />
                Years
              </h2>

              <div className="mt-8 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenExtraModal('process')}
                  className="px-5 py-2.5 rounded-full border border-[#181C1F]/20 bg-white text-sm font-medium text-[#181C1F] hover:border-[#1E6B52] hover:text-[#1E6B52] transition-colors cursor-pointer"
                >
                  Our Process
                </button>
                <button
                  type="button"
                  onClick={() => onOpenExtraModal('careers')}
                  className="px-5 py-2.5 rounded-full border border-[#181C1F]/20 bg-white text-sm font-medium text-[#181C1F] hover:border-[#C4382B] hover:text-[#C4382B] transition-colors cursor-pointer"
                >
                  Careers at TDS
                </button>
                <button
                  type="button"
                  onClick={() => onOpenExtraModal('blog')}
                  className="px-5 py-2.5 rounded-full border border-[#181C1F]/20 bg-white text-sm font-medium text-[#181C1F] hover:border-[#1E6B52] hover:text-[#1E6B52] transition-colors cursor-pointer"
                >
                  Insights & Blog
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4 text-base md:text-lg text-[#181C1F]/80 leading-[1.65]">
                {TAARRUNI_ABOUT.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              {/* Interactive Taarruni About Accordions (from taarruni.com/about-us.html) */}
              <div className="pt-4 border-t border-[#181C1F]/10 divide-y divide-[#181C1F]/10">
                {TAARRUNI_ABOUT.accordions.map((item, idx) => {
                  const isOpen = openAccordion === idx;
                  return (
                    <div key={item.title} className="py-3">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 py-2 text-left font-display text-lg font-medium text-[#181C1F] hover:text-[#1E6B52] transition-colors cursor-pointer"
                      >
                        <span>{item.title}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[#1E6B52]' : 'text-[#181C1F]/50'
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-1 pb-3 text-sm md:text-base text-[#181C1F]/75 leading-relaxed">
                              {item.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Real Taarruni Quantitative Figures Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#181C1F]/10 divide-y lg:divide-y-0 lg:divide-x divide-[#181C1F]/10">
          {TAARRUNI_ABOUT.highlights.map((item) => (
            <div key={item.label} className="py-8 px-4 md:px-8 first:pl-0">
              <p className="font-display text-3xl md:text-4xl font-semibold text-[#181C1F] tabular-nums mb-2">
                {item.value}
              </p>
              <p className="text-sm text-[#181C1F]/65">{item.label}</p>
            </div>
          ))}
        </div>

        {/* One Roof Section */}
        <div className="pt-20 md:pt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h3
              className="font-display font-medium text-[#181C1F] leading-[1.06] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4.5rem)' }}
            >
              One Vendor.
              <br />
              Uniform Execution.
              <br />
              Pan-India & Global.
            </h3>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base md:text-lg text-[#181C1F]/75 leading-relaxed">
              Our rates stay below industry averages through low overhead and disciplined margins—giving
              you creative, fault-free, and on-time delivery across web, branding, print, and
              turnkey interiors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
