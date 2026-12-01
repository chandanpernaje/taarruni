import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { assetPath, CLIENT_ROSTER, HERO_SPECIALTIES } from '../data/taarruniData';
import ParticleCanvas from './ParticleCanvas';
import { StaggeredRollingLabel } from './RollingText';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export default function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [typedText, setTypedText] = useState<string>(HERO_SPECIALTIES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [imageError, setImageError] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, []);

  // Typewriter loop matching taarruni.com Typed.js strings ("Marketing Solutions", "IT Solutions", "All India Branding")
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = HERO_SPECIALTIES[activeIdx];

    if (prefersReduced || isPausedByUser) {
      setTypedText(target);
      return;
    }

    let timeoutId: number;

    if (!isDeleting && typedText === target) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setActiveIdx((prev) => (prev + 1) % HERO_SPECIALTIES.length);
    } else {
      const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1;
      const delay = isDeleting ? 34 : 58;
      timeoutId = window.setTimeout(() => {
        setTypedText(target.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [activeIdx, isDeleting, isPausedByUser, typedText]);

  const handleSelectTab = (idx: number) => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
    }
    setActiveIdx(idx);
    setTypedText(HERO_SPECIALTIES[idx]);
    setIsDeleting(false);
    setIsPausedByUser(true);
    pauseTimerRef.current = window.setTimeout(() => setIsPausedByUser(false), 4500);
  };

  const marqueeBrands = CLIENT_ROSTER.slice(0, 18);

  return (
    <>
      <section
        id="top"
        className="relative bg-white px-5 md:px-10 xl:px-[100px] pt-10 md:pt-16 xl:pt-20 pb-14 md:pb-20 xl:pb-24 overflow-hidden"
      >
        {/* Interactive particle constellation from taarruni.com */}
        <ParticleCanvas />

        {/* Subtle architectural geometry motif inspired by abox.agency */}
        <svg
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-0 right-0 w-[680px] h-[520px] opacity-35 z-0"
          viewBox="0 0 680 520"
          fill="none"
        >
          <line x1="340" y1="0" x2="340" y2="520" stroke="#181C1F" strokeOpacity="0.14" />
          <line x1="0" y1="320" x2="680" y2="320" stroke="#181C1F" strokeOpacity="0.14" />
          <path
            d="M340 60C485 60 605 168 625 320"
            stroke="#C4382B"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <circle cx="560" cy="145" r="36" stroke="#1E6B52" strokeWidth="1.5" strokeOpacity="0.55" />
          <rect x="492" y="88" width="22" height="22" stroke="#1E6B52" strokeWidth="1.5" strokeOpacity="0.55" />
        </svg>

        <div className="max-w-[1600px] mx-auto relative z-10 flex flex-col justify-between gap-10 md:gap-14">
          {/* Interactive Specialty Selector Tabs */}
          <div className="hero-motion-line hero-motion-delay-0 flex flex-wrap items-center gap-2 sm:gap-3 w-fit">
            {HERO_SPECIALTIES.map((specialty, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={specialty}
                  type="button"
                  onClick={() => handleSelectTab(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#1E6B52] text-white border-[#1E6B52] shadow-xs'
                      : 'bg-white/90 text-[#181C1F]/70 border-[#181C1F]/15 hover:border-[#1E6B52]/50 hover:text-[#181C1F]'
                  }`}
                >
                  0{idx + 1}. {specialty}
                </button>
              );
            })}
          </div>

          {/* Dominant Editorial Hero Headline with Typed Effect */}
          <div className="flex flex-col gap-6 lg:gap-8 items-start max-w-[1180px]">
            <h1
              className="hero-motion-line hero-motion-delay-1 font-display font-medium text-[#181C1F] tracking-[-0.025em] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.35rem, 6vw, 6.25rem)' }}
            >
              <span className="block min-h-[1.15em] text-[#1E6B52]">
                <span>{typedText || '\u00A0'}</span>
                <span className="typed-caret" aria-hidden="true" />
              </span>
              <span className="block">is what we are known for.</span>
            </h1>

            <p className="hero-motion-line hero-motion-delay-2 text-[17px] md:text-[21px] lg:text-[23px] leading-[1.55] text-[#181C1F]/80 max-w-[820px] text-balance">
              Taarruni Design Solutions (TDS) — A leading Digital Marketing, IT Solutions, and All
              India Branding company, incorporated in 2005 at Bangalore, India.
            </p>
          </div>

          {/* Bottom Hero Strip: Pill CTA Actions + Signature Dark Corner Anchor Card */}
          <div className="hero-motion-line hero-motion-delay-3 flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-2">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#services"
                aria-label="Explore Services"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#1E6B52] text-white text-sm font-medium tracking-wide hover:bg-[#154f3c] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
              >
                <StaggeredRollingLabel text="Explore Services" revealColor="#ffffff" />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#181C1F]/20 bg-white/90 text-sm font-medium tracking-wide text-[#181C1F] hover:border-[#C4382B] hover:text-[#C4382B] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="w-6 h-6 rounded-full bg-[#F7F4EF] flex items-center justify-center">
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                Our Portfolio
              </a>
            </div>

            {/* Abox-signature dark bottom-right anchor card with slight Taarruni surface refinement */}
            <button
              type="button"
              onClick={onRequestQuote}
              className="group relative bg-[#181C1F] text-[#F7F4EF] px-8 py-6 rounded-2xl sm:min-w-[310px] text-left cursor-pointer hover:bg-[#101315] transition-all duration-200 shrink-0 shadow-md"
            >
              <span className="block text-xs uppercase tracking-widest text-[#F7F4EF]/65 mb-2">
                Share your contact detail
              </span>
              <span className="flex items-center justify-between gap-4 font-display text-2xl font-normal text-[#F7F4EF]">
                <span>Quick Contact</span>
                <span className="w-9 h-9 rounded-full bg-[#C4382B] flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </span>
              <span className="block h-[2px] w-12 bg-[#1E6B52] mt-3 transition-all duration-300 group-hover:w-36" />
            </button>
          </div>
        </div>
      </section>

      {/* Taarruni Live Client Logo Marquee Strip (replaces owl-carousel on homepage) */}
      <section
        aria-label="Featured Client Logos"
        className="bg-[#F7F4EF] border-y border-[#181C1F]/10 py-5 overflow-hidden"
      >
        <div className="brand-marquee">
          <div className="brand-marquee-track items-center gap-6 px-3">
            {[...marqueeBrands, ...marqueeBrands].map((brand, idx) => (
              <a
                key={`${brand.name}-${idx}`}
                href="#clients"
                title={brand.name}
                className="shrink-0 h-14 w-36 bg-white rounded-xl border border-[#181C1F]/10 px-3 py-2 flex items-center justify-center hover:border-[#1E6B52] transition-colors"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed Dark Studio Showcase Band */}
      <section className="bg-[#181C1F] text-[#F7F4EF]">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px] pt-16 md:pt-24 pb-12 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium uppercase tracking-widest text-[#F7F4EF]/60 mb-4">
                Who We Are
              </p>
              <h2
                className="font-display font-medium text-[#F7F4EF] leading-[1.12] tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.5rem)' }}
              >
                Creative, cost-effective IT, multimedia, and branding solutions built for Bangalore
                and international markets.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-base font-medium text-[#F7F4EF] hover:text-[#1E6B52] transition-colors abox-link-underline"
              >
                Know more about TDS
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 16:9 Architectural Studio Showcase Visual */}
          <div className="relative w-full aspect-video bg-[#101315] rounded-2xl overflow-hidden border border-white/10">
            {!imageError ? (
              <img
                src={assetPath('images/taarruni_studio_showcase_1796106280748.jpg')}
                alt="Taarruni Design Solutions Bangalore digital, multimedia, and web engineering studio"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#181C1F] to-[#101315] p-8 text-center">
                <p className="font-display text-2xl text-[#F7F4EF]">
                  Taarruni Design Solutions — Bangalore · Kolkata · California
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 md:bottom-10 md:left-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#F7F4EF]/75 mb-1">
                  Taarruni Design Solutions (TDS)
                </p>
                <p className="font-display text-lg sm:text-xl md:text-2xl font-medium text-white">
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
