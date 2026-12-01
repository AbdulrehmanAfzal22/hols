import {useEffect,useRef} from 'react';
import {ArrowDown,ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';

const heroImage = '/assets/campaign/plum-abaya.webp';

export default function LuxuryHero(){
  const heroRef=useRef(null);

  useEffect(()=>{
    const hero=heroRef.current;
    if(!hero||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let frame=0;
    const update=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const offset=Math.max(-30,Math.min(30,-hero.getBoundingClientRect().top*.08));
        hero.style.setProperty('--hero-parallax',`${offset}px`);
      });
    };
    window.addEventListener('scroll',update,{passive:true});
    update();
    return()=>{window.removeEventListener('scroll',update);cancelAnimationFrame(frame);};
  },[]);

  return <section ref={heroRef} className="luxury-hero home-hero" aria-labelledby="hero-title" style={{'--hero-image-source': `url("${heroImage}")`}}>
    <img className="luxury-hero__image" src={heroImage} sizes="100vw" alt="Plum abaya and hijab with pale floral embroidery displayed on a mannequin" fetchPriority="high" decoding="async"/>
    <div className="luxury-hero__shade"/>
    <div className="luxury-hero__content">
      <p className="luxury-hero__eyebrow hero-enter hero-enter--one">House of Ladies by Sana Zubair</p>
      <h1 id="hero-title" className="luxury-hero__title hero-enter hero-enter--two">Modest elegance<br/><em>for every occasion.</em></h1>
      <p className="luxury-hero__description hero-enter hero-enter--three">Explore black, coloured and embroidered abayas by Sana Zubair.</p>
      <Link className="luxury-outline-button hero-enter hero-enter--four" to="/shop">Explore the collection <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link>
    </div>
    <a className="luxury-hero__scroll" href="#categories" aria-label="Scroll to product categories"><span>Discover the collection</span><ArrowDown size={15}/></a>
  </section>;
}