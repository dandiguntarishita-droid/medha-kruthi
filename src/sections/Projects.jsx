
import { motion } from "framer-motion";
import AutoSlider from "../components/AutoSlider";
import {
  Route,
  ShoppingCart,
  House,
  CalendarHeart,
  ArrowUpRight,
  Sparkles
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
    linkText: "Enquire About This"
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
    linkText: "Enquire About This"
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
    linkText: "Enquire About This"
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
    live: true
  }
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
        duration={32}
        label="MEDHA KRUTHI innovation projects"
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
                duration: 0.65,
                delay: index * 0.1
              }}
            >
              <div className="project-art">

                <img
                  className="project-art-image"
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="project-art-overlay" />

                <div className="project-orbit" />
                <div className="project-orbit orbit-small" />

                <div className="project-art-icon">
                  <Icon size={56} strokeWidth={1.2} />
                </div>

                <span className="project-art-number">
                  MK / {project.number}
                </span>

                {project.live && (
                  <span className="project-live-badge">
                    LIVE WEBSITE
                  </span>
                )}

                <Sparkles
                  className="project-sparkle"
                  size={22}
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
        HOVER TO PAUSE · EXPLORE OUR PROJECTS
      </p>

      <div className="projects-footer">
        <span>IMAGINE. ENGINEER. INNOVATE.</span>
        <span>MEDHA KRUTHI INNOVATIONS</span>
      </div>

    </section>
  );
}
