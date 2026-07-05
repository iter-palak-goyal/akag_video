import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { STATS, SERVICES, TESTIMONIALS, FOUNDERS, DIRECTORS, ENGAGEMENTS } from "../data/content";
import NewsTicker from "../components/NewsTicker";
import MediaCarousel from "../components/MediaCarousel";
import "./Home.css";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const [activeTesti, setActiveTesti] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text
      gsap.fromTo(".hero-tag", { y:20,opacity:0 }, { y:0,opacity:1,duration:0.8,ease:"expo.out",delay:0.5 });
      gsap.fromTo(".hero-h1 .line", { y:"100%",opacity:0 }, { y:"0%",opacity:1,duration:1,stagger:0.12,ease:"expo.out",delay:0.65 });
      gsap.fromTo(".hero-desc", { y:24,opacity:0 }, { y:0,opacity:1,duration:0.8,ease:"expo.out",delay:1.1 });
      gsap.fromTo(".hero-actions", { y:20,opacity:0 }, { y:0,opacity:1,duration:0.8,ease:"expo.out",delay:1.25 });
      gsap.fromTo(".hero-scroll", { opacity:0 }, { opacity:1,duration:1,delay:1.8 });

      // Stat counters
      ScrollTrigger.create({
        trigger:".stats-band", start:"top 80%", once:true,
        onEnter:() => gsap.fromTo(".stat-block", { y:40,opacity:0 }, { y:0,opacity:1,duration:0.7,stagger:0.12,ease:"expo.out" })
      });

      // Section reveals
      gsap.utils.toArray(".reveal").forEach(el => {
        gsap.fromTo(el, { y:60,opacity:0 }, {
          y:0,opacity:1,duration:0.9,ease:"expo.out",
          scrollTrigger:{ trigger:el,start:"top 78%",once:true }
        });
      });

      // Parallax hero image
      gsap.to(".hero-img-wrap", {
        yPercent: 20, ease:"none",
        scrollTrigger:{ trigger:heroRef.current,start:"top top",end:"bottom top",scrub:1 }
      });

    }, heroRef);
    return () => ctx.revert();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTesti(p => (p+1)%TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const allPeople = [...FOUNDERS, ...DIRECTORS];

  return (
    <div className="home" ref={heroRef}>

      {/* TICKER — sits between navbar and hero */}
      <div className="home-ticker-bar">
        <NewsTicker />
      </div>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-img-wrap">
          <MediaCarousel overlay={true} interval={5500} />
        </div>

        <div className="hero-content container">
          <span className="hero-tag eyebrow">Est. 2010 · ICAI Registered · Noida, India</span>
          <h1 className="hero-h1">
            <span className="line-wrap"><span className="line">Chartered Accountants.</span></span>
            <span className="line-wrap"><span className="line">Corporate <em>Advisors.</em></span></span>
            <span className="line-wrap"><span className="line">Partner-Led.</span></span>
          </h1>
          <p className="hero-desc">
            Big 4 expertise. Boutique attention. AKAG delivers partner-led financial advisory, assurance and outsourcing solutions to ambitious businesses across India and globally.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn-gold">Our Services <ArrowRight size={15}/></Link>
            <Link to="/contact" className="btn-outline-white">Speak to a Partner</Link>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll to Explore</span>
          <div className="hero-scroll-line"/>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="stats-band">
        <div className="container stats-band__inner">
          {STATS.map(s => (
            <div key={s.label} className="stat-block">
              <span className="stat-block__val">{s.value}</span>
              <span className="stat-block__label">{s.label}</span>
            </div>
          ))}
          <div className="stat-block stat-block--cta">
            <span className="stat-block__val">Since</span>
            <span className="stat-block__label">2010</span>
          </div>
        </div>
      </section>

      {/* ── ABOUT SPLIT ── */}
      <section className="about-split">
        <div className="container about-split__inner reveal">
          <div className="about-split__img">
            <div className="about-split__img-carousel">
              <MediaCarousel
                overlay={false}
                interval={4000}
                slides={[
                  { type:"image", src:"/office/office4.png", label:"Partner Boardroom", sub:"" },
                  { type:"image", src:"/office/office3.png", label:"Advisory Floor", sub:"" },
                  { type:"image", src:"/office/office2.png", label:"Research Desk", sub:"" },
                ]}
              />
            </div>
            <div className="about-split__badge">
              <span className="about-split__badge-val">15+</span>
              <span>Years of Excellence</span>
            </div>
          </div>
          <div className="about-split__content">
            <span className="eyebrow" style={{marginBottom:"1.5rem",display:"block"}}>Who We Are</span>
            <h2 className="section-title">Former Big 4 Professionals.<br /><em>Always Partner-Led.</em></h2>
            <div className="gold-line"/>
            <p>Founded by Chartered Accountants with prior experience at Ernst & Young, Bank of America and Singhi & Co., AKAG has grown into a 45+ strong, multidisciplinary practice. Every engagement is directed by a founding partner — not delegated downward.</p>
            <p>We serve clients across India, the USA, Europe and Asia — from PE-backed multinationals to high-growth startups — with the same rigour and attention on every mandate.</p>
            <div className="about-split__pillars">
              {["Ethical","Integrity","Trust","Quality","Client Care"].map(p => (
                <span key={p} className="pillar-chip">{p}</span>
              ))}
            </div>
            <Link to="/about" className="btn-navy" style={{marginTop:"2rem"}}>About AKAG <ArrowRight size={14}/></Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES TABS ── */}
      <section className="services-tabs">
        <div className="container">
          <div className="services-tabs__header reveal">
            <div>
              <span className="eyebrow" style={{marginBottom:"1rem",display:"block"}}>Our Capabilities</span>
              <h2 className="section-title">Five Integrated<br /><em>Practice Areas</em></h2>
            </div>
            <Link to="/services" className="btn-outline services-tabs__all">View All <ArrowUpRight size={14}/></Link>
          </div>

          <div className="services-tabs__tabs">
            {SERVICES.map((s,i) => (
              <button key={s.id} className={`svc-tab ${activeService===i?"active":""}`} onClick={() => setActiveService(i)}>
                <span className="svc-tab__icon">{s.icon}</span>
                <span className="svc-tab__label">{s.short}</span>
              </button>
            ))}
          </div>

          <div className="services-tabs__panel">
            {SERVICES.map((s,i) => i===activeService && (
              <div key={s.id} className="svc-panel">
                <div className="svc-panel__left">
                  <div className="svc-panel__icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p className="svc-panel__tagline">{s.tagline}</p>
                  <p>{s.description}</p>
                  <Link to={`/services#${s.id}`} className="btn-navy" style={{marginTop:"1.75rem"}}>
                    Learn More <ArrowRight size={14}/>
                  </Link>
                </div>
                <div className="svc-panel__right">
                  <h4>What We Deliver</h4>
                  {s.points.map((pt,j) => (
                    <div key={j} className="svc-point">
                      <ChevronRight size={14} className="svc-point__icon"/>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="leadership-section">
        <div className="container leadership-section__inner reveal">
          <div className="leadership-section__header">
            <span className="eyebrow" style={{marginBottom:"1rem",display:"block",color:"var(--gold)"}}>Our Leadership</span>
            <h2 className="section-title" style={{color:"var(--white)"}}>Meet the Team<br /><em style={{color:"var(--gold-light)"}}>Behind Every Mandate</em></h2>
            <p>Two Founders and two Directors — collectively bringing over 60 years of domain expertise across Big 4 firms, listed companies and multinational corporations.</p>
            <Link to="/about" className="btn-outline-white" style={{marginTop:"2rem"}}>Full Leadership Profiles <ArrowUpRight size={14}/></Link>
          </div>
          <div className="leadership-cards">
            {allPeople.map((p,i) => (
              <div key={p.email||i} className="leader-card">
                <div className="leader-card__photo">
                  {p.photo ? <img src={p.photo} alt={p.name}/> : (
                    <div className="leader-card__placeholder">
                      <span>{p.initials}</span>
                    </div>
                  )}
                  <div className="leader-card__role-badge">{p.role}</div>
                </div>
                <div className="leader-card__info">
                  <h3>{p.name}</h3>
                  <span>{p.practice}</span>
                  <p className="leader-card__quals">{p.qualifications}</p>
                  <div className="leader-card__tags">
                    {p.highlights.slice(0,2).map(h => <span key={h}>{h}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENGAGEMENTS STRIP ── */}
      <section className="engagements-strip">
        <div className="container">
          <div className="engagements-strip__header reveal">
            <div>
              <span className="eyebrow" style={{marginBottom:"1rem",display:"block"}}>Track Record</span>
              <h2 className="section-title">Selected <em>Engagements</em></h2>
            </div>
            <Link to="/engagements" className="btn-outline">View All Work <ArrowUpRight size={14}/></Link>
          </div>
          <div className="eng-strip-grid">
            {ENGAGEMENTS.slice(0,6).map((e,i) => (
              <div key={i} className="eng-strip-card reveal">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <div className="eng-strip-tags">
                  {e.tags.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="testi-section">
        <div className="container testi-section__inner reveal">
          <div className="testi-section__left">
            <span className="eyebrow" style={{marginBottom:"1.5rem",display:"block",color:"var(--gold)"}}>Client Testimonials</span>
            <h2 className="section-title" style={{color:"var(--white)"}}>What Our<br /><em style={{color:"var(--gold-light)"}}>Clients Say</em></h2>
            <div className="testi-dots">
              {TESTIMONIALS.map((_,i) => (
                <button key={i} className={`testi-dot ${activeTesti===i?"active":""}`} onClick={() => setActiveTesti(i)}/>
              ))}
            </div>
            <Link to="/testimonials" className="btn-outline-white" style={{marginTop:"2.5rem"}}>All Testimonials</Link>
          </div>
          <div className="testi-section__right">
            {TESTIMONIALS.map((t,i) => i===activeTesti && (
              <div key={i} className="testi-feature">
                <div className="testi-feature__quote-mark">"</div>
                <blockquote>{t.quote}</blockquote>
                <div className="testi-feature__author">
                  <div className="testi-feature__avatar">{t.author[0]}</div>
                  <div>
                    <strong>{t.author}</strong>
                    <span>{t.company}</span>
                    <span className="testi-feature__industry">{t.industry}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="cta-band reveal">
        <div className="container cta-band__inner">
          <div>
            <span className="eyebrow" style={{marginBottom:"1rem",display:"block"}}>Ready to Begin?</span>
            <h2 className="section-title">Let's Discuss<br /><em>Your Requirements</em></h2>
          </div>
          <div className="cta-band__actions">
            <Link to="/contact" className="btn-navy">Get in Touch <ArrowRight size={14}/></Link>
            <Link to="/engagements" className="btn-outline">View Our Work</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
