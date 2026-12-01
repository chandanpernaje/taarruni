import { useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  FEATURED_PORTFOLIO,
  FULL_PORTFOLIO_DIRECTORY,
  type PortfolioItem,
} from '../data/taarruniData';

type FilterCategory =
  | 'Show All'
  | 'Web Design'
  | 'Print Media'
  | 'Branding'
  | 'Interior Designing';

const FILTER_TABS: FilterCategory[] = [
  'Show All',
  'Web Design',
  'Print Media',
  'Branding',
  'Interior Designing',
];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('Show All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [showDirectory, setShowDirectory] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    if (activeFilter === 'Show All') return FEATURED_PORTFOLIO;
    return FEATURED_PORTFOLIO.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="portfolio" className="bg-[#222222] text-[#EFEBE7] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 xl:px-[100px]">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#EFEBE7]/15">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-widest text-[#EFEBE7]/60 mb-4">
              Our Portfolio
            </p>
            <h2
              className="font-display font-medium text-[#EFEBE7] leading-[1.06] tracking-[-0.025em] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 5rem)' }}
            >
              We let our work speak for itself.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowDirectory(true)}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#EFEBE7]/25 text-sm font-medium text-[#EFEBE7] hover:bg-[#EFEBE7] hover:text-[#222222] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            View Complete Work Index
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2 py-8"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#417B5A] text-white'
                    : 'bg-[#2b2b2b] text-[#EFEBE7]/75 hover:text-[#EFEBE7] hover:bg-[#333333]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Abox-style Asymmetric Staggered Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-16 pt-4">
          {filteredItems.map((item, idx) => {
            const isOffsetColumn = idx % 2 === 1 && activeFilter === 'Show All';
            return (
              <article
                key={item.id}
                className={`group flex flex-col ${
                  item.isWide && activeFilter === 'Show All' ? 'md:col-span-2' : ''
                } ${isOffsetColumn ? 'md:mt-20' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#417B5A]"
                >
                  <div
                    className={`w-full overflow-hidden bg-[#1a1a1a] ${
                      item.isWide && activeFilter === 'Show All'
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {!failedImages[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#2a2a2a] to-[#171717]">
                        <span className="font-display text-2xl text-[#EFEBE7]/85">
                          {item.title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Abox-style category label + horizontal rule */}
                  <div className="flex items-center gap-4 mt-7 mb-4">
                    <span className="text-sm font-medium text-[#EFEBE7]/80 whitespace-nowrap">
                      {item.category}
                    </span>
                    <span className="h-px w-28 bg-[#EFEBE7]/25" aria-hidden="true" />
                    <span className="text-xs text-[#EFEBE7]/55 truncate">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl md:text-4xl font-normal text-[#EFEBE7] leading-snug mb-3 group-hover:text-[#417B5A] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-base md:text-lg text-[#EFEBE7]/70 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Single Item Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-item-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#222222] text-[#EFEBE7] border border-[#EFEBE7]/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full bg-[#151515] overflow-hidden">
              {!failedImages[selectedItem.id] ? (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8">
                  <p className="font-display text-2xl">{selectedItem.title}</p>
                </div>
              )}
            </div>
            <div className="p-6 md:p-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-sm text-[#417B5A] font-medium">
                  {selectedItem.category} · {selectedItem.subtitle}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close project preview"
                  className="p-2 border border-[#EFEBE7]/20 hover:bg-[#EFEBE7] hover:text-[#222222] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3
                id="portfolio-item-title"
                className="font-display text-2xl md:text-3xl font-medium text-[#EFEBE7] mb-3"
              >
                {selectedItem.title}
              </h3>
              <p className="text-base text-[#EFEBE7]/80 leading-relaxed mb-6">
                {selectedItem.description}
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-[#EFEBE7]/10">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedItem(null);
                    setShowDirectory(true);
                  }}
                  className="text-sm font-medium text-[#EFEBE7] hover:text-[#417B5A] transition-colors cursor-pointer"
                >
                  Browse Full Work Index
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#417B5A] text-white text-sm font-medium hover:bg-[#35664a] transition-colors"
                >
                  Start a Similar Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Taarruni Work Directory Modal */}
      {showDirectory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-directory-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-xs"
          onClick={() => setShowDirectory(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[85vh] overflow-y-auto bg-[#222222] text-[#EFEBE7] border border-[#EFEBE7]/15 p-6 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#EFEBE7]/15 mb-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#EFEBE7]/60 mb-1">
                  Taarruni Design Solutions
                </p>
                <h3
                  id="work-directory-title"
                  className="font-display text-2xl md:text-3xl font-medium"
                >
                  Complete Portfolio Directory
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDirectory(false)}
                aria-label="Close directory"
                className="p-2.5 border border-[#EFEBE7]/20 hover:bg-[#EFEBE7] hover:text-[#222222] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-10">
              {FULL_PORTFOLIO_DIRECTORY.map((group) => (
                <div key={group.category}>
                  <h4 className="font-display text-xl font-medium text-[#417B5A] mb-4 pb-2 border-b border-[#EFEBE7]/10">
                    {group.category}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3">
                    {group.items.map((entry) => (
                      <div key={entry.name} className="py-1.5">
                        <p className="text-sm font-medium text-[#EFEBE7]">
                          {entry.name}
                        </p>
                        <p className="text-xs text-[#EFEBE7]/55 truncate">
                          {entry.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
