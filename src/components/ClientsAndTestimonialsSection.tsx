import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CLIENT_ROSTER, TESTIMONIALS } from '../data/taarruniData';

export default function ClientsAndTestimonialsSection() {
  const [showAllClients, setShowAllClients] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  const visibleClients = showAllClients ? CLIENT_ROSTER : CLIENT_ROSTER.slice(0, 24);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Display 2 cards side-by-side on desktop (wrap around circularly)
  const visibleTestimonials = [
    TESTIMONIALS[startIndex],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
  ];

  return (
    <>
      {/* Clients Section */}
      <section id="clients" className="bg-white py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-medium uppercase tracking-widest text-[#222222]/60">
                  Clients
                </span>
                <span className="h-px w-24 bg-[#222222]/20" aria-hidden="true" />
              </div>
              <h2
                className="font-display font-medium text-[#222222] leading-[1.12] tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.4vw, 3.25rem)' }}
              >
                A journey started before two decades with a mountain load of trust acquired on the
                way.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllClients((prev) => !prev)}
              className="px-6 py-3 border border-[#222222]/20 text-sm font-medium text-[#222222] hover:bg-[#222222] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              {showAllClients
                ? 'Show Featured Clients'
                : `View All Clients (${CLIENT_ROSTER.length})`}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t border-l border-[#222222]/10">
            {visibleClients.map((client) => (
              <div
                key={client}
                className="border-r border-b border-[#222222]/10 px-4 py-6 flex items-center justify-center text-center hover:bg-[#EFEBE7]/55 transition-colors"
              >
                <span className="font-display text-sm md:text-base font-medium text-[#222222]/85">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Speak / Testimonials Section (Abox #f5f5f5 architectural cards) */}
      <section className="bg-[#f5f5f5] py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-[#222222]/60 mb-3">
                Client Speak
              </p>
              <h2
                className="font-display font-medium text-[#222222] leading-[1.02] tracking-[-0.025em]"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 5.25rem)' }}
              >
                Words of appreciation
              </h2>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="font-mono tabular-nums text-sm text-[#222222]/60 mr-2">
                {String(startIndex + 1).padStart(2, '0')} /{' '}
                {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonials"
                className="w-12 h-11 border border-[#222222]/20 bg-white flex items-center justify-center text-[#222222] hover:bg-[#222222] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonials"
                className="w-12 h-11 border border-[#222222]/20 bg-white flex items-center justify-center text-[#222222] hover:bg-[#222222] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {visibleTestimonials.map((item) => (
              <blockquote
                key={item.name}
                className="abox-testimonial-card p-8 md:p-12 min-h-[380px] flex flex-col justify-between"
              >
                <p className="text-lg md:text-[21px] leading-[1.55] font-normal pr-8">
                  “{item.quote}”
                </p>

                <div className="mt-8">
                  <div className="abox-testimonial-line w-48 h-px bg-[#222222]/15 mb-6" />
                  <footer className="flex flex-col gap-1">
                    <cite className="not-italic font-display text-lg font-bold tracking-wider uppercase">
                      {item.name}
                    </cite>
                    <span className="abox-testimonial-muted text-base text-[#222222]/65">
                      {item.designation}
                    </span>
                  </footer>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
