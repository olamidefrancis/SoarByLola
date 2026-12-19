import { useContext, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Wishlist.css";
import { Link } from "react-router";
import toast from "react-hot-toast";
import { FiHeart, FiX } from "react-icons/fi";

const sizes = ["XS", "S", "M", "L", "XL"];

const pad = (n) => String(n).padStart(2, "0");

/* All product photos in one strip. On phones you swipe through them;
   on larger screens only the first photo is shown. */
function MediaStrip({ pictures, title }) {
  const [active, setActive] = useState(0);

  const onScroll = (e) => {
    const el = e.currentTarget;
    if (el.clientWidth) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <>
      <div className="wl-strip" onScroll={onScroll}>
        {pictures.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`${title}, photo ${idx + 1}`}
            loading={idx === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      {pictures.length > 1 && (
        <div className="wl-dots" aria-hidden="true">
          {pictures.map((_, idx) => (
            <span key={idx} className={idx === active ? "is-active" : ""} />
          ))}
        </div>
      )}
    </>
  );
}

function Wishlist() {
  const {
    likes,
    setLikes,
    selectedSizes,
    setSelectedSizes,
    measurements,
    setMeasurements,
    orders,
    setOrders,
  } = useContext(StoreContext);

  const handleSize = (itemIndex, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [itemIndex]: size,
    }));

    setLikes((prevLikes) =>
      prevLikes.map((item, i) => (i === itemIndex ? { ...item, size } : item))
    );
  };

  const handleMeasurement = (itemIndex, value) => {
    setMeasurements((prev) => ({
      ...prev,
      [itemIndex]: value,
    }));

    setLikes((prevLikes) =>
      prevLikes.map((item, i) =>
        i === itemIndex ? { ...item, measurement: value } : item
      )
    );
  };

  const addSpecifiedmeasurement = (itemIndex) => {
    const customSize = measurements[itemIndex];

    if (!customSize || customSize.trim() === "") {
      toast.error("Please enter your measurements first.");
      return;
    }

    setSelectedSizes((prev) => ({
      ...prev,
      [itemIndex]: customSize,
    }));

    setLikes((prevLikes) =>
      prevLikes.map((item, i) =>
        i === itemIndex ? { ...item, size: customSize } : item
      )
    );

    setMeasurements((prev) => ({
      ...prev,
      [itemIndex]: "",
    }));
  };

  /* Lets the shopper pick a different size after one has been set */
  const clearSize = (itemIndex) => {
    setLikes((prevLikes) =>
      prevLikes.map((item, i) =>
        i === itemIndex ? { ...item, size: undefined } : item
      )
    );

    setSelectedSizes((prev) => {
      const next = { ...prev };
      delete next[itemIndex];
      return next;
    });
  };

  const removeFromWish = (index) => {
    setLikes((prevLikes) => prevLikes.filter((_, i) => i !== index));
  };

  const isInBag = (itemTitle) => {
    return orders.some((orderItem) => orderItem.Title === itemTitle);
  };

  const handleAddToBag = (item, index) => {
    if (!selectedSizes[index] && !item.size) {
      toast.error("Please select or specify a size before adding to your bag!");
      return;
    }

    if (isInBag(item.Title)) {
      toast.error("Item already in Bag");
      return;
    }

    setOrders((prev) => [
      ...prev,
      {
        ...item,
        quantity: 1,
      },
    ]);

    toast.success("Added to bag!");
  };

  return (
    <main className="wl">
      <div className="wl-wrap">
        {/* HEADER */}
        <header className="wl-hero">
          <p className="wl-eyebrow">SOAR_BY_LOLA</p>
          <h1>
            Your <em>wishlist.</em>
          </h1>
          <p className="wl-sub">
            Curated pieces, saved just for you.
            {likes.length > 0 && (
              <span className="wl-count">
                {pad(likes.length)} {likes.length === 1 ? "piece" : "pieces"}
              </span>
            )}
          </p>
        </header>

        {/* EMPTY STATE */}
        {likes.length === 0 && (
          <div className="wl-empty">
            <span className="wl-empty-icon">
              <FiHeart />
            </span>
            <h2>Nothing saved yet</h2>
            <p>Tap the heart on any piece and it will wait for you here.</p>
            <Link to="/Men" className="wl-btn wl-btn-primary">
              <span>Discover the collection</span>
            </Link>
          </div>
        )}

        {/* ITEMS */}
        <ul className="wl-list">
          {likes.map((item, i) => {
            const alreadyInBag = isInBag(item.Title);
            const hasSize = Boolean(item.size);

            return (
              <li key={i} className="wl-card" style={{ "--i": i }}>
                <div className="wl-media">
                  <MediaStrip pictures={item.Picture} title={item.Title} />
                  <span className="wl-chip">No. {pad(i + 1)}</span>
                  <span className="wl-tag">£{item.Price}</span>
                </div>

                <div className="wl-main">
                  <div className="wl-head">
                    <div>
                      <h2 className="wl-title">{item.Title}</h2>
                      <p className="wl-price">£{item.Price}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromWish(i)}
                      className="wl-remove"
                      aria-label={`Remove ${item.Title} from wishlist`}
                    >
                      <FiX />
                    </button>
                  </div>

                  <div className="wl-body">
                    {hasSize ? (
                      <div className="wl-chosen">
                        <p>
                          <span className="wl-label">Size</span>
                          <strong>{item.size}</strong>
                        </p>
                        <button
                          type="button"
                          className="wl-text-btn"
                          onClick={() => clearSize(i)}
                        >
                          Change
                        </button>
                      </div>
                    ) : (
                      <div className="wl-pick">
                        <span className="wl-label">Select size</span>

                        <div className="wl-sizes">
                          {sizes.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSize(i, size)}
                              className={selectedSizes[i] === size ? "is-active" : ""}
                              aria-pressed={selectedSizes[i] === size}
                            >
                              {size}
                            </button>
                          ))}
                        </div>

                        <label className="wl-label wl-label-gap" htmlFor={`wl-measure-${i}`}>
                          Or custom measurements
                        </label>
                        <textarea
                          id={`wl-measure-${i}`}
                          rows={2}
                          value={measurements[i] || ""}
                          onChange={(e) => handleMeasurement(i, e.target.value)}
                          className="wl-input"
                          placeholder="e.g. chest 40in, waist 32in"
                        />

                        <button
                          type="button"
                          onClick={() => addSpecifiedmeasurement(i)}
                          className="wl-text-btn"
                        >
                          Apply measurement
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleAddToBag(item, i)}
                      disabled={alreadyInBag}
                      className={`wl-btn wl-btn-primary wl-bag ${
                        alreadyInBag ? "is-in-bag" : ""
                      }`}
                    >
                      <span className={`${alreadyInBag ? "" : "text-white"}`}>
                        {alreadyInBag ? "Already in bag" : "Add to bag"}
                      </span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}

export default Wishlist;