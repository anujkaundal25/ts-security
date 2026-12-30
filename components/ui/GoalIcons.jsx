// Icons for the mission and the vision; they take the text colour of their parent

// Mountain with a flag on the summit
export function MissionIcon({ size = 24 }) {
  return (
    <svg viewBox="0 0 1200 1200" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M575 367V100Q575 84 590 77Q715 26 835 77Q850 84 850 100V225A25 25 0 0 1 815 248Q707 207 625 245V367L1150 1060A25 25 0 0 1 1130 1100H70A25 25 0 0 1 50 1060ZM600 416L416 659C480 642 540 658 600 676S730 714 804 686Z"
      />
    </svg>
  );
}

// Light bulb with a gear inside an eye
export function VisionIcon({ size = 24 }) {
  return (
    <svg
      viewBox="0 0 512 512"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Rays */}
      <path d="M256 38V61M111 76L127 92M401 76L385 92M26 159L47 165M486 159L465 165" />
      {/* Eye */}
      <path d="M180 335A253 253 0 0 1 37 221A253 253 0 0 1 475 221A253 253 0 0 1 332 335" />
      {/* Bulb */}
      <path d="M193 380Q193 352 176 330Q130 275 130 221A126 126 0 0 1 382 221Q382 275 336 330Q319 352 319 380" />
      <path d="M193 380H319V412A32 32 0 0 1 287 444H225A32 32 0 0 1 193 412ZM225 446A31 31 0 0 0 287 446" />
      {/* Gear */}
      <circle cx="256" cy="221" r="43" />
      <path d="M242 152L242 138L270 138L270 152A70 70 0 0 1 295 162L305 152L325 172L315 182A70 70 0 0 1 325 207L339 207L339 235L325 235A70 70 0 0 1 315 260L325 270L305 290L295 280A70 70 0 0 1 270 290L270 304L242 304L242 290A70 70 0 0 1 217 280L207 290L187 270L197 260A70 70 0 0 1 187 235L173 235L173 207L187 207A70 70 0 0 1 197 182L187 172L207 152L217 162A70 70 0 0 1 242 152Z" />
    </svg>
  );
}
