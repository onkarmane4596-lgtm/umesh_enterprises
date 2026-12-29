import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

interface Slide { url:string; title:string; alt:string; href:string; }

export default function FeaturedProjects({slides,real}:{slides:Slide[];real:boolean}) {
  const strip=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  function move(by:number) {
    const el=strip.current;
    if(!el) return;
    const next=el.children[active+by] as HTMLElement | undefined;
    if (next) el.scrollTo({left:next.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  if (!slides.length) return null;
  return <section className="shop-section shop-work" aria-labelledby="work-title">
    <div className="ue-container">
      <div className="shop-top">
        <div>
          <p className="shop-label">{real?'Project gallery':'Material studies'}</p>
          <h2 className="shop-display" id="work-title">{real?'Selected work':'Design concepts'}<span>.</span></h2>
        </div>
        <a className="shop-link" href="/projects/">View gallery <ArrowUpRight size={20} aria-hidden="true"/></a>
      </div>
      <div className="shop-strip" ref={strip} onScroll={e=>{
        const el=e.currentTarget;
        const width=(el.children[1] as HTMLElement | undefined)?.offsetLeft;
        if (width) setActive(Math.min(slides.length-1,Math.max(0,Math.round(el.scrollLeft/width))));
      }}>
        {slides.map((slide,i)=><a href={slide.href} key={slide.url} className="shop-frame">
          <img loading="lazy" src={slide.url} alt={slide.alt} width={1280} height={850}/>
          <span><small>0{i+1}</small> {slide.title}<ArrowUpRight size={25} aria-hidden="true"/></span>
        </a>)}
      </div>
      {slides.length>1 && <div className="shop-pager">
        <div aria-hidden="true"><span style={{width:100/slides.length+'%',transform:'translateX('+active*100+'%)'}} /></div>
        <button type="button" disabled={active===0} aria-label="Previous image" onClick={()=>move(-1)}><ArrowLeft/></button>
        <button type="button" disabled={active===slides.length-1} aria-label="Next image" onClick={()=>move(1)}><ArrowRight/></button>
      </div>}
    </div>
  </section>;
}
