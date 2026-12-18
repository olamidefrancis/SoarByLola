import { useRef, useEffect, useState } from "react";
import { Link } from "react-router";
import "./Cloths.css";
import one from "../../assets/Images/md1.jpeg";
import two from "../../assets/Images/md2.jpeg";

/* Change the "to" paths here if your routes are named differently */
const categories = [
  { number: "01", label: "Women", to: "/men" },
  { number: "02", label: "Men", to: "/men" },
];

function Cloths() {
  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`cl ${show ? "is-in" : ""}`}
      aria-labelledby="cl-heading"
    >
      <span className="cl-watermark" aria-hidden="true">
        SOAR
      </span>

      <div className="cl-inner">
        {/* TEXT SIDE */}
        <div className="cl-text">
          <p className="cl-eyebrow cl-r" style={{ "--d": "0s" }}>
            New release
          </p>

          <h2 id="cl-heading" className="cl-title cl-r" style={{ "--d": "0.1s" }}>
            Crafted for <em>presence.</em>
          </h2>

          <p className="cl-copy cl-r" style={{ "--d": "0.2s" }}>
            These pieces are built with structure, intention and luxury.
            Fashion that speaks without trying too hard.
          </p>

          <ul className="cl-links cl-r" style={{ "--d": "0.32s" }}>
            {categories.map((cat) => (
              <li key={cat.label}>
                <Link to={cat.to} className="cl-link">
                  <span className="cl-link-num">{cat.number}</span>
                  <span className="cl-link-label">{cat.label}</span>
                  <span className="cl-link-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* IMAGE SIDE */}
        <div className="cl-images">
          <figure className="cl-fig cl-fig-a cl-r" style={{ "--d": "0.2s" }}>
            <div className="cl-media">
              <img src={one} alt="Look 01 from the new release" loading="lazy" />
            </div>
            <figcaption>Look 01</figcaption>
          </figure>

          <figure className="cl-fig cl-fig-b cl-r" style={{ "--d": "0.4s" }}>
            <div className="cl-media">
              <img src={two} alt="Look 02 from the new release" loading="lazy" />
            </div>
            <figcaption>Look 02</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Cloths;