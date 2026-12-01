import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { assetPath, MEGA_MENU_COLUMNS } from '../data/taarruniData';
import { RollingNavText, StaggeredRollingLabel } from './RollingText';

export type ExtraModalTab = 'process' | 'careers' | 'blog' | 'privacy';

interface NavbarProps {
  onRequestQuote: () => void;
  onSelectServiceFromMenu: (pillarId: string, subTitle?: string) => void;
  onOpenExtraModal: (tab: ExtraModalTab) => void;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  hasMenu?: boolean;
  badge?: string;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'Services', href: '#services', hasMenu: true, badge: '04' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio', badge: '40+' },
  { id: 'clients', label: 'Clients', href: '#clients', badge: '77' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const OFFICE_TAGS = ['Bangalore', 'Kolkata', 'California (USA)'];

const SOCIAL_LINKS = [
  { label: 'FB', name: 'Facebook', href: 'https://www.facebook.com/taarruni' },
  { label: 'X', name: 'Twitter / X', href: 'https://twitter.com/taarruni' },
  {
    label: 'LI',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/taarruni-design-solutions/',
  },
  {
    label: 'WA',
    name: 'WhatsApp',
    href: 'https://api.whatsapp.com/send?phone=919880477344&text=Yes%20I%20am%20Interested',
  },
];

const EASE_ABOX = [0.4, 0, 0.6, 1] as const;

function PlusToggleIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-2.5 h-2.5 ml-1.5 shrink-0"
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        className="transition-transform duration-300 ease-out"
        style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
      >
        <path
          d="M5.75 4.25H10V5.75H5.75V10H4.25V5.75H0V4.25H4.25V0H5.75V4.25Z"
          fill="#1E6B52"
        />
      </svg>
    </span>
  );
}

