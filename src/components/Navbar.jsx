
import { useState } from "react";
import { Menu, X, ArrowRight, Phone } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Divisions", "#divisions"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar editorial-navbar">
      <a
        href="#home"
        className="brand editorial-brand"
        onClick={() => setOpen(false)}
      >
        <span className="brand-emblem-crop">
          <img
            src="/images/medha-kruthi-circular-emblem.webp"
            alt="MEDHA KRUTHI official emblem"
          />
        </span>

        <span className="editorial-brand-name">
          <strong>MEDHA KRUTHI</strong>
          <small>INNOVATIONS</small>
        </span>
      </a>

      <nav className={open ? "nav-links active" : "nav-links"}>
        {links.map(([name, link]) => (
          <a
            key={name}
            href={link}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
      </nav>

      <div className="editorial-navbar-contact">
        <a href="tel:+917815898138" className="navbar-phone">
          <Phone size={16} />
          <span>+91 78158 98138</span>
        </a>

        <a
          href="tel:+917815898138"
          className="navbar-call-button"
        >
          Call Now
          <ArrowRight size={16} />
        </a>
      </div>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}
