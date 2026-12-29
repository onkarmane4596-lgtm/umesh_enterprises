import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './Workshop.css';

interface Capability {
  name: string;
  index: string;
  slug: string;
  sample: string;
  image: string;
  alt: string;
}

export default function ServicesExperience({items}: {items:Capability[]}) {
  const [selected, setSelected] = useState(0);
  const current = items[selected]!;
  return <section id="services" className="shop-section" aria-labelledby="shop-heading">
    <div className="ue-container">
      <div className="shop-top">
        <div>
          <p className="shop-label">What we do</p>
          <h2 className="shop-display" id="shop-heading">Our services<span>.</span></h2>
        </div>
        <a href="/services/" className="shop-link">All services <ArrowUpRight aria-hidden="true" size={20}/></a>
      </div>
      <div className="shop-grid">
        <div className="shop-samples">
          <a href={'/services/'+current.slug+'/'} className="shop-print">
            <img key={current.slug} src={current.image} loading="lazy" width="1200" height="900" alt={current.alt}/>
            <span aria-hidden="true"><ArrowUpRight size={30}/></span>
          </a>
          <div className="shop-meta"><span>Fig. {current.index} &nbsp; / &nbsp; {current.name}</span><span>Concept</span></div>
        </div>
        <div className="shop-index">
          {items.map((item,index)=>{
            const active = index === selected;
            return <div className="shop-line" key={item.slug} data-selected={active}>
              <h3>
                <button type="button" aria-expanded={active} aria-disabled={active} aria-controls={'service-'+item.slug}
                  onClick={()=>setSelected(index)} >
                  <small>{item.index}</small>{item.name}
                  <ArrowDownRight size={24} aria-hidden="true"/>
                </button>
              </h3>
              <div id={'service-'+item.slug} hidden={!active} className="shop-info">
                <p>{item.sample}</p>
                <a className="shop-link" href={'/services/'+item.slug+'/'}>Explore service <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
          })}
        </div>
      </div>
    </div>
  </section>;
}
