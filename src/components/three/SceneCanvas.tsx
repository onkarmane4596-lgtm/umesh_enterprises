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
  const [webglReady, setWebglReady] = useState(false);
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
        setWebglReady(true);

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
      setWebglReady(false);
    };
  }, [reducedMotion]);

  return (
    <div className="w-full h-full relative select-none" role="img"
      aria-label="Construction of a U-shaped sign from metal backing, LEDs and red acrylic">
      <div ref={containerRef} className="absolute inset-0" />
      {(!webglReady || reducedMotion) &&
        <SignDrawing stage={activeStageIndex} night={nightMode} />}
    </div>
  );
}

// Also rendered on the server so the scene is visible while Three.js loads.
function SignDrawing({stage,night}:{stage:number;night:boolean}) {
  const spread = [0,105,72,24,0,0][stage] ?? 0;
  const offset = (depth:number) => ({
    transform:`translate(${depth*spread}px, ${-depth*spread*.28}px)`
  });
  return <svg className="sign-drawing" viewBox="0 0 480 340" aria-hidden="true"
    style={{backgroundColor:night?'#07090f':'#121a26'}}>
    <defs>
      <pattern id="ue-grid" patternUnits="userSpaceOnUse" width="20" height="20">
        <path d="M20 0H0V20" stroke="#5478a4" strokeWidth=".65" fill="none"/>
      </pattern>
      <linearGradient id="ue-metal" x2=".18" y2="1">
        <stop stopColor="#273344"/><stop offset=".28" stopColor="#b6c8da"/>
        <stop offset=".33" stopColor="#f4f9ff"/><stop offset=".43" stopColor="#526070"/>
        <stop offset=".8" stopColor="#1d2532"/><stop offset="1" stopColor="#8291a5"/>
      </linearGradient>
      <linearGradient id="ue-red" x2=".5" y2="1">
        <stop stopColor={night?'#ff6a43':'#fa3138'}/><stop offset=".45" stopColor={night?'#ff2711':'#d81420'}/>
        <stop offset="1" stopColor={night?'#ff0e19':'#96121e'}/>
      </linearGradient>
      <path id="ue-letter" d="M146 67h44v137q0 25 50 25t50-25V67h44v148q0 65-94 65t-94-65Z"/>
      <filter id="ue-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="16"/>
      </filter>
    </defs>
    <rect width="480" height="340" fill="url(#ue-grid)" opacity={stage > 3 ? .18 : .6}/>
    {stage===0 && <g stroke="#72bcff" fill="none">
      <path opacity=".58" strokeDasharray="5 4" d="M146 30v275M334 30v275M240 38v267M70 67h340M70 280h340M70 229h340"/>
      <path d="M146 48h188m-193 5 10-10m178 10 10-10M118 67v213m-5-208 10-10m-10 223 10-10"/>
      <path d="M168 67v140q0 47 72 47t72-47V67" strokeDasharray="3 5"/>
      <use href="#ue-letter" stroke="#e3f3ff" strokeWidth="2"/>
      {[[146,67],[190,67],[290,67],[334,67],[240,229],[240,280]].map(([x,y]) =>
        <circle key={x+'-'+y} cx={x} cy={y} r="3.5" fill="#0e599a" stroke="#fff"/>)}
    </g>}
    {stage>0 && <g transform={stage===5?'translate(0 10) scale(1 .95)':'matrix(.87 -.14 0 1 31 34)'}>
      {night && <use href="#ue-letter" fill="#ff2519" filter="url(#ue-glow)"/>}
      <g className="sign-layer" style={offset(-1)}>
        <use href="#ue-letter" x="-13" y="6" fill="#080d14" stroke="#b1c2d4" strokeWidth="2"/>
        <use href="#ue-letter" x="-8" y="4" fill="#2e3948" stroke="#8299ad"/>
        <path d="M160 83h14m132 0h14M160 199h14m132 0h14M230 247h15" stroke="#d1deec" strokeWidth="5"/>
      </g>
      <g className="sign-layer" style={offset(-.14)}>
        <use href="#ue-letter" fill="#e5e7ec" stroke="#242937" strokeWidth="2"/>
        <path d="M168 77v130q0 47 72 47t72-47V77" stroke={night?'#ffa637':'#bb7b2e'} strokeWidth="10" strokeDasharray="7 9" fill="none"/>
      </g>
      <g className="sign-layer" style={offset(.45)}>
        {Array.from({length:10},(_,i)=><use key={i} href="#ue-letter" x={i*2-8} y={4-i*.45} fill="url(#ue-metal)"/>)}
        <use href="#ue-letter" x="10" fill="#141923" stroke="#e9ecef" strokeWidth="2"/>
      </g>
      <g className="sign-layer" style={offset(1)}>
        <use href="#ue-letter" x="12" fill="url(#ue-red)" stroke={night?'#ffe2bb':'#ff8281'} strokeWidth="1.6"/>
      </g>
    </g>}
  </svg>;
}
