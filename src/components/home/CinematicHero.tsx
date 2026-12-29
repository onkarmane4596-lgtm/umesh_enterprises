import { useState } from 'react';
import { ArrowUpRight, ArrowDown, MoveDown, Lightbulb, LightbulbOff } from 'lucide-react';
import { BUSINESS } from '@/config/business';
import './CinematicHero.css';

export default function CinematicHero() {
  const [lit, setLit] = useState(true);
  const Lamp = lit ? Lightbulb : LightbulbOff;
  return (
    <section className="ue-hero" aria-labelledby="hero-heading" data-lit={lit}>
      <div className="ue-container studio-hero">
        <div className="studio-image">
          <img src="/studio/lit-1536.webp" srcSet="/studio/lit-840.webp 840w, /studio/lit-1536.webp 1536w"
            sizes="(max-width: 799px) 100vw, 62vw" alt="Concept of the red and blue UE monogram as a dimensional LED sign"
            fetchPriority="high" width={1536} height={1024} />
          <img src="/studio/unlit-1536.webp" srcSet="/studio/unlit-840.webp 840w, /studio/unlit-1536.webp 1536w"
            sizes="(max-width: 799px) 100vw, 62vw" alt="" fetchPriority="low" width={1536} height={1024} />
        </div>
        <div className="studio-words">
          <p className="studio-id">{BUSINESS.name} <i/> {BUSINESS.address.city}, India</p>
          <h1 id="hero-heading"><span>Built to</span> <span>be seen<em>.</em></span></h1>
          <p className="studio-sub">Custom signage, print and brand installations. <br/>Designed and made in Pune since {BUSINESS.establishedYear}.</p>
          <div className="studio-actions">
            <a href="/projects/">Explore our work <ArrowUpRight aria-hidden="true" size={21}/></a>
            <a href="#services">Our services <ArrowDown aria-hidden="true" size={18}/></a>
          </div>
        </div>
        <div className="studio-controls">
          <a href="#three-d-showcase"><MoveDown aria-hidden="true" size={19}/> <span>Inside a sign</span></a>
          <button type="button" role="switch" aria-label="Sign lighting" aria-checked={lit} onClick={()=>setLit(!lit)}>
            <Lamp size={17} aria-hidden="true" /> LED light
            <span className="lamp-switch" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
