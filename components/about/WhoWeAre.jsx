import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";
import SectionTitle from "@/components/about/SectionTitle";

const goals = [
  {
    title: "Our Mission",
    text: "To protect people and property with disciplined, well-briefed personnel.",
    Icon: Target,
  },
  {
    title: "Our Vision",
    text: "To be a security partner that clients trust and recommend.",
    Icon: Eye,
  },
];

export default function WhoWeAre() {
  return (
    <section className="wrap sec">
      <div className="grid items-center gap-12 lg:grid-cols-2 xl:gap-20">
        <div>
          <SectionTitle badge="Who We Are">
            Disciplined protection for the moments and spaces that matter most.
          </SectionTitle>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/80">
            TS Security provides bouncers and security services for events, businesses, residences
            and individuals, built on preparation, presence and accountability.
          </p>
          <Link href="#how-we-work" className="hero-btn hero-btn-gold mt-8">
            Get to Know Us
            <ArrowRight size={18} />
          </Link>
        </div>

        <SlantedPhoto />
      </div>

      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {goals.map(({ title, text, Icon }) => (
          <li
            key={title}
            className="flex items-center gap-6 rounded-2xl border border-navy/10 bg-white p-6 shadow-md shadow-navy/5 sm:p-8"
          >
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-gold">
              <Icon size={42} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-1">{title}</h3>
              <p className="leading-relaxed text-navy/80">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Slanted photo with a gold edge behind its top left and bottom right corners
function SlantedPhoto() {
  const shape = "M150 12H572Q596 12 589 35L482 385Q475 408 451 408H34Q10 408 17 385L119 35Q126 12 150 12Z";

  return (
    <svg
      viewBox="0 0 610 424"
      role="img"
      aria-label="Security officer watching over a crowd at an event"
      className="open-image w-full"
    >
      <defs>
        <clipPath id="who-photo">
          <path d={shape} />
        </clipPath>
        <linearGradient id="who-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.1" stopColor="#f5b43c" />
          <stop offset="0.42" stopColor="#f5b43c" stopOpacity="0" />
          <stop offset="0.58" stopColor="#f5b43c" stopOpacity="0" />
          <stop offset="0.9" stopColor="#f5b43c" />
        </linearGradient>
      </defs>
      <path d={shape} fill="none" stroke="url(#who-gold)" strokeWidth="22" />
      <image
        href="/images/why-event-security.webp"
        x="8"
        y="-50"
        width="590"
        height="699"
        clipPath="url(#who-photo)"
      />
      <path d={shape} fill="none" stroke="#fff" strokeWidth="5" />
    </svg>
  );
}
