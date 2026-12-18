import { useContext, useMemo } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./OrdersPage.css";
import { Link } from "react-router";
import { FiX, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";

const pad = (n) => String(n).padStart(2, "0");
const money = (n) => `£${Number(n).toFixed(2)}`;

function OrdersPage() {
  const { orders, setOrders } = useContext(StoreContext);

  // INCREASE QUANTITY
  const handleQuantityAdd = (index) => {
    setOrders((prevOrders) =>
      prevOrders.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // DECREASE QUANTITY
  const handleQuantitySub = (index) => {
    setOrders((prevOrders) =>
      prevOrders.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // REMOVE ITEM
  const handleOrderRemoval = (itemIndex) => {
    setOrders((prevOrders) => prevOrders.filter((_, i) => i !== itemIndex));
  };

  // SUBTOTAL
  const subtotal = useMemo(() => {
    return orders.reduce((total, item) => {
      return total + item.Price * item.quantity;
    }, 0);
  }, [orders]);

  const itemCount = useMemo(() => {
    return orders.reduce((total, item) => total + item.quantity, 0);
  }, [orders]);

  const isEmpty = !orders || orders.length === 0;

  return (
    <main className="ob">
      <div className="ob-wrap">
        {/* HEADER */}
        <header className="ob-hero">
          <p className="ob-eyebrow">SOAR_BY_LOLA</p>
          <h1>
            Your <em>bag.</em>
          </h1>
          <p className="ob-sub">
            Review your items before checkout.
            {!isEmpty && (
              <span className="ob-count">
                {pad(itemCount)} {itemCount === 1 ? "item" : "items"}
              </span>
            )}
          </p>
        </header>

        {/* EMPTY STATE */}
        {isEmpty && (
          <div className="ob-empty">
            <span className="ob-empty-icon">
              <FiShoppingBag />
            </span>
            <h2>Your bag is empty</h2>
            <p>Pieces you add will wait for you here.</p>
            <Link to="/Men" className="ob-btn">
              <span>Discover the collection</span>
            </Link>
          </div>
        )}

        {!isEmpty && (
          <div className="ob-layout">
            {/* LEFT: ORDER LIST */}
            <ul className="ob-list">
              {orders.map((item, i) => {
                const sizeText =
                  item.size && item.measurement
                    ? item.measurement
                    : item.size || item.measurement;

                return (
                  <li key={i} className="ob-card" style={{ "--i": i }}>
                    <div className="ob-media">
                      <img src={item.Picture[0]} alt={item.Title} loading="lazy" />
                    </div>

                    <div className="ob-main">
                      <div className="ob-head">
                        <div>
                          <h2 className="ob-title">{item.Title}</h2>
                          <p className="ob-unit">{money(item.Price)} each</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOrderRemoval(i)}
                          className="ob-remove"
                          aria-label={`Remove ${item.Title} from bag`}
                        >
                          <FiX />
                        </button>
                      </div>

                      <div className="ob-body">
                        <div className="ob-meta">
                          <div>
                            <span className="ob-label">Size</span>
                            <strong className="ob-size">{sizeText || "-"}</strong>
                          </div>

                          <div>
                            <span className="ob-label">Quantity</span>
                            <div className="ob-qty">
                              <button
                                type="button"
                                onClick={() => handleQuantitySub(i)}
                                disabled={item.quantity <= 1}
                                aria-label="Decrease quantity"
                              >
                                <FiMinus />
                              </button>

                              <span aria-live="polite">{item.quantity}</span>

                              <button
                                type="button"
                                onClick={() => handleQuantityAdd(i)}
                                aria-label="Increase quantity"
                              >
                                <FiPlus />
                              </button>
                            </div>
                          </div>
                        </div>

                        <p className="ob-line">{money(item.Price * item.quantity)}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* RIGHT: SUMMARY */}
            <aside className="ob-summary">
              <h3>Order details</h3>

              <div className="ob-row">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>

              <div className="ob-row ob-total">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>

              <Link to="/Login" className="ob-btn ob-checkout">
                <span>Checkout</span>
              </Link>

              <Link to="/Men" className="ob-continue">
                Continue shopping
              </Link>

              <p className="ob-pay">
                <span>Visa</span>
                <i aria-hidden="true">·</i>
                <span>Mastercard</span>
                <i aria-hidden="true">·</i>
                <span>PayPal</span>
                <i aria-hidden="true">·</i>
                <span>Klarna</span>
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default OrdersPage;