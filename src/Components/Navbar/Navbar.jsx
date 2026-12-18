import { useContext, useState, useEffect } from "react";
import { StoreContext } from "../../context/StoreContext";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/Images/logo1.jpeg";
import { FiUser, FiHeart, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";

/* Change the "to" paths here if your routes are named differently */
const categories = [
  { label: "Women", to: "/Men" },
  { label: "Men", to: "/Men" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { orders, likes } = useContext(StoreContext);

  const closeMenu = () => setMenuOpen(false);

  /* Slimmer bar once the page has scrolled */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock page scroll and allow Escape to close while the menu is open */
  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className={`nb ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nb-bar">
        {/* LEFT: MENU BUTTON (phones) + CATEGORIES (desktop) */}
        <div className="nb-left">
          <button
            type="button"
            className="nb-burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <FiMenu />
          </button>

          <div className="nb-cats" role="navigation" aria-label="Shop">
            {categories.map((cat) => (
              <Link key={cat.label} to={cat.to} className="nb-cat">
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        {/* CENTRE: BRAND */}
        <Link to="/" className="nb-brand" onClick={closeMenu}>
          <img src={logo} alt="Soar by Lola logo" className="nb-logo" />
          <span>SOAR BY LOLA</span>
        </Link>

        {/* RIGHT: ACTIONS */}
        <div className="nb-right">
          <Link to="/Login" className="nb-action nb-hide-sm" aria-label="Account">
            <FiUser />
            <span>Account</span>
          </Link>

          <Link
            to="/Wishlist"
            className="nb-action nb-hide-sm"
            aria-label={`Wishlist, ${likes.length} items`}
          >
            <span className="nb-icon">
              <FiHeart />
              {likes.length >= 1 && <b className="nb-badge">{likes.length}</b>}
            </span>
            <span>Wishlist</span>
          </Link>

          <Link
            to="/Orders"
            className="nb-action"
            aria-label={`Bag, ${orders.length} items`}
          >
            <span className="nb-icon">
              <FiShoppingBag />
              {orders.length >= 1 && <b className="nb-badge">{orders.length}</b>}
            </span>
            <span>Bag</span>
          </Link>
        </div>
      </div>

      {/* OVERLAY */}
      <div
        className={`nb-overlay ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`nb-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="nb-drawer-top">
          <p>SOAR BY LOLA</p>
          <button
            type="button"
            className="nb-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <FiX />
          </button>
        </div>

        <div className="nb-drawer-links" role="navigation" aria-label="Menu">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              to={cat.to}
              className="nb-drawer-main"
              onClick={closeMenu}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div className="nb-drawer-sub">
          <Link to="/Login" onClick={closeMenu}>
            <FiUser /> Account
          </Link>

          <Link to="/Wishlist" onClick={closeMenu}>
            <FiHeart /> Wishlist
            {likes.length >= 1 && <b className="nb-badge nb-badge-inline">{likes.length}</b>}
          </Link>

          <Link to="/Orders" onClick={closeMenu}>
            <FiShoppingBag /> Bag
            {orders.length >= 1 && <b className="nb-badge nb-badge-inline">{orders.length}</b>}
          </Link>

          <Link to="/history" onClick={closeMenu}>
            Order history
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;