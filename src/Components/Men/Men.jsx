import "./Men.css";
import one from "../../assets/Images/md1.jpeg";
import two from "../../assets/Images/md2.jpeg";

import { useState, useContext, useEffect, useRef } from "react";
import { StoreContext } from "../../context/StoreContext";
import { FiHeart, FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";

import useEmblaCarousel from "embla-carousel-react";

const products = [
  {
    Picture: [one, two, one, two],
    Title: "Black Double Layer Slinky Bodysuit",
    Price: 123,
  },
  {
    Picture: [two, one, two, one],
    Title: "Modern Tailored Menswear",
    Price: 200,
  },
  {
    Picture: [one, two, one, two],
    Title: "Minimal Comfort Set",
    Price: 150,
  },
];

const sizes = ["XS", "S", "M", "L", "XL"];

const pad = (n) => String(n).padStart(2, "0");

/* Fades a section in once it scrolls into view */
function Reveal({ children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`men-reveal ${shown ? "is-in" : ""}`}>
      {children}
    </div>
  );
}

/* One carousel per product: 1 slide on phones, 2 on larger screens */
function Gallery({ item }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onInit = () => {
      setSnaps(emblaApi.scrollSnapList());
      onSelect();
    };

    onInit();
    emblaApi.on("select", onSelect).on("reInit", onInit);

    return () => {
      emblaApi.off("select", onSelect).off("reInit", onInit);
    };
  }, [emblaApi]);

  return (
    <div className="men-gallery">
      <div className="men-viewport" ref={emblaRef}>
        <div className="men-track">
          {item.Picture.map((img, index) => (
            <div className="men-slide" key={index}>
              <div className="men-media">
                <img
                  src={img}
                  alt={`${item.Title} - view ${index + 1}`}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="men-controls">
        <div className="men-progress">
          <span className="men-count">
            {pad(selected + 1)} <i>/</i> {pad(snaps.length || item.Picture.length)}
          </span>

          <div className="men-dots">
            {snaps.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={idx === selected ? "is-active" : ""}
                onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="men-arrows">
          <button
            type="button"
            onClick={() => emblaApi && emblaApi.scrollPrev()}
            aria-label="Previous image"
          >
            <FiArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => emblaApi && emblaApi.scrollNext()}
            aria-label="Next image"
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

function Men() {
  const { setOrders, setLikes, likes, orders } = useContext(StoreContext);

  const [productData, setProductData] = useState(
    products.map(() => ({ size: null, measurement: "" }))
  );
  const [sizeError, setSizeError] = useState(null);

  const updateProduct = (index, patch) => {
    setProductData((prev) =>
      prev.map((p, i) => (i === index ? { ...p, ...patch } : p))
    );
  };

  const handleLike = (item) => {
    const alreadyLiked = likes.some((l) => l.Title === item.Title);

    if (alreadyLiked) {
      setLikes((prev) => prev.filter((l) => l.Title !== item.Title));
      toast("Removed from your wishlist", { duration: 1500 });
    } else {
      setLikes((prev) => [...prev, item]);
      toast("Saved to your wishlist ❤️", { duration: 1500 });
    }
  };

  const handleAddToBag = (index, item) => {
    const data = productData[index];

    if (!data.size) {
      setSizeError(index);
      setTimeout(() => setSizeError(null), 700);
      toast.error("Please select a size before adding to bag 👕");
      return;
    }

    if (orders.some((o) => o.Title === item.Title)) return;

    setOrders((prev) => [
      ...prev,
      {
        ...item,
        size: data.size,
        measurement: data.measurement,
        quantity: 1,
      },
    ]);

    toast.success("Item added to your bag 🛍️");
  };

  return (
    <main className="men">
      <div className="men-wrap">
        {/* HEADER */}
        <header className="men-hero">
          <p className="men-eyebrow">SOAR_BY_LOLA</p>
          <h1>
            The menswear <em>edit.</em>
          </h1>
          <p className="men-hero-sub">
            {pad(products.length)} pieces, made to be worn and remembered.
          </p>
        </header>

        {/* PRODUCTS */}
        {products.map((item, i) => {
          const isInBag = orders.some((o) => o.Title === item.Title);
          const isLiked = likes.some((l) => l.Title === item.Title);
          const data = productData[i];

          return (
            <Reveal key={item.Title}>
              <article className="men-product">
                <Gallery item={item} />

                <div className="men-info">
                  <div className="men-info-top">
                    <p className="men-index">No. {pad(i + 1)}</p>

                    <button
                      type="button"
                      onClick={() => handleLike(item)}
                      className={`men-heart ${isLiked ? "is-liked" : ""}`}
                      aria-pressed={isLiked}
                      aria-label={
                        isLiked ? "Remove from wishlist" : "Add to wishlist"
                      }
                    >
                      <FiHeart />
                    </button>
                  </div>

                  <h2 className="men-title">{item.Title}</h2>
                  <p className="men-price">£{item.Price}</p>

                  <div className="men-rule" />

                  {/* SIZE */}
                  <div className="men-block">
                    <div className="men-label-row">
                      <span className="men-label">Select size</span>
                      {sizeError === i && (
                        <span className="men-warn">Please choose a size</span>
                      )}
                    </div>

                    <div
                      className={`men-sizes ${sizeError === i ? "is-error" : ""}`}
                    >
                      {sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => updateProduct(i, { size })}
                          className={data.size === size ? "is-active" : ""}
                          aria-pressed={data.size === size}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* MEASUREMENT */}
                  <div className="men-block">
                    <label className="men-label" htmlFor={`measure-${i}`}>
                      Measurements <small>(optional)</small>
                    </label>
                    <input
                      id={`measure-${i}`}
                      type="text"
                      className="men-input"
                      placeholder="e.g. chest 40in, waist 32in"
                      value={data.measurement}
                      onChange={(e) =>
                        updateProduct(i, { measurement: e.target.value })
                      }
                    />
                  </div>

                  {/* ADD TO BAG */}
                  <button
                    type="button"
                    onClick={() => handleAddToBag(i, item)}
                    disabled={isInBag}
                    className={`men-bag ${isInBag ? "is-in-bag" : ""}`}
                  >
                    <span>
                      {isInBag ? (
                        <>
                          <FiCheck /> In your bag
                        </>
                      ) : (
                        "Add to bag"
                      )}
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </main>
  );
}

export default Men;