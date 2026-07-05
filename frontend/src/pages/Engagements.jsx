import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ENGAGEMENTS, INDUSTRIES } from "../data/content";
import "./Engagements.css";
gsap.registerPlugin(ScrollTrigger);

export default function Engagements() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".page-hero-title .word", { y:"110%",opacity:0 }, { y:"0%",opacity:1,duration:1,stagger:0.07,ease:"expo.out",delay:0.3 });
      gsap.utils.toArray(".eng-card").forEach((el,i) => {
        gsap.fromTo(el, { y:40,opacity:0 }, { y:0,opacity:1,duration:0.7,ease:"expo.out", scrollTrigger:{trigger:el,start:"top 80%",once:true,delay:i*0.05} });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div className="eng-page" ref={ref}>
      <section className="eng-hero">
        <div className="eng-hero__bg" />
        <div className="container--wide">
          <span className="label-tag" style={{marginBottom:"1.5rem",display:"block"}}>Track Record</span>
          <h1 className="page-hero-title">
            {["Selected","Work."].map((w,i)=><span key={i} className="word-wrap"><span className="word">{w}&nbsp;</span></span>)}
          </h1>
          <p className="eng-hero__desc">A track record built across IT, Renewable Energy, Banking, Manufacturing and beyond — spanning India, Europe and North America.</p>
        </div>
      </section>

      <section className="eng-grid-section">
        <div className="container--wide">
          <div className="eng-grid">
            {ENGAGEMENTS.map((e,i) => (
              <div key={i} className="eng-card">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <div className="eng-tags">{e.tags.map(t=><span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-section">
        <div className="container--wide">
          <span className="label-tag" style={{marginBottom:"1.5rem",display:"block",color:"var(--gold)"}}>Sector Expertise</span>
          <h2>Industries We Serve</h2>
          <div className="industries-grid">
            {INDUSTRIES.map((ind,i) => (
              <div key={ind} className="industry-pill">{ind}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-section">
        <div className="container--wide trust-inner">
          <div>
            <span className="label-tag">In Good Company</span>
            <h2>Trusted Across<br />Four Continents</h2>
          </div>
          <p>Our 50+ active clients include PE-backed multinationals, listed entities, high-growth startups and NGOs — all served with the same partner-led model.</p>
        </div>
      </section>
    </div>
  );
}
