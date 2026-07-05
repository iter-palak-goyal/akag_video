import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const NAV = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", sub: ["BPaaS","Assurance & GAAP","Compliances","Taxation","Strategy"] },
  { label: "Engagements", to: "/engagements" },
  { label: "Insights", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);
  const isHome = location.pathname === "/";

  useEffect(() => {
    gsap.fromTo(navRef.current, { y:-100,opacity:0 }, { y:0,opacity:1,duration:1,ease:"expo.out",delay:0.1 });
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); setDropdown(null); }, [location]);

  return (
    <>
      <nav ref={navRef} className={`navbar ${scrolled?"navbar--scrolled":""} ${isHome&&!scrolled?"navbar--transparent":""}`}>
        <div className="navbar__inner container">
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-emblem">A</div>
            <div className="navbar__logo-text">
              <span className="navbar__logo-name">AKAG</span>
              <span className="navbar__logo-sub">& Associates</span>
            </div>
          </Link>

          <ul className="navbar__links">
            {NAV.map(item => (
              <li key={item.label} className="navbar__item"
                onMouseEnter={() => item.sub && setDropdown(item.label)}
                onMouseLeave={() => setDropdown(null)}>
                <Link to={item.to} className={`navbar__link ${location.pathname===item.to?"navbar__link--active":""}`}>
                  {item.label}
                  {item.sub && <ChevronDown size={12} className="navbar__chevron"/>}
                </Link>
                {item.sub && dropdown===item.label && (
                  <div className="navbar__dropdown">
                    {item.sub.map(s => (
                      <Link key={s} to="/services" className="navbar__dropdown-item">
                        <ArrowUpRight size={11}/>{s}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <a href="tel:+911202975157" className="navbar__phone">+91-120-297 5157</a>
            <Link to="/contact" className="btn-navy navbar__cta">Enquire Now</Link>
            <button className="navbar__burger" onClick={() => setOpen(!open)}>
              {open ? <X size={22}/> : <Menu size={22}/>}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu__head">
            <Link to="/" className="navbar__logo">
              <div className="navbar__logo-emblem">A</div>
              <div className="navbar__logo-text">
                <span className="navbar__logo-name">AKAG</span>
                <span className="navbar__logo-sub">& Associates</span>
              </div>
            </Link>
            <button onClick={() => setOpen(false)}><X size={22}/></button>
          </div>
          <nav className="mobile-menu__nav">
            <Link to="/" className="mobile-link">Home</Link>
            {NAV.map(item => (
              <Link key={item.label} to={item.to} className={`mobile-link ${location.pathname===item.to?"active":""}`}>{item.label}</Link>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <Link to="/contact" className="btn-navy" style={{width:"100%",justifyContent:"center"}}>Get in Touch</Link>
            <p>+91-120-2975157</p>
          </div>
        </div>
      )}
      {open && <div className="mobile-overlay" onClick={() => setOpen(false)}/>}
    </>
  );
}
