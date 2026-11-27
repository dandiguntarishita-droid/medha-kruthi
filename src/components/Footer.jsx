
import {
  Camera,
  Mail,
  Phone,
  ArrowUpRight,
  ArrowUp,
  MessageCircle
} from "lucide-react";

const PHONE = "+917815898138";
const WHATSAPP = "917815898138";

const footerLinks = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Our Divisions", "#divisions"],
  ["Our Services", "#services"],
  ["Projects", "#projects"],
  ["Contact Us", "#contact"]
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-glow" />

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="brand footer-logo">
            <span className="brand-emblem-crop">
              <img
                src="/images/medha-kruthi-circular-emblem.webp"
                alt="MEDHA KRUTHI official emblem"
              />
            </span>

            <span className="brand-name">
              <strong>MEDHA KRUTHI</strong>
              <small>INNOVATIONS</small>
            </span>
          </a>

          <p>
            A Complete Technology, Engineering and Business
            Solutions Platform.
          </p>

          <div className="footer-brand-tagline">
            DREAM <span>•</span> DEVELOP <span>•</span> TRANSFORM
          </div>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/medhakruthiinnovationsofficial/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Camera size={19} />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={19} />
            </a>

            <a
              href="mailto:Medhakruthi@gmail.com"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="footer-navigation">
          <span className="footer-heading">EXPLORE</span>
          <h3>Quick Links</h3>

          {footerLinks.map(([name, link]) => (
            <a key={name} href={link}>
              {name}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <span className="footer-heading">CONNECT WITH US</span>

          <h3>Let's Create Something.</h3>

          <p>
            Have an idea, project or business challenge?
            Let's explore the possibilities together.
          </p>

          <a
            href={`tel:${PHONE}`}
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">
              <Phone size={17} />
            </span>

            <span>
              <small>CALL US</small>
              <strong>+91 78158 98138</strong>
            </span>
          </a>

          <a
            href="mailto:Medhakruthi@gmail.com"
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">
              <Mail size={17} />
            </span>

            <span>
              <small>EMAIL US</small>
              <strong>Medhakruthi@gmail.com</strong>
            </span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            Connect on WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} MEDHA KRUTHI INNOVATIONS.
          All Rights Reserved.
        </p>

        <span className="footer-bottom-center">
          WISDOM • INNOVATION • EXCELLENCE
        </span>

        <a href="#home" className="back-to-top">
          Back to Top
          <span>
            <ArrowUp size={15} />
          </span>
        </a>
      </div>
    </footer>
  );
}
