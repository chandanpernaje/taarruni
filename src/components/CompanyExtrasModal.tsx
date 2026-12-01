import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, Check, FileText, Layers, Shield, X } from 'lucide-react';
import { BLOG_ARTICLES, CAREER_OPENINGS, PROCESS_STEPS } from '../data/taarruniData';
import type { ExtraModalTab } from './Navbar';

interface CompanyExtrasModalProps {
  activeTab: ExtraModalTab | null;
  onChangeTab: (tab: ExtraModalTab | null) => void;
  onRequestQuote: () => void;
}

const MODAL_TABS: { id: ExtraModalTab; label: string }[] = [
  { id: 'process', label: 'Our Process' },
  { id: 'careers', label: 'Careers' },
  { id: 'blog', label: 'Blog & Insights' },
  { id: 'privacy', label: 'Privacy Policy' },
];

export default function CompanyExtrasModal({
  activeTab,
  onChangeTab,
  onRequestQuote,
}: CompanyExtrasModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeTab(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab, onChangeTab]);

  return (
    <AnimatePresence>
      {activeTab && (
        <motion.div
          key="company-extras-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Taarruni Company Information"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          onClick={() => onChangeTab(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.18 } }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-white text-[#181C1F] rounded-2xl border border-[#181C1F]/15 shadow-2xl"
          >
            {/* Header + Tab Switcher */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#181C1F]/10 px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {MODAL_TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onChangeTab(tab.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#181C1F] text-white'
                          : 'bg-[#F7F4EF] text-[#181C1F]/75 hover:text-[#181C1F]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onChangeTab(null)}
                aria-label="Close dialog"
                className="w-10 h-10 rounded-full border border-[#181C1F]/15 flex items-center justify-center hover:bg-[#F7F4EF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 md:p-10">
              {activeTab === 'process' && (
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-widest text-[#1E6B52] mb-2">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>Our Process</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-4xl font-medium text-[#181C1F] mb-3">
                    How Taarruni delivers fault-free, on-time execution.
                  </h3>
                  <p className="text-base text-[#181C1F]/70 mb-8 max-w-2xl">
                    Every web engineering, digital marketing, signage, and turnkey interior project
                    follows our structured 5-stage methodology.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {PROCESS_STEPS.map((item) => (
                      <div
                        key={item.step}
                        className="p-6 rounded-2xl border border-[#181C1F]/10 bg-[#FAF9F6]"
                      >
                        <span className="font-mono text-xs font-bold text-[#C4382B] tracking-widest">
                          STEP {item.step}
                        </span>
                        <h4 className="font-display text-lg font-semibold text-[#181C1F] mt-2 mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#181C1F]/75 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'careers' && (
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-widest text-[#C4382B] mb-2">
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                    <span>Careers at TDS</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-4xl font-medium text-[#181C1F] mb-3">
                    “None of Us is as Strong as All of Us.”
                  </h3>
                  <p className="text-base text-[#181C1F]/75 mb-8 max-w-2xl">
                    Join our Bangalore team of UI engineers, full-stack developers, marketers, and
                    production managers. Mail your CV to{' '}
                    <a
                      href="mailto:careers@taarruni.com"
                      className="text-[#1E6B52] font-medium underline underline-offset-4"
                    >
                      careers@taarruni.com
                    </a>
                    .
                  </p>

                  <div className="space-y-4">
                    {CAREER_OPENINGS.map((job) => (
                      <div
                        key={job.role}
                        className="p-5 md:p-6 rounded-2xl border border-[#181C1F]/10 bg-[#FAF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-display text-lg font-semibold text-[#181C1F]">
                              {job.role}
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#1E6B52]/10 text-[#1E6B52] text-xs font-semibold">
                              {job.positions} {job.positions === 1 ? 'Opening' : 'Openings'}
                            </span>
                          </div>
                          <p className="text-sm text-[#181C1F]/75 max-w-xl">{job.summary}</p>
                        </div>

                        <a
                          href={`mailto:careers@taarruni.com?subject=${encodeURIComponent(job.emailSubject)}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181C1F] hover:bg-[#1E6B52] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                        >
                          Apply via Email
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'blog' && (
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-widest text-[#1E6B52] mb-2">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Blog & Digital Insights</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-4xl font-medium text-[#181C1F] mb-8">
                    Perspectives on digital growth, web engineering & pan-India branding.
                  </h3>

                  <div className="space-y-6">
                    {BLOG_ARTICLES.map((post) => (
                      <article
                        key={post.title}
                        className="p-6 rounded-2xl border border-[#181C1F]/10 bg-[#FAF9F6]"
                      >
                        <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#181C1F]/10 text-xs font-semibold text-[#C4382B] mb-3">
                          {post.category}
                        </span>
                        <h4 className="font-display text-xl font-semibold text-[#181C1F] mb-2">
                          {post.title}
                        </h4>
                        <p className="text-sm md:text-base text-[#181C1F]/75 leading-relaxed mb-4">
                          {post.summary}
                        </p>
                        <ul className="space-y-1.5">
                          {post.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-start gap-2 text-sm text-[#181C1F]/80"
                            >
                              <Check
                                className="w-4 h-4 text-[#1E6B52] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'privacy' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-widest text-[#1E6B52] mb-2">
                    <Shield className="w-4 h-4" aria-hidden="true" />
                    <span>Privacy Policy</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#181C1F]">
                    Taarruni Design Solutions Privacy Commitment
                  </h3>
                  <p className="text-sm md:text-base text-[#181C1F]/75 leading-relaxed">
                    Taarruni Design Solutions (TDS) respects your privacy. Contact information shared
                    via our Quick Contact or Request Quote forms (name, email, phone number, and
                    project details) is used solely to respond to your project inquiry and provide
                    requested estimates.
                  </p>
                  <p className="text-sm md:text-base text-[#181C1F]/75 leading-relaxed">
                    We do not sell or lease client contact details to third parties. For privacy
                    questions or data deletion requests, contact{' '}
                    <a
                      href="mailto:info@taarruni.com"
                      className="text-[#1E6B52] underline underline-offset-4"
                    >
                      info@taarruni.com
                    </a>
                    .
                  </p>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-[#181C1F]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#181C1F]/65">
                  Have a project in mind? Our Bangalore, Kolkata & California teams are ready.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onChangeTab(null);
                    onRequestQuote();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E6B52] hover:bg-[#154f3c] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Request a Quote
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
