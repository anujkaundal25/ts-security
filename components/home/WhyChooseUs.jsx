import Image from "next/image";
import { CircleCheckBig } from "lucide-react";
import { CornerCurve, Eyebrow } from "@/components/home/Decor";
import { PeopleIcon } from "@/components/home/Icons";
import { stats } from "@/lib/data";

const reasons = [
  "Experienced Professionals",
  "Trained & Disciplined Team",
  "24/7 Availability",
  "Event Security Expertise",
  "Customized Solutions",
  "Client-Focused Approach",
];

const personnel = stats.find(({ label }) => label === "Trained Security Personnel");

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="why">
      <Image
        src="/images/real/wide-stadium.webp"
        alt=""
        width={1000}
        height={678}
        className="why-background"
      />
      <CornerCurve className="right-0 h-20 w-64 lg:h-28 lg:w-96" />

      <div className="wrap relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <WhyPhoto />

        <div>
          <Eyebrow>Why Choose Us</Eyebrow>
          <h2 className="mt-3 mb-4">
            Dedicated Team With <span className="gold-text block">On-Time Response</span>
          </h2>
          <p className="max-w-2xl text-navy/80">
            The right security partner for people, properties, businesses and events. Our personnel
            are well-trained, reliable and committed to the highest standards of safety.
          </p>

          <ul className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason} className="open-card flex items-center gap-3">
                <CircleCheckBig size={21} strokeWidth={2.75} className="shrink-0 text-[#d9982a]" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Slanted guard photo with the personnel count beside it
function WhyPhoto() {
  const photoShape =
    "M182 8H425Q436 8 432 19L330 290Q318 323 284 323H36Q24 323 28 312L128 45Q142 8 182 8Z";

  return (
    <div className="open-image relative">
      <svg
        viewBox="0 0 620 330"
        role="img"
        aria-label="TS Security team with arms crossed on a stadium field"
        className="w-full"
      >
        <defs>
          <linearGradient id="why-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd06a" />
            <stop offset="1" stopColor="#d9982a" />
          </linearGradient>
          <linearGradient id="why-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#01162c" />
            <stop offset="1" stopColor="#03294d" />
          </linearGradient>
          <clipPath id="why-photo">
            <path d={photoShape} />
          </clipPath>
        </defs>

        {/* Gold edges on both sides of the photo */}
        <path d="M125 32H200V315H10Q2 315 5 305L98 52Q105 32 125 32Z" fill="url(#why-gold)" />
        <path d="M452 28 346 308H300V200L420 28Z" fill="url(#why-gold)" />

        <image
          href="/images/real/wide-stadium.webp"
          x="20"
          y="8"
          width="420"
          height="315"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#why-photo)"
        />
        <path d={photoShape} fill="none" stroke="#e3a636" strokeWidth="2.5" />
        <path
          d="M424 113H598Q614 113 609 127L556 272Q542 310 512 310H348Q334 310 339 298L402 126Q408 113 424 113Z"
          fill="url(#why-navy)"
        />
      </svg>

      <p className="why-count">
        <PeopleIcon className="h-auto w-[34%] text-amber" />
        <strong className="font-display text-2xl leading-tight sm:text-4xl">
          {personnel.value}
        </strong>
        <span className="max-w-[60%] text-[11px] leading-tight sm:max-w-none sm:text-base">
          Trained Personnel
        </span>
      </p>
    </div>
  );
}
