import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/content";
import "./Services.css";
gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const { hash } = useLocation();
  const ref = useRef(null);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace("#",""));
      if (el) setTimeout(() => el.scrollIntoView({ behavior:"smooth", block:"start" }), 400);
    }
  }, [hash]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".page-hero-title .word", { y:"110%", opacity:0 }, { y:"0%", opacity:1, duration:1, stagger:0.07, ease:"expo.out", delay:0.3 });
      gsap.utils.toArray(".svc-section").forEach(el => {
        gsap.fromTo(el, { y:60, opacity:0 }, { y:0, opacity:1, duration:0.9, ease:"expo.out", scrollTrigger:{ trigger:el, start:"top 75%", once:true } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div className="services-page" ref={ref}>
      <section className="svc-hero">
        <div className="svc-hero__bg" />
        <div className="container--wide">
          <span className="label-tag" style={{marginBottom:"1.5rem",display:"block"}}>Five Practice Areas</span>
          <h1 className="page-hero-title">
            {["Our","Services."].map((w,i) => <span key={i} className="word-wrap"><span className="word">{w}&nbsp;</span></span>)}
          </h1>
          <p className="svc-hero__desc">Deep expertise across every dimension of financial advisory — from daily operations to strategic transformation.</p>
        </div>
      </section>

      <div className="svc-list">
        {SERVICES.map((s, i) => (
          <section key={s.id} id={s.id} className={`svc-section ${i%2===1?"svc-section--alt":""}`}>
            <div className="container--wide svc-section__inner">
              <div className="svc-section__left">
                <div className="svc-icon-wrap"><span>{s.icon}</span></div>
                <h2>{s.title}</h2>
                <p className="svc-tagline">{s.tagline}</p>
                <p className="svc-desc">{s.description}</p>
              </div>
              <div className="svc-section__right">
                <h4>What We Deliver</h4>
                <ul>
                  {s.points.map((pt, j) => (
                    <li key={j}><span className="svc-bullet" />{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="svc-cta">
        <div className="container--wide svc-cta__inner">
          <div>
            <span className="label-tag" style={{color:"var(--gold)"}}>Partner-Led Advisory</span>
            <h2>Tailored to Your Requirements.</h2>
          </div>
          <a href="/contact" className="btn-gold">Speak to a Partner</a>
        </div>
      </section>
    </div>
  );
}
