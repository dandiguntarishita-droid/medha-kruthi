
import { motion } from "framer-motion";
import AutoSlider from "../components/AutoSlider";
import {
  Globe,
  Smartphone,
  BrainCircuit,
  Cpu,
  Code2,
  Workflow,
  CircuitBoard,
  Lightbulb,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    category: "DIGITAL EXPERIENCES",
    description:
      "Modern, responsive and visually immersive websites for businesses, startups and individuals.",
    icon: Globe,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "02",
    title: "Application Development",
    category: "MOBILE & WEB APPS",
    description:
      "Custom web and mobile application solutions designed around real-world requirements.",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "03",
    title: "Artificial Intelligence",
    category: "INTELLIGENT SYSTEMS",
    description:
      "AI-powered systems, intelligent automation and machine learning solutions.",
    icon: BrainCircuit,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "04",
    title: "Engineering Solutions",
    category: "ENGINEERING & ELECTRONICS",
    description:
      "Electronics, embedded systems, IoT and innovative engineering development.",
    icon: Cpu,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "05",
    title: "Software Development",
    category: "CUSTOM SOFTWARE",
    description:
      "Custom software, business platforms, dashboards and digital tools.",
    icon: Code2,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "06",
    title: "Business Automation",
    category: "SMART OPERATIONS",
    description:
      "Smart billing, workflow automation and technology solutions for business operations.",
    icon: Workflow,
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "07",
    title: "Hardware & Prototyping",
    category: "PRODUCT DEVELOPMENT",
    description:
      "Prototype design, hardware integration and practical technology development.",
    icon: CircuitBoard,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85"
  },
  {
    number: "08",
    title: "Innovation Support",
    category: "IDEAS INTO REALITY",
    description:
      "Project guidance, product development and support for students, innovators and startups.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85"
  }
];

export default function Services() {
  return (
    <section className="services-section" id="services">

      <div className="services-heading">
        <div className="section-label">WHAT WE CREATE</div>

        <h2 className="section-title">
          Technology That
          <span> Moves You Forward.</span>
        </h2>

        <p className="section-description">
          From digital experiences to intelligent engineering,
          we transform requirements into practical solutions.
        </p>
      </div>

      <AutoSlider
        className="services-auto-slider"
        duration={48}
        label="MEDHA KRUTHI technology services"
      >
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.article
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.55,
                delay: (index % 4) * 0.07
              }}
            >
              <div className="service-visual">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="service-visual-overlay" />

                <span className="service-number">
                  MK / {service.number}
                </span>

                <div className="service-icon">
                  <Icon size={29} strokeWidth={1.5} />
                </div>

                <span className="service-visual-caption">
                  MEDHA KRUTHI / SOLUTIONS
                </span>
              </div>

              <div className="service-content">
                <span className="service-category">
                  {service.category}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Discuss Your Requirement
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </AutoSlider>

      <p className="slider-hint">
        HOVER TO PAUSE · DISCOVER OUR SERVICES
      </p>

      <div className="services-bottom">
        <div>
          <span className="services-bottom-label">
            HAVE A UNIQUE CHALLENGE?
          </span>

          <h3>Let's Build Something Innovative.</h3>
        </div>

        <a href="#contact" className="primary-btn">
          Start a Conversation
          <ArrowUpRight size={18} />
        </a>
      </div>

    </section>
  );
}
