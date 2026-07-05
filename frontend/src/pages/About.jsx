import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { FOUNDERS, DIRECTORS, STATS, PHILOSOPHY } from "../data/content";
import MediaCarousel from "../components/MediaCarousel";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function PersonCard({ person, flip }) {
  return (
    <div className={`partner-full ${flip ? "partner-full--flip" : ""}`}>
      <div className="partner-full__photo">
        {person.photo ? (
          <img src={person.photo} alt={person.name} />
        ) : (
          <div className="partner-full__photo-placeholder">
            <span className="partner-full__initials">{person.initials}</span>
            <span className="partner-full__photo-label">Photo Coming Soon</span>
            <span className="partner-full__photo-sub">Photoshoot scheduled</span>
          </div>
        )}
        <div className="partner-full__photo-overlay">
          <span className="role-badge">{person.role}</span>
        </div>
      </div>
      <div className="partner-full__info">
        <span className="label-tag" style={{ marginBottom:"1.5rem", display:"block" }}>{person.practice}</span>
        <h2 className="partner-full__name">{person.name}</h2>
        <p className="partner-full__quals">{person.qualifications}</p>
        <div className="gold-rule" />
        <p className="partner-full__bio">{person.bio}</p>
        <div className="partner-full__highlights">
          {person.highlights.map(h => <span key={h} className="highlight-tag">{h}</span>)}
        </div>
        <div className="partner-full__links">
          {person.email && <a href={`mailto:${person.email}`} className="partner-link">{person.email} <ArrowUpRight size={13}/></a>}
          {person.phone && <a href={`tel:${person.phone.replace(/\s/g,"")}`} className="partner-link">{person.phone} <ArrowUpRight size={13}/></a>}
          {person.linkedin && <a href={person.linkedin} target="_blank" rel="noreferrer" className="partner-link">LinkedIn Profile <ArrowUpRight size={13}/></a>}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".page-hero-title .word",
        { y:"110%", opacity:0 },
        { y:"0%", opacity:1, duration:1, stagger:0.07, ease:"expo.out", delay:0.3 }
      );
      gsap.fromTo(".page-hero-sub",
        { y:30, opacity:0 },
        { y:0, opacity:1, duration:0.8, delay:0.8, ease:"expo.out" }
      );
      gsap.utils.toArray(".partner-full").forEach(el => {
        gsap.fromTo(el, { y:80, opacity:0 }, {
          y:0, opacity:1, duration:1, ease:"expo.out",
          scrollTrigger:{ trigger:el, start:"top 80%", once:true }
        });
      });
      gsap.utils.toArray(".reveal").forEach(el => {
        gsap.fromTo(el, { y:50, opacity:0 }, {
          y:0, opacity:1, duration:0.8, ease:"expo.out",
          scrollTrigger:{ trigger:el, start:"top 78%", once:true }
        });
      });
      ScrollTrigger.create({
        trigger:".philosophy-row", start:"top 75%", once:true,
        onEnter:() => gsap.fromTo(".philo-item", { y:30,opacity:0 }, { y:0,opacity:1,duration:0.6,stagger:0.1,ease:"expo.out" })
      });
      ScrollTrigger.create({
        trigger:".about-story__stats", start:"top 75%", once:true,
        onEnter:() => gsap.fromTo(".about-stat", { x:-30,opacity:0 }, { x:0,opacity:1,duration:0.6,stagger:0.12,ease:"expo.out" })
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="about-page" ref={pageRef}>

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero__bg" />
        <div className="container--wide">
          <span className="label-tag page-hero-sub" style={{ marginBottom:"1.5rem", display:"block" }}>Est. 2010 · Noida, India · ICAI Registered</span>
          <h1 className="page-hero-title">
            {["About","AKAG."].map((w,i) => <span key={i} className="word-wrap"><span className="word">{w}&nbsp;</span></span>)}
          </h1>
          <p className="about-hero__desc page-hero-sub">A multidisciplinary practice delivering Big 4–quality financial advisory — partner-led, always.</p>
        </div>
      </section>

      {/* STORY */}
      <section className="about-story">
        <div className="container--wide about-story__inner reveal">
          <div className="about-story__text">
            <span className="label-tag">Our Story</span>
            <h2>Built on Rigour.<br />Delivered with Agility.</h2>
            <div className="gold-rule" />
            <p>Founded in 2010 by Chartered Accountants with prior stints at Ernst & Young, Bank of America and Singhi & Co., AKAG was built on a simple conviction: businesses deserve partner-level expertise on every engagement.</p>
            <p>Over 15 years, the firm has grown into a 45+ strong, multidisciplinary practice serving clients across India, the USA, Europe and Asia.</p>
          </div>
          <div className="about-story__stats">
            {STATS.map(s => (
              <div key={s.label} className="about-stat">
                <span className="about-stat__val">{s.value}</span>
                <span className="about-stat__label">{s.label}</span>
              </div>
            ))}
            <div className="about-icai">
              <span className="label-tag" style={{ fontSize:"0.55rem" }}>Registered with</span>
              <strong>Institute of Chartered Accountants of India</strong>
              <span>AKAG Corporate Advisors Private Limited</span>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICE CAROUSEL */}
      <section className="about-carousel-section">
        <div className="about-carousel-inner">
          <div className="about-carousel-header container--wide">
            <span className="eyebrow" style={{ marginBottom:"0.75rem", display:"block" }}>Our Space</span>
            <h2 className="section-heading">The AKAG Office</h2>
            <p>Where 45+ professionals come together every day to deliver partner-led advisory.</p>
          </div>
          <div className="about-carousel-wrap">
            <MediaCarousel interval={4500} overlay={true} />
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="container--wide">
          <div className="reveal" style={{ marginBottom:"3rem" }}>
            <span className="label-tag">What We Stand For</span>
            <h2 className="section-heading">Our Philosophy</h2>
          </div>
          <div className="philosophy-row">
            {PHILOSOPHY.map(p => (
              <div key={p.word} className="philo-item">
                <h3>{p.word}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="about-people-section">
        <div className="container--wide">
          <div className="people-section-header reveal">
            <div className="people-section-header__inner">
              <span className="label-tag">Founders</span>
              <h2 className="section-heading">The Founders</h2>
              <p className="people-section-desc">The two Chartered Accountants who built AKAG from the ground up — bringing Big 4 expertise and entrepreneurial edge to every client engagement.</p>
            </div>
          </div>
        </div>
        {FOUNDERS.map((p, i) => <PersonCard key={p.email} person={p} flip={i % 2 === 1} />)}
      </section>

      {/* DIRECTORS */}
      <section className="about-people-section about-people-section--dark">
        <div className="container--wide">
          <div className="people-section-header reveal">
            <div className="people-section-header__inner">
              <span className="label-tag">Directors</span>
              <h2 className="section-heading">The Directors</h2>
              <p className="people-section-desc">Our Directors bring specialised domain expertise and strategic depth — expanding AKAG's capabilities across key practice areas.</p>
            </div>
          </div>
        </div>
        {DIRECTORS.map((p, i) => <PersonCard key={p.email + i} person={p} flip={i % 2 === 1} />)}
      </section>

      {/* TEAM STRUCTURE */}
      <section className="about-team reveal">
        <div className="container--wide">
          <span className="label-tag">Organisation</span>
          <h2 className="section-heading" style={{ marginTop:"1rem", marginBottom:"3rem" }}>How We're Structured</h2>
          <div className="team-tiers">
            {[
              { tier:"Founders", detail:"2 Founding Partners — F.C.A.s who built AKAG and direct every engagement." },
              { tier:"Directors", detail:"2 Directors bringing specialised domain expertise across key practice areas." },
              { tier:"Middle Management", detail:"Managers, qualified Chartered Accountants and Company Secretaries." },
              { tier:"Delivery & Operations", detail:"MBA (Finance), Semi-qualified CAs, CA trainees and Accountancy graduates." },
            ].map(t => (
              <div key={t.tier} className="team-tier">
                <span className="team-tier__label">{t.tier}</span>
                <p className="team-tier__detail">{t.detail}</p>
              </div>
            ))}
          </div>
          <p className="team-note">Total headcount of 45+ professionals across all tiers.</p>
        </div>
      </section>

    </div>
  );
}
