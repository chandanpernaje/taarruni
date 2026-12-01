import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SPECIALTIES } from '../data/taarruniData';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export default function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SPECIALTIES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <section
        id="top"
        className="relative bg-white px-5 md:px-10 xl:px-[100px] pt-12 md:pt-16 xl:pt-24 pb-16 md:pb-20 xl:pb-24 overflow-hidden"
      >
        {/* Subtle architectural geometry motif inspired by abox.agency */}
        <svg
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-0 right-0 w-[680px] h-[520px] opacity-35"
          viewBox="0 0 680 520"
          fill="none"
        >
          <line x1="340" y1="0" x2="340" y2="520" stroke="#222222" strokeOpacity="0.14" />
          <line x1="0" y1="320" x2="680" y2="320" stroke="#222222" strokeOpacity="0.14" />
          <path
            d="M340 60C485 60 605 168 625 320"
            stroke="#AA5042"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <circle cx="560" cy="145" r="36" stroke="#417B5A" strokeWidth="1.5" strokeOpacity="0.55" />
          <rect x="492" y="88" width="22" height="22" stroke="#417B5A" strokeWidth="1.5" strokeOpacity="0.55" />
        </svg>

        <div className="max-w-[1600px] mx-auto relative z-10 flex flex-col justify-between gap-12 md:gap-16">
          {/* Interactive specialty selector replacing mechanical typed plugin */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#222222]/10 pb-4 w-fit">
            {HERO_SPECIALTIES.map((specialty, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={specialty}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer pb-1 ${
                    isActive
                      ? 'text-[#417B5A] border-b-2 border-[#417B5A]'
                      : 'text-[#222222]/55 hover:text-[#222222]'
                  }`}
                >
                  0{idx + 1}. {specialty}
                </button>
              );
            })}
          </div>

          {/* Dominant Editorial Hero Headline */}
          <div className="flex flex-col gap-6 lg:gap-8 items-start max-w-[1180px]">
            <h1
              className="font-display font-medium text-[#222222] tracking-[-0.025em] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 6.2vw, 6.5rem)' }}
            >
              <span className="block text-[#417B5A] transition-opacity duration-200">
                {HERO_SPECIALTIES[activeIdx]}
              </span>
              <span className="block">is what we are known for.</span>
            </h1>

            <p className="text-[17px] md:text-[21px] lg:text-[24px] leading-[1.5] text-[#222222]/85 max-w-[820px] text-balance">
              Taarruni Design Solutions (TDS) — A leading Digital Marketing, IT Solutions, and All
              India Branding company, incorporated in 2005 at Bangalore, India.
            </p>
          </div>

          {/* Bottom Hero Strip: Scroll cue + Primary Action + Signature Dark Corner Block */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-4">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#services"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#417B5A] text-white text-sm font-medium tracking-wide hover:bg-[#35664a] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wider uppercase text-[#222222]/70 hover:text-[#222222] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="w-7 h-11 rounded-full border border-[#222222]/25 flex items-center justify-center">
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                Our Portfolio
              </a>
            </div>

            {/* Abox-signature dark bottom-right anchor card */}
            <button
              type="button"
              onClick={onRequestQuote}
              className="group relative bg-[#222222] text-[#EFEBE7] px-8 py-7 sm:min-w-[300px] text-left cursor-pointer hover:bg-[#1a1a1a] transition-colors duration-200 shrink-0"
            >
              <span className="block text-sm text-[#EFEBE7]/70 mb-2">
                Share your contact detail
              </span>
              <span className="flex items-center justify-between gap-4 font-display text-2xl font-normal text-[#EFEBE7]">
                <span>Quick Contact</span>
                <ArrowUpRight
                  className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </span>
              <span className="block h-[2px] w-0 bg-[#EFEBE7] mt-3 transition-all duration-200 group-hover:w-32" />
            </button>
          </div>
        </div>
      </section>

      {/* Full-bleed Dark Studio Showcase Band (Abox video/media section) */}
      <section className="bg-[#222222] text-[#EFEBE7]">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px] pt-16 md:pt-24 pb-12 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium uppercase tracking-widest text-[#EFEBE7]/60 mb-4">
                Who We Are
              </p>
              <h2
                className="font-display font-medium text-[#EFEBE7] leading-[1.12] tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.5rem)' }}
              >
                Creative, cost-effective IT, multimedia, and branding solutions built for Bangalore
                and international markets.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-base font-medium text-[#EFEBE7] hover:text-[#417B5A] transition-colors abox-link-underline"
              >
                Know more about TDS
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 16:9 Architectural Studio Showcase Visual */}
          <div className="relative w-full aspect-video bg-[#111111] overflow-hidden">
            {!imageError ? (
              <img
                src="/src/assets/images/taarruni_studio_showcase_1796106280748.jpg"
                alt="Taarruni Design Solutions Bangalore digital, multimedia, and web engineering studio"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#222222] to-[#131313] p-8 text-center">
                <p className="font-display text-2xl text-[#EFEBE7]">
                  Taarruni Design Solutions — Bangalore · Kolkata · California
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#EFEBE7]/75 mb-1">
                  Taarruni Design Solutions (TDS)
                </p>
                <p className="font-display text-xl md:text-2xl font-medium text-white">
                  Serving India, USA, UAE, Muscat, Russia & UK since 2005
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
