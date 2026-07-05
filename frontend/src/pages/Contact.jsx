import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { MapPin, Phone, Mail, ArrowUpRight, CheckCircle, AlertCircle } from "lucide-react";
import { FOUNDERS, DIRECTORS } from "../data/content";
import "./Contact.css";

const SERVICES_LIST = ["Business Process as a Service (BPaaS)","Assurance & International GAAP","Compliances (ROC/MCA/Labour/FEMA)","Direct & Indirect Tax","Strategy Consulting","General Enquiry"];
const INITIAL = { name:"", company:"", email:"", phone:"", service:"", message:"" };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".page-hero-title .word", { y:"110%",opacity:0 }, { y:"0%",opacity:1,duration:1,stagger:0.07,ease:"expo.out",delay:0.3 });
      gsap.fromTo(".page-hero-sub", { y:30,opacity:0 }, { y:0,opacity:1,duration:0.8,delay:0.8,ease:"expo.out" });
      gsap.fromTo(".contact-info", { x:-50,opacity:0 }, { x:0,opacity:1,duration:1,ease:"expo.out",delay:0.4 });
      gsap.fromTo(".contact-form-card", { x:50,opacity:0 }, { x:0,opacity:1,duration:1,ease:"expo.out",delay:0.5 });
    }, ref);
    return () => ctx.revert();
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Required";
    return e;
  };

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]:"" }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success"); setForm(INITIAL);
    } catch { setStatus("error"); }
  };

  const allPeople = [...FOUNDERS, ...DIRECTORS];

  return (
    <div className="contact-page" ref={ref}>
      <section className="contact-hero">
        <div className="contact-hero__bg" />
        <div className="container--wide">
          <span className="label-tag page-hero-sub" style={{ marginBottom:"1.5rem", display:"block" }}>Let's Connect</span>
          <h1 className="page-hero-title">
            {["Get in","Touch."].map((w,i) => <span key={i} className="word-wrap"><span className="word">{w}&nbsp;</span></span>)}
          </h1>
          <p className="contact-hero__desc page-hero-sub">Every enquiry is handled personally by a partner. No call centres, no junior staff, no delays.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container--wide contact-section__inner">

          {/* Info */}
          <div className="contact-info">
            <h2>Contact<br /><span>Information</span></h2>
            <div className="gold-rule" />
            <div className="contact-info__items">
              <div className="contact-info__item">
                <div className="contact-info__icon"><MapPin size={16}/></div>
                <div>
                  <strong>Office</strong>
                  <p>402, 4th Floor, Highway Tower-II<br/>Plot A-13/3 & 4, Sector 62<br/>Noida 201309, India</p>
                </div>
              </div>
              <div className="contact-info__item">
                <div className="contact-info__icon"><Phone size={16}/></div>
                <div>
                  <strong>Phone</strong>
                  <a href="tel:+911202975157">+91-120-2975157</a>
                  <a href="tel:+911202975343">+91-120-2975343</a>
                </div>
              </div>
              <div className="contact-info__item">
                <div className="contact-info__icon"><Mail size={16}/></div>
                <div>
                  <strong>Email</strong>
                  {FOUNDERS.filter(p=>p.email).map(p => (
                    <a key={p.email} href={`mailto:${p.email}`}>{p.email}</a>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-people">
              <h3>Speak Directly to Our Team</h3>
              {allPeople.map(p => (
                <div key={p.email || p.initials} className="contact-person">
                  <div className="contact-person__avatar">{p.initials}</div>
                  <div className="contact-person__info">
                    <strong>{p.name}</strong>
                    <span className="contact-person__role">{p.role}</span>
                    <span>{p.practice}</span>
                    {p.phone && <a href={`tel:${p.phone.replace(/\s/g,"")}`}>{p.phone}</a>}
                    {p.linkedin && <a href={p.linkedin} target="_blank" rel="noreferrer" className="contact-person__li">LinkedIn <ArrowUpRight size={11}/></a>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card">
            <div className="contact-form-card__header">
              <h3>Send a Message</h3>
              <p>We respond within one business day. All conversations are completely confidential.</p>
            </div>

            {status === "success" ? (
              <div className="form-success">
                <CheckCircle size={48} color="var(--gold)"/>
                <h4>Message Sent!</h4>
                <p>A partner will respond within one business day.</p>
                <button className="btn-ghost" onClick={() => setStatus("idle")}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row">
                  <div className={`form-group ${errors.name?"form-group--error":""}`}>
                    <label>Full Name *</label>
                    <input name="name" placeholder="Your full name" value={form.name} onChange={handleChange}/>
                    {errors.name && <span className="form-err">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Company</label>
                    <input name="company" placeholder="Your company" value={form.company} onChange={handleChange}/>
                  </div>
                </div>
                <div className="form-row">
                  <div className={`form-group ${errors.email?"form-group--error":""}`}>
                    <label>Email *</label>
                    <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange}/>
                    {errors.email && <span className="form-err">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange}/>
                  </div>
                </div>
                <div className="form-group">
                  <label>Area of Interest</label>
                  <select name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a service area</option>
                    {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className={`form-group ${errors.message?"form-group--error":""}`}>
                  <label>Your Requirement *</label>
                  <textarea name="message" rows="5" placeholder="Briefly describe your requirement..." value={form.message} onChange={handleChange}/>
                  {errors.message && <span className="form-err">{errors.message}</span>}
                </div>
                {status==="error" && (
                  <div className="form-error-banner">
                    <AlertCircle size={15}/> Something went wrong. Please email us directly.
                  </div>
                )}
                <button type="submit" className="btn-gold form-submit" disabled={status==="loading"}>
                  {status==="loading" ? <span className="form-spinner"/> : <>Send Message <ArrowUpRight size={15}/></>}
                </button>
                <p className="form-note">By submitting you agree to us contacting you. We do not share your data.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
