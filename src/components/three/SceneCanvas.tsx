import { useEffect, useRef, useState } from 'react';
import type { SignageSceneController } from './SignageScene';

interface SceneCanvasProps {
  progress: number;
  nightMode: boolean;
  reducedMotion: boolean;
  activeStageIndex: number;
}

export default function SceneCanvas({
  progress,
  nightMode,
  reducedMotion,
  activeStageIndex
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SignageSceneController | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  // The user can change stages while the WebGL module is downloading.
  const latest = useRef({ progress, nightMode });
  useEffect(() => {
    latest.current = { progress, nightMode };
    controllerRef.current?.setProgress(progress);
    controllerRef.current?.setNightMode(nightMode);
  }, [progress, nightMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let mounted = true;
    let observer: IntersectionObserver | null = null;

    // Detect WebGL capability safely before loading Three.js scene
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2');
    if (!gl) {
      setWebglReady(false);
      return;
    }

    gl.getExtension('WEBGL_lose_context')?.loseContext();
    import('./SignageScene')
      .then(({ SignageSceneController }) => {
        if (!mounted || !containerRef.current) return;
        const controller = new SignageSceneController({
          container: containerRef.current,
          initialProgress: latest.current.progress,
          initialNightMode: latest.current.nightMode
        });
        controllerRef.current = controller;

        observer = new IntersectionObserver(
          (entries) => {
            const visible = entries[0]?.isIntersecting ?? true;
            controller.setVisibility(visible);
          },
          { threshold: 0.05 }
        );
        observer.observe(containerRef.current);
      })
      .catch(() => {
        if (mounted) setWebglReady(false);
      });

    const handlePointerMove = (e: PointerEvent) => {
      if (!controllerRef.current || e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      controllerRef.current.setPointer(nx, ny);
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      mounted = false;
      observer?.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, [reducedMotion]);

  if (!webglReady || reducedMotion) {
    // Accessible crisp architectural SVG fallback mirroring the 6 fabrication stages
    const illuminated = nightMode;
    const exploded = activeStageIndex === 1 || activeStageIndex === 2;
    return (
      <div
        className={`w-full h-full flex items-center justify-center p-6 transition-colors duration-500 ${
          illuminated ? 'bg-[#070A0F]' : 'bg-[#131A24]'
        }`}
        role="img"
        aria-label="Dimensional signage construction diagram showing vector outline, aluminum return, LED layer, and acrylic face"
      >
        <svg viewBox="0 0 480 340" className="w-full max-w-[440px] h-full" aria-hidden="true">
          <defs>
            <filter id="ue-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Technical Grid */}
          <rect x="20" y="20" width="440" height="300" fill="none" stroke="#26303D" strokeWidth="1" />
          {/* Backplate */}
          <g transform={`translate(${exploded ? -28 : 0}, ${exploded ? 12 : 0})`}>
            <path
              d="M170 65 h42 v132 c0 28 16 42 28 42 s28 -14 28 -42 V65 h42 v136 c0 55 -32 82 -70 82 s-70 -27 -70 -82 Z"
              fill={activeStageIndex === 0 ? 'none' : '#1A212B'}
              stroke="#4DA3FF"
              strokeWidth="1.5"
            />
          </g>
          {/* LED Glow Layer */}
          {activeStageIndex >= 1 && (
            <g

              filter={illuminated ? 'url(#ue-glow)' : undefined}
            >
              <path
                d="M174 69 h34 v128 c0 28 16 42 32 42 s32 -14 32 -42 V69 h34 v132 c0 52 -30 78 -66 78 s-66 -26 -66 -78 Z"
                fill="none"
                stroke={illuminated ? '#FFCF87' : '#BEC7D1'}
                strokeWidth={illuminated ? '6' : '2'}
                opacity={illuminated ? '0.95' : '0.45'}
              />
            </g>
          )}
          {/* Acrylic Face */}
          {activeStageIndex >= 1 && (
            <g transform={`translate(${exploded ? 28 : 0}, ${exploded ? -12 : 0})`}>
              <path
                d="M170 65 h42 v132 c0 28 16 42 28 42 s28 -14 28 -42 V65 h42 v136 c0 55 -32 82 -70 82 s-70 -27 -70 -82 Z"
                fill="#E31E24"
                stroke="#F8FAFC"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative select-none"
      aria-label="Interactive 3D dimensional signage assembly stage"
    />
  );
}
