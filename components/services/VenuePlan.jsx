"use client";

import { useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

// x and y place the pin on the plan below (600 x 470)
const posts = [
  { name: "Entrance", x: 110, y: 405, text: "Checks entry, keeps the queue moving and turns trouble away." },
  { name: "Main floor", x: 250, y: 260, text: "Watches the crowd and steps in early, before an argument grows." },
  { name: "Stage", x: 250, y: 118, text: "Keeps the front clear and protects performers and equipment." },
  { name: "VIP area", x: 490, y: 130, text: "Allows only listed guests and keeps their space private." },
  { name: "Exit", x: 490, y: 385, text: "Keeps the way out clear and sees guests off safely at closing." },
];

// Line drawing of a venue with a pin for every bouncer; pointing at a post lights up its pin
export default function VenuePlan() {
  const [active, setActive] = useState(0);

  return (
    <section className="navy-section py-16 md:py-24">
      <div className="wrap relative">
        <SectionTitle badge="Where We Stand" centered dark>
          Every Corner of Your Venue Covered
        </SectionTitle>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <svg
            viewBox="0 0 600 470"
            role="img"
            aria-label="Plan of a venue with bouncers at the entrance, main floor, stage, VIP area and exit"
            className="w-full"
          >
            <g fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round">
              {/* Outer walls, open at the entrance and the exit */}
              <path d="M70 440H25V25H575V350M575 420V440H150" />
              {/* Doors */}
              <path d="M70 440V390M150 440V390M575 350H535M575 420H535" strokeOpacity="0.8" />
              {/* Stage */}
              <path d="M130 25V70Q250 105 370 70V25" />
              {/* VIP room */}
              <path d="M410 25V90M410 150V200H575" />
              <path d="M440 60H540M440 60V85M540 60V85" />
              {/* Bar */}
              <path d="M25 150H70V320H25" />
              {/* Barrier in front of the stage */}
              <path d="M130 165H370" strokeDasharray="4 12" />
            </g>
            {/* Route from the entrance to the exit */}
            <path
              d="M110 405Q120 270 250 260T490 385"
              fill="none"
              stroke="#f5b43c"
              strokeOpacity="0.7"
              strokeWidth="3"
              strokeDasharray="2 11"
              strokeLinecap="round"
            />
            <text x="47" y="240" fill="#fff" fillOpacity="0.6" fontSize="17" textAnchor="middle" transform="rotate(-90 47 240)">
              Bar
            </text>

            {posts.map(({ name, x, y }, index) => (
              <g
                key={name}
                transform={`translate(${x} ${y})`}
                className={`venue-pin ${active === index ? "venue-pin-active" : ""}`}
                onMouseEnter={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <circle r="34" className="venue-glow" />
                <circle r="21" className="venue-dot" />
                <text y="7" textAnchor="middle" fontSize="20" fontWeight="700">
                  {index + 1}
                </text>
              </g>
            ))}
          </svg>

          <ol className="space-y-3">
            {posts.map(({ name, text }, index) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={active === index}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`flex w-full items-center gap-5 rounded-2xl border bg-midnight/60 p-4 text-left transition duration-600 ${active === index ? "scale-103 border-amber" : "border-white/25"}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber font-display text-xl font-bold text-amber">
                    {index + 1}
                  </span>
                  <span>
                    <strong className="block font-display text-xl">{name}</strong>
                    <span className="block text-white/80">{text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
