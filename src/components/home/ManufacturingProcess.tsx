import { useState } from 'react';

interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  visual: string;
  visualAlt: string;
  deliverable: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Consultation',
    subtitle: 'Site & Requirement Discovery',
    description:
      'We evaluate your business objective, application environment, viewing distance, surface conditions, and timeline before recommending a production route.',
    visual: '/media/services/corporate-branding.webp',
    visualAlt: 'Architectural corporate interior evaluation concept visual',
    deliverable: 'Application & Scope Brief'
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'Artwork & Structural Prep',
    description:
      'Prepare brand-accurate concepts, scaled elevations, print-ready CMYK files, and clean vector cut paths for fabrication.',
    visual: '/media/services/graphic-design.webp',
    visualAlt: 'Graphic design stationery and vector grid concept visual',
    deliverable: 'Approved Proofs & Vector Masters'
  },
  {
    step: '03',
    title: 'Material Selection',
    subtitle: 'Substrates & Finishes',
    description:
      'Specify cast acrylic, ACP, brushed metal, vinyl films, or coated print stocks suited to indoor aesthetics or Pune outdoor weather.',
    visual: '/media/services/graphic-design.webp',
    visualAlt: 'Physical acrylic, metal, and paper material swatch samples',
    deliverable: 'Material & Finish Spec'
  },
  {
    step: '04',
    title: 'Production',
    subtitle: 'Printing, Cutting & Fabrication',
    description:
      'Execute calibrated UV, latex, eco-solvent, offset, or digital print runs alongside CNC routing and laser cutting in-house.',
    visual: '/media/hero/hero-printing.webp',
    visualAlt: 'Commercial UV flatbed printing in production',
    deliverable: 'Precision Fabricated Output'
  },
  {
    step: '05',
    title: 'Finishing',
    subtitle: 'Edge Quality & Illumination Check',
    description:
      'Inspect ink consistency, edge polish, protective lamination, structural returns, and LED diffusion uniformity prior to dispatch.',
    visual: '/media/hero/hero-laser.webp',
    visualAlt: 'Precision laser-cut edge detail inspection',
    deliverable: 'Bench-Tested Inspection'
  },
  {
    step: '06',
    title: 'Installation',
    subtitle: 'Disciplined On-Site Execution',
    description:
      'Coordinate template alignment, concealed mounting, bubble-free graphic application, and clean architectural handover at your site.',
    visual: '/media/services/installation.webp',
    visualAlt: 'Technicians installing brushed-metal signage on site',
    deliverable: 'Final Site Handover'
  }
];

export default function ManufacturingProcess() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = PROCESS_STAGES[selectedIdx] ?? PROCESS_STAGES[0]!;

  return (
    <section
      aria-label="Manufacturing Process"
      className="bg-[#F7F8FA] text-[#101318] py-20 md:py-28 border-b border-[#DCE1E8]"
    >
      <div className="ue-container">
        <div className="grid lg:grid-cols-12 gap-6 pb-12 border-b border-[#DCE1E8] items-end">
          <div className="lg:col-span-7">
            <p className="type-label text-[#005AA5] mb-3">01 → 06 · Production Sequence</p>
            <h2 className="type-section-heading text-[#101318]">
              From concept to completion.
            </h2>
          </div>
          <p className="lg:col-span-5 type-body text-[#4E5766]">
            A connected six-stage workflow where design decisions respect physical substrates, and
            workshop fabrication prepares directly for clean site installation.
          </p>
        </div>

        {/* Desktop Interactive Horizontal Sequence */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 pt-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <ol className="divide-y divide-[#DCE1E8] border-y border-[#DCE1E8]">
              {PROCESS_STAGES.map((stage, idx) => {
                const active = idx === selectedIdx;
                return (
                  <li key={stage.step}>
                    <button
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      aria-current={active ? 'step' : undefined}
                      className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-colors ${
                        active
                          ? 'bg-[#090D13] text-white'
                          : 'hover:bg-white text-[#101318]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            active ? 'text-[#E31E24]' : 'text-[#005AA5]'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="font-display text-2xl font-bold uppercase tracking-tight">
                          {stage.title}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          active ? 'text-[#BEC7D1]' : 'text-[#4E5766]'
                        }`}
                      >
                        {stage.subtitle}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE1E8] rounded-[2px] overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] bg-[#121820] overflow-hidden">
              <img
                src={current.visual}
                alt={current.visualAlt}
                width={1400}
                height={900}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 bg-[#090D13]/85 text-white font-mono text-[11px] uppercase tracking-wider border border-[#26303D]">
                Stage {current.step} · Concept Visual
              </span>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#E31E24] font-semibold">
                  {current.step} — {current.subtitle}
                </span>
                <h3 className="font-display text-4xl font-bold uppercase tracking-tight text-[#101318] mt-1">
                  {current.title}
                </h3>
                <p className="type-body-lg text-[#4E5766] mt-3 max-w-2xl">
                  {current.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCE1E8] flex items-center justify-between">
                <span className="font-mono text-xs text-[#4E5766]">
                  Key Output: <strong className="text-[#101318]">{current.deliverable}</strong>
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length)
                    }
                    className="px-3 py-1.5 border border-[#DCE1E8] hover:border-[#101318] font-mono text-xs uppercase rounded-[2px]"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx((prev) => (prev + 1) % PROCESS_STAGES.length)}
                    className="px-3 py-1.5 bg-[#005AA5] hover:bg-[#003D73] text-white font-mono text-xs uppercase rounded-[2px]"
                  >
                    Next Stage →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Editorial Sequence */}
        <div className="lg:hidden space-y-6 pt-8">
          {PROCESS_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="bg-white border border-[#DCE1E8] rounded-[2px] overflow-hidden"
            >
              <div className="relative aspect-[16/10] bg-[#121820]">
                <img
                  src={stage.visual}
                  alt={stage.visualAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-[#090D13]/85 text-white font-mono text-[10px] uppercase tracking-wider">
                  Stage {stage.step} · Concept
                </span>
              </div>
              <div className="p-5 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#E31E24] font-semibold">
                  {stage.subtitle}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-[#101318]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#4E5766] leading-relaxed">{stage.description}</p>
                <p className="font-mono text-[11px] text-[#005AA5] pt-2">
                  Output: {stage.deliverable}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
