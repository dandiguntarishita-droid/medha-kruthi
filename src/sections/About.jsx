
import { motion } from "framer-motion";
import {
  Brain,
  Lightbulb,
  Target,
  Rocket,
  ArrowUpRight
} from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "Wisdom",
    text: "Combining knowledge, research and intelligent thinking."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "Turning challenging problems into meaningful innovations."
  },
  {
    icon: Target,
    title: "Excellence",
    text: "Delivering solutions with quality, precision and purpose."
  }
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-grid">

        {/* PICTORIAL INNOVATION SHOWCASE */}
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="about-image-main">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=90"
              alt="Advanced electronics and engineering technology"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <div className="about-image-shade" />

            <div className="about-image-top">
              <span>MK / TECHNOLOGY ECOSYSTEM</span>
              <span>EST. INNOVATION</span>
            </div>

            <div className="about-image-bottom">
              <span>01 / THINK</span>
              <h3>Ideas Into Reality.</h3>
              <p>Engineering a smarter tomorrow.</p>
            </div>
          </div>

          <div className="about-image-small">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=85"
              alt="Engineering research and development"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="about-small-overlay">
              <Rocket size={23} />
              <span>BUILD THE FUTURE</span>
            </div>
          </div>

          <motion.div
            className="about-floating-card"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="about-floating-icon">
              <Brain size={23} />
            </div>
            <div>
              <strong>THINK BEYOND</strong>
              <span>CREATE WITHOUT LIMITS</span>
            </div>
            <ArrowUpRight size={18} />
          </motion.div>

          <div className="about-image-coordinate">
            MEDHA KRUTHI / 001
          </div>
        </motion.div>

        {/* ABOUT INFORMATION */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="section-label">
            DISCOVER MEDHA KRUTHI
          </div>

          <h2 className="section-title">
            Where Ancient Wisdom Meets
            <span> Modern Intelligence.</span>
          </h2>

          <p className="section-description">
            MEDHA KRUTHI INNOVATIONS is a complete technology,
            engineering and business solutions platform.
            We connect individuals, businesses, students,
            startups and industries with innovative solutions
            that transform ideas into meaningful outcomes.
          </p>

          <p className="section-description">
            From digital development and intelligent systems
            to engineering solutions and innovation support,
            we believe every problem deserves an innovation.
          </p>

          <div className="about-values">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="value-item"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15
                  }}
                >
                  <div className="value-icon-box">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
