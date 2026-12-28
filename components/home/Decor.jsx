// Small decorative pieces shared by the home page sections

// Small heading with gold lines; both sides when centered, left only otherwise
export function Eyebrow({ children, centered, className = "" }) {
  return (
    <p
      className={`flex items-center gap-3 text-sm uppercase tracking-wide ${centered ? "justify-center font-semibold" : ""} ${className}`}
    >
      <span className="h-0.5 w-8 bg-amber" />
      {children}
      {centered && <span className="h-0.5 w-8 bg-amber" />}
    </p>
  );
}

export function ShieldOutline({ className }) {
  return (
    <svg
      viewBox="0 0 100 110"
      aria-hidden="true"
      className={`absolute hidden text-amber opacity-30 lg:block ${className}`}
    >
      <path
        d="M50 4 96 20V60Q96 90 50 106 4 90 4 60V20Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  );
}

// Navy hexagon behind an icon; the text colour sets the outline
export function Hexagon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      <path
        d="M50 5 91 27V73L50 95 9 73V27Z"
        fill="#01142a"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Patch of small dots at the edge of a section
export function Dots({ className }) {
  return <span aria-hidden="true" className={`dots ${className}`} />;
}

// Large faint curve in the top corner of a navy section
export function CornerSweep({ className }) {
  return (
    <svg
      viewBox="0 0 380 300"
      aria-hidden="true"
      className={`absolute w-2/5 max-w-2xl ${className}`}
    >
      <path d="M0 0H380Q120 60 0 300Z" fill="#0a3158" opacity="0.4" />
    </svg>
  );
}

// Gold curve at the bottom of a section; className sets the side and size
export function CornerCurve({ className }) {
  return (
    <svg
      viewBox="0 0 220 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`absolute bottom-0 ${className}`}
    >
      <defs>
        <linearGradient id="corner-curve">
          <stop offset="0" stopColor="#8a6420" />
          <stop offset="1" stopColor="#e3a636" />
        </linearGradient>
      </defs>
      <path d="M0 90Q140 70 220 0V38Q150 80 60 90Z" fill="url(#corner-curve)" />
    </svg>
  );
}
