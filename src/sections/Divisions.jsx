
import { motion } from "framer-motion";
import AutoSlider from "../components/AutoSlider";
import {
  Home,
  Store,
  ShoppingCart,
  Cpu,
  Factory,
  Lightbulb,
  ArrowUpRight
} from "lucide-react";

const divisions = [
  {
    number: "01",
    icon: Home,
    title: "Individual Solutions",
    tag: "PERSONAL TECHNOLOGY",
    description:
      "Smart home technologies, personal automation and innovative solutions for everyday life.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1100&q=85"
  },
  {
    number: "02",
    icon: Store,
    title: "Small Business Solutions",
    tag: "BUSINESS TECHNOLOGY",
    description:
      "Digital tools, business websites, software and intelligent workspace solutions.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1100&q=85"
  },
  {
    number: "03",
    icon: ShoppingCart,
    title: "Retail & Commercial Solutions",
    tag: "SMART COMMERCE",
    description:
      "Smart billing, retail automation and modern commercial technology solutions.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1100&q=85"
  },
  {
    number: "04",
    icon: Cpu,
    title: "Engineering & Technology",
    tag: "ENGINEERING",
    description:
      "Electronics, embedded systems, software development and engineering innovations.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1100&q=85"
  },
  {
    number: "05",
    icon: Factory,
    title: "Industrial Solutions",
    tag: "INDUSTRY 4.0",
    description:
      "Industrial automation, intelligent machinery and technology-driven industrial systems.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1100&q=85"
  },
  {
    number: "06",
    icon: Lightbulb,
    title: "Innovation & Commercialisation",
    tag: "FUTURE INNOVATION",
    description:
      "Prototype development, project support and transforming innovative ideas into practical solutions.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1100&q=85"
  }
];

export default function Divisions() {
  return (
    <section className="divisions-section" id="divisions">

      <div className="divisions-heading">
        <div>
          <div className="section-label">OUR ECOSYSTEM</div>

          <h2 className="section-title">
            Six Divisions.
            <span> One Vision.</span>
          </h2>

          <p className="section-description">
            Connecting people, businesses and industries
            through six integrated innovation divisions.
          </p>
        </div>

        <div className="division-count">
          06 / DIVISIONS
        </div>
      </div>

      <AutoSlider
        className="division-auto-slider"
        duration={38}
        label="MEDHA KRUTHI business divisions"
      >
        {divisions.map((division, index) => {
          const Icon = division.icon;

          return (
            <motion.article
              className="division-card"
              key={division.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08
              }}
            >
              <div className="division-image">
                <img
                  src={division.image}
                  alt={division.title}
                  loading="lazy"
                />

                <div className="division-image-overlay" />

                <span className="division-number">
                  {division.number}
                </span>

                <div className="division-icon">
                  <Icon size={29} strokeWidth={1.5} />
                </div>

                <span className="division-image-caption">
                  MEDHA KRUTHI / INNOVATIONS
                </span>
              </div>

              <div className="division-card-content">
                <div className="division-tag">
                  {division.tag}
                </div>

                <h3>{division.title}</h3>

                <p>{division.description}</p>

                <a href="#services" className="division-link">
                  Explore Solutions
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </AutoSlider>

      <p className="slider-hint">
        HOVER TO PAUSE · EXPLORE OUR SIX DIVISIONS
      </p>

    </section>
  );
}
