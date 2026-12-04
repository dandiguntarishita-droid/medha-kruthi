
import {
  UserRound,
  Store,
  ShoppingBag,
  Cpu,
  Factory,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

import AutoSlider from "../components/AutoSlider";

const divisions = [
  {
    number: "01",
    title: "Individual Solutions",
    subtitle: "Technology for Everyday Needs",
    description:
      "Personalized digital and technology solutions designed to solve individual problems and simplify everyday activities.",
    icon: UserRound,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    points: [
      "Personal websites and portfolios",
      "Digital tools and applications",
      "Personal automation solutions",
    ],
  },
  {
    number: "02",
    title: "Small Business Solutions",
    subtitle: "Helping Businesses Grow",
    description:
      "Practical digital solutions that help startups, entrepreneurs and small businesses build their presence and improve operations.",
    icon: Store,
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
    points: [
      "Business websites and applications",
      "Branding and digital presence",
      "Business process automation",
    ],
  },
  {
    number: "03",
    title: "Retail & Commercial Solutions",
    subtitle: "Smarter Retail Experiences",
    description:
      "Technology-driven solutions for shops, supermarkets, retailers and commercial establishments.",
    icon: ShoppingBag,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
    points: [
      "Billing and inventory systems",
      "Retail management solutions",
      "Customer and order management",
    ],
  },
  {
    number: "04",
    title: "Engineering & Technology",
    subtitle: "Turning Ideas into Reality",
    description:
      "Engineering, software and hardware solutions that transform technical challenges into practical innovations.",
    icon: Cpu,
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85",
    points: [
      "Software and AI development",
      "Hardware and electronics projects",
      "Engineering design and prototyping",
    ],
  },
  {
    number: "05",
    title: "Industrial Solutions",
    subtitle: "Innovation for Industries",
    description:
      "Customized technology and engineering support for manufacturers, industries and large-scale operations.",
    icon: Factory,
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85",
    points: [
      "Industrial automation concepts",
      "Process improvement solutions",
      "Custom engineering development",
    ],
  },
  {
    number: "06",
    title: "Innovation & Commercialisation",
    subtitle: "From Concept to Opportunity",
    description:
      "Support for students, innovators and entrepreneurs to develop, improve and present ideas with real-world potential.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85",
    points: [
      "Idea development and validation",
      "Prototype and project support",
      "Product development guidance",
    ],
  },
];

const divisionDetails = [
  {
    title: "Individual Solutions",
    description:
      "Personalized technology solutions for individuals, students and professionals.",
    price: "₹1,000 – ₹20,000+",
    includes: [
      "Personal portfolio websites",
      "Custom digital tools",
      "Personal productivity solutions",
      "Project and technical support",
    ],
  },
  {
    title: "Small Business Solutions",
    description:
      "Digital services to help startups and small businesses establish and grow their business.",
    price: "₹2,000 – ₹35,000+",
    includes: [
      "Business websites",
      "Online presence and branding support",
      "Business applications",
      "Digital workflow solutions",
    ],
  },
  {
    title: "Retail & Commercial Solutions",
    description:
      "Technology solutions for shops, supermarkets, retail stores and commercial businesses.",
    price: "₹3,000 – ₹50,000+",
    includes: [
      "Billing systems",
      "Inventory management",
      "Retail applications",
      "Order and customer management",
    ],
  },
  {
    title: "Engineering & Technology",
    description:
      "Software, hardware and engineering development for technical requirements and innovative ideas.",
    price: "₹3,000 – ₹40,000+",
    includes: [
      "Software development",
      "AI-based solutions",
      "Hardware prototypes",
      "Engineering design support",
    ],
  },
  {
    title: "Industrial Solutions",
    description:
      "Customized engineering and technology solutions for manufacturing and industrial requirements.",
    price: "₹10,000 – ₹1,00,000+",
    includes: [
      "Industrial technology concepts",
      "Automation solutions",
      "Process improvement",
      "Custom engineering projects",
    ],
  },
  {
    title: "Innovation & Commercialisation",
    description:
      "Helping innovators and entrepreneurs develop concepts into practical projects and potential products.",
    price: "₹500 – ₹25,000+",
    includes: [
      "Idea development",
      "Project planning",
      "Prototype assistance",
      "Innovation presentation support",
    ],
  },
];

export default function Divisions() {
  return (
    <section className="divisions-section" id="divisions">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow">
            WHAT WE DO
          </span>

          <h2>
            Our Business <span>Divisions</span>
          </h2>

          <p>
            Six specialized divisions bringing together technology,
            engineering, business and innovation to solve real-world
            challenges.
          </p>
        </div>

        <AutoSlider
          label="MEDHA KRUTHI business divisions"
          className="division-auto-slider"
          details={divisionDetails}
        >
          {divisions.map((division) => {
            const Icon = division.icon;

            return (
              <article
                className="division-card"
                key={division.number}
              >
                <div className="division-image">
                  <img
                    src={division.image}
                    alt={division.title}
                    loading="lazy"
                  />

                  <span className="division-number">
                    {division.number}
                  </span>
                </div>

                <div className="division-content">
                  <div className="division-icon">
                    <Icon size={23} />
                  </div>

                  <span className="division-subtitle">
                    {division.subtitle}
                  </span>

                  <h3>{division.title}</h3>

                  <p>{division.description}</p>

                  <ul className="division-points">
                    {division.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <a
                    href="#services"
                    className="division-link"
                  >
                    Explore Solutions
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </AutoSlider>

        <p className="slider-hint">
          EXPLORE OUR DIVISIONS · SELECT A CARD FOR DETAILS
        </p>
      </div>
    </section>
  );
}
