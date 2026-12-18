import { useState, useEffect, useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import one from "../../assets/Images/md1.jpeg";
import two from "../../assets/Images/md2.jpeg";
import "./Carousel.css";

const collections = [
  [one, one, one, one],
  [two, two, two, two],
];

const pad = (n) => String(n).padStart(2, "0");

const Carousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(collections.length);

  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

  /* Fade in when scrolled into view */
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Keep the counter and progress bar in sync with the carousel */
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onInit = () => {
      setSnapCount(emblaApi.scrollSnapList().length);
      onSelect();
    };

    onInit();
    emblaApi.on("select", onSelect).on("reInit", onInit);

    return () => {
      emblaApi.off("select", onSelect).off("reInit", onInit);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section
      ref={sectionRef}
      className={`fc ${show ? "is-in" : ""}`}
      aria-labelledby="fc-heading"
    >
      <div className="fc-inner">
        {/* HEADER */}
        <header className="fc-head fc-r" style={{ "--d": "0s" }}>
          <div>
            <p className="fc-eyebrow">Featured collection</p>
            <h2 id="fc-heading" className="fc-title">
              Carefully selected <em>with love.</em>
            </h2>
          </div>

          <div className="fc-nav">
            <span className="fc-count" aria-live="polite">
              {pad(selected + 1)} <i>/</i> {pad(snapCount)}
            </span>

            <div className="fc-arrows">
              <button type="button" onClick={scrollPrev} aria-label="Previous">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button type="button" onClick={scrollNext} aria-label="Next">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* CAROUSEL */}
        <div className="fc-viewport fc-r" style={{ "--d": "0.15s" }} ref={emblaRef}>
          <div className="fc-container">
            {collections.map((group, groupIndex) => (
              <div className="fc-slide" key={`group-${groupIndex}`}>
                <div className="fc-grid">
                  {group.slice(0, 4).map((src, pixIndex) => (
                    <figure className="fc-card" key={`image-${groupIndex}-${pixIndex}`}>
                      <div className="fc-media">
                        <img
                          src={src}
                          alt={`Featured piece ${pixIndex + 1} from edit ${groupIndex + 1}`}
                          loading="lazy"
                        />
                        <span className="fc-tag">{pad(pixIndex + 1)}</span>
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROGRESS */}
        <div className="fc-progress fc-r" style={{ "--d": "0.3s" }} aria-hidden="true">
          <span
            style={{
              width: `${100 / snapCount}%`,
              transform: `translateX(${selected * 100}%)`,
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Carousel;