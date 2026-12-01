import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { CLIENT_ROSTER, TESTIMONIALS } from '../data/taarruniData';

export default function ClientsAndTestimonialsSection() {
  const [showAllClients, setShowAllClients] = useState(false);
  const [clientQuery, setClientQuery] = useState('');
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [startIndex, setStartIndex] = useState(0);
  const [expandedQuotes, setExpandedQuotes] = useState<Record<string, boolean>>({});

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    if (!q) {
      return showAllClients ? CLIENT_ROSTER : CLIENT_ROSTER.slice(0, 22);
    }
    return CLIENT_ROSTER.filter((c) => c.name.toLowerCase().includes(q));
  }, [clientQuery, showAllClients]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const toggleQuoteExpand = (name: string) => {
    setExpandedQuotes((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  // Display 2 cards side-by-side on desktop (wrap around circularly)
  const visibleTestimonials = [
    TESTIMONIALS[startIndex],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
  ];

  const isSearching = clientQuery.trim().length > 0;
  const showInlineCta = !showAllClients && !isSearching;

  return (
    <>
      {/* Clients Logo Section (77 Real Client Brand Logos) */}
      <section id="clients" className="bg-white py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-medium uppercase tracking-widest text-[#181C1F]/60">
                  Clients
                </span>
                <span className="h-px w-24 bg-[#181C1F]/20" aria-hidden="true" />
              </div>
              <h2
                className="font-display font-medium text-[#181C1F] leading-[1.12] tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.4vw, 3.25rem)' }}
              >
                A journey started before two decades with a mountain load of trust acquired on the
                way.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              {(showAllClients || isSearching) && (
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#181C1F]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={clientQuery}
                    onChange={(e) => setClientQuery(e.target.value)}
                    placeholder={`Search ${CLIENT_ROSTER.length} clients...`}
                    aria-label="Filter client logos"
                    className="h-11 pl-10 pr-8 rounded-full border border-[#181C1F]/20 bg-[#FAF9F6] text-sm text-[#181C1F] placeholder:text-[#181C1F]/45 focus:outline-none focus:border-[#1E6B52] w-56 sm:w-64"
                  />
                  {clientQuery && (
                    <button
                      type="button"
                      onClick={() => setClientQuery('')}
                      aria-label="Clear client search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#181C1F]/50 hover:text-[#181C1F] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setShowAllClients((prev) => !prev);
                  setClientQuery('');
                }}
                className="h-11 px-6 rounded-full border border-[#181C1F]/20 text-sm font-medium text-[#181C1F] hover:bg-[#181C1F] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showAllClients
                  ? 'Show Featured Clients'
                  : `View All Clients (${CLIENT_ROSTER.length})`}
              </button>
            </div>
          </div>

          {/* Architectural Brand Logo Grid */}
          <div className="rounded-2xl border border-[#181C1F]/12 overflow-hidden bg-white">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 -mr-px -mb-px">
              {filteredClients.map((client) => (
                <div
                  key={client.name}
                  className="group relative border-r border-b border-[#181C1F]/10 bg-white p-4 sm:p-5 flex flex-col items-center justify-between gap-2.5 min-h-[124px] sm:min-h-[136px] hover:bg-[#FAF9F6] transition-colors"
                >
                  <div className="w-full h-16 sm:h-20 flex items-center justify-center px-2">
                    {!failedLogos[client.name] ? (
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedLogos((prev) => ({ ...prev, [client.name]: true }))
                        }
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                      />
                    ) : (
                      <span className="font-display text-sm font-semibold text-[#181C1F]/80 text-center">
                        {client.name}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium tracking-wide text-[#181C1F]/55 group-hover:text-[#1E6B52] transition-colors text-center truncate w-full">
                    {client.name}
                  </span>
                </div>
              ))}

              {/* Abox-style Dynamic 2-Col CTA Cell (22 featured logos fits 2, 3, 4, and 6 cols cleanly!) */}
              {showInlineCta && (
                <div className="col-span-2 bg-[#1E6B52] text-white p-6 sm:p-7 flex flex-col justify-between gap-4 border-b border-[#181C1F]/10">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/75 mb-1">
                      Trusted Across Industries
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug">
                      {CLIENT_ROSTER.length}+ Brands We’ve Built
                    </h3>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowAllClients(true)}
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white text-[#1E6B52] text-sm font-semibold hover:bg-[#F7F4EF] transition-colors cursor-pointer"
                    >
                      <span>View All Logos</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {filteredClients.length === 0 && (
              <div className="p-10 text-center text-sm text-[#181C1F]/65">
                No clients found matching “{clientQuery}”.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Client Speak / Testimonials Section (Abox notched dark-inversion cards + Taarruni read more) */}
      <section id="testimonials" className="bg-[#F3F4F3] py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-[#181C1F]/60 mb-3">
                Client Speak
              </p>
              <h2
                className="font-display font-medium text-[#181C1F] leading-[1.02] tracking-[-0.025em]"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 5.25rem)' }}
              >
                Words of appreciation
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono tabular-nums text-sm text-[#181C1F]/65 mr-2">
                {String(startIndex + 1).padStart(2, '0')} /{' '}
                {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonials"
                className="w-12 h-12 rounded-full border border-[#181C1F]/20 bg-white flex items-center justify-center text-[#181C1F] hover:bg-[#181C1F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonials"
                className="w-12 h-12 rounded-full border border-[#181C1F]/20 bg-white flex items-center justify-center text-[#181C1F] hover:bg-[#181C1F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {visibleTestimonials.map((item) => {
              const isLong = item.quote.length > 260;
              const isExpanded = !!expandedQuotes[item.name];
              const displayQuote =
                isLong && !isExpanded ? `${item.quote.slice(0, 250).trim()}...` : item.quote;

              return (
                <blockquote
                  key={item.name}
                  className="abox-testimonial-card p-8 md:p-12 min-h-[360px] flex flex-col justify-between shadow-xs"
                >
                  <div className="pr-8">
                    <p className="text-lg md:text-[20px] leading-[1.6] font-normal">
                      “{displayQuote}”
                    </p>
                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleQuoteExpand(item.name)}
                        className="mt-3 text-sm font-semibold text-[#1E6B52] hover:underline cursor-pointer bg-transparent border-0 p-0"
                      >
                        {isExpanded ? 'Read less' : 'Read full review'}
                      </button>
                    )}
                  </div>

                  <div className="mt-8">
                    <div className="abox-testimonial-line w-48 h-px bg-[#181C1F]/15 mb-6" />
                    <footer className="flex flex-col gap-1">
                      <cite className="not-italic font-display text-lg font-bold tracking-wider uppercase">
                        {item.name}
                      </cite>
                      <span className="abox-testimonial-muted text-base text-[#181C1F]/65">
                        {item.designation}
                      </span>
                    </footer>
                  </div>
                </blockquote>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
