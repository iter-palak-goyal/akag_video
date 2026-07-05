import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TESTIMONIALS } from "../data/content";
import "./Testimonials.css";
gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".page-hero-title .word", { y:"110%",opacity:0 }, { y:"0%",opacity:1,duration:1,stagger:0.07,ease:"expo.out",delay:0.3 });
      gsap.fromTo(".page-hero-sub", { y:30,opacity:0 }, { y:0,opacity:1,duration:0.8,delay:0.8,ease:"expo.out" });
      gsap.utils.toArray(".testi-card").forEach((el,i) => {
        gsap.fromTo(el, { y:50,opacity:0 }, {
          y:0,opacity:1,duration:0.8,ease:"expo.out",
          scrollTrigger:{ trigger:el, start:"top 80%", once:true }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div className="testi-page" ref={ref}>
      <section className="testi-hero">
        <div className="testi-hero__bg" />
        <div className="container--wide">
          <span className="label-tag page-hero-sub" style={{ marginBottom:"1.5rem", display:"block" }}>Client Voices</span>
          <h1 className="page-hero-title">
            {["What Clients","Say."].map((w,i) => <span key={i} className="word-wrap"><span className="word">{w}&nbsp;</span></span>)}
          </h1>
          <p className="testi-hero__desc page-hero-sub">Trusted by 50+ active clients — from high-growth startups to PE-backed multinationals across four continents.</p>
        </div>
      </section>

      <section className="testi-grid-section">
        <div className="container--wide">
          <div className="testi-grid">
            {TESTIMONIALS.map((t,i) => (
              <div key={i} className="testi-card">
                <div className="testi-card__quote-mark">"</div>
                <blockquote>{t.quote}</blockquote>
                <div className="testi-card__footer">
                  <div className="testi-card__avatar">{t.author.split(" ").map(w=>w[0]).join("").slice(0,2)}</div>
                  <div className="testi-card__meta">
                    <strong>{t.author}</strong>
                    <span>{t.company}</span>
                  </div>
                  <span className="testi-card__industry">{t.industry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testi-metrics">
        <div className="container--wide testi-metrics__grid">
          {[
            { val:"50+", label:"Active Clients" },
            { val:"15+", label:"International Clients" },
            { val:"15+", label:"Years Serving Clients" },
            { val:"100%", label:"Partner-Led Engagements" },
          ].map(m => (
            <div key={m.label} className="testi-metric">
              <span className="testi-metric__val">{m.val}</span>
              <span className="testi-metric__label">{m.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
