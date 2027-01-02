import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import { IconMenu, IconClose, IconArrow } from "./Icons.jsx";
import { NAV_ITEMS } from "../data/site.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    // Intermediate sections (not in the nav) keep "Services / Products" active.
    const extra = ["services", "markets", "why", "process"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const ioExtra = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("products");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    extra.forEach((s) => ioExtra.observe(s));
    return () => {
      io.disconnect();
      ioExtra.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner container">
        <Logo />
        <nav className="main-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={go(item.id)}
              className={`nav-link${active === item.id ? " is-active" : ""}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              <span className="nav-en">{item.en}</span>
              <span className="nav-mr" lang="mr">
                {item.mr}
              </span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-gold btn-sm header-cta" href="#contact" onClick={go("contact")}>
            Request a Quote <IconArrow size={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose size={26} /> : <IconMenu size={26} />}
          </button>
        </div>
      </div>
      <div className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={go(item.id)}
              className={`mobile-link${active === item.id ? " is-active" : ""}`}
            >
              <span className="nav-en">{item.en}</span>
              <span className="nav-mr" lang="mr">
                {item.mr}
              </span>
            </a>
          ))}
          <a className="btn btn-gold mobile-cta" href="#contact" onClick={go("contact")}>
            Request a Quote <IconArrow size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
