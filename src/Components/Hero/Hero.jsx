import "./Hero.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import video1 from "../../assets/Images/WhatsApp Video 2025-10-23 at 20.32.53.mp4";
import video2 from "../../assets/Images/WhatsApp Video 2025-10-23 at 20.29.58.mp4";
import video3 from "../../assets/Images/WhatsApp Video 2025-10-23 at 20.33.44.mp4";

const videos = [video1, video2, video3];
const marqueeWords = ["Luxury", "Simplicity", "Confidence"];

/* Only phones skip the extra videos, which saves mobile data */
function useIsWide(query = "(min-width: 768px)") {
  const [wide, setWide] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setWide(e.matches);
    setWide(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return wide;
}

const Hero = () => {
  const isWide = useIsWide();
  const visibleVideos = isWide ? videos : videos.slice(0, 1);

  return (
    <section className="hero" aria-label="SOAR BY LOLA introduction">
      {/* VIDEO PANELS */}
      <div className="hero-panels">
        {visibleVideos.map((src, i) => (
          <div className="hero-panel" key={i}>
            <video
              src={src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      {/* LEGIBILITY OVERLAYS */}
      <div className="hero-shade" />
      <div className="hero-vignette" />

      {/* CONTENT */}
      <div className="hero-content">
        <p className="hero-brand">SOAR BY LOLA</p>

        <h1 className="hero-title">
          <span>Luxury.</span> <span>Simplicity.</span>{" "}
          <em>Confidence.</em>
        </h1>

        <p className="hero-sub">
          Pieces designed to be worn with ease and remembered for longer.
        </p>

        <div className="hero-actions">
          <Link to="/Men" className="hero-btn hero-btn-primary">
            <span>Shop the collection</span>
          </Link>
          <Link to="/Register" className="hero-btn hero-btn-ghost">
            Join the community
          </Link>
        </div>
      </div>

      {/* SCROLL CUE */}
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>

      {/* MARQUEE */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {[0, 1].map((group) => (
            <div className="hero-marquee-group" key={group}>
              {Array.from({ length: 4 }).map((_, n) =>
                marqueeWords.map((word) => (
                  <span key={`${n}-${word}`}>
                    {word}
                    <b>✦</b>
                  </span>
                ))
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;