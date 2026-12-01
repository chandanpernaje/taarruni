import { ArrowUpRight } from 'lucide-react';
import { TAARRUNI_ABOUT } from '../data/taarruniData';

interface AboutAndApproachSectionProps {
  onRequestQuote: () => void;
}

export default function AboutAndApproachSection({
  onRequestQuote,
}: AboutAndApproachSectionProps) {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
        {/* Abox-style Terracotta Stepped Progression & Circular "Hire Us" Orbital Anchor */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 pb-20 border-b border-[#222222]/10">
          <div className="max-w-3xl">
            <p
              className="font-display font-normal text-[#222222] leading-[1.26] mb-10 text-balance"
              style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.5rem)' }}
            >
              {TAARRUNI_ABOUT.lead}
            </p>

            {/* Abox-signature stepped terracotta progression bar */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={onRequestQuote}
                className="h-11 px-6 bg-[#AA5042]/20 text-[#AA5042] text-sm md:text-base font-medium uppercase tracking-wider flex items-center gap-2 hover:bg-[#AA5042]/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="h-11 w-14 sm:w-20 bg-[#AA5042]/40 ml-[3px]" aria-hidden="true" />
              <div className="h-11 w-10 sm:w-16 bg-[#AA5042]/60 ml-[3px]" aria-hidden="true" />
              <div className="h-11 w-7 sm:w-11 bg-[#AA5042]/80 ml-[3px]" aria-hidden="true" />
              <div
                className="h-11 w-11 bg-[#AA5042] ml-[3px] flex items-center justify-center text-white"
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
              <circle cx="100" cy="100" r="99" stroke="#222222" strokeOpacity="0.28" />
              <ellipse cx="100" cy="100" rx="74" ry="99" stroke="#222222" strokeOpacity="0.22" />
              <ellipse cx="100" cy="100" rx="45" ry="99" stroke="#222222" strokeOpacity="0.22" />
              <ellipse
                cx="100"
                cy="100"
                rx="99"
                ry="29"
                fill="#EFEBE7"
                fillOpacity="0.55"
                stroke="#222222"
                strokeOpacity="0.35"
              />
              {/* Four architectural corner brackets */}
              <path d="M1 18V1H18" stroke="#222222" strokeWidth="1.5" />
              <path d="M182 1H199V18" stroke="#222222" strokeWidth="1.5" />
              <path d="M1 182V199H18" stroke="#222222" strokeWidth="1.5" />
              <path d="M182 199H199V182" stroke="#222222" strokeWidth="1.5" />
            </svg>
            <span className="absolute font-display text-[28px] font-normal text-[#222222] tracking-tight group-hover:text-[#417B5A] transition-colors">
              hire us
            </span>
          </button>
        </div>

        {/* Geometric Architectural Approach Band (Abox "Been in the game / 20+ Years" pattern) */}
        <div className="relative py-20 md:py-24 overflow-hidden">
          <svg
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full opacity-45"
            viewBox="0 0 1440 480"
            fill="none"
            preserveAspectRatio="none"
          >
            <line x1="720" y1="0" x2="720" y2="480" stroke="#222222" strokeOpacity="0.16" />
            <line x1="0" y1="310" x2="1440" y2="310" stroke="#222222" strokeOpacity="0.16" />
            <path
              d="M440 310C440 160 565 40 720 40C910 40 1070 155 1135 310"
              stroke="#AA5042"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <circle cx="1320" cy="215" r="44" stroke="#417B5A" strokeWidth="1.5" strokeOpacity="0.7" />
            <rect x="1260" y="155" width="24" height="24" stroke="#417B5A" strokeWidth="1.5" strokeOpacity="0.7" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-base font-medium text-[#222222]/65 mb-3">
                Incorporated in Bangalore
              </p>
              <h2
                className="font-display font-medium text-[#222222] leading-[0.95] tracking-[-0.03em] tabular-nums"
                style={{ fontSize: 'clamp(3.25rem, 6vw, 6.25rem)' }}
              >
                20<sup className="text-[#417B5A]">+</sup>
                <br />
                Years
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base md:text-lg text-[#222222]/80 leading-[1.65]">
              {TAARRUNI_ABOUT.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Real Taarruni Quantitative Figures Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#222222]/10 divide-y lg:divide-y-0 lg:divide-x divide-[#222222]/10">
          {TAARRUNI_ABOUT.highlights.map((item) => (
            <div key={item.label} className="py-8 px-4 md:px-8 first:pl-0">
              <p className="font-display text-3xl md:text-4xl font-semibold text-[#222222] tabular-nums mb-2">
                {item.value}
              </p>
              <p className="text-sm text-[#222222]/65">{item.label}</p>
            </div>
          ))}
        </div>

        {/* One Roof Section (Abox "One Roof" structural statement with Taarruni facts) */}
        <div className="pt-20 md:pt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h3
              className="font-display font-medium text-[#222222] leading-[1.06] tracking-[-0.025em]"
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
            <p className="text-base md:text-lg text-[#222222]/75 leading-relaxed">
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
