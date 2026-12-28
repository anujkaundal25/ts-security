// Gold icons used in the home page hero and stats bar

export function PeopleIcon({ className }) {
  return (
    <svg viewBox="0 0 48 34" fill="currentColor" aria-hidden="true" className={className}>
      <circle cx="24" cy="8" r="7" />
      <path d="M12 33v-6a9 9 0 0 1 9-9h6a9 9 0 0 1 9 9v6z" />
      <circle cx="9" cy="13" r="5" />
      <path d="M1 33v-6a6 6 0 0 1 6-6h4a13 13 0 0 0-2 7v5z" />
      <circle cx="39" cy="13" r="5" />
      <path d="M47 33v-6a6 6 0 0 0-6-6h-4a13 13 0 0 1 2 7v5z" />
    </svg>
  );
}

export function LaurelIcon({ className }) {
  const leaves = [20, 45, 70, 95, 120, 145];

  return (
    <svg viewBox="0 0 56 48" fill="currentColor" aria-hidden="true" className={className}>
      <path d="m28 12 3.5 7.6 8.3.9-6.2 5.6 1.8 8.2L28 30.1l-7.4 4.2 1.8-8.2-6.2-5.6 8.3-.9z" />
      {[1, -1].map((side) => (
        <g key={side} transform={`translate(28 24) scale(${side} 1)`}>
          {leaves.map((angle) => (
            <g key={angle} transform={`rotate(${angle}) translate(0 -21)`}>
              <ellipse cx="0" cy="-1.5" rx="4.5" ry="1.9" transform="rotate(-35)" />
              <ellipse cx="0" cy="3" rx="4" ry="1.7" transform="rotate(30)" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function SupportIcon({ className }) {
  return (
    <svg viewBox="0 0 48 44" aria-hidden="true" className={className}>
      <path
        d="M40 30a19 19 0 1 1-2-19"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M42 4v11H31z" fill="currentColor" />
      <text x="25" y="27.5" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">
        24/7
      </text>
    </svg>
  );
}
