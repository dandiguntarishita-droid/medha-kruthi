
export default function AutoSlider({
  children,
  duration = 40,
  label,
  className = ""
}) {
  return (
    <div
      className={`auto-slider ${className}`}
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      tabIndex={0}
    >
      <div
        className="auto-slider-track"
        style={{
          "--auto-slide-duration": `${duration}s`
        }}
      >
        {/* Original cards */}
        <div className="auto-slider-group">
          {children}
        </div>

        {/* Duplicate cards for seamless looping */}
        <div
          className="auto-slider-group"
          aria-hidden="true"
          inert=""
        >
          {children}
        </div>
      </div>
    </div>
  );
}
