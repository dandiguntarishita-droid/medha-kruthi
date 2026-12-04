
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
  CalendarHeart,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    category: "DIGITAL EXPERIENCES",
    description:
      "Modern, responsive websites for businesses, startups and individuals.",
    icon: Globe,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    title: "Application Development",
    category: "MOBILE & WEB APPS",
    description:
      "Custom web and mobile applications built around real-world requirements.",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    title: "Artificial Intelligence",
    category: "INTELLIGENT SYSTEMS",
    description:
      "AI-powered systems, intelligent automation and machine learning solutions.",
    icon: BrainCircuit,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    title: "Engineering Solutions",
    category: "ENGINEERING & ELECTRONICS",
    description:
      "Electronics, embedded systems, IoT and innovative engineering development.",
    icon: Cpu,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "05",
    title: "Software Development",
    category: "CUSTOM SOFTWARE",
    description:
      "Custom software, business platforms, dashboards and digital tools.",
    icon: Code2,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "06",
    title: "Business Automation",
    category: "SMART OPERATIONS",
    description:
      "Smart billing, workflow automation and solutions for business operations.",
    icon: Workflow,
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=85",
  },
  {
    number: "07",
    title: "Hardware & Prototyping",
    category: "PRODUCT DEVELOPMENT",
    description:
      "Prototype design, hardware integration and practical technology development.",
    icon: CircuitBoard,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85",
  },
  {
    number: "08",
    title: "Innovation Support",
    category: "IDEAS INTO REALITY",
    description:
      "Project guidance and development support for students, innovators and startups.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=85",
  },
  {
    number: "09",
    title: "Digital Invitations",
    category: "CELEBRATION WEBSITES",
    description:
      "Beautiful personalized invitation websites for weddings, birthdays, engagements and special occasions.",
    icon: CalendarHeart,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  },
];

const serviceDetails = [
  {
    title: "Website Development",
    description:
      "Responsive websites for individuals, startups and businesses, designed to present your brand professionally.",
    price: "₹2,000 – ₹25,000+",
    includes: [
      "Responsive desktop and mobile design",
      "Business information and service pages",
      "Contact or enquiry form",
      "Basic SEO setup",
      "Deployment support",
    ],
  },
  {
    title: "Application Development",
    description:
      "Custom Android and web applications designed around your users and business requirements.",
    price: "₹5,000 – ₹60,000+",
    includes: [
      "Requirement planning",
      "Application UI design",
      "Core application features",
      "Testing and bug fixing",
      "Deployment guidance",
    ],
  },
  {
    title: "Artificial Intelligence",
    description:
      "AI integrations and intelligent workflows that help simplify tasks and improve digital products.",
    price: "₹5,000 – ₹50,000+",
    includes: [
      "AI use-case planning",
      "API or model integration",
      "Workflow setup",
      "Testing and refinement",
    ],
  },
  {
    title: "Engineering Solutions",
    description:
      "Electronics, embedded systems, IoT and technical development support.",
    price: "₹3,000 – ₹40,000+",
    includes: [
      "Technical requirement planning",
      "Circuit or system design",
      "Prototype assistance",
      "Testing and refinement",
    ],
  },
  {
    title: "Software Development",
    description:
      "Custom software, dashboards and business platforms to manage specific workflows.",
    price: "₹5,000 – ₹75,000+",
    includes: [
      "Requirement analysis",
      "Custom interface",
      "Core software functionality",
      "Testing and deployment support",
    ],
  },
  {
    title: "Business Automation",
    description:
      "Digital automation for billing, inventory, customer handling and everyday business operations.",
    price: "₹3,000 – ₹35,000+",
    includes: [
      "Business process assessment",
      "Workflow automation",
      "Business tool integration",
      "Testing and handover",
    ],
  },
  {
    title: "Hardware & Prototyping",
    description:
      "Prototype planning and hardware integration for practical technology ideas.",
    price: "₹2,000 – ₹30,000+",
    includes: [
      "Concept and requirement planning",
      "Component selection guidance",
      "Prototype development support",
      "Testing assistance",
    ],
  },
  {
    title: "Innovation Support",
    description:
      "Guidance for students, innovators and startups developing technical projects and new ideas.",
    price: "₹500 – ₹10,000+",
    includes: [
      "Idea discussion",
      "Technical guidance",
      "Development planning",
      "Prototype and presentation support",
    ],
  },
  {
    title: "Digital Invitations",
    description:
      "Personalized digital invitation websites that make special occasions memorable and easy to share.",
    price: "₹999 – ₹5,000+",
    includes: [
      "Personalized invitation design",
      "Event details and venue information",
      "Photo gallery and countdown",
      "Google Maps location integration",
      "WhatsApp sharing",
      "Custom website link",
    ],
    note:
      "Final pricing depends on design complexity, animations, pages and additional features.",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <div className="section-label">
          WHAT WE CREATE
        </div>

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
        label="MEDHA KRUTHI technology services"
        details={serviceDetails}
      >
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.article
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: (index % 4) * 0.06,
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
                  <Icon size={26} strokeWidth={1.6} />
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

                <a
                  href="#contact"
                  className="service-link"
                >
                  Discuss Your Requirement
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </AutoSlider>

      <p className="slider-hint">
        AUTO SLIDES EVERY 5 SECONDS · SELECT A CARD FOR DETAILS & PRICING
      </p>

      <motion.div
        className="services-bottom"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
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
      </motion.div>
    </section>
  );
}
