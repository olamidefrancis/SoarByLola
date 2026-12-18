import "./Footer.css";
import { Link } from "react-router";

const pageLinks = [
  { label: "About us", to: "/about" },
  { label: "Terms & conditions", to: "/terms" },
  { label: "Order history", to: "/history" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/shopsoar.co?igsh=N2ZnenMzNW51N3Zw&utm_source=qr",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1Eiie1KBvj/?mibextid=wwXIfr",
  },
  { label: "X", href: "https://x.com/wearsoar?s=21" },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@wear_soar?_t=ZS-90txfj9ddGS&_r=1",
  },
  { label: "Pinterest", href: "https://pin.it/5PTT11Ph3" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="ft" id="frame-footer">
      <div className="ft-inner">
        {/* BRAND */}
        <div className="ft-brand">
          <p className="ft-name">SOAR BY LOLA</p>
          <p className="ft-tagline">
            Luxury. Simplicity. <em>Confidence.</em>
          </p>
        </div>

        <div className="ft-rule" />

        {/* PAGE LINKS */}
        <div className="ft-row" role="navigation" aria-label="Footer">
          {pageLinks.map((link) => (
            <Link key={link.label} to={link.to} className="ft-link">
              {link.label}
            </Link>
          ))}
        </div>

        {/* SOCIAL LINKS */}
        <div className="ft-row ft-social" aria-label="Social media">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ft-link"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* BOTTOM */}
        <div className="ft-bottom">
          <p className="ft-copy">
            &copy; {new Date().getFullYear()} <em>Soar_by_Lola</em>. All rights
            reserved.
          </p>

          <button type="button" className="ft-top-btn" onClick={scrollToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;