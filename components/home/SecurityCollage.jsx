// Three slanted photos with gold frames (About section and About page)
const SLANT = "skewX(-16.44)";

const photos = [
  {
    id: "guard",
    src: "/images/about-guard.webp",
    box: { x: 33, y: 88, width: 276, height: 294 },
    frame: { x: 146, y: 88, width: 188, height: 293 },
  },
  {
    id: "officer",
    src: "/images/about-officer.webp",
    box: { x: 391, y: 92, width: 232, height: 287 },
    frame: { x: 503.5, y: 92, width: 145, height: 286 },
  },
  {
    id: "control-room",
    src: "/images/about-control-room.webp",
    box: { x: 217, y: 49, width: 268, height: 364 },
    frame: { x: 340, y: 49, width: 158, height: 363 },
  },
];

export default function SecurityCollage({ className }) {
  return (
    <svg
      viewBox="26 40 604 390"
      role="img"
      aria-label="Security guard, CCTV control room operator and security officer with a radio"
      className={className}
    >
      <defs>
        <linearGradient id="collage-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd873" />
          <stop offset="0.5" stopColor="#e2a02a" />
          <stop offset="1" stopColor="#ffe39a" />
        </linearGradient>
        <linearGradient id="collage-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98f1d" />
          <stop offset="0.25" stopColor="#d9a02c" />
          <stop offset="0.5" stopColor="#ffd35c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="collage-bottom" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#c98f1d" />
          <stop offset="0.25" stopColor="#d9a02c" />
          <stop offset="0.5" stopColor="#ffd35c" stopOpacity="0" />
        </linearGradient>
        {photos.map(({ id, frame }) => (
          <clipPath key={id} id={`collage-${id}`}>
            <rect {...frame} rx="13" transform={SLANT} />
          </clipPath>
        ))}
      </defs>

      {/* Solid gold corners behind the outer photos */}
      <rect
        x="125"
        y="76"
        width="188"
        height="293"
        rx="15"
        transform={SLANT}
        fill="url(#collage-top)"
      />
      <rect
        x="529"
        y="105"
        width="145"
        height="287"
        rx="15"
        transform={SLANT}
        fill="url(#collage-bottom)"
      />

      {photos.map(({ id, src, box, frame }) => (
        <g key={id} style={{ filter: "drop-shadow(0 8px 8px #0003)" }}>
          <image href={src} {...box} preserveAspectRatio="none" clipPath={`url(#collage-${id})`} />
          <rect
            {...frame}
            rx="13"
            transform={SLANT}
            fill="none"
            stroke="url(#collage-gold)"
            strokeWidth="4"
          />
        </g>
      ))}
    </svg>
  );
}
