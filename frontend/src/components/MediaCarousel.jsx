import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./MediaCarousel.css";

/**
 * MediaCarousel — full-bleed image + video carousel with soft crossfade transitions
 * Supports: images (local/URL) and video URLs (YouTube embed / MP4)
 * Auto-advances every `interval` ms. Pauses on hover.
 */

const SLIDES = [
  {
    type: "video",
    src: "/office/office-video.mov",
    poster: "/office/office1.png",
    label: "AKAG Office",
    sub: "Sector 62, Noida",
  },
  {
    type: "image",
    src: "/office/office1.png",
    label: "Open Workspace",
    sub: "Where collaboration happens",
  },
  {
    type: "image",
    src: "/office/office4.png",
    label: "Partner Boardroom",
    sub: "Every decision, partner-led",
  },
  {
    type: "image",
    src: "/office/office3.png",
    label: "Advisory Floor",
    sub: "45+ professionals, one mission",
  },
  {
    type: "image",
    src: "/office/office2.png",
    label: "Research Desk",
    sub: "Deep-dive analysis, every day",
  },
];

export default function MediaCarousel({ slides = SLIDES, interval = 5000, overlay = true }) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);
  const slideRefs = useRef([]);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (idx === current) return;
    setPrev(current);
    setCurrent(idx);
  };

  const next = () => goTo((current + 1) % slides.length);
  const prev_ = () => goTo((current - 1 + slides.length) % slides.length);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, interval);
    return () => clearInterval(timerRef.current);
  }, [current, paused]);

  // GSAP crossfade on slide change
  useEffect(() => {
    const el = slideRefs.current[current];
    if (!el) return;
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.inOut" });
    // Auto-play video slides
    const video = el.querySelector("video");
    if (video) { video.currentTime = 0; video.play().catch(() => {}); }
  }, [current]);

  // Pause prev video
  useEffect(() => {
    if (prev === null) return;
    const el = slideRefs.current[prev];
    if (!el) return;
    const video = el.querySelector("video");
    if (video) video.pause();
  }, [prev]);

  return (
    <div
      className="media-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          ref={el => slideRefs.current[i] = el}
          className={`media-carousel__slide ${i === current ? "active" : ""}`}
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 2 : 1 }}
        >
          {slide.type === "image" ? (
            <img src={slide.src} alt={slide.label} className="media-carousel__img" />
          ) : (
            <video
              src={slide.src}
              poster={slide.poster}
              className="media-carousel__video"
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
            />
          )}

          {overlay && (
            <div className="media-carousel__overlay" />
          )}

          {/* Slide caption */}
          <div className="media-carousel__caption">
            <span className="media-carousel__caption-label">{slide.label}</span>
            <span className="media-carousel__caption-sub">{slide.sub}</span>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button className="media-carousel__btn media-carousel__btn--prev" onClick={prev_} aria-label="Previous">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button className="media-carousel__btn media-carousel__btn--next" onClick={next} aria-label="Next">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
      </button>

      {/* Dots */}
      <div className="media-carousel__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`media-carousel__dot ${i === current ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="media-carousel__progress">
        <div
          className="media-carousel__progress-bar"
          key={current}
          style={{ animationDuration: `${interval}ms`, animationPlayState: paused ? "paused" : "running" }}
        />
      </div>

      {/* Slide counter */}
      <div className="media-carousel__counter">
        <span>{String(current + 1).padStart(2, "0")}</span>
        <span className="media-carousel__counter-sep" />
        <span>{String(slides.length).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
