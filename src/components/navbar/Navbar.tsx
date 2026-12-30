import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import logo from "../../assets/logo.png";

const NAV_LINKS = [
  { label: "HOME", to: "/" },
  { label: "MENU", to: "/Menu" },
  { label: "LOYALTY", to: "/Loyalty" },
] as const;

const ORDER_URL = "https://order.toasttab.com/online/kippo-ramen-606-s-broadway";

interface NavbarProps {
  activeLink: (typeof NAV_LINKS)[number]["label"];
}

export default function Navbar({ activeLink }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (panel.current?.contains(document.activeElement)) {
      toggle.current?.focus();
    }
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    panel.current?.toggleAttribute("inert", !menuOpen);
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 769px)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };

    // Keep keyboard navigation out of content covered by the mobile menu.
    const content = document.getElementById("main-content");
    const skipLink = document.querySelector(".skip-link");
    skipLink?.addEventListener("focus", close);
    content?.setAttribute("inert", "");
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      skipLink?.removeEventListener("focus", close);
      content?.removeAttribute("inert");
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const orderLink = (className: string) => (
    <a className={className} href={ORDER_URL} target="_blank" rel="noopener noreferrer"
      aria-label="Order Now (opens in a new tab)">
      ORDER NOW
    </a>
  );

  return (
    <>
      <nav className={styles.nav} aria-label="Main">
        <Link className={styles.logo} to="/">
          <img src={logo} alt="Kippo Ramen — Home" className={styles.logoImg} />
        </Link>

        <ul className={styles.links}>
          {NAV_LINKS.map(({ label, to }) => (
            <li key={label}>
              <NavLink to={to} className={`${styles.link} ${label === activeLink ? styles.linkActive : ""}`}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.ctas}>
          <NavLink className={styles.btnOutline} to="/Contact">CONTACT</NavLink>
          {orderLink(styles.btnFilled)}
        </div>

        <button
          ref={toggle}
          type="button"
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <nav
        ref={panel}
        id="mobile-menu"
        aria-label="Mobile"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileMenuContent}>
          <div className={styles.mobileLinks}>
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={label}
                to={to}
                className={`${styles.mobileLink} ${label === activeLink ? styles.mobileLinkActive : ""}`}
              >
                {label}
              </NavLink>
            ))}
          </div>

          <div className={styles.mobileCtas}>
            <NavLink className={styles.mobileBtnOutline} to="/Contact">
              CONTACT
            </NavLink>
            {orderLink(styles.mobileBtnFilled)}
          </div>
        </div>
      </nav>
    </>
  );
}
