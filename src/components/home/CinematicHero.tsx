import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import gsap from 'gsap';

interface HeroScene {
  id: string;
  index: string;
  stage: string;
  title: string;
  caption: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'print',
    index: '01',
    stage: 'PRINT',
    title: 'UV & Commercial Print Precision',
    caption: 'Concept Visual — Wide-format UV flatbed & calibrated colour output',
    desktopSrc: '/media/hero/hero-printing.webp',
    mobileSrc: '/media/hero/hero-printing-mobile.webp',
    alt: 'Large-format UV flatbed printer printing bold blue and red geometric panels in a dark studio'
  },
  {
    id: 'fabricate',
    index: '02',
    stage: 'FABRICATE',
    title: 'CNC Routing & Laser Cutting',
    caption: 'Concept Visual — Precision acrylic & substrate profile cutting',
    desktopSrc: '/media/hero/hero-laser.webp',
    mobileSrc: '/media/hero/hero-laser-mobile.webp',
    alt: 'Precision CNC laser cutting head slicing dark acrylic sheet on a honeycomb bed'
  },
  {
    id: 'illuminate',
    index: '03',
    stage: 'INSTALL',
    title: '3D Illuminated Signage & Branding',
    caption: 'Concept Visual — Backlit brushed metal & architectural installation',
    desktopSrc: '/media/hero/hero-signage.webp',
    mobileSrc: '/media/hero/hero-signage-mobile.webp',
    alt: 'Evening architectural view of 3D backlit brushed metal dimensional signage on dark stone'
  }
];

export default function CinematicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setIsPlaying(false);
    }

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener('change', onChange);

    if (!mq.matches && heroRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.hero-stagger',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          }
        );
      }, heroRef);

      return () => {
        mq.removeEventListener('change', onChange);
        ctx.revert();
      };
    }

    return () => {
      mq.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  const activeScene = HERO_SCENES[activeIndex] ?? HERO_SCENES[0]!;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 44) return;
    if (delta < 0) {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
    }
  };

  return (
    <section
      ref={heroRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Umesh Enterprises Production Overview"
      className="relative min-h-[100svh] bg-[#090D13] text-[#F8FAFC] flex flex-col justify-between pt-[76px] overflow-hidden"
    >
      {/* Background Photographic Sequence */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {HERO_SCENES.map((scene, idx) => {
          const active = idx === activeIndex;
          return (
            <div
              key={scene.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                active ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <picture>
                <source media="(max-width: 767px)" srcSet={scene.mobileSrc} />
                <img
                  src={scene.desktopSrc}
                  alt={scene.alt}
                  width={1600}
                  height={900}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  className={`w-full h-full object-cover object-center transition-transform duration-[4500ms] ease-out ${
                    active && !reducedMotion ? 'scale-[1.03]' : 'scale-100'
                  }`}
                />
              </picture>
            </div>
          );
        })}

        {/* Architectural Colour Grade & Contrast Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(9,13,19,0.92) 0%, rgba(9,13,19,0.72) 48%, rgba(9,13,19,0.42) 100%)'
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(9,13,19,0.95) 0%, rgba(9,13,19,0.15) 45%, rgba(9,13,19,0.55) 100%)'
          }}
        />
        <div className="absolute inset-0 ue-grid-hairline-dark opacity-50" />
      </div>

      {/* Top Architectural Coordinate Strip */}
      <div className="relative z-10 ue-container pt-6 sm:pt-10 flex items-center justify-between gap-4">
        <div className="hero-stagger inline-flex items-center gap-3 px-3 py-1.5 bg-[#090D13]/75 border border-[#26303D] rounded-[2px]">
          <span className="w-2 h-2 rounded-full bg-[#E31E24]" aria-hidden="true" />
          <span className="type-label text-[#F8FAFC]">PUNE, INDIA — EST. 2011</span>
        </div>

        <div className="hero-stagger hidden sm:flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#BEC7D1]">
          <span className="text-[#005AA5] font-semibold">UE/2011</span>
          <span aria-hidden="true">·</span>
          <span>From Imagination to Installation</span>
        </div>
      </div>

      {/* Main Editorial Composition */}
      <div className="relative z-10 ue-container my-auto py-10 md:py-14">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="type-hero text-white">
              <span className="hero-stagger block">DESIGN.</span>
              <span className="hero-stagger block text-[#BEC7D1]">PRINT.</span>
              <span className="hero-stagger block">
                INSTALL<span className="text-[#E31E24]">.</span>
              </span>
            </h1>

            <p className="hero-stagger type-body-lg text-[#DCE1E8] max-w-xl mt-6">
              Corporate branding, commercial printing, precision laser cutting, and custom
              signage solutions in Pune—engineered from concept through on-site installation.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3.5 mt-8">
              <a
                href="/projects/"
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#E31E24] hover:bg-[#B81419] text-white font-mono text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors touch-target"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="/request-quote/"
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#090D13]/80 hover:bg-[#121820] border border-[#BEC7D1]/35 text-white font-mono text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors touch-target"
              >
                Request a Quote
                <ArrowUpRight className="w-4 h-4 text-[#E31E24]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Technical Scene Metadata Panel */}
          <div className="lg:col-span-4 lg:pb-2">
            <div className="hero-stagger bg-[#090D13]/80 border border-[#26303D] p-5 rounded-[2px] space-y-4">
              <div className="flex items-center justify-between border-b border-[#26303D] pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A6B2C2]">
                  Active Process Frame
                </span>
                <span className="font-mono text-xs text-[#E31E24] font-semibold">
                  {activeScene.index} / 03
                </span>
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                  {activeScene.title}
                </p>
                <p className="font-mono text-[11px] text-[#A6B2C2] mt-1.5 leading-relaxed">
                  {activeScene.caption}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#26303D]">
                <a
                  href="#three-d-showcase"
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#BEC7D1] hover:text-white transition-colors"
                >
                  Interactive 3D Assembly ↓
                </a>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#26303D] bg-[#121820] hover:border-[#BEC7D1]/50 text-xs font-mono uppercase tracking-wider text-white rounded-[2px] min-h-[36px]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Stage Selector Bar */}
      <div className="relative z-10 border-t border-[#26303D] bg-[#090D13]/90">
        <div className="ue-container grid grid-cols-3 divide-x divide-[#26303D]">
          {HERO_SCENES.map((scene, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(false);
                }}
                aria-current={active ? 'step' : undefined}
                className={`group text-left px-3 sm:px-6 py-4 transition-colors relative touch-target ${
                  active ? 'bg-[#121820] text-white' : 'text-[#A6B2C2] hover:bg-[#121820]/60 hover:text-white'
                }`}
              >
                <span
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                    active ? 'bg-[#E31E24]' : 'bg-transparent group-hover:bg-[#005AA5]'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className={active ? 'text-[#E31E24]' : 'text-[#8692A2]'}>
                      {scene.index}
                    </span>{' '}
                    <span className="hidden sm:inline">· {scene.stage}</span>
                  </span>
                </div>
                <p className="font-display text-sm sm:text-lg font-bold uppercase tracking-tight mt-1 truncate">
                  {scene.stage === 'PRINT'
                    ? 'Commercial Print'
                    : scene.stage === 'FABRICATE'
                      ? 'Laser & Routing'
                      : '3D LED Signage'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
