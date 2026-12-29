import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import SceneCanvas from '@/components/three/SceneCanvas';
import './ThreeDShowcase.css';

const stages = [
  {
    name: 'Design', title: 'Draw the letter', progress: 0.04,
    detail: 'We trace the artwork at full size. The same outline guides the cutting tools and marks the drill holes on the wall.'
  },
  {
    name: 'Materials', title: 'Choose the layers', progress: 0.25,
    detail: 'A metal backplate holds the lights. Stainless steel forms the sides, and coloured acrylic gives the letter its face.'
  },
  {
    name: 'Fabrication', title: 'Cut and shape', progress: 0.46,
    detail: 'We cut the face and backplate to the same outline, then bend the metal strip to follow each curve.'
  },
  {
    name: 'Assembly', title: 'Fit the pieces', progress: 0.65,
    detail: 'We wire the LEDs inside the letter, fit the acrylic face and seal the edges to keep dust and moisture out.'
  },
  {
    name: 'Illumination', title: 'Test the glow', progress: 0.79,
    detail: 'We check the sign in low light and adjust the LEDs until the entire letter glows evenly, right into the corners.'
  },
  {
    name: 'Installation', title: 'Mount the sign', progress: 0.98,
    detail: 'On site, we use the full-size template to line up the letters, secure each one to the wall and test the lighting.'
  }
];

export default function ThreeDShowcase() {
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(stages[0]!.progress);
  const [lighting, setLighting] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const root = track.current;
    const content = panel.current;
    if (!root || !content) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let travel = 0;
    let top = 0;

    const sync = () => {
      if (!travel) return;
      const distance = top - root.getBoundingClientRect().top;
      if (distance >= -content.offsetHeight && distance <= travel + content.offsetHeight) {
        setProgress(Math.max(0, Math.min(1, distance / travel)));
      }
    };

    // Keep native touch scrolling. Only pin a panel that fits below the header.
    const measure = () => {
      setReduced(preference.matches);
      top = parseFloat(getComputedStyle(root).getPropertyValue('--header-height'));
      const fits = content.offsetHeight <= window.innerHeight - top + 1;
      root.toggleAttribute('data-pin', fits && !preference.matches);
      travel = Math.max(0, root.offsetHeight - content.offsetHeight);
      sync();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    measure();
    preference.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', sync, { passive: true });
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', sync);
    };
  }, []);

  const index = Math.min(stages.length - 1, Math.floor(progress * stages.length));
  const stage = stages[index]!;
  const night = lighting ?? index >= 4;
  const select = (position: number) => {
    const root = track.current;
    const content = panel.current;
    if (root?.hasAttribute('data-pin') && content) {
      const top = parseFloat(getComputedStyle(content).top);
      const travel = root.offsetHeight - content.offsetHeight;
      window.scrollBy({top: root.getBoundingClientRect().top - top + travel * position, behavior: 'instant'});
    }
    setProgress(position);
  };

  return (
    <section id="three-d-showcase" aria-labelledby="ue-build-title" className="ue-build">
      <div ref={track} className="ue-build-track">
        <div ref={panel} className="ue-build-panel">
          <div className="ue-container w-full">
            <header className="ue-build-header">
              <h2 id="ue-build-title" className="type-sub-heading uppercase">How a sign comes together</h2>
              <button type="button" onClick={() => setLighting(!night)} aria-label={night ? 'Daylight view' : 'Night view'}>
                {night ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                <span>{night ? 'Daylight' : 'Night view'}</span>
              </button>
            </header>
            <div className="ue-build-body">
              <div className="ue-build-scene">
                <SceneCanvas progress={progress} nightMode={night} reducedMotion={reduced} activeStageIndex={index} />
                <div className="ue-build-caption" aria-hidden="true">0{index + 1} / 06 &nbsp; {stage.name}</div>
                <div className="ue-build-progress" style={{ transform: 'scaleX(' + progress + ')' }} />
              </div>
              <div className="ue-build-info">
                <div>
                  <h3 className="font-display uppercase">{stage.title}</h3>
                  <p>{stage.detail}</p>
                </div>
                <div className="ue-build-controls" role="group" aria-label="Sign fabrication stages">
                  {stages.map((item, i) => (
                    <button key={item.name} type="button" aria-current={index === i ? 'step' : undefined}
                      onClick={() => select(item.progress)}>
                      <span>0{i + 1}</span> {item.name}
                    </button>
                  ))}
                </div>
                <div className="ue-build-links">
                  <a href="/services/signage-solutions/">Signage services <ArrowRight size={16} aria-hidden="true" /></a>
                  <a href="/request-quote/?service=signage-solutions">Get a quote</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
