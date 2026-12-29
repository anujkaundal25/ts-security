// Slanted photo with a gold edge behind its top left and bottom right corners.
// id must be unique on the page. The frame shows the area from 10 to 410: change top and height
// to move a tall photo up or down inside it.
const shape =
  "M150 12H572Q596 12 589 35L482 385Q475 408 451 408H34Q10 408 17 385L119 35Q126 12 150 12Z";

export default function SlantedPhoto({ id, src, alt, top = 10, height = 400 }) {
  return (
    <svg viewBox="0 0 610 424" role="img" aria-label={alt} className="open-image w-full">
      <defs>
        <clipPath id={`${id}-photo`}>
          <path d={shape} />
        </clipPath>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.1" stopColor="#f5b43c" />
          <stop offset="0.42" stopColor="#f5b43c" stopOpacity="0" />
          <stop offset="0.58" stopColor="#f5b43c" stopOpacity="0" />
          <stop offset="0.9" stopColor="#f5b43c" />
        </linearGradient>
      </defs>
      <path d={shape} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="22" />
      <image
        href={src}
        x="8"
        y={top}
        width="590"
        height={height}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${id}-photo)`}
      />
      <path d={shape} fill="none" stroke="#fff" strokeWidth="5" />
    </svg>
  );
}
