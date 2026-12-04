
import { useEffect, useRef, useState } from "react";
import { Children } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
} from "lucide-react";

export default function AutoSlider({
  children,
  label,
  className = "",
  details = [],
}) {
  const cards = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => {
    if (paused || selected !== null || cards.length < 2) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % cards.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [paused, selected, cards.length]);

  useEffect(() => {
    if (selected === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const move = (direction) => {
    setActive((current) =>
      (current + direction + cards.length) % cards.length
    );
  };

  const openDetails = (index) => {
    const item = details[index];

    setSelected(
      item || {
        title: "More information",
        description: "Contact MEDHA KRUTHI to discuss this solution.",
        price: "Custom quotation",
        includes: [],
      }
    );
  };

  return (
    <>
      <div
        className={`auto-slider ${className}`}
        role="region"
        aria-label={label}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const distance =
            touchStart.current - event.changedTouches[0].clientX;

          if (Math.abs(distance) > 45) {
            move(distance > 0 ? 1 : -1);
          }
        }}
      >
        <div
          className="auto-slider-track"
          style={{ "--active-index": active }}
        >
          {cards.map((card, index) => (
            <div
              className="auto-slider-slide"
              key={card.key || index}
              onClick={(event) => {
                if (event.target.closest("a, button")) return;
                openDetails(index);
              }}
            >
              {card}
            </div>
          ))}
        </div>

        <div className="auto-slider-controls">
          <button
            type="button"
            aria-label="Previous card"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={20} />
          </button>

          <span>
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(cards.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            aria-label="Next card"
            onClick={() => move(1)}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="auto-slider-dots">
          {cards.map((_, index) => (
            <button
              type="button"
              key={index}
              aria-label={`Go to card ${index + 1}`}
              className={active === index ? "active" : ""}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="slider-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <section
            className="slider-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="slider-modal-close"
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              <X size={21} />
            </button>

            <span className="slider-modal-eyebrow">
              MEDHA KRUTHI INNOVATIONS
            </span>

            <h3>{selected.title}</h3>

            <p>{selected.description}</p>

            {selected.includes?.length > 0 && (
              <>
                <h4>What may be included</h4>
                <ul>
                  {selected.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            <div className="slider-modal-price">
              <span>Estimated price range</span>
              <strong>{selected.price}</strong>
              <small>
                {selected.note ||
                  "Final quotation depends on requirements, features, materials and project scope."}
              </small>
            </div>

            <a
              className="slider-modal-enquire"
              href="#contact"
              onClick={() => setSelected(null)}
            >
              Enquire about this
              <ArrowUpRight size={17} />
            </a>
          </section>
        </div>
      )}
    </>
  );
}
