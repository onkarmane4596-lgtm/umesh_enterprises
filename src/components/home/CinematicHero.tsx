import { useEffect, useRef, useState } from 'react';
import { Box, Pause, Play } from 'lucide-react';
import { BUSINESS } from '@/config/business';
import './CinematicHero.css';

const scenes = [
  { asset: 'printing', label: 'Printing', alt: 'A flatbed printer laying down blue and red artwork' },
  { asset: 'laser', label: 'Laser cutting', alt: 'A laser cutting the outline of a panel' },
  { asset: 'signage', label: 'Signage', alt: 'Backlit metal shapes on a stone facade at dusk' }
];
const duration = 8000;

export default function CinematicHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const swipe = useRef<{x: number; y: number} | null>(null);

  useEffect(() => {
    const root = hero.current;
    if (!root) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPlaying(!motion.matches);
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      sync();
    });
    updateMotion();
    observer.observe(root);
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % scenes.length), duration);
    return () => window.clearInterval(timer);
  }, [playing, visible]);

  const select = (next: number) => {
    setPlaying(false);
    setIndex((next + scenes.length) % scenes.length);
  };

  return (
    <section
      ref={hero}
      className="ue-hero"
      aria-label="Workshop concepts"
      onTouchStart={event => {
        const t = event.touches[0];
        swipe.current = t && event.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchCancel={() => { swipe.current = null; }}
      onTouchEnd={event => {
        const start = swipe.current;
        const end = event.changedTouches[0];
        swipe.current = null;
        if (!start || !end) return;
        const dx = start.x - end.clientX;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(start.y - end.clientY) * 1.6) {
          select(index + Math.sign(dx));
        }
      }}
    >
      <div className="ue-hero-art" data-running={playing && visible}>
        {scenes.map(({asset, alt}, i) => (
          <picture key={asset} aria-hidden={index !== i} data-shot={asset}>
            <source media="(max-width: 767px)" srcSet={'/media/hero/hero-' + asset + '-mobile.webp'} />
            <img src={'/media/hero/hero-' + asset + '.webp'} width="1600" height="900" alt={alt}
              fetchPriority={i === 0 ? 'high' : 'low'} decoding="async" />
          </picture>
        ))}
      </div>
      <div className="ue-container ue-hero-body">
        <div className="ue-hero-copy">
          <p className="ue-hero-place">{BUSINESS.address.city}, India <span/> Since {BUSINESS.establishedYear}</p>
          <h1>Design<span>.</span><br/>Print<span>.</span><br/>Install<span>.</span></h1>
          <p className="ue-hero-summary">Custom signage, commercial printing and branding for offices, storefronts and vehicles.</p>
          <div className="ue-hero-actions">
            <a href="/projects/">Explore our work</a>
            <a href="#three-d-showcase"><Box size={20} aria-hidden="true" />See a sign in 3D</a>
          </div>
        </div>
        <div className="ue-hero-controls" role="group" aria-label="Select a production scene">
          {scenes.map(({asset,label}, i) => (
            <button key={asset} type="button" aria-pressed={i === index} onClick={() => select(i)}>
              {label}
            </button>
          ))}
          <button type="button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying(p => !p)}>
            {playing ? <Pause aria-hidden="true" size={17} /> : <Play aria-hidden="true" size={17} />}
          </button>
        </div>
      </div>
    </section>
  );
}
