import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, Clock, User } from "lucide-react";
import { BLOG_POSTS } from "../data/content";
import "./Blog.css";
gsap.registerPlugin(ScrollTrigger);

const CATS = ["All", ...new Set(BLOG_POSTS.map(p => p.category))];

function PostDetail({ post, onBack }) {
  return (
    <div className="blog-post">
      <div className="blog-post__hero">
        <div className="container--wide">
          <button className="blog-back" onClick={onBack}><ArrowLeft size={16}/> Back to Insights</button>
          <span className="blog-post__cat">{post.category}</span>
          <h1 className="blog-post__title">{post.title}</h1>
          <div className="blog-post__byline">
            <span><User size={13}/> {post.author}</span>
            <span>·</span>
            <span>{new Date(post.date).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</span>
            <span>·</span>
            <span><Clock size={13}/> {post.readTime} read</span>
          </div>
        </div>
      </div>
      <div className="container--wide blog-post__body">
        <p className="blog-post__lead">{post.excerpt}</p>
        <div className="blog-post__content">
          <p>This article represents AKAG's professional perspective on the topic. For a detailed advisory discussion relevant to your organisation, please contact one of our partners directly.</p>
          <h2>Key Considerations</h2>
          <p>The Indian regulatory landscape continues to evolve at pace. Whether you are dealing with indirect tax changes, cross-border compliance requirements, or the demands of international financial reporting, getting ahead requires both technical precision and practical experience.</p>
          <p>At AKAG, our partner-led model ensures every question is answered by professionals with 19–21 years of direct experience.</p>
          <h2>Our Approach</h2>
          <p>We combine deep technical knowledge with a pragmatic, business-oriented perspective. Every engagement begins with understanding your specific operating context before applying regulatory frameworks.</p>
          <blockquote>"The most important thing in advisory is not just knowing the rules — it is understanding which rules matter for your specific situation."</blockquote>
          <p>To discuss how this topic applies to your business, contact us at <a href="mailto:arun.kothari@akagco.com">arun.kothari@akagco.com</a> or <a href="mailto:amit.goyal@akagco.com">amit.goyal@akagco.com</a>.</p>
        </div>
      </div>
    </div>
  );
}

export default function Blog() {
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    if (selected) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".page-hero-title .word", { y:"110%",opacity:0 }, { y:"0%",opacity:1,duration:1,stagger:0.07,ease:"expo.out",delay:0.3 });
      gsap.fromTo(".page-hero-sub", { y:30,opacity:0 }, { y:0,opacity:1,duration:0.8,delay:0.8,ease:"expo.out" });
      gsap.utils.toArray(".blog-card").forEach(el => {
        gsap.fromTo(el, { y:40,opacity:0 }, { y:0,opacity:1,duration:0.7,ease:"expo.out", scrollTrigger:{ trigger:el, start:"top 82%", once:true } });
      });
    }, ref);
    return () => ctx.revert();
  }, [selected, cat]);

  const filtered = cat === "All" ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === cat);

  if (selected) return <PostDetail post={selected} onBack={() => setSelected(null)} />;

  return (
    <div className="blog-page" ref={ref}>
      <section className="blog-hero">
        <div className="blog-hero__bg" />
        <div className="container--wide">
          <span className="label-tag page-hero-sub" style={{ marginBottom:"1.5rem", display:"block" }}>Perspectives & Analysis</span>
          <h1 className="page-hero-title">
            {["AKAG","Insights."].map((w,i) => <span key={i} className="word-wrap"><span className="word">{w}&nbsp;</span></span>)}
          </h1>
          <p className="blog-hero__desc page-hero-sub">Technical perspectives on taxation, compliance, international reporting and financial advisory — from our leadership team.</p>
        </div>
      </section>

      <section className="blog-listing">
        <div className="container--wide">
          <div className="blog-filters">
            {CATS.map(c => (
              <button key={c} className={`blog-filter ${cat===c?"active":""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="blog-grid">
            {filtered.map(post => (
              <article key={post.id} className="blog-card" onClick={() => setSelected(post)}>
                <div className="blog-card__top">
                  <span className="blog-card__cat">{post.category}</span>
                  <span className="blog-card__date">{new Date(post.date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span>
                </div>
                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__footer">
                  <span className="blog-card__meta"><User size={11}/> {post.author}</span>
                  <span className="blog-card__meta"><Clock size={11}/> {post.readTime} read</span>
                  <span className="blog-card__cta">Read →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
