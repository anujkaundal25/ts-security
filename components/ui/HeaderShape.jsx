// Header background with angled corners, gold lines and glows.
// Pure white at the top of the page, blurred and see-through after scrolling.
export default function HeaderShape({ scrolled }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className={`header-background ${scrolled ? "header-blur" : ""}`} />

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="header-gold">
            <stop offset="0" stopColor="#ffc95a" />
            <stop offset="0.5" stopColor="#c98a10" />
            <stop offset="1" stopColor="#ffc95a" />
          </linearGradient>
        </defs>

        {/* Angled corners and bottom line: same points as .header-background */}
        <path
          d="M0 65 2.6 100H97.4L100 65"
          stroke="url(#header-gold)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />

        {/* Slanted logo area on large screens */}
        <g className="hidden lg:block">
          <path
            d="M0 1H18.5L15.5 100"
            stroke="url(#header-gold)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>

      <span className="header-glow -top-1 left-[36%]" />
      <span className="header-glow -bottom-1 left-[48%]" />
    </div>
  );
}
