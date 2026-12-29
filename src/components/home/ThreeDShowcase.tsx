import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import SceneCanvas from '@/components/three/SceneCanvas';

interface FabricationStage {
  index: string;
  key: string;
  title: string;
  subtitle: string;
  description: string;
  materials: string[];
  progress: number;
}

const STAGES: FabricationStage[] = [
  {
    index: '01',
    key: 'design',
    title: 'Design',
    subtitle: 'Vector CAD Geometry',
    description:
      'Every dimensional sign begins as a clean 1:1 vector file—defining stroke weight, corner radii, cutting kerf, and wall-mounting template coordinates.',
    materials: ['1:1 Outlined Vector Path', 'Mounting Drill Jig'],
    progress: 0.04
  },
  {
    index: '02',
    key: 'materials',
    title: 'Materials',
    subtitle: 'Multi-Layer Construction',
    description:
      'Individual structural layers are specified for outdoor longevity and crisp edge optics: wall standoffs, ACP backplate, LED core, brushed metal returns, and cast acrylic face.',
    materials: ['Cast Acrylic Face', 'Stainless Steel Return', 'ACP Backplate'],
    progress: 0.25
  },
  {
    index: '03',
    key: 'fabrication',
    title: 'Fabrication',
    subtitle: 'Laser Cutting & Forming',
    description:
      'CNC routing and laser cutting translate digital paths into burr-free letter faces and precisely formed metallic perimeter returns with consistent depth.',
    materials: ['Laser-Cut Faces', 'Formed Returns', 'Standoff Hardware'],
    progress: 0.46
  },
  {
    index: '04',
    key: 'assembly',
    title: 'Assembly',
    subtitle: 'Precision Layer Alignment',
    description:
      'Internal LED modules are wired and sealed inside the backing tray before returns and acrylic faces lock cleanly into position.',
    materials: ['Concealed Fasteners', 'Sealed Edge Fit'],
    progress: 0.65
  },
  {
    index: '05',
    key: 'illumination',
    title: 'Illumination',
    subtitle: 'Daylight & Evening Halo',
    description:
      'Balanced LED diffusion transforms solid daytime typography into warm, uniform architectural illumination after dusk.',
    materials: ['Diffused LED Modules', 'Even Wall-Wash Halo'],
    progress: 0.84
  },
  {
    index: '06',
    key: 'installation',
    title: 'Installation',
    subtitle: 'Architectural Real-World Presence',
    description:
      'Mounted plumb and level onto stone, glass, or facade cladding—completing the transition from screen linework to physical landmark.',
    materials: ['Site-Ready Mounting', 'Clean Handover'],
    progress: 0.98
  }
];

