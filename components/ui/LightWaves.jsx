// Soft grey waves behind the light sections of the inner pages
export default function LightWaves() {
  return (
    <svg
      viewBox="0 0 1440 700"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <path d="M0 180Q160 60 520 90Q260 130 0 330Z" fill="#e6eaf0" />
      <path d="M1440 60Q1300 190 980 220Q1260 240 1440 170Z" fill="#e6eaf0" />
      <path d="M1440 480Q1240 640 860 700H1440Z" fill="#e3e7ee" />
    </svg>
  );
}
