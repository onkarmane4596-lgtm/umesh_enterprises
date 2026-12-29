import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES } from '@/data/services';

export default function ServicesExperience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number>(0);

  const activeService = SERVICES[activeIdx] ?? SERVICES[0]!;

  return (
    <section
      aria-label="Core Services"
      className="bg-white text-[#101318] py-20 md:py-28 border-b border-[#DCE1E8]"
    >
      <div className="ue-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DCE1E8]">
          <div>
            <p className="type-label text-[#E31E24] mb-3">01 – 06 · Integrated Capabilities</p>
            <h2 className="type-section-heading text-[#101318]">
              Six Disciplines.<br />One Workshop.
            </h2>
          </div>
          <p className="type-body text-[#4E5766] max-w-md">
            From vector pre-press and short-run digital print to CNC routing, illuminated 3D signage,
            and clean on-site execution across Pune.
          </p>
        </div>

        {/* Desktop Editorial Index + Material Visual Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 pt-10 items-start">
          <div className="lg:col-span-7 divide-y divide-[#DCE1E8] border-b border-[#DCE1E8]">
            {SERVICES.map((srv, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={srv.slug}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group transition-colors ${isActive ? 'bg-[#F7F8FA]' : 'hover:bg-[#F7F8FA]/60'}`}
                >
                  <div className="flex items-center justify-between gap-4 py-6 px-4">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      className="flex-1 text-left flex items-baseline gap-5 focus-visible:outline-offset-4"
                    >
                      <span
                        className={`font-mono text-sm font-semibold transition-colors ${
                          isActive ? 'text-[#E31E24]' : 'text-[#4E5766]'
                        }`}
                      >
                        {srv.index}
                      </span>
                      <div>
                        <span
                          className={`font-display text-4xl xl:text-5xl font-bold uppercase tracking-tight transition-colors block ${
                            isActive ? 'text-[#005AA5]' : 'text-[#101318]'
                          }`}
                        >
                          {srv.name}
                        </span>
                        <span className="text-sm text-[#4E5766] mt-1 block max-w-xl">
                          {srv.tagline}
                        </span>
                      </div>
                    </button>

                    <a
                      href={`/services/${srv.slug}/`}
                      aria-label={`View ${srv.name} page`}
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-[2px] border transition-colors shrink-0 ${
                        isActive
                          ? 'bg-[#005AA5] border-[#005AA5] text-white'
                          : 'border-[#DCE1E8] text-[#101318] hover:border-[#005AA5]'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Right Material Preview Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <div className="relative bg-[#090D13] text-white border border-[#26303D] rounded-[2px] overflow-hidden shadow-xl">
              {/* Architectural Layered Sheet Backing */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#121820]">
                {SERVICES.map((srv, idx) => (
                  <img
                    key={srv.slug}
                    src={srv.heroImage}
                    alt={srv.heroImageAlt}
                    width={1200}
                    height={900}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                      idx === activeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090D13] via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#090D13]/85 border border-[#26303D] font-mono text-[10px] uppercase tracking-[0.12em] text-[#F8FAFC]">
                  {activeService.previewCaption}
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <span className="font-mono text-xs text-[#E31E24] uppercase tracking-[0.14em]">
                    {activeService.index} · {activeService.shortName}
                  </span>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-tight mt-1">
                    {activeService.name}
                  </h3>
                  <p className="text-sm text-[#DCE1E8] mt-2 leading-relaxed">
                    {activeService.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeService.offerings.slice(0, 6).map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 bg-[#121820] border border-[#26303D] font-mono text-[11px] text-[#BEC7D1] rounded-[2px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#26303D] flex items-center justify-between gap-3">
                  <a
                    href={`/services/${activeService.slug}/`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white hover:text-[#E31E24] transition-colors"
                  >
                    Full Specifications
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`/request-quote/?service=${activeService.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E31E24] hover:bg-[#B81419] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-[2px] transition-colors"
                  >
                    Get Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Touch-Friendly Accordion Sequence */}
        <div className="lg:hidden divide-y divide-[#DCE1E8] border-b border-[#DCE1E8] mt-6">
          {SERVICES.map((srv, idx) => {
            const expanded = mobileOpenIdx === idx;
            return (
              <div key={srv.slug} className="py-2">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setMobileOpenIdx(expanded ? -1 : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left touch-target"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-semibold text-[#E31E24]">
                      {srv.index}
                    </span>
                    <span className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#101318]">
                      {srv.name}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#4E5766] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-[#005AA5]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {expanded && (
                  <div className="pb-6 space-y-4">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#121820] border border-[#DCE1E8] rounded-[2px]">
                      <img
                        src={srv.heroImage}
                        alt={srv.heroImageAlt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-1 bg-[#090D13]/80 text-white font-mono text-[10px] uppercase tracking-wider">
                        {srv.previewCaption}
                      </span>
                    </div>

                    <p className="text-sm text-[#4E5766] leading-relaxed">{srv.shortDescription}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {srv.offerings.slice(0, 5).map((item) => (
                        <span
                          key={item}
                          className="px-2 py-1 bg-[#F7F8FA] border border-[#DCE1E8] font-mono text-[11px] text-[#101318] rounded-[2px]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <a
                        href={`/services/${srv.slug}/`}
                        className="flex items-center justify-center gap-1.5 py-3 border border-[#101318] text-[#101318] font-mono text-xs uppercase tracking-wider font-semibold rounded-[2px] touch-target"
                      >
                        Explore
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={`/request-quote/?service=${srv.slug}`}
                        className="flex items-center justify-center gap-1.5 py-3 bg-[#E31E24] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-[2px] touch-target"
                      >
                        Get Quote
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