export default function Navbar({
  onRequestQuote,
  onSelectServiceFromMenu,
  onOpenExtraModal,
}: NavbarProps) {
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isDesktopMegaOpen = activeDesktopMenu === 'services';

  const closeAllMenus = () => {
    setActiveDesktopMenu(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllMenus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleScrollHref = (href: string) => {
    closeAllMenus();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (pillarId: string, subTitle?: string) => {
    closeAllMenus();
    onSelectServiceFromMenu(pillarId, subTitle);
  };

  return (
    <>
      {/* Desktop Frosted Backdrop (Abox mega-menu overlay) */}
      <AnimatePresence>
        {isDesktopMegaOpen && (
          <motion.div
            key="mega-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.28, ease: EASE_ABOX } }}
            exit={{ opacity: 0, transition: { duration: 0.24, ease: EASE_ABOX } }}
            onClick={closeAllMenus}
            aria-hidden="true"
            className="fixed inset-0 z-40 hidden lg:block bg-[#E8E7E4]/55 backdrop-blur-[18px]"
          />
        )}
      </AnimatePresence>

      <header
        className={`sticky top-0 ${mobileOpen ? 'z-[70]' : 'z-50'} w-full`}
        onMouseLeave={() => setActiveDesktopMenu(null)}
      >
        <div className="relative z-50 h-[64px] md:h-[76px] xl:h-[96px] flex items-stretch border-b border-[#181C1F]/10 bg-white/95 backdrop-blur-md">
          {/* Left + Center Navigation Area */}
          <div className="flex flex-1 items-center min-w-0 pl-4 sm:pl-6 md:pl-10 xl:pl-[100px] pr-4 md:pr-6 xl:pr-8">
            {/* Official Taarruni Logo */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleScrollHref('#top');
              }}
              aria-label="Taarruni Design Solutions Home"
              className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
            >
              <img
                src={assetPath('images/taarruni_logo.png')}
                alt="Taarruni Design Solutions"
                className="h-9 sm:h-10 md:h-11 xl:h-12 w-auto object-contain shrink-0"
              />
            </a>

            {/* Desktop Primary Links + Pill CTA */}
            <div className="hidden lg:flex items-center ml-auto gap-6 xl:gap-8">
              <nav aria-label="Primary Navigation" className="flex items-center gap-5 xl:gap-7">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  if (item.hasMenu) {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-expanded={isDesktopMegaOpen}
                        aria-haspopup="true"
                        onMouseEnter={() => setActiveDesktopMenu('services')}
                        onFocus={() => setActiveDesktopMenu('services')}
                        onClick={() =>
                          setActiveDesktopMenu((prev) =>
                            prev === 'services' ? null : 'services'
                          )
                        }
                        className="group inline-flex items-start bg-transparent border-0 p-0 text-sm xl:text-[16px] font-medium text-[#181C1F] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
                      >
                        <RollingNavText label={item.label} />
                        <span className="inline-flex items-center mt-1">
                          <PlusToggleIcon open={isDesktopMegaOpen} />
                        </span>
                        {item.badge && (
                          <span className="text-[11px] font-bold leading-none ml-1 text-[#1E6B52] mt-0.5">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  }

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => setActiveDesktopMenu(null)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleScrollHref(item.href);
                      }}
                      className="group inline-flex items-start text-sm xl:text-[16px] font-medium text-[#181C1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
                    >
                      <RollingNavText label={item.label} />
                      {item.badge && (
                        <span className="text-[11px] font-bold leading-none ml-1 text-[#1E6B52] mt-0.5">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  );
                })}
              </nav>

              <button
                type="button"
                aria-label="Request Quote"
                onMouseEnter={() => setActiveDesktopMenu(null)}
                onClick={() => {
                  closeAllMenus();
                  onRequestQuote();
                }}
                className="group inline-flex items-center justify-center rounded-full h-11 xl:h-12 px-6 xl:px-7 bg-[#181C1F] hover:bg-[#1E6B52] text-white text-sm xl:text-[15px] font-medium transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
              >
                <StaggeredRollingLabel text="Request Quote" revealColor="#ffffff" />
              </button>
            </div>

            {/* Mobile & Tablet Compact Quote + Animated Hamburger */}
            <div className="lg:hidden ml-auto flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  closeAllMenus();
                  onRequestQuote();
                }}
                className="hidden sm:inline-flex items-center justify-center rounded-full h-9 px-4 bg-[#181C1F] hover:bg-[#1E6B52] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Quote
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#181C1F]/15 bg-white hover:bg-[#F7F4EF] transition-colors cursor-pointer"
              >
                <span className="flex flex-col justify-center gap-1.5 w-5" aria-hidden="true">
                  <span
                    className={`block w-full h-0.5 rounded-full bg-[#181C1F] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.6,1)] origin-center ${
                      mobileOpen ? 'translate-y-[4px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block w-full h-0.5 rounded-full bg-[#181C1F] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.6,1)] origin-center ${
                      mobileOpen ? '-translate-y-[4px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right-Edge Full-Height Accent Portfolio Panel (Abox signature block, Taarruni Crimson-Terracotta) */}
          <a
            href="#portfolio"
            onMouseEnter={() => setActiveDesktopMenu(null)}
            onClick={(e) => {
              e.preventDefault();
              handleScrollHref('#portfolio');
            }}
            aria-label="Our Portfolio"
            className="group hidden lg:flex items-center justify-center gap-2.5 shrink-0 self-stretch bg-[#C4382B] hover:bg-[#A62C21] text-white px-7 xl:px-12 transition-colors duration-200 whitespace-nowrap"
          >
            <span className="font-display text-[15px] xl:text-[17px] font-medium tracking-tight">
              <RollingNavText label="Our Portfolio" hoverColor="#F7F4EF" />
            </span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Desktop 3-Column Mega-Menu (Abox-style smooth height reveal) */}
        <div className="hidden lg:block">
          <AnimatePresence>
            {isDesktopMegaOpen && (
              <motion.div
                key="desktop-mega-menu"
                initial={{ height: 0, opacity: 0.95 }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                  transition: { duration: 0.36, ease: EASE_ABOX },
                }}
                exit={{
                  height: 0,
                  opacity: 0.95,
                  transition: { duration: 0.28, ease: EASE_ABOX },
                }}
                className="absolute left-0 right-0 top-full z-50 overflow-hidden bg-[#FAF9F6] border-b border-[#181C1F]/10 shadow-xl"
                style={{ willChange: 'height' }}
              >
                <div className="max-w-[1600px] mx-auto px-10 xl:px-[100px] pt-12 pb-10">
                <div className="grid grid-cols-3 gap-10 xl:gap-20">
                  {MEGA_MENU_COLUMNS.map((col, colIdx) => (
                    <motion.div
                      key={col.title}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.32, ease: EASE_ABOX, delay: colIdx * 0.04 + 0.06 },
                      }}
                    >
                      <p className="text-sm font-semibold uppercase tracking-widest text-[#181C1F]/50 mb-6 flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: col.accentColor }}
                          aria-hidden="true"
                        />
                        {col.title}
                      </p>

                      <ul className="flex flex-col gap-4">
                        {col.links.map((item, linkIdx) => (
                          <motion.li
                            key={item.label}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: 0.28,
                                ease: EASE_ABOX,
                                delay: colIdx * 0.04 + linkIdx * 0.015 + 0.08,
                              },
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectService(item.pillarId, item.subTitle)}
                              className="group text-left text-xl xl:text-[26px] font-normal text-[#181C1F] leading-tight cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
                            >
                              <RollingNavText
                                label={item.label}
                                hoverColor={col.accentColor}
                              />
                            </button>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Mega-Menu Bottom Bar: Global Hubs, Taarruni Quick Pages & Socials */}
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.32, ease: EASE_ABOX, delay: 0.16 },
                  }}
                  className="mt-12 pt-8 border-t border-[#181C1F]/10 flex flex-wrap items-center justify-between gap-6"
                >
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#181C1F]/60">
                    {OFFICE_TAGS.map((hub) => (
                      <span key={hub} className="font-medium">
                        {hub}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#181C1F]">
                    <button
                      type="button"
                      onClick={() => {
                        closeAllMenus();
                        onOpenExtraModal('process');
                      }}
                      className="group cursor-pointer bg-transparent border-0 p-0"
                    >
                      <RollingNavText label="Our Process" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeAllMenus();
                        onOpenExtraModal('careers');
                      }}
                      className="group cursor-pointer bg-transparent border-0 p-0"
                    >
                      <RollingNavText label="Careers" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeAllMenus();
                        onOpenExtraModal('blog');
                      }}
                      className="group cursor-pointer bg-transparent border-0 p-0"
                    >
                      <RollingNavText label="Blog" />
                    </button>
                    <a
                      href="#testimonials"
                      onClick={(e) => {
                        e.preventDefault();
                        handleScrollHref('#testimonials');
                      }}
                      className="group"
                    >
                      <RollingNavText label="Testimonials" />
                    </a>

                    <span className="h-4 w-px bg-[#181C1F]/15" aria-hidden="true" />

                    <div className="flex items-center gap-4">
                      {SOCIAL_LINKS.map((soc) => (
                        <a
                          key={soc.label}
                          href={soc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={soc.name}
                          title={soc.name}
                          className="group text-sm font-semibold text-[#181C1F]/80"
                        >
                          <RollingNavText label={soc.label} hoverColor="#C4382B" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile & Tablet Full-Screen Clip-Path Overlay Menu (Abox architecture) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{
              clipPath: 'inset(0 0 0% 0)',
              transition: { duration: 0.44, ease: EASE_ABOX },
            }}
            exit={{
              clipPath: 'inset(0 0 100% 0)',
              transition: { duration: 0.34, ease: EASE_ABOX },
            }}
            className="lg:hidden fixed inset-x-0 top-[64px] md:top-[76px] bottom-0 z-[60] flex flex-col bg-[#FAF9F6] overflow-hidden"
            style={{ willChange: 'clip-path' }}
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex-1 overflow-y-auto overscroll-contain px-5 md:px-10 pt-5 pb-6"
            >
              <div className="divide-y divide-[#181C1F]/10">
                {/* Expandable Services Accordion */}
                <div className="py-2">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="group/nav w-full flex items-center justify-between py-3 text-left bg-transparent border-0 cursor-pointer"
                  >
                    <span className="inline-flex items-start">
                      <span className="font-display text-[28px] md:text-[34px] font-medium leading-[1.15] text-[#181C1F]">
                        <RollingNavText label="Services" />
                      </span>
                      <span className="text-sm font-bold text-[#1E6B52] ml-2 mt-0.5">04</span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-full border border-[#181C1F]/15 flex items-center justify-center bg-white"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 10 10"
                        fill="none"
                        className="transition-transform duration-300"
                        style={{
                          transform: mobileServicesOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      >
                        <path
                          d="M5.75 4.25H10V5.75H5.75V10H4.25V5.75H0V4.25H4.25V0H5.75V4.25Z"
                          fill="#1E6B52"
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                          transition: { duration: 0.34, ease: EASE_ABOX },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: { duration: 0.25, ease: EASE_ABOX },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2 pb-5 pl-1 grid grid-cols-1 sm:grid-cols-3 gap-6">
                          {MEGA_MENU_COLUMNS.map((col) => (
                            <div key={col.title}>
                              <p className="text-xs font-semibold uppercase tracking-widest text-[#181C1F]/50 mb-2">
                                {col.title}
                              </p>
                              <div className="flex flex-col gap-1.5">
                                {col.links.map((link) => (
                                  <button
                                    key={link.label}
                                    type="button"
                                    onClick={() =>
                                      handleSelectService(link.pillarId, link.subTitle)
                                    }
                                    className="text-left py-1 text-[16px] text-[#181C1F] hover:text-[#1E6B52] transition-colors bg-transparent border-0 cursor-pointer"
                                  >
                                    {link.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Other Primary Mobile Links */}
                {PRIMARY_NAV_ITEMS.filter((i) => !i.hasMenu).map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollHref(item.href);
                    }}
                    className="group/nav flex items-center py-4 text-[#181C1F]"
                  >
                    <span className="font-display text-[28px] md:text-[34px] font-medium leading-[1.15]">
                      <RollingNavText label={item.label} />
                    </span>
                    {item.badge && (
                      <span className="text-sm font-bold text-[#1E6B52] ml-2 -mt-3">
                        {item.badge}
                      </span>
                    )}
                  </a>
                ))}
              </div>

              {/* Extra Taarruni Quick Links */}
              <div className="mt-6 pt-5 border-t border-[#181C1F]/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    closeAllMenus();
                    onOpenExtraModal('process');
                  }}
                  className="px-4 py-2 rounded-full border border-[#181C1F]/15 bg-white text-sm font-medium text-[#181C1F] cursor-pointer"
                >
                  Our Process
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeAllMenus();
                    onOpenExtraModal('careers');
                  }}
                  className="px-4 py-2 rounded-full border border-[#181C1F]/15 bg-white text-sm font-medium text-[#181C1F] cursor-pointer"
                >
                  Careers
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeAllMenus();
                    onOpenExtraModal('blog');
                  }}
                  className="px-4 py-2 rounded-full border border-[#181C1F]/15 bg-white text-sm font-medium text-[#181C1F] cursor-pointer"
                >
                  Blog
                </button>
                <a
                  href="#testimonials"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollHref('#testimonials');
                  }}
                  className="px-4 py-2 rounded-full border border-[#181C1F]/15 bg-white text-sm font-medium text-[#181C1F]"
                >
                  Testimonials
                </a>
              </div>
            </nav>

            {/* Mobile Sticky Bottom Action Bar */}
            <div className="shrink-0 bg-white border-t border-[#181C1F]/10 px-5 md:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    closeAllMenus();
                    onRequestQuote();
                  }}
                  className="h-10 px-5 rounded-full bg-[#1E6B52] hover:bg-[#154f3c] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Request Quote
                </button>
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollHref('#portfolio');
                  }}
                  className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#C4382B] hover:bg-[#9f2a20] text-white text-sm font-medium transition-colors"
                >
                  Our Portfolio
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-3 text-xs font-semibold text-[#181C1F]/65">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="hover:text-[#1E6B52]"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
