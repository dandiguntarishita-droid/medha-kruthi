
import { motion } from "framer-motion";
import { ArrowRight, Phone, Sparkles } from "lucide-react";

const statistics = [
  { value: "06", label: "BUSINESS DIVISIONS" },
  { value: "10", label: "CUSTOMER CATEGORIES" },
  { value: "24", label: "SERVICE LINES" }
];

export default function Hero() {
  return (
    <section className="hero hero-editorial" id="home">
      <div className="hero-editorial-glow" />

      <div className="hero-watermark" aria-hidden="true">
        <img src="/images/medha-kruthi-logo.webp" alt="" />
      </div>

      <motion.div
        className="editorial-hero-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="editorial-eyebrow">
          <span />
          TECHNOLOGY · ENGINEERING · INNOVATION
          <span />
        </div>

        <motion.h1
          className="editorial-brand-title"
          initial={{ opacity: 0, letterSpacing: "14px" }}
          animate={{ opacity: 1, letterSpacing: "5px" }}
          transition={{ duration: 1.3, delay: 0.2 }}
        >
          MEDHA KRUTHI
        </motion.h1>

        <motion.div
          className="editorial-brand-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          INNOVATIONS
        </motion.div>

        <div className="editorial-gold-line" />

        <div className="editorial-tagline">
          DREAM <span>•</span> DEVELOP <span>•</span> TRANSFORM
        </div>

        <motion.p
          className="editorial-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Where ancient wisdom meets modern intelligence.
          MEDHA KRUTHI INNOVATIONS connects you with intelligent,
          affordable and reliable technology, engineering and
          business solutions — and stays with you from the first
          conversation to final delivery.
        </motion.p>

        <motion.div
          className="editorial-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <a href="#divisions" className="editorial-primary">
            Find a Solution
            <ArrowRight size={18} />
          </a>

          <a
            href="tel:+917815898138"
            className="editorial-secondary"
          >
            <Phone size={17} />
            Call +91 78158 98138
          </a>
        </motion.div>

        <a href="#contact" className="editorial-partner">
          <Sparkles size={15} />
          BECOME A PARTNER
          <ArrowRight size={14} />
        </a>
      </motion.div>

      <motion.div
        className="editorial-statistics"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        {statistics.map((stat) => (
          <div className="editorial-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </motion.div>

      <div className="editorial-bottom-caption">
        AN ECOSYSTEM OF IDEAS, TECHNOLOGY AND POSSIBILITIES
      </div>
    </section>
  );
}
