
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  Camera,
  MessageCircle,
  ArrowUpRight,
  Send,
  MapPin
} from "lucide-react";

const PHONE = "+917815898138";
const WHATSAPP = "917815898138";

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 78158 98138",
    link: `tel:${PHONE}`
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "Medhakruthi@gmail.com",
    link: "mailto:Medhakruthi@gmail.com"
  },
  {
    icon: Camera,
    title: "Instagram",
    value: "@medhakruthiinnovationsofficial",
    link: "https://www.instagram.com/medhakruthiinnovationsofficial/"
  },
  {
    icon: MapPin,
    title: "Our Approach",
    value: "Online services and in-person discussions",
    link: `https://wa.me/${WHATSAPP}`
  }
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Website Development",
    message: ""
  });

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello MEDHA KRUTHI INNOVATIONS!

Name: ${form.name}
Email: ${form.email}
Requirement: ${form.service}

Message:
${form.message}
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <div className="section-label">LET'S CONNECT</div>

        <h2 className="section-title">
          Have an Idea?
          <span> Let's Build It.</span>
        </h2>

        <p className="section-description">
          Every great innovation begins with a conversation.
          Tell us about your requirement and let's explore
          what's possible together.
        </p>
      </div>

      <div className="contact-grid">
        <motion.div
          className="contact-information"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>Connect With Us</h3>

          <p className="contact-intro">
            Whether you are an individual, student, startup
            or established business, we're ready to hear
            about your ideas and challenges.
          </p>

          <div className="contact-details">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  href={item.link}
                  target={
                    item.link.startsWith("https://")
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                  className="contact-detail"
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="contact-detail-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <span>{item.title}</span>
                    <strong>{item.value}</strong>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="contact-arrow"
                  />
                </motion.a>
              );
            })}
          </div>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            <MessageCircle size={19} />
            Chat With Us on WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="form-heading">
            <span>START A CONVERSATION</span>
            <h3>Tell Us What You Need.</h3>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-service">
              What are you looking for?
            </label>

            <select
              id="contact-service"
              name="service"
              value={form.service}
              onChange={handleChange}
            >
              <option>Website Development</option>
              <option>Application Development</option>
              <option>AI Solutions</option>
              <option>Engineering Solutions</option>
              <option>Business Automation</option>
              <option>Hardware & Prototyping</option>
              <option>Student Projects</option>
              <option>Startup & Innovation Support</option>
              <option>Other Requirements</option>
            </select>

            <label htmlFor="contact-message">
              Describe Your Requirement
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell us about your idea or challenge..."
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="submit-button">
              Send Inquiry Through WhatsApp
              <Send size={17} />
            </button>

            <p className="form-note">
              Your inquiry opens in WhatsApp for you to review
              and send. It is not stored on this website.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
