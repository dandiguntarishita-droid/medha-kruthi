
import { motion } from "framer-motion";
import AutoSlider from "../components/AutoSlider";

import {
  Route,
  ShoppingCart,
  House,
  CalendarHeart,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI Delivery Route Optimization",
    description:
      "Intelligent route planning that considers traffic, delivery priorities, vehicle capacity and travel time.",
    icon: Route,
    className: "project-blue",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1400&q=85",
    link: "#contact",
    linkText: "Enquire About This",
  },
  {
    number: "02",
    category: "SMART BUSINESS",
    title: "Smart Billing Ecosystem",
    description:
      "Technology-driven billing and inventory management for smarter retail operations.",
    icon: ShoppingCart,
    className: "project-cyan",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=85",
    link: "#contact",
    linkText: "Enquire About This",
  },
  {
    number: "03",
    category: "HOME AUTOMATION",
    title: "Intelligent Living Systems",
    description:
      "Exploring connected devices, automation and intelligent control for modern living.",
    icon: House,
    className: "project-purple",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85",
    link: "#contact",
    linkText: "Enquire About This",
  },
  {
    number: "04",
    category: "WEBSITE DEVELOPMENT",
    title: "TEDDY EVENTS",
    description:
      "A premium event management website showcasing weddings, birthdays, engagements, receptions, baby showers and photography services.",
    icon: CalendarHeart,
    className: "project-electric",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1400&q=85",
    link: "https://teddy-events.onrender.com",
    linkText: "View Live Website",
    live: true,
  },
];

const projectDetails = [
  {
    title: "AI Delivery Route Optimization",
    description:
      "An intelligent route-planning concept designed to support efficient delivery operations and better logistics decisions.",
    price: "Custom quotation after requirement review",
    includes: [
      "Route-planning workflow",
      "Delivery priority considerations",
      "Vehicle capacity planning",
      "Traffic and travel-time considerations",
    ],
    note: "The final estimate depends on map services, integrations, data requirements and system complexity.",
  },
  {
    title: "Smart Billing Ecosystem",
    description:
      "A smart retail technology concept for billing, inventory and day-to-day store operations.",
    price: "Custom quotation after requirement review",
    includes: [
      "Billing workflow",
      "Product and stock management",
      "Sales reporting",
      "Retail dashboard planning",
    ],
    note: "The final estimate depends on the number of users, devices, integrations and required features.",
  },
  {
    title: "Intelligent Living Systems",
    description:
      "A connected-living concept exploring home automation and intelligent device control.",
    price: "Custom quotation after requirement review",
    includes: [
      "Smart home requirement planning",
      "Connected device integration",
      "Automation workflow planning",
      "Control interface concept",
    ],
    note: "Hardware, installation and device costs are assessed separately.",
  },
  {
    title: "TEDDY EVENTS",
    description:
      "A live client website created to showcase event planning services, photography and celebration packages.",
    price: "Website project showcase",
    includes: [
      "Event service presentation",
      "Responsive website experience",
      "Business contact information",
      "Live website deployment",
    ],
    note: "This is a completed client project showcase, not a service price listing.",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <div className="section-label">
          IDEAS INTO INNOVATION
        </div>

        <h2 className="section-title">
          Exploring the
          <span> Future of Technology.</span>
        </h2>

        <p className="section-description">
          Discover our website development, intelligent systems,
          business technology and innovation projects.
        </p>
      </div>

      <AutoSlider
        className="projects-auto-slider"
        label="MEDHA KRUTHI innovation projects"
        details={projectDetails}
      >
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              className={`project-card ${project.className}`}
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.55,
                delay: (index % 4) * 0.07,
              }}
            >
              <div className="project-art">
                <img
                  className="project-art-image"
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                />

                <div className="project-art-overlay" />

                <div className="project-orbit" />
                <div className="project-orbit orbit-small" />

                <div className="project-art-icon">
                  <Icon size={46} strokeWidth={1.3} />
                </div>

                <span className="project-art-number">
                  MK / {project.number}
                </span>

                {project.live && (
                  <span className="project-live-badge">
                    <span className="project-live-dot" />
                    LIVE WEBSITE
                  </span>
                )}

                <Sparkles
                  className="project-sparkle"
                  size={21}
                />
              </div>

              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <a
                  href={project.link}
                  target={project.live ? "_blank" : undefined}
                  rel={
                    project.live
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="project-link"
                >
                  {project.linkText}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </AutoSlider>

      <p className="slider-hint">
        AUTO SLIDES EVERY 5 SECONDS · SELECT A PROJECT FOR DETAILS
      </p>

      <motion.div
        className="projects-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span>IMAGINE. ENGINEER. INNOVATE.</span>
        <span>MEDHA KRUTHI INNOVATIONS</span>
      </motion.div>
    </section>
  );
}
