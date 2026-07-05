import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Phone, Mail, MapPin } from "lucide-react";
import { SITE, FOUNDERS } from "../data/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main container">
        <div className="footer__brand">
          <div className="footer__logo">
            <div className="footer__logo-emblem">A</div>
            <div>
              <span className="footer__logo-name">AKAG</span>
              <span className="footer__logo-sub">& Associates</span>
            </div>
          </div>
          <p className="footer__desc">Partner-led accounting, advisory and outsourcing solutions. Founded 2010, Noida. ICAI Registered.</p>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="footer__social">
            <ExternalLink size={14}/> Follow on LinkedIn
          </a>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/engagements">Our Work</Link>
          <Link to="/testimonials">Clients</Link>
          <Link to="/blog">Insights</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <Link to="/services">BPaaS</Link>
          <Link to="/services">Assurance & GAAP</Link>
          <Link to="/services">Compliances</Link>
          <Link to="/services">Direct & Indirect Tax</Link>
          <Link to="/services">Strategy Consulting</Link>
        </div>

        <div className="footer__col footer__col--contact">
          <h4>Contact Us</h4>
          <div className="footer__contact-item">
            <MapPin size={14}/>
            <span>402, Highway Tower-II, Sector 62, Noida 201309</span>
          </div>
          <div className="footer__contact-item">
            <Phone size={14}/>
            <a href="tel:+911202975157">+91-120-2975157</a>
          </div>
          {FOUNDERS.filter(p=>p.email).map(p=>(
            <div key={p.email} className="footer__contact-item">
              <Mail size={14}/>
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {new Date().getFullYear()} AKAG Corporate Advisors Private Limited. All rights reserved.</p>
        <p>Registered with the Institute of Chartered Accountants of India (ICAI)</p>
      </div>
    </footer>
  );
}