export default function ThreeDShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.04);
  const [manualStage, setManualStage] = useState<number | null>(null);
  const [nightMode, setNightMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    setReducedMotion(mqMotion.matches);
    setIsDesktop(mqDesktop.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onDesktop = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqMotion.addEventListener('change', onMotion);
    mqDesktop.addEventListener('change', onDesktop);

    const handleScroll = () => {
      if (!mqDesktop.matches || mqMotion.matches) return;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const raw = -rect.top / scrollable;
      if (raw >= -0.05 && raw <= 1.05) {
        const clamped = Math.max(0, Math.min(1, raw));
        setManualStage(null);
        setScrollProgress(clamped);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqDesktop.removeEventListener('change', onDesktop);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const activeStageIndex =
    manualStage !== null
      ? manualStage
      : Math.min(
          STAGES.length - 1,
          Math.max(0, Math.floor(scrollProgress * STAGES.length))
        );

  const activeStage = STAGES[activeStageIndex] ?? STAGES[0]!;
  const effectiveProgress =
    manualStage !== null ? activeStage.progress : scrollProgress;

  const handleStageSelect = (idx: number) => {
    setManualStage(idx);
    setScrollProgress(STAGES[idx]?.progress ?? 0);
  };

  return (
    <section
      id="three-d-showcase"
      aria-label="How a Brand Becomes Real — 3D Signage Assembly"
      className="bg-[#090D13] text-[#F8FAFC] border-y border-[#26303D]"
    >
      <div
        ref={trackRef}
        className={isDesktop && !reducedMotion ? 'lg:h-[320vh] relative' : 'relative'}
      >
        <div
          className={
            isDesktop && !reducedMotion
              ? 'lg:sticky lg:top-[76px] lg:h-[calc(100svh-76px)] flex items-center py-10'
              : 'py-14 sm:py-16'
          }
        >
          <div className="ue-container w-full">
            {/* Header Row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#26303D]">
              <div>
                <p className="type-label text-[#E31E24] mb-2">
                  Signature Interactive Craft · 3D Assembly
                </p>
                <h2 className="type-sub-heading text-white uppercase">
                  How a Brand Becomes Real
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setNightMode((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#121820] hover:bg-[#18212C] border border-[#26303D] text-xs font-mono uppercase tracking-wider text-white rounded-[2px] transition-colors touch-target"
                >
                  {nightMode ? (
                    <>
                      <Sun className="w-4 h-4 text-[#FFCF87]" aria-hidden="true" />
                      <span>Daylight View</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#4DA3FF]" aria-hidden="true" />
                      <span>Test LED Night Glow</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Main 3D Stage + Narrative Split */}
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 pt-6 items-stretch">
              {/* 3D Viewport */}
              <div className="lg:col-span-7 relative h-[320px] sm:h-[400px] lg:h-[470px] bg-[#131A24] border border-[#26303D] rounded-[2px] overflow-hidden">
                <SceneCanvas
                  progress={effectiveProgress}
                  nightMode={nightMode}
                  reducedMotion={reducedMotion}
                  activeStageIndex={activeStageIndex}
                />

                {/* Top-left CAD Corner Label */}
                <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 bg-[#090D13]/80 border border-[#26303D] font-mono text-[10px] uppercase tracking-[0.14em] text-[#BEC7D1]">
                  <span className="text-[#E31E24]">STAGE {activeStage.index}</span>
                  <span>·</span>
                  <span>{activeStage.subtitle}</span>
                </div>

                {/* Bottom progress rail */}
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-1 bg-[#18212C]">
                  <div
                    className="h-full bg-[#E31E24] transition-all duration-200"
                    style={{ width: `${Math.round(effectiveProgress * 100)}%` }}
                  />
                </div>
              </div>

              {/* Right Narrative & Interactive Stage Stepper */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="bg-[#121820] border border-[#26303D] p-6 rounded-[2px] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#E31E24] uppercase tracking-[0.14em]">
                      {activeStage.index} — {activeStage.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#8692A2]">
                      {nightMode || activeStageIndex >= 4 ? 'LED: ON' : 'LED: STANDBY'}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                    {activeStage.subtitle}
                  </h3>

                  <p className="text-sm sm:text-base text-[#DCE1E8] leading-relaxed">
                    {activeStage.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeStage.materials.map((mat) => (
                      <span
                        key={mat}
                        className="px-2.5 py-1 bg-[#090D13] border border-[#26303D] font-mono text-[11px] text-[#BEC7D1] rounded-[2px]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 6 Stage Selector Buttons */}
                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2">
                  {STAGES.map((st, idx) => {
                    const isActive = idx === activeStageIndex;
                    return (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => handleStageSelect(idx)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`text-left px-3 py-2.5 border rounded-[2px] transition-colors touch-target ${
                          isActive
                            ? 'bg-[#005AA5] border-[#4DA3FF] text-white'
                            : 'bg-[#121820] border-[#26303D] text-[#A6B2C2] hover:text-white hover:border-[#8692A2]'
                        }`}
                      >
                        <span className="block font-mono text-[10px] opacity-80">{st.index}</span>
                        <span className="block font-display text-sm font-bold uppercase tracking-tight mt-0.5">
                          {st.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href="/services/signage-solutions/"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white hover:text-[#E31E24] transition-colors"
                  >
                    Explore Signage Solutions
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/request-quote/?service=signage-solutions"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E31E24] hover:bg-[#B81419] text-white font-mono text-xs uppercase tracking-[0.12em] font-semibold rounded-[2px] transition-colors"
                  >
                    Quote Signage
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
